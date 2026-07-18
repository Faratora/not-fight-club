const ZONES = ["Head", "Body", "Arms", "Legs"];
const ENEMIES = [
  {
    name: "Agent",
    avatar: "assets/avatar/agent.png",
    maxHP: 80,
    attackPts: 2,
    defendPts: 1,
    damage: 12,
    critChance: 0.1,
    critMult: 1.5,
  },
  {
    name: "Gangster",
    avatar: "assets/avatar/gangster.png",
    maxHP: 120,
    attackPts: 1,
    defendPts: 3,
    damage: 18,
    critChance: 0.05,
    critMult: 2,
  },
  {
    name: "Criminal",
    avatar: "assets/avatar/criminal.png",
    maxHP: 60,
    attackPts: 1,
    defendPts: 1,
    damage: 8,
    critChance: 0.2,
    critMult: 1.3,
  },
];

let state = {
  player: {
    name: "Hero",
    maxHP: 100,
    HP: 100,
    attackPts: 1,
    defendPts: 2,
    damage: 15,
    critChance: 0.15,
    critMult: 1.5,
  },
  enemy: null,
  log: [],
};
let lastEnemyIdx = -1;
let playerAttack = null;
let playerDefend = new Set();
let enemyQueue = [];

// Генерация массива случайных зон
function randZones(count) {
  const copy = [...ZONES],
    res = [];
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(Math.random() * copy.length);
    res.push(copy.splice(idx, 1)[0]);
  }
  return res;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function handleStrike({
  attacker,
  defender,
  attackZone,
  defendZones,
  logPrefix,
  cssHit,
  cssBlock,
  cssCrit,
}) {
  // Случайный крит
  const isCrit = Math.random() < attacker.critChance;
  let damage = attacker.damage;
  if (isCrit) damage = Math.floor(damage * attacker.critMult);
  // Берём из state
  const attackerName = `<strong>${attacker.name.toLocaleUpperCase(
    "ru-RU"
  )}</strong>`;
  const defenderName = `<strong>${defender.name.toLocaleUpperCase(
    "ru-RU"
  )}</strong>`;
  // Лог блока боя
  if (defendZones.includes(attackZone)) {
    if (isCrit) {
      defender.HP = Math.max(0, defender.HP - damage);
      state.log.push(
        `<span class="${cssCrit}">` +
          `${attackerName} CRITICAL on ${defenderName} in ${attackZone}! ` +
          `Block penetrated, dealt ${damage} damage` +
          `</span>`
      );
    } else {
      state.log.push(
        `<span class="${cssBlock}">` +
          `${attackerName} attacked ${defenderName} in ${attackZone}, but it was blocked` +
          `</span>`
      );
    }
  } else {
    // наносим урон
    defender.HP = Math.max(0, defender.HP - damage);
    state.log.push(
      `<span class="${isCrit ? cssCrit : cssHit}">` +
        `${attackerName} hit ${defenderName} in ${attackZone}, dealt ${damage} damage` +
        `${isCrit ? " (CRIT!)" : ""}` +
        `</span>`
    );
  }
}

// Обновление прогресс-баров и здоровья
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

// ============================================
// СОХРАНЕНИЕ И ВОССТАНОВЛЕНИЕ СОСТОЯНИЯ БОЯ
// ============================================

const BATTLE_STATE_KEY = "currentBattleState";

function saveBattleState() {
  const battleState = {
    player: { ...state.player },
    enemy: { ...state.enemy },
    log: [...state.log],
    playerAttack: playerAttack,
    playerDefend: [...playerDefend],
    enemyQueue: enemyQueue,
    lastEnemyIdx: lastEnemyIdx,
    timestamp: Date.now(),
  };
  localStorage.setItem(BATTLE_STATE_KEY, JSON.stringify(battleState));
}

function loadBattleState() {
  const saved = localStorage.getItem(BATTLE_STATE_KEY);
  if (!saved) return null;

  try {
    const battleState = JSON.parse(saved);

    // Восстанавливаем state
    state.player = { ...battleState.player };
    state.enemy = { ...battleState.enemy };
    state.log = [...battleState.log];

    // Восстанавливаем выбор игрока
    playerAttack = battleState.playerAttack || null;
    playerDefend = new Set(battleState.playerDefend || []);

    // Восстанавливаем очередь врагов
    enemyQueue = battleState.enemyQueue || [];
    lastEnemyIdx = battleState.lastEnemyIdx || -1;

    return battleState;
  } catch (e) {
    console.error("Failed to load battle state:", e);
    localStorage.removeItem(BATTLE_STATE_KEY);
    return null;
  }
}

function clearBattleState() {
  localStorage.removeItem(BATTLE_STATE_KEY);
}
