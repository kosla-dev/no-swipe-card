// No Swipe Card: shows another card inside an area that hass-swipe-navigation
// ignores (its exception list includes ".swiper"), so dragging or pinching
// inside the card does not switch dashboard views.
class NoSwipeCard extends HTMLElement {
  setConfig(config) {
    if (!config || !config.card) throw new Error("Define the card to show in 'card'");
    this._config = config;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `<style>:host{display:block;height:100%}.box{height:100%}</style><div class="box"></div>`;
    this._build();
  }

  async _build() {
    const helpers = await window.loadCardHelpers();
    const el = helpers.createCardElement(this._config.card);
    el.addEventListener("ll-rebuild", (ev) => { ev.stopPropagation(); this._build(); });
    if (this._hass) el.hass = this._hass;
    this._card = el;
    const box = this.shadowRoot.querySelector(".box");
    box.innerHTML = "";
    box.appendChild(el);
    this._watch(el, box);
  }

  // mode "auto" (default): block page swipes only while the inner card is zoomed in. A card that keeps its zoom
  // in `_view` (null = whole map, as the NetOrbit card does) is followed; any other card always blocks them.
  // mode "always": always block them.
  _sync() {
    const card = this._card, box = this.shadowRoot.querySelector(".box");
    if (!card || !box) return;
    const auto = (this._config.mode || "auto") === "auto" && "_view" in card;
    box.classList.toggle("swiper", auto ? card._view != null : true);
  }

  _watch(el, box) {
    if (this._observer) this._observer.disconnect();
    this._observer = new MutationObserver(() => this._sync());
    let tries = 0;
    const attach = () => {
      const root = el.shadowRoot;
      if (root) this._observer.observe(root, { attributes: true, subtree: true, attributeFilter: ["viewBox"] });
      else if (tries++ < 50) setTimeout(attach, 200);
    };
    attach();
    if (!box._zmcBound) {
      box._zmcBound = true;
      for (const t of ["pointerup", "pointercancel", "click", "wheel"]) box.addEventListener(t, () => setTimeout(() => this._sync(), 60), { passive: true });
    }
    this._sync();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._card) this._card.hass = hass;
  }

  getCardSize() {
    return this._card && this._card.getCardSize ? this._card.getCardSize() : 12;
  }
}

if (!customElements.get("no-swipe-card")) customElements.define("no-swipe-card", NoSwipeCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "no-swipe-card")) {
  window.customCards.push({ type: "no-swipe-card", name: "No Swipe Card", description: "Shows a card where swiping does not change the dashboard view" });
}
