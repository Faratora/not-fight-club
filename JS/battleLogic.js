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

  const who = `<span class="who">${attacker.name.toLocaleUpperCase("ru-RU")}</span>`;
  const whom = `<span class="whom">${defender.name.toLocaleUpperCase("ru-RU")}</span>`;
  const where = `<span class="where">${attackZone}</span>`;

  if (defendZones.includes(attackZone)) {
    // Блок
    if (isCrit) {
      // Крит пробивает блок
      defender.HP = Math.max(0, defender.HP - damage);
      state.log.push(
        `${who} attacked ${whom} in ${where}. ` +
          `<span class="crit-text">CRIT! BLOCK PENETRATED!</span> ` +
          `<span class="damage">${damage}</span> damage`
      );
    } else {
      state.log.push(
        `${who} attacked ${whom} in ${where}. ` +
          `<span class="blocked">BLOCKED</span>`
      );
    }
  } else {
    // Попадание
    defender.HP = Math.max(0, defender.HP - damage);
    if (isCrit) {
      state.log.push(
        `${who} hit ${whom} in ${where}! ` +
          `<span class="crit-text">CRIT!</span> ` +
          `<span class="damage">${damage}</span> damage`
      );
    } else {
      state.log.push(
        `${who} hit ${whom} in ${where}! ` +
          `<span class="damage">${damage}</span> damage`
      );
    }
  }
}

function isBattleReady() {
  return playerAttack && playerDefend.size === state.player.defendPts;
}

function getPlayerDefendZones() {
  return Array.from(playerDefend);
}
