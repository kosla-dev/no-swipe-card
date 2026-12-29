# No Swipe Card

A wrapper card for [hass-swipe-navigation](https://github.com/zanna-37/hass-swipe-navigation) users. Dragging or pinching inside the wrapped card does not switch dashboard views. This is useful for maps, graphs and other cards you drag around.

![No Swipe Card around a Zigbee map: at full view a sideways swipe changes the dashboard view, zoomed in it pans the map](docs/screenshot.png)

*No Swipe Card wrapped around [Zigbee Mesh Card](https://github.com/kosla-dev/zigbee-mesh-card), with demo data.*

<!-- ha-marketplace:exclude-start -->
## Installation

### Marketplace (Home Assistant 2026.11 and later)

1. Open **Settings → Marketplace** and search for **No Swipe Card**.
2. Select **Install**, then reload the browser.

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=kosla-dev&repository=no-swipe-card&category=plugin)

### HACS (Home Assistant 2026.10 and older)

1. Open HACS and search for **No Swipe Card**.
2. Select **Download**, then reload the browser.

### Manual

1. Copy `no-swipe-card.js` from the latest release to `/config/www/`.
2. Go to **Settings → Dashboards → ⋮ → Resources** and add `/local/no-swipe-card.js` as a JavaScript module.
<!-- ha-marketplace:exclude-end -->

## Usage

```yaml
type: custom:no-swipe-card
mode: auto        # or: always
card:
  type: custom:any-card
```

- `mode: always` blocks view swipes everywhere on the card.
- `mode: auto` is the default. It follows cards that keep their zoom in a `_view` property, as some map cards do: swipes change the view when the card shows its whole map, and pan the card when it is zoomed in. Cards without `_view` always block view swipes.

The card works by marking its area with the `swiper` class, which hass-swipe-navigation ignores.

## License

MIT

This card was written with the help of an AI coding assistant (Claude Code).
