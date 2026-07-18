const NAME_STORAGE_KEY = "playerName";

const NameManager = {
  getName() {
    return localStorage.getItem(NAME_STORAGE_KEY) || "Player";
  },

  setName(name) {
    const trimmed = (name || "").trim();
    if (!trimmed) return false;
    localStorage.setItem(NAME_STORAGE_KEY, trimmed);
    this._notify(trimmed);
    return true;
  },

  hasName() {
    return Boolean(localStorage.getItem(NAME_STORAGE_KEY));
  },

  subscribe(handler) {
    this._subscribers.add(handler);
    return () => this._subscribers.delete(handler);
  },

  _subscribers: new Set(),

  _notify(name) {
    this._subscribers.forEach((handler) => {
      try {
        handler(name);
      } catch (e) {
        console.error("Name subscriber error:", e);
      }
    });
  },
};

function renderPlayerName() {
  const name = NameManager.getName();

  const nameEl = document.getElementById("playerName");
  if (nameEl) nameEl.textContent = name;

  const welcomeEl = document.getElementById("charNameDisplay");
  if (welcomeEl) welcomeEl.textContent = `Welcome, ${name}!`;

  const displayEl = document.getElementById("playerNameDisplay");
  if (displayEl) displayEl.textContent = name;

  if (typeof state !== "undefined" && state && state.player) {
    state.player.name = name;
  }

  return name;
}

document.addEventListener("DOMContentLoaded", () => {
  NameManager.subscribe(renderPlayerName);
  renderPlayerName();
});
