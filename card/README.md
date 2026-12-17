# hisense-glass-card

A Lovelace card for a Hisense washer run by the hisense-local add-on. It shows the machine, its state and time left, the program dial, temperature, spin, options, delay start, the drum clean reminder and a history of finished cycles with weekly kWh, in French or English. It is a plain web component and needs no build step.

The layout follows the space it gets: desktop, tablet, phone (portrait and landscape) and the iPhone Duo folded or open.

## Install

1. Copy the contents of this `card/` folder to `/config/www/hisense-glass/`, so that `hisense-glass-card.js`, `washer.jpg` and `prog/` sit side by side. The card loads the pictures from the folder it was loaded from.
2. Settings > Dashboards > Resources > Add resource: URL `/local/hisense-glass/hisense-glass-card.js?v=0.1.20`, type JavaScript module. Change `?v=` when you update the file, so browsers fetch the new one.
3. Add the card with `type: custom:hisense-glass-card`. It is made to fill the screen, so a panel view with this card alone works best.

When it has loaded, the browser console shows `HISENSE-GLASS-CARD 0.1.20`.

## Config

Every key is optional. See `config.example.yaml`.

| Key | Default | Meaning |
| --- | --- | --- |
| `language` | `fr` | `fr` or `en` |
| `model` | `Hisense WF5I1045BWQ` | Text shown above the state |
| `drum_clean_every` | `30` | Same value as the add-on's `drum_clean_every` option, used for "in N cycles" |
| `entities` | | Override any entity id, for example `{plug: switch.my_plug}` |
| `height` | | CSS height of the card. Without it the card fills the visible screen |
| `cycles_url` | | URL of a JSON cycle store, either a list or `{cycles: [...]}`, each cycle with `end` (Unix seconds), `minutes`, `kwh`, `water_l`, `program`, `temperature`, `spin`. A path starting with `/` is fetched with your Home Assistant login. It gives a longer history than the recorder. If it cannot be read, the card falls back to the recorder |

## Entities

The defaults below are the ids the add-on creates when its device keeps the name "Washer". If you renamed the device or an entity, set the new id under `entities`.

From the add-on:

| Key | Default entity |
| --- | --- |
| `state` | `sensor.washer_state` |
| `time_left` | `sensor.washer_time_left` |
| `energy`, `water` | `sensor.washer_cycle_energy`, `sensor.washer_cycle_water` |
| `program`, `temperature`, `spin`, `delay` | `select.washer_program`, `select.washer_temperature`, `select.washer_spin`, `select.washer_delay_start` |
| `start`, `pause`, `resume`, `stop` | `button.washer_start`, `button.washer_pause`, `button.washer_resume`, `button.washer_stop` |
| `child_lock`, `drum_light` | `switch.washer_child_lock`, `switch.washer_drum_light` |
| `opt_<name>` | `switch.washer_<name>` for steam, prewash, extra_rinse, anti_crease, dose_aid, stain_removal, intensive_wash, quiet, half_load, cold_wash, eco_mode, quicker, time_save, gentle_dry, uv_light. Only the options that exist are shown |
| `drum_count`, `drum_due` | `sensor.washer_cycles_since_drum_clean`, `binary_sensor.washer_drum_clean_due` |
| `last_cycle`, `cycle_done`, `mode` | `sensor.washer_last_cycle`, `event.washer_cycle_done`, `sensor.washer_mode` |

Not from the add-on, all optional:

- `plug` and `power`: a smart plug in front of the washer and its power sensor. The defaults (`switch.hisense_wash_machine`, `sensor.hisense_wash_machine_power`) will not match your setup, so set your own or leave them out. With a plug, the card can tell "switched off at the plug" from "asleep".
- `quiet_hours` (a state such as `22:00-07:00`) and `start_block` (`on` means starts are blocked). No default: set them to show the matching pill.
- Best price: `best_plan` (`sensor.washer_best_price_plan`, with `start`, `end`, `price` and `price_now` attributes), `best_armed` (`input_boolean.washer_best_armed`), `best_start` (`input_datetime.washer_best_start`), `best_arm` and `best_cancel` (`script.washer_best_price_arm`, `script.washer_best_price_cancel`). None of these come with the add-on. Without the plan sensor the button shows "Soon" and does nothing. The card only calls the two scripts; starting the washer at the planned time is up to your own automation.

Start and Stop ask for confirmation before they are sent.

## History

Without `cycles_url`, the cycle list and the weekly bars come from the recorder's history of `sensor.washer_last_cycle`, one cycle per end time. The recorder keeps about 10 days by default, so older cycles drop out.


## Pictures

`washer.jpg` is a product photo of the washer, and the pictures in `prog/` are the washer's own screen artwork. They belong to their owners, not to this project, and the MIT licence does not cover them.
