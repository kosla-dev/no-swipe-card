# No Swipe Card

A wrapper card for [hass-swipe-navigation](https://github.com/zanna-37/hass-swipe-navigation) users. Dragging or pinching inside the wrapped card does not switch dashboard views. This is useful for maps, graphs and other cards you drag around.

![How No Swipe Card works](docs/how-it-works.svg)

<!-- ha-marketplace:exclude-start -->
## Installation

### Marketplace (Home Assistant 2026.11 and later)

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=kosla-dev&repository=no-swipe-card&category=plugin)

1. Click the badge above, or open **Settings → Marketplace → Add from link** and enter `kosla-dev/no-swipe-card`.
2. Open **No Swipe Card** and select **Install**, then reload the browser.

### HACS (Home Assistant 2026.10 and older)

1. HACS → ⋮ → **Custom repositories** → add `https://github.com/kosla-dev/no-swipe-card` with the type **Dashboard**.
2. Install **No Swipe Card** and reload the browser.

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
