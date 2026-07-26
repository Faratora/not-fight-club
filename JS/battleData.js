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

const DEFAULT_PLAYER_STATE = {
  name: "Hero",
  maxHP: 100,
  HP: 100,
  attackPts: 1,
  defendPts: 2,
  damage: 15,
  critChance: 0.15,
  critMult: 1.5,
};

const BATTLE_STATE_KEY = "currentBattleState";

// ============================================
// СОСТОЯНИЕ ИГРЫ
// ============================================

// Текущий аватар берём из localStorage (может быть изменён на другой странице)
const currentAvatar = localStorage.getItem("selectedAvatar") || "assets/avatar/fighter10.png";

let state = {
  player: { ...DEFAULT_PLAYER_STATE },
  enemy: null,
  log: [],
};


