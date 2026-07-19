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

function getNextEnemy() {
  if (enemyQueue.length === 0) {
    enemyQueue = shuffle([...ENEMIES]);
  }
  return enemyQueue.shift();
}

// Обработка одного удара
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
  const isCrit = Math.random() < attacker.critChance;
  let damage = attacker.damage;
  if (isCrit) damage = Math.floor(damage * attacker.critMult);

  const attackerName = `<strong>${attacker.name.toLocaleUpperCase(
    "ru-RU"
  )}</strong>`;
  const defenderName = `<strong>${defender.name.toLocaleUpperCase(
    "ru-RU"
  )}</strong>`;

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
    defender.HP = Math.max(0, defender.HP - damage);
    state.log.push(
      `<span class="${isCrit ? cssCrit : cssHit}">` +
        `${attackerName} hit ${defenderName} in ${attackZone}, dealt ${damage} damage` +
        `${isCrit ? " (CRIT!)" : ""}` +
        `</span>`
    );
  }
}

function isBattleReady() {
  return playerAttack && playerDefend.size === state.player.defendPts;
}

function getPlayerDefendZones() {
  return Array.from(playerDefend);
}
