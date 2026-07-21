function updateUI(playerFillEl, enemyFillEl, playerTextEl, enemyTextEl) {
  const pPct = (state.player.HP / state.player.maxHP) * 100;
  const ePct = (state.enemy.HP / state.enemy.maxHP) * 100;
  playerFillEl.style.width = pPct + "%";
  enemyFillEl.style.width = ePct + "%";
  playerTextEl.textContent = `${state.player.HP} / ${state.player.maxHP}`;
  enemyTextEl.textContent = `${state.enemy.HP} / ${state.enemy.maxHP}`;
}

function renderLog(logContainer) {
  logContainer.innerHTML = state.log
    .map((line) => `<div>${line}</div>`)
    .join("");
  logContainer.scrollTop = logContainer.scrollHeight;
}

function initBattleElements() {
  const enemyNameEl = document.getElementById("enemyName");
  const playerNameEl = document.getElementById("playerName");
  const enemyAvatarEl = document.getElementById("enemyAvatar");
  const battleAvatarEl = document.getElementById("battleAvatar");
  const attackZonesEl = document.getElementById("attackZones");
  const defendZonesEl = document.getElementById("defenseZones");
  const attackBtn = document.getElementById("attackBtn");
  const playerFillEl = document.getElementById("playerHealthFill");
  const enemyFillEl = document.getElementById("enemyHealthFill");
  const playerTextEl = document.getElementById("playerHealthText");
  const enemyTextEl = document.getElementById("enemyHealthText");
  const logEl = document.getElementById("battleLog");

  // Подсчет побед и поражений
  document.addEventListener("DOMContentLoaded", () => {
    Stats.render();
  });

  function initBattle(fromSaved = false) {
    state.player.name = NameManager.getName();

    if (!fromSaved) {
      attackZonesEl.innerHTML = "";
      defendZonesEl.innerHTML = "";
      state.log = [];
      logEl.innerHTML = "";
    }

    if (!fromSaved) {
      state.enemy = JSON.parse(JSON.stringify(getNextEnemy()));
      state.enemy.HP = state.enemy.maxHP;
    }

    enemyNameEl.textContent = state.enemy.name;
    enemyAvatarEl.src = state.enemy.avatar;
    enemyAvatarEl.alt = `Avatar of ${state.enemy.name}`;
    playerNameEl.textContent = state.player.name;
    
    // Обновляем аватар игрока (берём актуальный из localStorage)
    if (battleAvatarEl) {
      battleAvatarEl.src = currentAvatar;
    }

    // Создаём кнопки зон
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

    if (!fromSaved) {
      playerAttack = null;
      playerDefend.clear();
    } else {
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
    const pDefArr = getPlayerDefendZones();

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

    
    saveBattleState();

    if (state.player.HP <= 0 || state.enemy.HP <= 0) {
    state.finished = true;
    const attackBtn = document.getElementById("attackBtn");
    if (attackBtn) attackBtn.disabled = true;

    if (state.player.HP > 0 && state.enemy.HP <= 0) {
      state.log.push(`<div class="log-entry log-entry-win">🏆 <span class="who">${state.player.name}</span> wins! <span class="whom">${state.enemy.name}</span> defeated.</div>`);
      Stats.update("win");
      Stats.render();
    } else if (state.player.HP <= 0 && state.enemy.HP > 0) {
      state.log.push(`<div class="log-entry log-entry-lose">💀 <span class="whom">${state.player.name}</span> loses... <span class="who">${state.enemy.name}</span> wins.</div>`);
      Stats.update("loss");
      Stats.render();
    } else {
      state.log.push(`<div class="log-entry log-entry-draw">🤝 Draw! Both fighters fell simultaneously.</div>`);
    }
    renderLog(logEl);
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
