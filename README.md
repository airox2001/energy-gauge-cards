# Energy Gauge Cards

![Grid, solar, inverter and battery gauges](images/energy-gauges.png)

![Glass, sport, futuristic and wave styles](images/gauge-styles.png)

Animated energy gauges for Home Assistant — grid consumption, solar production, inverter/battery and classic dial styles.

## Cards

| Card | Use |
|---|---|
| `custom:egc-grid-gauge-card` | Grid consumption (factory style, default max 6000 W) |
| `custom:egc-solar-gauge-card` | Solar production (solar park style, default max 5000 W) |
| `custom:egc-inverter-gauge-card` | Inverter load with battery (inverter style, default max 6000 W; add `pv` and `soc`) |
| `custom:energy-gauge-card` | Generic gauge, pick any `style` below |

> **Card names changed in 2.0.0.** The dedicated cards now use the `egc-` prefix
> (`egc-grid-gauge-card`, `egc-solar-gauge-card`, `egc-inverter-gauge-card`) so they never clash
> with other cards in the catalog.
>
> **`custom:solar-gauge-card` no longer works from 2.0.0:** that name belongs to another card in the
> catalog, so this card does not register it any more. Change it to `custom:egc-solar-gauge-card`
> in your dashboards.
>
> The other old names (`grid-gauge-card`, `inverter-gauge-card`) still work if no other installed
> card uses them, but switching to the `egc-` names is recommended.
> `energy-gauge-card` keeps its name; `egc-energy-gauge-card` is an equivalent alias you can use
> if another card ever takes `energy-gauge-card`.

```yaml
type: custom:egc-grid-gauge-card
entity: sensor.grid_power
```

```yaml
type: custom:egc-solar-gauge-card
entity: sensor.pv_power
```

```yaml
type: custom:egc-inverter-gauge-card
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
| `industrial` | Brass industrial pressure gauge with bolts and yellow/red zones (`invert: true` puts the red zone at the low end) |
| `sport` | Racing tachometer with redline |
| `glass` | Glass dial with chrome bezel (default) |
| `futuristic` | Neon sci‑fi ring with rotating HUD |
| `wave` | Liquid wave level |

## Installation

**HACS (recommended):** Energy Gauge Cards is in the default HACS catalog.
Open HACS → search for **Energy Gauge Cards** → **Download** → refresh the browser.
On Home Assistant 2026.11 and newer HACS is built in: you find it under **Settings → Marketplace**.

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
| `show_style` | `false` | Show the style name under the label |

Tapping the card opens the entity's more‑info dialog.

If the `entity` does not exist (a typo, a renamed sensor), the card says **Entity not found: `<id>`**
(**Entità non trovata: `<id>`** when Home Assistant is in Italian) and recovers by itself when the entity appears.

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
