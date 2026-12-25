"""Names and value tables. Data only.

Which controls exist is decided by the frames in the active session, not here:
a value without a recorded frame is never offered.
"""

PROGRAMS = {  # Selected_program_ID, the 18 positions of the dial
    9: "Eco 40-60",
    7: "Cotton",
    8: "Synthetics",
    42: "Auto",
    57: "Full load",
    52: "Power 30'",
    11: "Quick 15'",
    4: "Refresh",
    16: "Baby care",
    15: "Allergy care",
    56: "Pet hair",
    44: "Bedding",
    19: "Duvet",
    10: "Wool",
    18: "Sportswear",
    20: "Rinse + spin",
    6: "Drum clean",
    14: "Spin only",
}

# temperature=1 is accepted by the washer but changes nothing: left out on purpose.
TEMPERATURES = {
    0: "Cold",
    2: "20 °C",
    3: "30 °C",
    4: "40 °C",
    6: "60 °C",
    9: "90 °C",
}

SPINS = {v: f"{v * 100} rpm" for v in range(4, 15, 2)}
SPINS[0] = "No spin"

DELAYS = {h: f"{h} h" for h in range(1, 25)}
DELAYS[0] = "None"

SELECTS = {  # property -> (entity key, value names)
    "Selected_program_ID": ("program", PROGRAMS),
    "temperature": ("temperature", TEMPERATURES),
    "Spin_speed_rpm": ("spin", SPINS),
    "DelayStartTime": ("delay", DELAYS),
}

# The WD3S8043BB3 washer-dryer, 16 dial positions. Names from connectlife-ha's mapping of the
# WD3S9043BB3 (025-1wj090913v0f), the 9 kg model of the same series; every id was accepted.
WD3S_PROGRAMS = {
    9: "Eco 40-60",
    7: "Cotton",
    8: "Synthetics",
    42: "Auto",
    41: "Power 49'",
    11: "Quick 15'",
    4: "Refresh",
    5: "Allergy care",
    16: "Baby care",
    10: "Wool",
    20: "Rinse + spin",
    14: "Spin only",
    6: "Drum clean",
    1: "Cotton dry",
    2: "Synthetics dry",
    22: "Wash & dry 60'",
}
WD3S_SPINS = {v: SPINS[v] for v in (6, 8, 10, 12, 14, 0)}
# "Off", not "None": Home Assistant reads a select option called None as "no value"
WD3S_DELAY_ENDS = {**DELAYS, 0: "Off"}
DRY_TIMES = {  # 1 to 3 are dryness levels, larger values are minutes
    1: "Iron dry",
    2: "Cupboard dry",
    3: "Extra dry",
    30: "30 min",
    60: "60 min",
    90: "90 min",
    120: "120 min",
    180: "180 min",
    240: "240 min",
    0: "Off",
}
EXTRA_RINSES = {1: "+1", 2: "+2", 3: "+3", 0: "Off"}

# Models whose selects differ from SELECTS above.
MODEL_SELECTS = {
    "WD3S8043BB3": {
        "Selected_program_ID": ("program", WD3S_PROGRAMS),
        "temperature": ("temperature", TEMPERATURES),
        "Spin_speed_rpm": ("spin", WD3S_SPINS),
        "DelayEndTime": ("delay_end", WD3S_DELAY_ENDS),  # a delayed end instead of a delayed start
        "dry_time": ("dry", DRY_TIMES),
        "ExtraRinseNum": ("extra_rinses", EXTRA_RINSES),  # not extra_rinse: the Extra_Rinse switch has that key
    },
}


def selects_for(model):
    """The selects of a model; one without its own table gets the WF5I1045BWQ's."""
    return MODEL_SELECTS.get(model, SELECTS)


BUTTONS = {  # entity key -> (property, value)
    "start": ("Actions", 2),
    "pause": ("Remote_hold", 1),
    "resume": ("Remote_hold", 0),
    "stop": ("Actions", 1),
}

SWITCH_NAMES = {  # any other property recorded with both 0 and 1 becomes a switch
    "ColdWash": "Cold wash",
    "Extra_Rinse": "Extra rinse",
    "EcoMode": "Eco mode",
    "Steam": "Steam",
    "Prewash": "Prewash",
    "IntensiveWash": "Intensive wash",
    "AntiCrease": "Anti-crease",
    "Gentle_Dry": "Gentle dry",
    "QuickerMode": "Quicker",
    "Quiet_model": "Quiet",
    "Half_Load": "Half load",
    "Stain_removal": "Stain removal",
    "Time_Save": "Time save",
    "DoseAid": "Dose aid",
    "UV_Light": "UV light",
    "Child_lock": "Child lock",
    "DownLight": "Drum light",
}

# Recorded but not exposed in v1: dose amounts, water level, soil level, spin_time.
NOT_EXPOSED = {"Dose_Detergent_amount", "Dose_Softener_amount", "WaterLevel", "Soil_Lever", "spin_time"}

ENTITY_NAMES = {
    "program": "Program",
    "temperature": "Temperature",
    "spin": "Spin",
    "delay": "Delay start",
    "delay_end": "Delay end",
    "dry": "Drying",
    "extra_rinses": "Extra rinses",
    "start": "Start",
    "pause": "Pause",
    "resume": "Resume",
    "stop": "Stop",
    "last_result": "Last command",
    "frames": "Recorded frames",
    "session": "Session",
    "mode": "Mode",
    "cycle_done": "Cycle done",
    "last_cycle": "Last cycle",
    "cycles_since_drum_clean": "Cycles since drum clean",
    "drum_clean_due": "Drum clean due",
}

