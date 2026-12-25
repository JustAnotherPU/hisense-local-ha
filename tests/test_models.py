"""The per-model tables, checked with readings taken from a WD3S8043BB3 calibration and a wash and dry."""
import asyncio
import json
import os
import tempfile
import unittest

from hisense_local import app, calibrate, catalog, wire
from hisense_local import bridge as bridgelib
from tests import fakes
from tests.test_bridge import StubClient, StubGateway

MODEL = "WD3S8043BB3"
LABELS = ["Selected_program_ID=7", "Selected_program_ID=41", "temperature=6", "Spin_speed_rpm=14",
          "DelayEndTime=0", "DelayEndTime=3", "dry_time=0", "dry_time=2", "dry_time=180",
          "ExtraRinseNum=0", "ExtraRinseNum=1", "Extra_Rinse=0", "Extra_Rinse=1", "Steam=0", "Steam=1",
          "Time_Save=0", "Time_Save=1", "Prewash=0", "Prewash=1", "Actions=1", "Actions=2"]


def frame(state=35, program=7, options=0, end=0, dry=(0, 0), minutes=(0, 218), rinses=0, **at):
    """A status in the WD3S8043BB3 layout."""
    values = [0] * 107
    values[16], values[18], values[19], values[20] = state, program, 6, 14
    values[22], values[23], values[24:26], values[68] = options, end, dry, rinses
    values[28:30] = minutes
    for key, value in at.items():
        values[int(key[1:])] = value
    return values


def read(field, values):
    return wire.field_value(values, catalog.PROFILES[MODEL][field])


class WordSpecTest(unittest.TestCase):
    def test_reads_two_bytes_high_first(self):
        for pair, want in (((0, 15), 15), ((1, 43), 299), ((1, 0), 256), ((0, 254), 254), ((0, 0), 0)):
            self.assertEqual(wire.field_value(list(pair), {"word": 0}), want)

    def test_a_low_byte_of_255_is_part_of_the_number(self):
        self.assertEqual(wire.field_value([0, 255], {"word": 0}), 255)
        self.assertIsNone(wire.field_value([255, 255], {"word": 0}))

    def test_short_frame_and_valid_spec(self):
        self.assertIsNone(wire.field_value([0], {"word": 0}))
        self.assertTrue(wire.valid_spec({"word": 28}))
        for bad in ({"word": -1}, {"word": "28"}, {"word": None}, {"word": True}):
            self.assertFalse(wire.valid_spec(bad), bad)

    def test_sum_with_a_map(self):
        spec = {"sum": [[0, 1], [1, 100]], "map": {"236": 2}}
        self.assertTrue(wire.valid_spec(spec))
        self.assertEqual(wire.field_value([36, 2], spec), 2)
        self.assertEqual(wire.field_value([7, 0], spec), 7)  # no name: the number itself
        for bad in (5, {"236": []}):
            self.assertFalse(wire.valid_spec(dict(spec, map=bad)), bad)


class TablesTest(unittest.TestCase):
    def test_an_unlisted_model_gets_the_default_tables(self):
        for model in ("", "other", "WF5I1045BWQ"):
            self.assertIs(catalog.selects_for(model), catalog.SELECTS)

    def test_every_table_is_usable(self):
        taken = {p.lower() for p in catalog.SWITCH_NAMES}
        for model, selects in catalog.MODEL_SELECTS.items():
            self.assertLessEqual({"Selected_program_ID", "temperature", "Spin_speed_rpm"}, set(selects))
            keys = [key for key, _ in selects.values()]
            self.assertEqual(len(keys), len(set(keys)))
            self.assertFalse(taken & set(keys))  # a switch is keyed by its property in lower case
            for prop, (key, names) in selects.items():
                self.assertTrue(bridgelib.NAME.fullmatch(prop))
                self.assertIn(key, catalog.ENTITY_NAMES)
                self.assertEqual(len(names), len(set(names.values())), (model, prop))
                self.assertNotIn("None", names.values())

    def test_every_profile_is_valid_and_pins_only_its_own_readings(self):
        for model, profile in catalog.PROFILES.items():
            self.assertEqual([k for k, v in profile.items() if not wire.valid_spec(v)], [])
            self.assertLessEqual(set(catalog.PINNED.get(model, ())), set(profile))


