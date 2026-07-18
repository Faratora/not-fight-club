function initBattleElements() {
  const enemyNameEl = document.getElementById("enemyName");
  const playerNameEl = document.getElementById("playerName");
  const enemyAvatarEl = document.getElementById("enemyAvatar");
  const attackZonesEl = document.getElementById("attackZones");
  const defendZonesEl = document.getElementById("defenseZones");
  const attackBtn = document.getElementById("attackBtn");
  const playerFillEl = document.getElementById("playerHealthFill");
  const enemyFillEl = document.getElementById("enemyHealthFill");
  const playerTextEl = document.getElementById("playerHealthText");
  const enemyTextEl = document.getElementById("enemyHealthText");
  const logEl = document.getElementById("battleLog");

  document.addEventListener("DOMContentLoaded", () => {
    Stats.render();
  });

  function getNextEnemy() {
    if (enemyQueue.length === 0) {
      enemyQueue = shuffle([...ENEMIES]);
    }
    return enemyQueue.shift();
  }

  // Запускаем новый бой
  function initBattle(fromSaved = false) {
    // Имя игрока берём из единого менеджера
    state.player.name = NameManager.getName();

    if (!fromSaved) {
      attackZonesEl.innerHTML = "";
      defendZonesEl.innerHTML = "";
      state.log = [];
      logEl.innerHTML = "";
    }

    // Выбор врага
    if (!fromSaved) {
      state.enemy = JSON.parse(JSON.stringify(getNextEnemy()));
      state.enemy.HP = state.enemy.maxHP;
    }

    // Отображаем на UI
    enemyNameEl.textContent = state.enemy.name;
    enemyAvatarEl.src = state.enemy.avatar;
    enemyAvatarEl.alt = `Avatar of ${state.enemy.name}`;
    playerNameEl.textContent = state.player.name;

    // Рисуем зоны
    if (!fromSaved) {
      ZONES.forEach((zone) => {
        const btnA = document.createElement("button");
        btnA.textContent = zone;
        btnA.dataset.zone = zone;
        btnA.addEventListener("click", onSelectAttack);
        attackZonesEl.appendChild(btnA);

        const btnD = document.createElement("button");
        btnD.textContent = zone;
        btnD.dataset.zone = zone;
        btnD.addEventListener("click", onSelectDefend);
        defendZonesEl.appendChild(btnD);
      });

      playerAttack = null;
      playerDefend.clear();
    } else {
      // Восстанавливаем выбор зон из сохранённого состояния
      attackZonesEl.querySelectorAll("button").forEach((btn) => {
        if (btn.dataset.zone === playerAttack) {
          btn.classList.add("selected");
        }
      });

      defendZonesEl.querySelectorAll("button").forEach((btn) => {
        if (playerDefend.has(btn.dataset.zone)) {
          btn.classList.add("selected");
        }
      });
    }

    checkReady();
    updateUI(playerFillEl, enemyFillEl, playerTextEl, enemyTextEl);

    // Восстанавливаем лог
    if (fromSaved && state.log.length > 0) {
      renderLog(logEl);
    }
  }

  function onSelectAttack(e) {
    attackZonesEl
      .querySelectorAll("button")
      .forEach((b) => b.classList.remove("selected"));
    e.target.classList.add("selected");
    playerAttack = e.target.dataset.zone;
    checkReady();
  }

  function onSelectDefend(e) {
    const zone = e.target.dataset.zone;
    if (playerDefend.has(zone)) {
      playerDefend.delete(zone);
      e.target.classList.remove("selected");
    } else if (playerDefend.size < state.player.defendPts) {
      playerDefend.add(zone);
      e.target.classList.add("selected");
    }
    checkReady();
  }

  function checkReady() {
    attackBtn.disabled = !(
      playerAttack && playerDefend.size === state.player.defendPts
    );
  }

  attackBtn.addEventListener("click", () => {
    if (state.player.HP <= 0 || state.enemy.HP <= 0) return;

    const enemyAttack = randZones(state.enemy.attackPts);
    const enemyDefend = randZones(state.enemy.defendPts);
    const pDefArr = Array.from(playerDefend);

    handleStrike({
      attacker: state.player,
      defender: state.enemy,
      attackZone: playerAttack,
      defendZones: enemyDefend,
      logPrefix: state.player.name, 
      cssHit: "hit",
      cssBlock: "block",
      cssCrit: "crit",
    });

    enemyAttack.forEach((zone) => {
      handleStrike({
        attacker: state.enemy,
        defender: state.player,
        attackZone: zone,
        defendZones: pDefArr,
        logPrefix: state.enemy.name,
        cssHit: "hit",
        cssBlock: "block",
        cssCrit: "crit",
      });
    });

    playerAttack = null;
    playerDefend.clear();
    attackZonesEl
      .querySelectorAll("button")
      .forEach((b) => b.classList.remove("selected"));
    defendZonesEl
      .querySelectorAll("button")
      .forEach((b) => b.classList.remove("selected"));
    checkReady();

    updateUI(playerFillEl, enemyFillEl, playerTextEl, enemyTextEl);
    renderLog(logEl);

    // Сохраняем состояние после хода
    saveBattleState();

    if (state.player.HP <= 0 || state.enemy.HP <= 0) {
      attackBtn.disabled = true;

      if (state.player.HP > 0) {
        state.log.push("🏆 You win!");
        Stats.update("win"); // +1 победа
      } else {
        state.log.push("💀 You lose...");
        Stats.update("loss"); // +1 поражение
      }
      renderLog(logEl);
      Stats.render();

      clearBattleState();
    }
  });

  const savedState = loadBattleState();

  if (savedState) {
    initBattle(true);
    console.log("Battle state restored from save");
  } else {
    initBattle(false);
  }
}