# Sensors read from the status block. Offsets are filled by calibration
# (selfcheck --calibrate writes /data/status_offsets.json); none is assumed here.
SENSOR_NAMES = {  # field -> (name, unit)
    "minutes_left": ("Time left", "min"),
    "machine_status": ("State", None),
    "phase": ("Phase", None),
    "door": ("Door", None),
    "error_code": ("Error code", None),
    "cycle_energy": ("Cycle energy", "kWh"),
    "cycle_water": ("Cycle water", "L"),
}
SENSOR_CLASSES = {  # field -> (device class, state class); both start again at 0 with each cycle
    "cycle_energy": ("energy", "total_increasing"),
    "cycle_water": ("water", "total_increasing"),
}
STATUS_OFFSETS = {}
# Read from the profile even after a calibration, which never looks for them.
UNCALIBRATED = ("cycle_energy", "cycle_water", "phase")

# Known durations (minutes) used by calibration to find the minutes-left byte.
KNOWN_DURATIONS = {9: 239, 11: 15, 14: 12, 4: 19, 10: 55}

# Calibration steps: settings only, nothing that starts the drum.
CALIBRATION_PROPS = ["Selected_program_ID", "temperature", "Spin_speed_rpm", "DelayStartTime",
                     "Child_lock", "DownLight"] + [p for p in SWITCH_NAMES if p not in ("Child_lock", "DownLight")]
QUICK_PROGRAM = 11
DEFAULT_PROGRAM = 9


# Program steps as the WD3S series numbers them, named after connectlife-ha's Current_program_phase
# (025-1wj090913v0f). Seen on the WD3S8043BB3: 1, 3, 4, 7, 8 and 10.
PHASES = {
    1: "weighing",
    2: "prewash",
    3: "washing",
    4: "rinsing",
    5: "softening",
    6: "anti-crease",
    7: "spinning",
    8: "drying",
    9: "ventilating",
    10: "finished",
    11: "waiting",  # a delayed end is set and the program has not begun
}

# Status readings already settled on a tested model, used when no calibration has run.
# A calibration file, when present, wins except on the fields in PINNED.
PROFILES = {
    "WF5I1045BWQ": {
        "Selected_program_ID": {"at": 18, "map": {"26": 42, "27": 44, "33": 52, "37": 56, "38": 57}},
        "temperature": 19,
        "Spin_speed_rpm": 20,
        "Child_lock": [22, 8, 8],
        "Prewash": [22, 16, 16],
        "AntiCrease": [22, 64, 64],
        "DownLight": [69, 8, 8],
        "minutes_left": 29,
        # byte 64 starts again at 0 after 0.99 kWh; the whole kWh are in byte 63 on the WD3S8043BB3 (#1)
        "cycle_energy": {"sum": [[63, 1], [64, 0.01]], "needs": 64},
        "cycle_water": {"sum": [[65, 1], [66, 0.01]]},
        # the ready value depends on the program selected. All 18 programs selected in turn on 09/12/2026:
        # 71 Refresh, 111 Rinse + spin, 119 Baby care, 127 the other 15. Calibration only selects a few.
        "machine_status": {"at": 92, "map": {"127": "ready", "71": "ready", "111": "ready", "119": "ready", "64": "running", "74": "stopped"}},
    },
    # Calibrated on 19/12/2026 (firmware S1882.6.03.11.SE), plus what a calibration cannot express.
    "WD3S8043BB3": {
        "Selected_program_ID": {"at": 18, "map": {"25": 41, "26": 42}},
        "temperature": 19,
        "Spin_speed_rpm": 20,
        "DelayEndTime": 23,
        # byte 25 is the mode (0 off, 1 to 3 the levels, 4 timed), byte 24 the planned minutes / 5. With a
        # level the machine corrects byte 24 while it dries (36 to 30 seen), so only the mode counts there.
        # 408 (40 min) is the preset of Refresh and Wash & dry 60'; no recorded value sets it.
        "dry_time": {"sum": [[24, 1], [25, 100]],
                     "map": {"0": 0, **{str(100 * level + i): level for level in (1, 2, 3) for i in range(100)},
                             "406": 30, "408": 40, "412": 60, "418": 90, "424": 120, "436": 180, "448": 240}},
        "ExtraRinseNum": 68,
        "Extra_Rinse": 68,
        "Steam": [22, 128, 128],
        "Prewash": [22, 16, 16],
        "Time_Save": [22, 2, 2],
        "minutes_left": {"word": 28},  # wash and dry runs past 255 minutes
        "cycle_energy": {"sum": [[63, 1], [64, 0.01]]},  # 63 went 0 to 1 as 64 wrapped from 99, in two cycles
        "cycle_water": {"sum": [[65, 1], [66, 0.01]]},
        # 0x20 is idle with a program set, 0x40 running. The low nibble is the program step (PHASES); at
        # rest it holds the step the program will begin with.
        "machine_status": {"at": 16, "map": {**{str(0x20 | i): "ready" for i in range(16)},
                                             **{str(0x40 | i): "running" for i in range(16)},
                                             "3": "stopped"}},
        "phase": {"at": 16, "map": {**{str(i): "idle" for i in range(0x40)},
                                    **{str(0x40 | step): name for step, name in PHASES.items()}}},
    },
}

# Readings where the profile wins over a calibration, which has no way to find their form.
PINNED = {
    "WD3S8043BB3": ("dry_time", "Time_Save", "minutes_left", "machine_status"),
}