class WasherDryerReadingsTest(unittest.TestCase):
    def test_drying_needs_both_bytes(self):
        seen = {(0, 0): 0, (32, 1): 1, (36, 2): 2, (40, 3): 3, (6, 4): 30, (8, 4): 40, (12, 4): 60,
                (18, 4): 90, (24, 4): 120, (36, 4): 180, (48, 4): 240}
        for pair, want in seen.items():
            self.assertEqual(read("dry_time", frame(dry=pair)), want, pair)

    def test_a_drying_level_survives_the_machines_own_correction(self):
        self.assertEqual(read("dry_time", frame(state=72, dry=(30, 2))), 2)  # 180 cut to 150 minutes

    def test_program_steps(self):
        steps = ((35, "idle"), (43, "idle"), (3, "idle"), (65, "weighing"), (67, "washing"), (68, "rinsing"),
                 (71, "spinning"), (72, "drying"), (74, "finished"), (75, "waiting"))
        for raw, name in steps:
            self.assertEqual(read("phase", frame(state=raw)), name, raw)

    def test_options_that_share_a_byte(self):
        for options, on in ((0, set()), (1, {"Time_Save"}), (16, {"Prewash"}), (128, {"Steam"}),
                            (145, {"Time_Save", "Prewash", "Steam"})):
            got = {p for p in ("Time_Save", "Prewash", "Steam") if read(p, frame(options=options))}
            self.assertEqual(got, on, options)

    def test_program_index(self):
        for raw, program in ((7, 7), (22, 22), (25, 41), (26, 42)):
            self.assertEqual(read("Selected_program_ID", frame(program=raw)), program)

    def test_energy_past_one_kwh(self):
        self.assertEqual(read("cycle_energy", frame(b63=0, b64=99)), 0.99)
        self.assertEqual(read("cycle_energy", frame(b63=1, b64=1)), 1.01)

    def test_state_flags(self):
        for names, raws in (("ready", (34, 35, 36, 39, 43)), ("running", (65, 67, 68, 71, 72, 74)), ("stopped", (3,))):
            for raw in raws:
                self.assertEqual(read("machine_status", frame(state=raw)), names, raw)


class WasherDryerPickOffsetsTest(unittest.TestCase):
    def test_pinned_readings_win_over_a_calibration(self):
        profile = catalog.PROFILES[MODEL]
        with tempfile.TemporaryDirectory() as tmp:
            path = os.path.join(tmp, "status_offsets.json")
            self.assertEqual(app.pick_offsets(path, MODEL), profile)
            self.assertIn("phase", catalog.UNCALIBRATED)
            found = {"temperature": 7, "Time_Save": 22, "minutes_left": 29,
                     "machine_status": {"at": 16, "map": {"3": "stopped", "35": "ready", "67": "running"}}}
            with open(path, "w") as fh:
                json.dump({"offsets": found, "candidates": {"minutes_left": [29, 31, 33]}}, fh)
            got = app.pick_offsets(path, MODEL)
            self.assertEqual(got["temperature"], 7)
            self.assertEqual(got["phase"], profile["phase"])
            for field in catalog.PINNED[MODEL]:
                self.assertEqual(got[field], profile[field], field)
            self.assertIsNotNone(app.open_learner(path, tmp, {}))
            self.assertIsNone(app.open_learner(path, tmp, got, catalog.PINNED[MODEL]))  # nothing to settle


