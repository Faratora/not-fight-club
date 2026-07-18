document.getElementById('newBattleBtn').addEventListener('click', (event) => {
    event.preventDefault();
    localStorage.removeItem('currentBattleState');
    window.location.href = 'battle.html';
});


document.addEventListener("DOMContentLoaded", () => {
   const nameDisplay = document.getElementById("charNameDisplay");
  if (nameDisplay) {
    const params = new URLSearchParams(window.location.search);
    const nm = params.get("name");
    if (nm) {
      NameManager.setName(decodeURIComponent(nm));
    }
    nameDisplay.textContent = `Welcome, ${NameManager.getName()}!`;
  }

  // Страница битвы battle.html
  if (document.getElementById("attackZones")) {
    initBattleElements();
  }
});
