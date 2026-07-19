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

    // Восстанавливаем игрока
    playerAttack = battleState.playerAttack || null;
    playerDefend = new Set(battleState.playerDefend || []);

    // Восстанавливаем очереди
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