class WasherDryerBridgeTest(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.client, self.now = StubClient(), 1_000_000.0
        self.gw = StubGateway(fakes.FakeSession(LABELS).session())
        self.bridge = bridgelib.Bridge(self.client, asyncio.get_running_loop(), self.gw, model=MODEL,
                                       offsets=dict(catalog.PROFILES[MODEL]), clock=lambda: self.now)

    def state(self, values):
        self.bridge.on_status(values)
        return self.client.last("hisense_local/state")

    def events(self):
        return [t for t, _, _ in self.client.published if t == "hisense_local/event/cycle_done"]

    def test_discovery_offers_the_models_own_settings(self):
        (_, payload), = self.bridge.discovery()
        self.assertEqual(payload["dev"]["mdl"], MODEL)
        cmps = payload["cmps"]
        self.assertEqual(cmps["program"]["options"], ["Cotton", "Power 49'"])
        self.assertEqual(cmps["delay_end"]["options"], ["Off", "3 h"])
        self.assertEqual(cmps["dry"]["options"], ["Off", "Cupboard dry", "180 min"])
        self.assertEqual((cmps["extra_rinses"]["p"], cmps["extra_rinse"]["p"]), ("select", "switch"))
        self.assertNotIn("delay", cmps)

    async def test_a_setting_is_sent_by_name(self):
        await self.bridge.command("dry_time", "Cupboard dry")
        await self.bridge.command("Selected_program_ID", "Power 49'")
        self.assertEqual(self.gw.sent, ["dry_time=2", "Selected_program_ID=41"])

    async def test_state_names(self):
        state = self.state(frame(program=25, end=3, dry=(36, 4), rinses=1, minutes=(1, 63)))
        self.assertEqual(state["Selected_program_ID"], "Power 49'")
        self.assertEqual((state["DelayEndTime"], state["dry_time"], state["ExtraRinseNum"]), ("3 h", "180 min", "+1"))
        self.assertEqual((state["minutes_left"], state["machine_status"]), (319, "ready"))

    async def test_phase_sensor(self):
        (_, payload), = self.bridge.discovery()
        self.assertEqual((payload["cmps"]["phase"]["p"], payload["cmps"]["phase"]["name"]), ("sensor", "Phase"))
        self.assertEqual(self.state(frame(state=72, dry=(30, 2)))["phase"], "drying")
        self.assertEqual(self.client.last("hisense_local/state")["dry_time"], "Cupboard dry")
        self.assertIsNone(self.state(frame(state=0x4F))["phase"])  # a step nobody has named
        self.state(frame(state=74, minutes=(0, 0)))
        self.bridge.no_ack_at, self.now = self.now, self.now + bridgelib.ASLEEP_AFTER
        state = self.bridge.state()
        self.assertEqual((state["machine_status"], state["phase"]), ("off", "idle"))

    async def test_a_long_wash_and_dry_is_done_once_at_the_end(self):
        self.state(frame(minutes=(1, 1)))
        for left in (257, 256, 255, 254, 1):  # 255 sits in the low byte alone
            self.now += 60
            state = self.state(frame(state=67, dry=(36, 2), minutes=divmod(left, 256)))
            self.assertEqual((state["machine_status"], state["minutes_left"]), ("running", left))
        self.assertEqual(self.events(), [])
        state = self.state(frame(state=74, minutes=(0, 0), b63=1, b64=54, b65=52, b66=12))
        self.assertEqual(state["machine_status"], "done")
        self.assertEqual(len(self.events()), 1)
        last = self.client.last("hisense_local/last_cycle")
        self.assertEqual((last["program"], last["spin"], last["kwh"], last["water_l"]),
                         ("Cotton", "1400 rpm", 1.54, 52.12))


class CalibrationPlanTest(unittest.TestCase):
    def test_steps_through_the_settings_that_were_recorded(self):
        steps = calibrate.plan(LABELS)
        self.assertEqual([s for s in steps if s.startswith(("DelayEnd", "dry_", "ExtraRinseNum"))],
                         ["DelayEndTime=3", "DelayEndTime=0", "dry_time=2", "dry_time=0",
                          "ExtraRinseNum=1", "ExtraRinseNum=0"])
        self.assertNotIn("DelayStartTime=0", steps)


if __name__ == "__main__":
    unittest.main()
