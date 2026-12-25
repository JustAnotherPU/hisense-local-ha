# Limits

Everything here comes from one WF5I1045BWQ, except the [WD3S8043BB3](#wd3s8043bb3) section.

## Tested hardware

Two models, one machine each: Hisense WF5I1045BWQ and Hisense WD3S8043BB3. Other models may use the same Wi-Fi module and protocol, but none
has been tried. If you try one, please file a model report (see the README).

## Verified on the machine

These commands were sent and the washer visibly did what was asked:

- All 18 programs on the dial.
- Temperatures: cold, 20, 30, 40, 60 and 90 °C.
- Spin speeds from 0 (no spin) to 1400 rpm.
- Prewash, quicker mode, intensive wash.
- Start, pause, resume and stop.

## Accepted, effect not confirmed

The washer acknowledges these, but no change shows up in the decoded status, so their effect is
unconfirmed:

- Extra rinse, time save, eco.
- Delay start.
- Dose, water level, soil level.
- Child lock, sound.

Dose amounts, water level and soil level are recorded during a capture but get no entity in Home
Assistant.

## Not supported on this model

The washer refuses these options: AquaPreserve, PreSoak, extra_soft, WarmWaterWashing and
WindDrying. They are not recorded and get no entity.

Other option names in the add-on's catalog (steam, anti-crease and so on) appear in Home Assistant
only when a capture recorded them with both on and off. The lists above are all that was checked.

## Status readings

The status frame carries the machine's settings and state, but where each value sits differs from
model to model. The positions for the WF5I1045BWQ and the WD3S8043BB3 are built in and used when `model` is set.
On any other model a calibration finds them and writes `/data/status_offsets.json`. Until then,
controls show the last acknowledged command and the status sensors (time left, state) do not
appear.

The calibration copes with two quirks seen on the test machine:

- Program ids above 20 are stored as a dial position, not as the id. The calibration learns that
  mapping.
- The washer keeps or clamps some values: temperature 1 is accepted but changes nothing, and 90 °C
  on a program that stops at 60 °C reads back as a lower level. Those steps do not break the match.

The time-left byte starts out provisional. Before any cycle has run, the program duration shows up
in several places, and the calibration takes the first one. During the next wash the add-on watches
those copies. Once they have dropped by one minute together twice while the washer reports that it
is running, it keeps the first copy and saves it. The State sensor comes from the candidate bytes
the test cycle left. A candidate that stops reading "running" during the wash is dropped. If more
than one is left with a minute to go, the add-on keeps the one that names the most states.

## WD3S8043BB3

A washer-dryer, firmware S1882.6.03.11.SE. Checked on one machine:

- The capture ran with the driver script against the real cloud: every program, temperature, spin
  speed, delayed end, drying and extra rinse value got a frame. The cloud refused Stop on the first
  try; sent again on its own, it was recorded.
- These settings read back from the status: all 16 programs, temperature, spin, delay end, drying,
  extra rinses, steam, prewash and time save.
- A Drum clean cycle was followed to its end: State went from running to done, with the time left
  at 0.
- Phase read weighing, washing, rinsing, spinning and drying during a cotton wash and dry. The other
  steps are named after connectlife-ha's list for this series and have not been seen.

Differences and gaps:

- The time left has 16 bits, as a wash and dry runs for more than 255 minutes.
- Accepted, but with no change in the status: anti-crease, child lock, cold wash, dose aid, drum
  light, eco, gentle dry, half load, intensive wash, quicker, quiet, stain removal, UV light.
- The machine weighs the laundry for about a minute, but no status byte holds the weight.
- It has a delayed end instead of a delayed start. The start gate does not work out when the
  machine would begin: with a delayed end set, quiet hours look at the moment Start is sent.
- Extra rinse (switch) and Extra rinses (select) share one status byte, so learn mode leaves
  commands for them unnamed.
- After power-on it first asks a vendor address for its gateway over HTTPS. The add-on does not
  answer that, so the log shows `no login` lines for about three minutes before the washer logs in.
- Remote control has to be turned on at the machine before it takes commands. The status arrives
  either way.

## Firmware

Once the cloud is cut off, the washer gets no firmware updates. An update could change the login or
the command format and end local control, so keep the washer off the internet.

## Other

- Only recorded values can be sent. A value that was never captured does not appear in Home
  Assistant.
- The washer's clock comes from the recorded login, so it shows the capture date. Relative delay
  start is not affected; anything based on the time of day may be.
- Capture mode has only run against a stand-in cloud in the tests. The session on the tested
  washer was recorded with an earlier tool and imported. A first real capture may hit something the
  tests did not cover. When the add-on sees a cloud frame it does not expect, it drops the link.
  See the [capture guide](capture-guide.md).
- The washer switches itself off after some idle minutes, and only its power button brings it
  back. Home Assistant cannot start a wash while it is off.
- Once a cycle has finished, the washer acknowledges new program and start commands but ignores
  them. Open the door or switch it off and on before the next remote start. Stop, pause and resume
  do not clear the end screen, and Stop on the end screen switches the washer off.
- Learn mode cannot name pause and resume: on the tested washer they change no status byte. It names
  Start and Stop only from the State reading, so a Stop that switches the washer off, with no status
  after it, stays unnamed. Neither naming rule has run on the washer yet; both rest on the statuses
  recorded during the calibration cycle.
