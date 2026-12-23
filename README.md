# No Swipe Card

A wrapper card for [hass-swipe-navigation](https://github.com/zanna-37/hass-swipe-navigation) users. Dragging or pinching inside the wrapped card does not switch dashboard views. This is useful for maps, graphs and other cards you drag around.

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
