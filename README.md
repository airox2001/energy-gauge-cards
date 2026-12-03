# Energy Gauge Cards

Animated energy gauges for Home Assistant — grid consumption, solar production, inverter/battery and classic dial styles.

## Cards

| Card | Use |
|---|---|
| `custom:grid-gauge-card` | Grid consumption (factory style, default max 6000 W) |
| `custom:solar-gauge-card` | Solar production (solar park style, default max 5000 W) |
| `custom:washer-gauge-card` | Washing machine: drum spins (faster when spinning), water and bubbles, heater glows when heating; display shows OFF / WASH / SPIN / HEAT |
| `custom:dishwasher-gauge-card` | Dishwasher: rotating spray arms and water jets, heater and steam when heating; display shows OFF / WASH / HEAT |
| `custom:inverter-gauge-card` | Inverter load with battery (inverter style, default max 6000 W; add `pv` and `soc`) |
| `custom:energy-gauge-card` | Generic gauge, pick any `style` below |

```yaml
type: custom:grid-gauge-card
entity: sensor.grid_power
```

```yaml
type: custom:solar-gauge-card
entity: sensor.pv_power
```

```yaml
type: custom:washer-gauge-card
entity: sensor.washing_machine_power
phase: sensor.washer_job_state        # optional
end: sensor.washer_completion_time    # optional
```

```yaml
type: custom:dishwasher-gauge-card
entity: sensor.dishwasher_power
```

```yaml
type: custom:inverter-gauge-card
entity: sensor.inverter_load_power
pv: sensor.pv_power
soc: sensor.battery_soc
```

## Styles (energy-gauge-card)

| `style` | Description |
|---|---|
| `factory` | Factory + power pylon + house with animated smoke and power flow — ideal for **grid consumption** |
| `solar` | Solar park: the sun grows and clouds fade as production rises; red/yellow/green ring — ideal for **solar production** |
| `inverter` | Panels → battery (shows SoC) → inverter → house — ideal for **inverter / battery consumption** |
| `washer` | Washing machine (see washer-gauge-card) |
| `dishwasher` | Dishwasher (see dishwasher-gauge-card) |
| `industrial` | Brass industrial pressure gauge with bolts and yellow/red zones (`invert: true` puts the red zone at the low end) |
| `sport` | Racing tachometer with redline |
| `glass` | Glass dial with chrome bezel (default) |
| `futuristic` | Neon sci‑fi ring with rotating HUD |
| `wave` | Liquid wave level |

## Installation

**HACS (custom repository):** HACS → ⋮ → Custom repositories → add `https://github.com/airox2001/energy-gauge-cards`, category **Dashboard**, then install *Energy Gauge Cards*.

**Manual:** copy `energy-gauge-card.js` into `/config/www/` and add the resource `/local/energy-gauge-card.js` (type: JavaScript module) in Settings → Dashboards → Resources.

## Options

| Option | Default | Description |
|---|---|---|
| `entity` | required | Power sensor (W) or any numeric sensor |
| `style` | `glass` | One of the styles above |
| `min` / `max` | `0` / `3000` | Scale range |
| `name` | friendly name | Label under the gauge |
| `unit` | entity unit | Unit override |
| `pv` | — | `inverter` style: PV power sensor (sun and panels light up above 10 W) |
| `soc` | — | `inverter` style: battery state‑of‑charge sensor (%) |
| `invert` | `false` | `industrial` style: red zone at the low end (e.g. battery %) |
| `height` | `130` | Gauge height in px |
| `off_threshold` | `5` | `washer` / `dishwasher`: below this power (W) the appliance is OFF |
| `heat_threshold` | `1200` | `washer` / `dishwasher`: above this power (W) the phase is HEAT |
| `spin_threshold` | `250` | `washer`: between this and `heat_threshold` the phase is SPIN |
| `phase` | — | `washer` / `dishwasher`: optional job-state sensor (e.g. SmartThings `sensor.*_washer_job_state`); the display then shows the real phase (WEIGH, WASH, RINSE, SPIN, DRY, END…) |
| `end` | — | `washer` / `dishwasher`: optional completion-time sensor; shows the remaining time next to the power |
| `show_style` | `false` | Show the style name under the label |

Tapping the card opens the entity's more‑info dialog.

## Examples

```yaml
type: custom:energy-gauge-card
entity: sensor.grid_power
name: Grid
style: factory
max: 6000
```

```yaml
type: custom:energy-gauge-card
entity: sensor.pv_power
name: Solar production
style: solar
max: 5000
```

```yaml
type: custom:energy-gauge-card
entity: sensor.inverter_load_power
name: Inverter load
style: inverter
pv: sensor.pv_power
soc: sensor.battery_soc
max: 6000
```

```yaml
type: custom:energy-gauge-card
entity: sensor.battery_soc
name: Battery
style: industrial
min: 0
max: 100
invert: true
```

## License

MIT
