const Stats = (() => {
  const STORAGE_KEYS = {
    wins: 'playerWins',
    losses: 'playerLosses'
  };

  // Получение статистики
  function get() {
    const wins = parseInt(localStorage.getItem(STORAGE_KEYS.wins)) || 0;
    const losses = parseInt(localStorage.getItem(STORAGE_KEYS.losses)) || 0;

    const total = wins + losses;
    const winRate = total > 0 ? ((wins / total) * 100).toFixed(1) : 0;
    const wlRatio = losses > 0 ? (wins / losses).toFixed(2) : wins > 0 ? '∞' : '0';

    return { wins, losses, total, winRate, wlRatio };
  }

  // Сохранение
  function set({ wins, losses }) {
    localStorage.setItem(STORAGE_KEYS.wins, wins);
    localStorage.setItem(STORAGE_KEYS.losses, losses);
  }

  // Обновление после боя
  function update(result) {
    const stats = get();
    if (result === 'win') stats.wins++;
    if (result === 'loss') stats.losses++;
    set(stats);
    return get(); // Возвращаем обновлённую статистику
  }

  // Отрисовка
  function render(config = {}) {
    const {
      winsSelector = '#wins',
      lossesSelector = '#losses',
      winRateSelector = '#winRate',
      wlRatioSelector = '#wlRatio'
    } = config;

    const stats = get();
    if (winsSelector && document.querySelector(winsSelector))
      document.querySelector(winsSelector).textContent = stats.wins;
    if (lossesSelector && document.querySelector(lossesSelector))
      document.querySelector(lossesSelector).textContent = stats.losses;
    if (winRateSelector && document.querySelector(winRateSelector))
      document.querySelector(winRateSelector).textContent = stats.winRate + '%';
    if (wlRatioSelector && document.querySelector(wlRatioSelector))
      document.querySelector(wlRatioSelector).textContent = stats.wlRatio;
  }

  return { get, set, update, render };
})();
document.addEventListener('DOMContentLoaded', () => {
  Stats.render();
});