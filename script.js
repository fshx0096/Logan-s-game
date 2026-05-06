const PHOTO_POSES = [
  { lean: -14, bounce: 0, capTilt: -0.1, leftArm: -1.3, rightArm: 0.4, leftLeg: -20, rightLeg: 18, lampTilt: -0.08 },
  { lean: -8, bounce: 10, capTilt: -0.04, leftArm: -0.8, rightArm: 0.95, leftLeg: -8, rightLeg: 22, lampTilt: -0.02 },
  { lean: 4, bounce: 16, capTilt: 0.02, leftArm: 0.1, rightArm: 1.3, leftLeg: 10, rightLeg: 16, lampTilt: 0.04 },
  { lean: 15, bounce: 8, capTilt: 0.11, leftArm: 0.9, rightArm: 1.05, leftLeg: 18, rightLeg: 6, lampTilt: 0.1 },
  { lean: 10, bounce: -2, capTilt: 0.06, leftArm: 1.25, rightArm: 0.18, leftLeg: 18, rightLeg: -14, lampTilt: 0.06 },
  { lean: -2, bounce: -10, capTilt: -0.03, leftArm: 0.55, rightArm: -0.7, leftLeg: 8, rightLeg: -20, lampTilt: -0.03 },
  { lean: -15, bounce: -14, capTilt: -0.12, leftArm: -0.38, rightArm: -1.25, leftLeg: -12, rightLeg: -18, lampTilt: -0.11 },
  { lean: -12, bounce: -5, capTilt: -0.07, leftArm: -1.08, rightArm: -0.48, leftLeg: -22, rightLeg: -2, lampTilt: -0.05 }
];

const BEE_SLOTS = 12;
const PHOTO_LEVELS = [
  { name: "拍照游戏 · 花园热身", stepMs: 620, poseStride: 1, beeStride: 2, theme: "sunrise" },
  { name: "拍照游戏 · 午后巡演", stepMs: 460, poseStride: 3, beeStride: 5, theme: "mint" },
  { name: "拍照游戏 · 夜场压轴", stepMs: 320, poseStride: 5, beeStride: 7, theme: "midnight" }
];

const PHOTO_THEMES = {
  sunrise: {
    skyTop: "#f3b258",
    skyBottom: "#ffe6b0",
    cloud: "rgba(255, 251, 239, 0.72)",
    beam: "rgba(255, 248, 198, 0.52)",
    curtainA: "#d7462c",
    curtainB: "#f78637",
    floor: "#bc5b33",
    orbit: "rgba(255, 255, 255, 0.34)",
    confetti: ["#ffefba", "#ef6b42", "#67c18c"]
  },
  mint: {
    skyTop: "#7ac8af",
    skyBottom: "#d7f1d8",
    cloud: "rgba(255, 255, 255, 0.66)",
    beam: "rgba(247, 255, 226, 0.44)",
    curtainA: "#1f8264",
    curtainB: "#4bbd80",
    floor: "#348366",
    orbit: "rgba(255, 255, 255, 0.28)",
    confetti: ["#fff6cd", "#ed8457", "#2f6e59"]
  },
  midnight: {
    skyTop: "#244268",
    skyBottom: "#081d33",
    cloud: "rgba(223, 241, 255, 0.2)",
    beam: "rgba(255, 241, 177, 0.18)",
    curtainA: "#12253d",
    curtainB: "#314f7f",
    floor: "#173357",
    orbit: "rgba(204, 231, 255, 0.22)",
    confetti: ["#ffd975", "#6ab5ff", "#ff8b6e"]
  }
};

const CHASE_SETTINGS = {
  goalX: 3600,
  jumpDuration: 0.72,
  laneNames: ["上路", "下路"]
};

const ODDITY_SETTINGS = {
  totalRounds: 5,
  baseSpin: 1.34,
  traits: ["head", "body", "shoes", "arms", "stripe"],
  labels: ["1 左上", "2 右上", "3 左下", "4 右下"]
};

const COIN_ROUNDS = [
  { name: "金币猜猜猜 · 糖果游乐场", spinSpeed: 0.72, minCoins: 7, maxCoins: 9, theme: "candy" },
  { name: "金币猜猜猜 · 海边晚风", spinSpeed: 1.02, minCoins: 9, maxCoins: 11, theme: "harbor" },
  { name: "金币猜猜猜 · 霓虹夜场", spinSpeed: 1.42, minCoins: 11, maxCoins: 13, theme: "neon" },
  { name: "金币猜猜猜 · 火箭冲刺", spinSpeed: 1.86, minCoins: 13, maxCoins: 15, theme: "rocket" }
];

const COIN_THEMES = {
  candy: {
    name: "糖果游乐场",
    skyTop: "#9adcf8",
    skyBottom: "#fff0ba",
    ground: "#f4b36a",
    ring: "#ffd45e",
    support: "#cc7440",
    hub: "#ff9c57",
    accent: "#ff7f67",
    accentSoft: "#86ddba",
    text: "#774714"
  },
  harbor: {
    name: "海边晚风",
    skyTop: "#8dc9ff",
    skyBottom: "#ffd29f",
    ground: "#e3a86f",
    ring: "#ffd86d",
    support: "#b9673d",
    hub: "#ffb160",
    accent: "#56b9e8",
    accentSoft: "#fff0be",
    text: "#704218"
  },
  neon: {
    name: "霓虹夜场",
    skyTop: "#1e4479",
    skyBottom: "#081626",
    ground: "#2a2550",
    ring: "#ffd468",
    support: "#71d7d3",
    hub: "#ff9a59",
    accent: "#69e9ff",
    accentSoft: "#ffbe61",
    text: "#fff0ca"
  },
  rocket: {
    name: "火箭冲刺",
    skyTop: "#133b60",
    skyBottom: "#0b171f",
    ground: "#254f4a",
    ring: "#ffe183",
    support: "#9ae27d",
    hub: "#ffb96d",
    accent: "#8de1ff",
    accentSoft: "#ffd76b",
    text: "#f5f7ec"
  }
};

const RACE_SETTINGS = {
  minCars: 4,
  maxCars: 8,
  defaultCars: 6,
  trackLength: 2800,
  trackHalfWidth: 248,
  visibleDepth: 1120,
  steeringStep: 78,
  fireCooldown: 0.16
};

const RACE_CAR_PALETTE = [
  { name: "你", color: "#ff6a5e", stripe: "#fff4da" },
  { name: "薄荷车", color: "#4fd4b3", stripe: "#effff7" },
  { name: "闪电车", color: "#4f8fff", stripe: "#f4fbff" },
  { name: "柠檬车", color: "#ffcf4f", stripe: "#fff7d9" },
  { name: "草莓车", color: "#ff82a7", stripe: "#fff0f5" },
  { name: "葡萄车", color: "#9c76ff", stripe: "#f4efff" },
  { name: "奶霜车", color: "#ff9c56", stripe: "#fff5e8" },
  { name: "冰海车", color: "#65cfff", stripe: "#effbff" }
];

const RACE_PICKUP_TYPES = ["mushroom", "horn", "octopus", "star", "plant"];

const BOXING_SETTINGS = {
  arenaHalfWidth: 312,
  arenaHalfHeight: 182,
  minGroupFighters: 3,
  maxGroupFighters: 12,
  defaultGroupFighters: 6,
  moveSpeed: 196,
  punchRange: 68,
  punchDamage: 28,
  respawnDelay: 2.4
};

const FLAG_SETTINGS = {
  totalRounds: 7,
  tieWindowMs: 130,
  roundDelayMin: 0.72,
  roundDelayMax: 1.18,
  fakeDurationMin: 0.12,
  fakeDurationMax: 0.18,
  swingGapMin: 0.04,
  swingGapMax: 0.08,
  responseWindowBase: 1.06,
  responseWindowStep: 0.05,
  responseWindowMin: 0.56,
  arrowSpeed: 980,
  gravity: 920
};

const TANK_SETTINGS = {
  totalDistance: 4200,
  bossTriggerDistance: 860,
  finalSprintDistance: 260,
  runSpeed: 274,
  jumpVelocity: 610,
  gravity: 1480,
  groundY: 592,
  playerX: 212,
  tankSpawnMin: 1.2,
  tankSpawnMax: 2.05,
  tankWidth: 112,
  tankHeight: 52,
  shellSpeed: 342,
  bulletSpeed: 468,
  shieldTapDuration: 0.42,
  swordDuration: 0.24,
  swordCooldown: 0.38,
  playerInvuln: 1.1
};

const BOXING_ELEMENTS = [
  { id: "fire", label: "火焰", color: "#ff7b5e" },
  { id: "water", label: "水流", color: "#5cbcff" },
  { id: "wind", label: "疾风", color: "#7ee5c8" },
  { id: "thunder", label: "雷电", color: "#ffd65a" },
  { id: "ice", label: "寒冰", color: "#8fe6ff" },
  { id: "wood", label: "藤木", color: "#7acb64" },
  { id: "rock", label: "岩石", color: "#c99367" },
  { id: "shadow", label: "暗影", color: "#9b7cff" }
];

const elements = {
  heroEyebrow: document.getElementById("heroEyebrow"),
  heroTitle: document.getElementById("heroTitle"),
  heroLede: document.getElementById("heroLede"),
  statLabelOne: document.getElementById("statLabelOne"),
  statValueOne: document.getElementById("statValueOne"),
  statLabelTwo: document.getElementById("statLabelTwo"),
  statValueTwo: document.getElementById("statValueTwo"),
  statLabelThree: document.getElementById("statLabelThree"),
  statValueThree: document.getElementById("statValueThree"),
  homeButton: document.getElementById("homeButton"),
  menuPhotoButton: document.getElementById("menuPhotoButton"),
  menuChaseButton: document.getElementById("menuChaseButton"),
  menuOddityButton: document.getElementById("menuOddityButton"),
  menuCoinButton: document.getElementById("menuCoinButton"),
  menuRaceButton: document.getElementById("menuRaceButton"),
  menuBoxingButton: document.getElementById("menuBoxingButton"),
  menuFlagButton: document.getElementById("menuFlagButton"),
  menuTankButton: document.getElementById("menuTankButton"),
  modeBadge: document.getElementById("modeBadge"),
  stageName: document.getElementById("stageName"),
  stageLegend: document.getElementById("stageLegend"),
  stageCanvas: document.getElementById("stageCanvas"),
  flash: document.getElementById("flash"),
  targetCanvas: document.getElementById("targetCanvas"),
  shotCanvas: document.getElementById("shotCanvas"),
  goalText: document.getElementById("goalText"),
  shotText: document.getElementById("shotText"),
  chaseMiniCanvas: document.getElementById("chaseMiniCanvas"),
  chaseMissionText: document.getElementById("chaseMissionText"),
  distanceFill: document.getElementById("distanceFill"),
  distanceText: document.getElementById("distanceText"),
  dangerFill: document.getElementById("dangerFill"),
  dangerText: document.getElementById("dangerText"),
  ghostFill: document.getElementById("ghostFill"),
  ghostText: document.getElementById("ghostText"),
  chaseLog: document.getElementById("chaseLog"),
  oddMissionText: document.getElementById("oddMissionText"),
  oddRoundText: document.getElementById("oddRoundText"),
  oddProgressFill: document.getElementById("oddProgressFill"),
  oddMistakeText: document.getElementById("oddMistakeText"),
  oddStreakText: document.getElementById("oddStreakText"),
  oddLog: document.getElementById("oddLog"),
  coinChoicePreview: document.getElementById("coinChoicePreview"),
  coinMissionText: document.getElementById("coinMissionText"),
  coinRoundText: document.getElementById("coinRoundText"),
  coinProgressFill: document.getElementById("coinProgressFill"),
  coinMistakeText: document.getElementById("coinMistakeText"),
  coinStreakText: document.getElementById("coinStreakText"),
  coinLog: document.getElementById("coinLog"),
  raceSetupGrid: document.getElementById("raceSetupGrid"),
  raceMissionText: document.getElementById("raceMissionText"),
  racePlaceText: document.getElementById("racePlaceText"),
  raceCountText: document.getElementById("raceCountText"),
  raceBoostText: document.getElementById("raceBoostText"),
  raceItemText: document.getElementById("raceItemText"),
  raceStandings: document.getElementById("raceStandings"),
  raceLog: document.getElementById("raceLog"),
  boxingSetupBoard: document.getElementById("boxingSetupBoard"),
  boxingMissionText: document.getElementById("boxingMissionText"),
  boxingModeText: document.getElementById("boxingModeText"),
  boxingCountText: document.getElementById("boxingCountText"),
  boxingVictoryText: document.getElementById("boxingVictoryText"),
  boxingStatusMetricText: document.getElementById("boxingStatusMetricText"),
  boxingGemBoard: document.getElementById("boxingGemBoard"),
  boxingLog: document.getElementById("boxingLog"),
  flagSetupBoard: document.getElementById("flagSetupBoard"),
  flagMissionText: document.getElementById("flagMissionText"),
  flagModeText: document.getElementById("flagModeText"),
  flagRoundText: document.getElementById("flagRoundText"),
  flagReactionText: document.getElementById("flagReactionText"),
  flagRivalText: document.getElementById("flagRivalText"),
  flagLog: document.getElementById("flagLog"),
  tankMissionText: document.getElementById("tankMissionText"),
  tankShieldText: document.getElementById("tankShieldText"),
  tankSwordText: document.getElementById("tankSwordText"),
  tankBossText: document.getElementById("tankBossText"),
  tankDistanceText: document.getElementById("tankDistanceText"),
  tankLivesText: document.getElementById("tankLivesText"),
  tankScoreText: document.getElementById("tankScoreText"),
  tankPhaseText: document.getElementById("tankPhaseText"),
  tankBlockText: document.getElementById("tankBlockText"),
  tankLog: document.getElementById("tankLog"),
  chipLabelOne: document.getElementById("chipLabelOne"),
  chipValueOne: document.getElementById("chipValueOne"),
  chipLabelTwo: document.getElementById("chipLabelTwo"),
  chipValueTwo: document.getElementById("chipValueTwo"),
  chipLabelThree: document.getElementById("chipLabelThree"),
  chipValueThree: document.getElementById("chipValueThree"),
  statusText: document.getElementById("statusText"),
  actionPrimary: document.getElementById("actionPrimary"),
  actionSecondary: document.getElementById("actionSecondary"),
  actionTertiary: document.getElementById("actionTertiary"),
  rulesList: document.getElementById("rulesList")
};

const contexts = {
  stage: elements.stageCanvas.getContext("2d"),
  target: elements.targetCanvas.getContext("2d"),
  shot: elements.shotCanvas.getContext("2d"),
  chaseMini: elements.chaseMiniCanvas.getContext("2d")
};

const audio = {
  ctx: null
};

const actionButtons = [elements.actionPrimary, elements.actionSecondary, elements.actionTertiary];

const input = {
  boxingLeft: false,
  boxingRight: false,
  boxingUp: false,
  boxingDown: false,
  tankShield: false
};

const state = {
  chapter: "menu",
  lastFrameAt: performance.now(),
  photo: createPhotoState(),
  chase: createChaseState(),
  oddity: createOddityState(),
  coin: createCoinState(),
  race: createRaceState(),
  boxing: createBoxingState(),
  flag: createFlagState(),
  tank: createTankState()
};

function createPhotoState() {
  return {
    levelIndex: 0,
    totalScore: 0,
    bestScore: 0,
    perfectCount: 0,
    levelShots: 0,
    lastScore: 0,
    sequence: [],
    target: null,
    lastShot: null,
    levelCleared: false,
    chapterCleared: false,
    levelStartAt: performance.now(),
    lastShotAt: 0
  };
}

function createChaseState() {
  return {
    status: "ready",
    runnerWorldX: 36,
    runnerLane: 0,
    runnerLaneVisual: 0,
    jumpTimer: 0,
    goalX: CHASE_SETTINGS.goalX,
    maxLives: 10,
    lives: 10,
    ghostCount: 3,
    ghostsDefeated: 0,
    ghostLeadX: -210,
    obstacles: [],
    elapsed: 0,
    difficultyTimer: 0,
    damageCooldown: 0,
    invincible: false,
    retreatMode: false,
    starCollected: false,
    killCooldown: 0,
    resultText: "",
    winMode: "",
    log: [],
    logDirty: true
  };
}

function createOddityState(previous = {}) {
  return {
    status: "ready",
    round: 1,
    totalRounds: ODDITY_SETTINGS.totalRounds,
    solvedCount: 0,
    mistakes: 0,
    streak: 0,
    bestStreak: previous.bestStreak || 0,
    wins: previous.wins || 0,
    spinTime: 0,
    spinSpeed: ODDITY_SETTINGS.baseSpin,
    oddIndex: 0,
    oddTrait: "head",
    circleLayout: [],
    message: "",
    log: [],
    logDirty: true,
    highlightIndex: null,
    highlightType: "",
    feedbackTimer: 0,
    advanceTimer: 0,
    roundSolved: false
  };
}

function createCoinState(previous = {}) {
  return {
    status: "ready",
    round: 1,
    totalRounds: COIN_ROUNDS.length,
    solvedCount: 0,
    mistakes: 0,
    streak: 0,
    bestStreak: previous.bestStreak || 0,
    wins: previous.wins || 0,
    rotation: 0,
    rotationSpeed: COIN_ROUNDS[0].spinSpeed,
    currentCount: 0,
    options: [],
    correctIndex: 0,
    theme: COIN_ROUNDS[0].theme,
    message: "",
    log: [],
    logDirty: true,
    highlightIndex: null,
    highlightType: "",
    feedbackTimer: 0,
    advanceTimer: 0,
    roundSolved: false
  };
}

function createRaceState(previous = {}) {
  return {
    status: "setup",
    phase: "setup",
    selectedCars: clamp(previous.selectedCars || RACE_SETTINGS.defaultCars, RACE_SETTINGS.minCars, RACE_SETTINGS.maxCars),
    wins: previous.wins || 0,
    podiums: previous.podiums || 0,
    racers: [],
    hazards: [],
    pickups: [],
    projectiles: [],
    finishOrder: [],
    elapsed: 0,
    cameraProgress: 0,
    message: "",
    log: [],
    logDirty: true,
    screenInkTimer: 0,
    playerFireCooldown: 0,
    playerBoostCooldown: 0,
    hornWave: 0
  };
}

function createBoxingState(previous = {}) {
  return {
    status: "setup",
    phase: "setup",
    mode: previous.mode || "duel",
    victoryMode: previous.victoryMode || "gems",
    fighterCount: clamp(previous.fighterCount || BOXING_SETTINGS.defaultGroupFighters, BOXING_SETTINGS.minGroupFighters, BOXING_SETTINGS.maxGroupFighters),
    setupCursor: previous.setupCursor || "mode",
    wins: previous.wins || 0,
    clears: previous.clears || 0,
    fighters: [],
    guardians: [],
    orbs: [],
    hitBursts: [],
    elapsed: 0,
    message: "",
    log: [],
    logDirty: true,
    inventory: Array(BOXING_ELEMENTS.length).fill(0),
    brokenGemCount: 0,
    playerPunchCooldown: 0,
    finishTimer: 0,
    cameraShake: 0
  };
}

function createFlagState(previous = {}) {
  return {
    phase: "setup",
    status: "setup",
    mode: previous.mode || "duel",
    wins: previous.wins || 0,
    bestStreak: previous.bestStreak || 0,
    clearedRounds: 0,
    roundNumber: 0,
    elapsed: 0,
    waitTimer: 0,
    signal: null,
    resultTimer: 0,
    arrow: null,
    finishOutcome: null,
    confetti: [],
    message: "先选模式，再开始举旗。",
    log: [],
    logDirty: true,
    commanderMood: "idle",
    player: createFlagContestantState(true),
    rival: createFlagContestantState(false)
  };
}

function createFlagContestantState(isPlayer) {
  return {
    isPlayer,
    choice: null,
    choiceAt: 0,
    reactionMs: null,
    resultText: isPlayer ? "待命" : "未开启",
    correct: null,
    falseStart: false,
    falling: false,
    fallen: false,
    winPose: false,
    y: isPlayer ? 356 : 334,
    vy: 0,
    balloonPop: 0,
    hoverPhase: Math.random() * Math.PI * 2
  };
}

function createTankState(previous = {}) {
  return {
    phase: "running",
    status: "running",
    wins: previous.wins || 0,
    bestScore: previous.bestScore || 0,
    distance: 0,
    remainingDistance: TANK_SETTINGS.totalDistance,
    lives: 5,
    maxLives: 5,
    score: 0,
    blockStreak: 0,
    bestBlockStreak: previous.bestBlockStreak || 0,
    elapsed: 0,
    spawnTimer: 0.68,
    tanks: [],
    projectiles: [],
    bursts: [],
    flagX: null,
    message: "火柴人自动前进中。先跳过第一批坦克。",
    log: [],
    logDirty: true,
    player: {
      x: TANK_SETTINGS.playerX,
      y: TANK_SETTINGS.groundY,
      prevY: TANK_SETTINGS.groundY,
      vy: 0,
      jumpQueued: false,
      onGround: true,
      shieldTimer: 0,
      swordTimer: 0,
      swordCooldown: 0,
      invulnTimer: 0,
      hurtFlash: 0,
      runCycle: 0,
      bossHits: 0
    },
    boss: {
      active: false,
      state: "off",
      hp: 8,
      maxHp: 8,
      x: 1080,
      y: 222,
      baseY: 222,
      fireTimer: 0.3,
      swoopTimer: 2.3,
      hitCooldown: 0,
      attackTimer: 0,
      deadTimer: 0,
      intro: 0
    }
  };
}

function initialize() {
  bindEvents();
  renderMenuUI();
  document.body.dataset.chapter = state.chapter;
  window.requestAnimationFrame(animate);
}

function bindEvents() {
  elements.menuPhotoButton.addEventListener("click", () => {
    ensureAudioReady();
    startPhotoGame();
  });

  elements.menuChaseButton.addEventListener("click", () => {
    ensureAudioReady();
    startChaseGame();
  });

  elements.menuOddityButton.addEventListener("click", () => {
    ensureAudioReady();
    startOddityGame();
  });

  elements.menuCoinButton.addEventListener("click", () => {
    ensureAudioReady();
    startCoinGame();
  });

  elements.menuRaceButton.addEventListener("click", () => {
    ensureAudioReady();
    startRaceGame();
  });

  elements.menuBoxingButton.addEventListener("click", () => {
    ensureAudioReady();
    startBoxingGame();
  });

  elements.menuFlagButton.addEventListener("click", () => {
    ensureAudioReady();
    startFlagGame();
  });

  elements.menuTankButton.addEventListener("click", () => {
    ensureAudioReady();
    startTankGame();
  });

  elements.homeButton.addEventListener("click", () => {
    goHome();
  });

  elements.actionPrimary.addEventListener("click", () => {
    ensureAudioReady();
    if (state.chapter === "photo") {
      takePhotoShot();
      return;
    }

    if (state.chapter === "oddity") {
      shuffleOddityRound(true);
      renderOddityUI();
      return;
    }

    if (state.chapter === "coins") {
      chooseCoinAnswer(0);
      return;
    }

    if (state.chapter === "race") {
      handleRacePrimaryAction();
      return;
    }

    if (state.chapter === "boxing") {
      handleBoxingPrimaryAction();
      return;
    }

    if (state.chapter === "flag") {
      handleFlagPrimaryAction();
      return;
    }

    if (state.chapter === "tank") {
      handleTankPrimaryAction();
      return;
    }

    toggleChaseLane();
  });

  elements.actionSecondary.addEventListener("click", () => {
    ensureAudioReady();
    if (state.chapter === "photo") {
      rerollPhotoTarget();
      return;
    }

    if (state.chapter === "oddity") {
      startOddityGame();
      return;
    }

    if (state.chapter === "coins") {
      chooseCoinAnswer(1);
      return;
    }

    if (state.chapter === "race") {
      handleRaceSecondaryAction();
      return;
    }

    if (state.chapter === "boxing") {
      handleBoxingSecondaryAction();
      return;
    }

    if (state.chapter === "flag") {
      handleFlagSecondaryAction();
      return;
    }

    if (state.chapter === "tank") {
      handleTankSecondaryAction();
      return;
    }

    jumpChase();
  });

  elements.actionTertiary.addEventListener("click", () => {
    ensureAudioReady();
    if (state.chapter === "photo") {
      advancePhotoChapter();
      return;
    }

    if (state.chapter === "oddity") {
      goHome();
      return;
    }

    if (state.chapter === "coins") {
      chooseCoinAnswer(2);
      return;
    }

    if (state.chapter === "race") {
      handleRaceTertiaryAction();
      return;
    }

    if (state.chapter === "boxing") {
      handleBoxingTertiaryAction();
      return;
    }

    if (state.chapter === "flag") {
      handleFlagTertiaryAction();
      return;
    }

    if (state.chapter === "tank") {
      handleTankTertiaryAction();
      return;
    }

    resetChaseChapter();
    renderChaseShell();
    renderChaseUI();
  });

  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();

    if (state.chapter === "menu") {
      if (key === "1") {
        ensureAudioReady();
        startPhotoGame();
      }

      if (key === "2") {
        ensureAudioReady();
        startChaseGame();
      }

      if (key === "3") {
        ensureAudioReady();
        startOddityGame();
      }

      if (key === "4") {
        ensureAudioReady();
        startCoinGame();
      }

      if (key === "5") {
        ensureAudioReady();
        startRaceGame();
      }

      if (key === "6") {
        ensureAudioReady();
        startBoxingGame();
      }

      if (key === "7") {
        ensureAudioReady();
        startFlagGame();
      }

      if (key === "8") {
        ensureAudioReady();
        startTankGame();
      }

      return;
    }

    if (state.chapter === "photo") {
      if (event.code === "Space") {
        event.preventDefault();
        ensureAudioReady();
        takePhotoShot();
      }

      if (key === "r") {
        ensureAudioReady();
        rerollPhotoTarget();
      }

      if (key === "n") {
        ensureAudioReady();
        advancePhotoChapter();
      }

      if (event.code === "Enter") {
        event.preventDefault();
        ensureAudioReady();
        startPhotoGame();
      }

      if (event.code === "Escape") {
        event.preventDefault();
        goHome();
      }

      return;
    }

    if (state.chapter === "oddity") {
      if (["1", "2", "3", "4"].includes(key)) {
        event.preventDefault();
        ensureAudioReady();
        guessOddity(Number(key) - 1);
      }

      if (key === "r") {
        ensureAudioReady();
        shuffleOddityRound(true);
        renderOddityUI();
      }

      if (event.code === "Enter") {
        event.preventDefault();
        ensureAudioReady();
        startOddityGame();
      }

      if (event.code === "Escape") {
        event.preventDefault();
        goHome();
      }

      return;
    }

    if (state.chapter === "coins") {
      if (["1", "2", "3"].includes(key)) {
        event.preventDefault();
        ensureAudioReady();
        chooseCoinAnswer(Number(key) - 1);
      }

      if (key === "r") {
        ensureAudioReady();
        startCoinGame();
      }

      if (event.code === "Enter") {
        event.preventDefault();
        ensureAudioReady();
        startCoinGame();
      }

      if (event.code === "Escape") {
        event.preventDefault();
        goHome();
      }

      return;
    }

    if (state.chapter === "race") {
      if (state.race.phase === "setup") {
        if (event.code === "ArrowLeft" || key === "a") {
          event.preventDefault();
          adjustRaceCarCount(-1);
        }

        if (event.code === "ArrowRight" || key === "d") {
          event.preventDefault();
          adjustRaceCarCount(1);
        }

        if (event.code === "Enter") {
          event.preventDefault();
          ensureAudioReady();
          beginRaceHeat();
        }

        if (key === "r") {
          ensureAudioReady();
          resetRaceGame(state.race.selectedCars);
          renderRaceShell();
          renderRaceUI();
        }

        if (event.code === "Escape") {
          event.preventDefault();
          goHome();
        }

        return;
      }

      if (state.race.phase === "running") {
        if (event.code === "ArrowLeft" || key === "a") {
          event.preventDefault();
          moveRacePlayer(-1);
        }

        if (event.code === "ArrowRight" || key === "d") {
          event.preventDefault();
          moveRacePlayer(1);
        }

        if (event.code === "ArrowUp" || key === "w") {
          event.preventDefault();
          triggerRaceBoost();
        }

        if (event.code === "Space") {
          event.preventDefault();
          fireRaceProjectile();
        }

        if (key === "r" || event.code === "Enter") {
          ensureAudioReady();
          resetRaceGame(state.race.selectedCars);
          renderRaceShell();
          renderRaceUI();
        }

        if (event.code === "Escape") {
          event.preventDefault();
          goHome();
        }

        return;
      }

      if (key === "r" || event.code === "Enter") {
        ensureAudioReady();
        resetRaceGame(state.race.selectedCars);
        renderRaceShell();
        renderRaceUI();
      }

      if (event.code === "Space") {
        event.preventDefault();
        playRaceVictoryMusic();
      }

      if (event.code === "Escape") {
        event.preventDefault();
        goHome();
      }

      return;
    }

    if (state.chapter === "boxing") {
      if (state.boxing.phase === "setup") {
        if (event.code === "ArrowUp" || key === "w") {
          event.preventDefault();
          moveBoxingSetupCursor(-1);
        }

        if (event.code === "ArrowDown" || key === "s") {
          event.preventDefault();
          moveBoxingSetupCursor(1);
        }

        if (event.code === "ArrowLeft" || key === "a") {
          event.preventDefault();
          changeBoxingSetupValue(-1);
        }

        if (event.code === "ArrowRight" || key === "d") {
          event.preventDefault();
          changeBoxingSetupValue(1);
        }

        if (event.code === "Enter") {
          event.preventDefault();
          ensureAudioReady();
          beginBoxingMatch();
        }

        if (key === "r") {
          ensureAudioReady();
          resetBoxingGame();
          renderBoxingShell();
          renderBoxingUI();
        }

        if (event.code === "Escape") {
          event.preventDefault();
          goHome();
        }

        return;
      }

      if (state.boxing.phase === "running") {
        if (event.code === "ArrowLeft" || key === "a") {
          event.preventDefault();
          input.boxingLeft = true;
        }

        if (event.code === "ArrowRight" || key === "d") {
          event.preventDefault();
          input.boxingRight = true;
        }

        if (event.code === "ArrowUp" || key === "w") {
          event.preventDefault();
          input.boxingUp = true;
        }

        if (event.code === "ArrowDown" || key === "s") {
          event.preventDefault();
          input.boxingDown = true;
        }

        if (event.code === "Space") {
          event.preventDefault();
          ensureAudioReady();
          playerBoxingPunch();
        }

        if (key === "r" || event.code === "Enter") {
          ensureAudioReady();
          resetBoxingGame();
          renderBoxingShell();
          renderBoxingUI();
        }

        if (event.code === "Escape") {
          event.preventDefault();
          goHome();
        }

        return;
      }

      if (key === "r" || event.code === "Enter") {
        ensureAudioReady();
        resetBoxingGame();
        renderBoxingShell();
        renderBoxingUI();
      }

      if (event.code === "Space") {
        event.preventDefault();
        playBoxingVictoryMusic();
      }

      if (event.code === "Escape") {
        event.preventDefault();
        goHome();
      }

      return;
    }

    if (state.chapter === "flag") {
      if (state.flag.phase === "setup") {
        if (event.code === "ArrowLeft" || key === "a" || key === "1") {
          event.preventDefault();
          state.flag.mode = "solo";
          state.flag.message = buildFlagSetupMessage();
          renderFlagUI();
        }

        if (event.code === "ArrowRight" || key === "d" || key === "2") {
          event.preventDefault();
          state.flag.mode = "duel";
          state.flag.message = buildFlagSetupMessage();
          renderFlagUI();
        }

        if (event.code === "Enter" || event.code === "Space") {
          event.preventDefault();
          ensureAudioReady();
          beginFlagMatch();
        }

        if (key === "r") {
          ensureAudioReady();
          resetFlagGame(state.flag.mode);
          renderFlagShell();
          renderFlagUI();
        }

        if (event.code === "Escape") {
          event.preventDefault();
          goHome();
        }

        return;
      }

      if (state.flag.phase === "running") {
        if (event.code === "ArrowLeft" || key === "a" || key === "1") {
          event.preventDefault();
          ensureAudioReady();
          chooseFlag("white");
        }

        if (event.code === "ArrowRight" || key === "d" || key === "2") {
          event.preventDefault();
          ensureAudioReady();
          chooseFlag("red");
        }

        if (key === "r") {
          ensureAudioReady();
          resetFlagGame(state.flag.mode);
          renderFlagShell();
          renderFlagUI();
        }

        if (event.code === "Escape") {
          event.preventDefault();
          goHome();
        }

        return;
      }

      if (key === "r" || event.code === "Enter") {
        ensureAudioReady();
        resetFlagGame(state.flag.mode);
        renderFlagShell();
        renderFlagUI();
      }

      if (event.code === "Space") {
        event.preventDefault();
        playFlagVictoryMusic();
      }

      if (event.code === "Escape") {
        event.preventDefault();
        goHome();
      }

      return;
    }

    if (state.chapter === "tank") {
      if (state.tank.status === "running") {
        if (event.code === "Space" || event.code === "ArrowUp" || key === "w") {
          event.preventDefault();
          ensureAudioReady();
          jumpTankPlayer();
        }

        if (event.code === "ArrowLeft" || key === "a") {
          event.preventDefault();
          input.tankShield = true;
          raiseTankShield();
        }

        if (event.code === "ArrowRight" || key === "d") {
          event.preventDefault();
          ensureAudioReady();
          useTankSword();
        }

        if (key === "r" || event.code === "Enter") {
          ensureAudioReady();
          resetTankGame();
          renderTankShell();
          renderTankUI();
        }

        if (event.code === "Escape") {
          event.preventDefault();
          goHome();
        }

        return;
      }

      if (key === "r" || event.code === "Enter") {
        ensureAudioReady();
        resetTankGame();
        renderTankShell();
        renderTankUI();
      }

      if (event.code === "Space") {
        event.preventDefault();
        if (state.tank.status === "win") {
          playTankVictoryMusic();
        }
      }

      if (event.code === "Escape") {
        event.preventDefault();
        goHome();
      }

      return;
    }

    if (event.code === "Space" || event.code === "ArrowUp" || key === "w") {
      event.preventDefault();
      ensureAudioReady();
      jumpChase();
    }

    if (event.code === "ArrowLeft" || event.code === "ArrowRight" || key === "a" || key === "d") {
      event.preventDefault();
      ensureAudioReady();
      toggleChaseLane();
    }

    if (key === "r" || event.code === "Enter") {
      ensureAudioReady();
      resetChaseChapter();
      renderChaseShell();
      renderChaseUI();
    }

    if (event.code === "Escape") {
      event.preventDefault();
      goHome();
    }
  });

  elements.stageCanvas.addEventListener("click", (event) => {
    if (state.chapter !== "oddity") {
      return;
    }

    const rect = elements.stageCanvas.getBoundingClientRect();
    const scaleX = elements.stageCanvas.width / rect.width;
    const scaleY = elements.stageCanvas.height / rect.height;
    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;
    const hitIndex = state.oddity.circleLayout.findIndex((circle) => Math.hypot(x - circle.x, y - circle.y) <= circle.radius);

    if (hitIndex >= 0) {
      ensureAudioReady();
      guessOddity(hitIndex);
    }
  });

  elements.boxingSetupBoard.addEventListener("click", (event) => {
    if (state.chapter !== "boxing" || state.boxing.phase !== "setup") {
      return;
    }

    const chip = event.target.closest(".boxing-chip");

    if (!chip || chip.classList.contains("disabled")) {
      return;
    }

    const kind = chip.dataset.kind;
    const value = chip.dataset.value;

    if (kind === "mode") {
      state.boxing.mode = value;
      state.boxing.setupCursor = "mode";

      if (value === "duel") {
        state.boxing.victoryMode = "wipeout";
      }
    } else if (kind === "count") {
      state.boxing.fighterCount = clamp(Number(value), BOXING_SETTINGS.minGroupFighters, BOXING_SETTINGS.maxGroupFighters);
      state.boxing.setupCursor = "count";
    } else if (kind === "victory") {
      state.boxing.victoryMode = value;
      state.boxing.setupCursor = "victory";
    }

    state.boxing.message = buildBoxingSetupMessage();
    renderBoxingUI();
  });

  elements.flagSetupBoard.addEventListener("click", (event) => {
    if (state.chapter !== "flag" || state.flag.phase !== "setup") {
      return;
    }

    const chip = event.target.closest(".flag-chip");

    if (!chip) {
      return;
    }

    const value = chip.dataset.mode;

    if (value) {
      state.flag.mode = value;
      state.flag.message = buildFlagSetupMessage();
      renderFlagUI();
    }
  });

  window.addEventListener("keyup", (event) => {
    const key = event.key.toLowerCase();

    if (event.code === "ArrowLeft" || key === "a") {
      input.boxingLeft = false;
    }

    if (event.code === "ArrowRight" || key === "d") {
      input.boxingRight = false;
    }

    if (event.code === "ArrowUp" || key === "w") {
      input.boxingUp = false;
    }

    if (event.code === "ArrowDown" || key === "s") {
      input.boxingDown = false;
    }

    if (event.code === "ArrowLeft" || key === "a") {
      input.tankShield = false;
    }
  });
}

function resetPhotoChapter() {
  state.photo = createPhotoState();
  setupPhotoLevel(0);
}

function startPhotoGame() {
  resetPhotoChapter();
  state.chapter = "photo";
  document.body.dataset.chapter = "photo";
  renderPhotoUI();
}

function startChaseGame() {
  state.chapter = "chase";
  document.body.dataset.chapter = "chase";
  resetChaseChapter();
  renderChaseShell();
  renderChaseUI();
}

function startOddityGame() {
  state.chapter = "oddity";
  document.body.dataset.chapter = "oddity";
  resetOddityGame();
  renderOddityShell();
  renderOddityUI();
}

function startCoinGame() {
  state.chapter = "coins";
  document.body.dataset.chapter = "coins";
  resetCoinGame();
  renderCoinShell();
  renderCoinUI();
}

function startRaceGame() {
  state.chapter = "race";
  document.body.dataset.chapter = "race";
  resetRaceGame(state.race && state.race.selectedCars);
  renderRaceShell();
  renderRaceUI();
}

function startBoxingGame() {
  state.chapter = "boxing";
  document.body.dataset.chapter = "boxing";
  resetBoxingGame();
  renderBoxingShell();
  renderBoxingUI();
}

function startFlagGame() {
  state.chapter = "flag";
  document.body.dataset.chapter = "flag";
  resetFlagGame(state.flag && state.flag.mode);
  renderFlagShell();
  renderFlagUI();
}

function startTankGame() {
  state.chapter = "tank";
  document.body.dataset.chapter = "tank";
  resetTankGame();
  renderTankShell();
  renderTankUI();
}

function goHome() {
  state.chapter = "menu";
  document.body.dataset.chapter = "menu";
  renderMenuUI();
}

function renderMenuUI() {
  clearActionButtonStates();
  elements.heroEyebrow.textContent = "Game Select";
  elements.heroTitle.textContent = "主页面 · 选择一个游戏开始";
  elements.heroLede.textContent = "这里不再是顺序闯关，而是一个主页面。你可以直接进入拍照游戏、追逐躲避游戏、“转的不一样”、“金币猜猜猜”、“小车冲冲冲”、“拳击小人大乱斗”、“飘飘举旗”，或者第八个“火柴人大战坦克”。";

  elements.statLabelOne.textContent = "可选游戏";
  elements.statValueOne.textContent = "8";
  elements.statLabelTwo.textContent = "拍照最高单拍";
  elements.statValueTwo.textContent = String(state.photo.bestScore);
  elements.statLabelThree.textContent = "追逐 / 找不同 / 金币 / 赛车 / 拳击 / 举旗 / 坦克";
  elements.statValueThree.textContent = `${state.chase.ghostsDefeated} / ${state.oddity.bestStreak} / ${state.coin.wins} / ${state.race.wins} / ${state.boxing.wins} / ${state.flag.wins} / ${state.tank.wins}`;
}

function setupPhotoLevel(levelIndex) {
  const photo = state.photo;

  photo.levelIndex = levelIndex;
  photo.sequence = buildPhotoSequence(PHOTO_LEVELS[levelIndex]);
  photo.target = pickPhotoTarget(photo.sequence, photo.target && photo.target.key);
  photo.lastShot = null;
  photo.levelShots = 0;
  photo.lastScore = 0;
  photo.levelCleared = false;
  photo.levelStartAt = performance.now();
  photo.lastShotAt = 0;
  renderPhotoTargetPhoto();
  renderPhotoShotPlaceholder();
}

function buildPhotoSequence(level) {
  const sequence = [];
  const firstKey = makePhotoStateKey(0, level);

  for (let step = 0; step < 240; step += 1) {
    const pose = (step * level.poseStride) % PHOTO_POSES.length;
    const beeSlot = (step * level.beeStride) % BEE_SLOTS;
    const key = `${pose}-${beeSlot}`;

    if (step > 0 && key === firstKey) {
      break;
    }

    sequence.push({ step, pose, beeSlot, key });
  }

  return sequence;
}

function makePhotoStateKey(step, level) {
  return `${(step * level.poseStride) % PHOTO_POSES.length}-${(step * level.beeStride) % BEE_SLOTS}`;
}

function pickPhotoTarget(sequence, previousKey) {
  const choices = sequence.filter((item) => item.step > 0 && item.key !== previousKey);
  const picked = choices[Math.floor(Math.random() * choices.length)] || sequence[0];
  return { ...picked };
}

function getCurrentPhotoState(now = performance.now()) {
  const photo = state.photo;
  const level = PHOTO_LEVELS[photo.levelIndex];
  const elapsed = Math.max(0, now - photo.levelStartAt);
  const stepIndex = Math.floor(elapsed / level.stepMs) % photo.sequence.length;
  return photo.sequence[stepIndex];
}

function takePhotoShot() {
  const photo = state.photo;

  if (photo.chapterCleared) {
    renderPhotoUI();
    return;
  }

  if (photo.levelCleared) {
    renderPhotoUI();
    return;
  }

  const now = performance.now();

  if (now - photo.lastShotAt < 140) {
    return;
  }

  photo.lastShotAt = now;
  photo.lastShot = { ...getCurrentPhotoState(now) };
  photo.lastScore = scorePhotoShot(photo.lastShot, photo.target);
  photo.levelShots += 1;
  photo.bestScore = Math.max(photo.bestScore, photo.lastScore);
  photo.totalScore += photo.lastScore;
  photo.levelCleared = photo.lastShot.key === photo.target.key;

  if (photo.levelCleared) {
    photo.perfectCount += 1;

    if (photo.levelIndex === PHOTO_LEVELS.length - 1) {
      photo.chapterCleared = true;
    }
  }

  renderPhotoShotPhoto();
  renderPhotoUI();
  flashPhoto();
}

function scorePhotoShot(shot, target) {
  if (shot.key === target.key) {
    return 100;
  }

  const poseGap = circularDistance(shot.pose, target.pose, PHOTO_POSES.length);
  const beeGap = circularDistance(shot.beeSlot, target.beeSlot, BEE_SLOTS);
  let score = 100 - poseGap * 18 - beeGap * 6;

  if (shot.pose === target.pose) {
    score += 8;
  }

  if (shot.beeSlot === target.beeSlot) {
    score += 6;
  }

  return clamp(Math.round(score), 0, 99);
}

function rerollPhotoTarget() {
  const photo = state.photo;

  if (photo.levelCleared || photo.chapterCleared) {
    return;
  }

  photo.target = pickPhotoTarget(photo.sequence, photo.target && photo.target.key);
  renderPhotoTargetPhoto();
  renderPhotoUI();
}

function advancePhotoChapter() {
  const photo = state.photo;

  if (photo.chapterCleared) {
    startPhotoGame();
    return;
  }

  if (!photo.levelCleared) {
    return;
  }

  setupPhotoLevel(photo.levelIndex + 1);
  renderPhotoUI();
}

function resetChaseChapter() {
  const chase = createChaseState();
  chase.status = "running";
  chase.obstacles = buildChaseCourse(chase.goalX);
  chase.log = [
    "追逐游戏开始。墙只能换道，路障和管道可以跳。",
    "有些管道会喷幽灵，有些管道会喷星星。"
  ];
  chase.logDirty = true;
  state.chase = chase;
}

function resetOddityGame() {
  const previous = state.oddity || {};
  const oddity = createOddityState(previous);
  oddity.status = "running";
  oddity.log = [
    "转的不一样开始。四个圆圈里有三个相同小人，只有一个不一样。",
    "点圆圈或者按 1-4 选出那个不一样的。"
  ];
  oddity.logDirty = true;
  state.oddity = oddity;
  setupOddityRound();
}

function resetCoinGame() {
  const previous = state.coin || {};
  const coin = createCoinState(previous);
  coin.status = "running";
  coin.log = [
    "金币猜猜猜开始。好多金币围成一个圈，像摩天轮一样一直在转。",
    "一共 4 轮，每一轮速度更快，而且背景会换。"
  ];
  coin.logDirty = true;
  state.coin = coin;
  setupCoinRound();
}

function resetRaceGame(selectedCars = RACE_SETTINGS.defaultCars) {
  const previous = state.race || {};
  const race = createRaceState(previous);
  race.selectedCars = clamp(selectedCars || previous.selectedCars || RACE_SETTINGS.defaultCars, RACE_SETTINGS.minCars, RACE_SETTINGS.maxCars);
  race.message = "先选 4 到 8 台车，再按“开始比赛”进入竞争赛。";
  race.log = [
    "小车冲冲冲准备中。先选好参赛车辆数量。",
    "比赛里会有改锥、围栏，还有蘑菇、喇叭、章鱼、无敌星、食人花和火焰球。"
  ];
  race.logDirty = true;
  state.race = race;
}

function resetBoxingGame() {
  const previous = state.boxing || {};
  const boxing = createBoxingState(previous);
  boxing.message = buildBoxingSetupMessage(boxing);
  boxing.log = [
    "拳击小人大乱斗准备中。先选模式、人数和胜利方法。",
    "1v1 是你和电脑单挑；群体 PK 可以冲击倒胜利，也可以走元素宝石路线。"
  ];
  boxing.logDirty = true;
  state.boxing = boxing;
  clearBoxingInput();
}

function resetFlagGame(mode = "duel") {
  const previous = state.flag || {};
  const flag = createFlagState(previous);
  flag.mode = mode || previous.mode || "duel";
  flag.message = buildFlagSetupMessage(flag);
  flag.rival.resultText = flag.mode === "solo" ? "未开启" : "待命";
  flag.log = [
    "飘飘举旗准备中。指挥官会拿白旗和红旗做假动作。",
    flag.mode === "solo"
      ? "单人练习里只要连续看对 7 轮就通关。"
      : "电脑竞速里如果你更慢，或者被假动作骗到，就会掉下去。"
  ];
  flag.logDirty = true;
  state.flag = flag;
}

function resetTankGame() {
  const previous = state.tank || {};
  const tank = createTankState(previous);
  tank.message = "火柴人冲出去了。第一波坦克已经在前面冒头。";
  tank.log = [
    "火柴人大战坦克开始。你会自动往前走。",
    "空格跳跃，A 或左键举盾，D 或右键挥激光剑。"
  ];
  tank.logDirty = true;
  input.tankShield = false;
  state.tank = tank;
}

function buildBoxingSetupMessage(boxing = state.boxing) {
  if (boxing.mode === "duel") {
    return "当前是 1v1。你和电脑单挑，把电脑打死就算玩家胜利。";
  }

  return boxing.victoryMode === "gems"
    ? `当前是 ${boxing.fighterCount} 人群体 PK。需要先打机器人拿元素，再击碎 8 个藏在机器人身体里的宝石。`
    : `当前是 ${boxing.fighterCount} 人群体 PK。你和其他人会互殴，打死所有别人就能赢。`;
}

function getBoxingSetupCursors(boxing = state.boxing) {
  return boxing.mode === "duel" ? ["mode"] : ["mode", "count", "victory"];
}

function moveBoxingSetupCursor(delta) {
  const boxing = state.boxing;

  if (state.chapter !== "boxing" || boxing.phase !== "setup") {
    return;
  }

  const cursors = getBoxingSetupCursors(boxing);
  const currentIndex = Math.max(0, cursors.indexOf(boxing.setupCursor));
  boxing.setupCursor = cursors[(currentIndex + delta + cursors.length) % cursors.length];
  renderBoxingUI();
}

function changeBoxingSetupValue(delta) {
  const boxing = state.boxing;

  if (state.chapter !== "boxing" || boxing.phase !== "setup") {
    return;
  }

  if (boxing.setupCursor === "mode") {
    boxing.mode = boxing.mode === "duel" ? "group" : "duel";

    if (boxing.mode === "duel") {
      boxing.victoryMode = "wipeout";
      boxing.setupCursor = "mode";
    } else {
      boxing.victoryMode = boxing.victoryMode === "wipeout" ? "gems" : boxing.victoryMode;
    }
  } else if (boxing.setupCursor === "count") {
    boxing.fighterCount = clamp(boxing.fighterCount + delta, BOXING_SETTINGS.minGroupFighters, BOXING_SETTINGS.maxGroupFighters);
  } else if (boxing.setupCursor === "victory") {
    boxing.victoryMode = boxing.victoryMode === "gems" ? "wipeout" : "gems";
  }

  boxing.message = buildBoxingSetupMessage(boxing);
  renderBoxingUI();
}

function handleBoxingPrimaryAction() {
  if (state.chapter !== "boxing") {
    return;
  }

  if (state.boxing.phase === "setup") {
    changeBoxingSetupValue(-1);
    return;
  }

  if (state.boxing.phase === "running") {
    nudgeBoxingPlayer(-1, 0);
    return;
  }

  resetBoxingGame();
  renderBoxingShell();
  renderBoxingUI();
}

function handleBoxingSecondaryAction() {
  if (state.chapter !== "boxing") {
    return;
  }

  if (state.boxing.phase === "setup") {
    beginBoxingMatch();
    return;
  }

  if (state.boxing.phase === "running") {
    playerBoxingPunch();
    return;
  }

  goHome();
}

function handleBoxingTertiaryAction() {
  if (state.chapter !== "boxing") {
    return;
  }

  if (state.boxing.phase === "setup") {
    changeBoxingSetupValue(1);
    return;
  }

  if (state.boxing.phase === "running") {
    nudgeBoxingPlayer(1, 0);
    return;
  }

  playBoxingVictoryMusic();
}

function beginBoxingMatch() {
  const boxing = state.boxing;

  if (state.chapter !== "boxing" || boxing.phase !== "setup") {
    return;
  }

  const fighterCount = boxing.mode === "duel" ? 2 : boxing.fighterCount;

  boxing.phase = "running";
  boxing.status = "running";
  boxing.elapsed = 0;
  boxing.finishTimer = 0;
  boxing.cameraShake = 0;
  boxing.inventory = Array(BOXING_ELEMENTS.length).fill(0);
  boxing.brokenGemCount = 0;
  boxing.orbs = [];
  boxing.hitBursts = [];
  boxing.fighters = buildBoxingRoster(fighterCount, boxing.mode);
  boxing.guardians = boxing.mode === "group" && boxing.victoryMode === "gems" ? buildBoxingGuardians() : [];
  boxing.message = boxing.mode === "duel"
    ? "1v1 开始。把电脑打死，玩家就胜利。"
    : (boxing.victoryMode === "gems"
      ? "群体宝石战开始。先揍机器人拿元素，再用对应元素击碎宝石机器人。"
      : "群体击倒战开始。场上所有人都会互殴，活到最后。");
  pushBoxingLog(boxing.mode === "duel" ? "单挑开始，玩家对电脑。" : `${fighterCount} 人群体 PK 开始。`);
  clearBoxingInput();
}

function buildBoxingRoster(count, mode) {
  const fighters = [];
  const radius = Math.min(BOXING_SETTINGS.arenaHalfWidth, BOXING_SETTINGS.arenaHalfHeight) - 34;

  for (let index = 0; index < count; index += 1) {
    if (index === 0) {
      fighters.push(createBoxingFighter(index, "你", "#ff6e73", "#fff2ef", 0, 0, true, mode));
      continue;
    }

    const angle = (index / Math.max(1, count - 1)) * Math.PI * 2;
    const x = Math.cos(angle) * radius * 0.78;
    const y = Math.sin(angle) * radius * 0.72;
    fighters.push(createBoxingFighter(index, `机器人 ${index}`, RACE_CAR_PALETTE[index % RACE_CAR_PALETTE.length].color, "#f7f0ea", x, y, false, mode));
  }

  return fighters;
}

function createBoxingFighter(index, name, color, gloveColor, x, y, isPlayer, mode) {
  return {
    id: `boxing-fighter-${index}`,
    name,
    color,
    gloveColor,
    isPlayer,
    x,
    y,
    vx: 0,
    vy: 0,
    facingX: isPlayer ? 1 : (Math.random() < 0.5 ? -1 : 1),
    facingY: 0,
    speed: BOXING_SETTINGS.moveSpeed * (isPlayer ? 1 : randomBetween(0.82, 0.96)),
    hp: mode === "duel" ? (isPlayer ? 170 : 150) : (isPlayer ? 150 : 92),
    maxHp: mode === "duel" ? (isPlayer ? 170 : 150) : (isPlayer ? 150 : 92),
    alive: true,
    punchCooldown: randomBetween(0.15, 0.85),
    hitTimer: 0,
    respawnTimer: 0,
    thinkTimer: randomBetween(0.18, 0.52)
  };
}

function buildBoxingGuardians() {
  const guardians = [];
  const radiusX = BOXING_SETTINGS.arenaHalfWidth - 56;
  const radiusY = BOXING_SETTINGS.arenaHalfHeight - 50;

  for (let index = 0; index < BOXING_ELEMENTS.length; index += 1) {
    const angle = (-Math.PI / 2) + (index / BOXING_ELEMENTS.length) * Math.PI * 2;
    guardians.push({
      id: `guardian-${BOXING_ELEMENTS[index].id}`,
      elementIndex: index,
      x: Math.cos(angle) * radiusX,
      y: Math.sin(angle) * radiusY,
      destroyed: false,
      pulse: Math.random() * Math.PI * 2
    });
  }

  return guardians;
}

function updateBoxing(dt) {
  const boxing = state.boxing;

  boxing.elapsed += dt;
  boxing.cameraShake = Math.max(0, boxing.cameraShake - dt * 1.8);
  boxing.playerPunchCooldown = Math.max(0, boxing.playerPunchCooldown - dt);
  boxing.hitBursts.forEach((burst) => {
    burst.life = Math.max(0, burst.life - dt);
    burst.y -= dt * 24;
  });
  boxing.hitBursts = boxing.hitBursts.filter((burst) => burst.life > 0);

  if (boxing.phase !== "running") {
    return;
  }

  const player = getBoxingPlayer();

  if (player && player.alive) {
    updateBoxingPlayerMovement(player, dt);
  }

  boxing.fighters.forEach((fighter) => {
    fighter.punchCooldown = Math.max(0, fighter.punchCooldown - dt);
    fighter.hitTimer = Math.max(0, fighter.hitTimer - dt);

    if (!fighter.alive) {
      if (boxing.mode === "group" && boxing.victoryMode === "gems" && !fighter.isPlayer) {
        fighter.respawnTimer = Math.max(0, fighter.respawnTimer - dt);

        if (fighter.respawnTimer === 0) {
          respawnBoxingFighter(fighter);
        }
      }

      return;
    }

    if (!fighter.isPlayer) {
      updateBoxingAI(fighter, dt);
    }

    fighter.x += fighter.vx * dt;
    fighter.y += fighter.vy * dt;
    fighter.vx *= Math.max(0, 1 - dt * 5.2);
    fighter.vy *= Math.max(0, 1 - dt * 5.2);
    clampBoxingFighterPosition(fighter);
  });

  updateBoxingOrbs(dt);
  evaluateBoxingOutcome();
}

function updateBoxingPlayerMovement(player, dt) {
  const moveX = (input.boxingRight ? 1 : 0) - (input.boxingLeft ? 1 : 0);
  const moveY = (input.boxingDown ? 1 : 0) - (input.boxingUp ? 1 : 0);

  if (moveX === 0 && moveY === 0) {
    return;
  }

  const distance = Math.hypot(moveX, moveY) || 1;
  const velocityX = (moveX / distance) * player.speed;
  const velocityY = (moveY / distance) * player.speed;
  player.x += velocityX * dt;
  player.y += velocityY * dt;
  player.facingX = moveX / distance;
  player.facingY = moveY / distance;
  clampBoxingFighterPosition(player);
}

function updateBoxingAI(fighter, dt) {
  fighter.thinkTimer -= dt;

  const target = pickNearestBoxingTarget(fighter);

  if (!target) {
    return;
  }

  const dx = target.x - fighter.x;
  const dy = target.y - fighter.y;
  const distance = Math.hypot(dx, dy) || 1;

  fighter.facingX = dx / distance;
  fighter.facingY = dy / distance;

  if (distance > BOXING_SETTINGS.punchRange * 0.84) {
    fighter.vx += fighter.facingX * fighter.speed * dt * 7.2;
    fighter.vy += fighter.facingY * fighter.speed * dt * 7.2;
  }

  if (distance <= BOXING_SETTINGS.punchRange && fighter.punchCooldown === 0) {
    boxingPunchFighter(fighter, target);
  }

  if (fighter.thinkTimer <= 0) {
    fighter.thinkTimer = randomBetween(0.12, 0.42);
    fighter.vx += randomBetween(-12, 12);
    fighter.vy += randomBetween(-12, 12);
  }
}

function pickNearestBoxingTarget(source) {
  const others = state.boxing.fighters.filter((fighter) => fighter.id !== source.id && fighter.alive);

  if (others.length === 0) {
    return null;
  }

  others.sort((left, right) => boxingTargetDistance(source, left) - boxingTargetDistance(source, right));
  return others[0];
}

function boxingTargetDistance(source, target) {
  return Math.hypot(target.x - source.x, target.y - source.y);
}

function nudgeBoxingPlayer(dx, dy) {
  const player = getBoxingPlayer();

  if (state.chapter !== "boxing" || state.boxing.phase !== "running" || !player || !player.alive) {
    return;
  }

  player.x += dx * 28;
  player.y += dy * 28;

  if (dx !== 0 || dy !== 0) {
    const magnitude = Math.hypot(dx, dy) || 1;
    player.facingX = dx / magnitude;
    player.facingY = dy / magnitude;
  }

  clampBoxingFighterPosition(player);
}

function playerBoxingPunch() {
  const boxing = state.boxing;
  const player = getBoxingPlayer();

  if (state.chapter !== "boxing" || boxing.phase !== "running" || !player || !player.alive || boxing.playerPunchCooldown > 0 || player.punchCooldown > 0) {
    return;
  }

  boxing.playerPunchCooldown = 0.18;
  player.punchCooldown = 0.32;

  if (boxing.mode === "group" && boxing.victoryMode === "gems" && attemptPunchGuardian(player)) {
    return;
  }

  const targets = boxing.fighters
    .filter((fighter) => !fighter.isPlayer && fighter.alive)
    .sort((left, right) => boxingTargetDistance(player, left) - boxingTargetDistance(player, right));
  const target = targets.find((fighter) => boxingTargetDistance(player, fighter) <= BOXING_SETTINGS.punchRange);

  if (!target) {
    boxing.message = "这一拳挥空了，继续贴近一点再打。";
    return;
  }

  boxingPunchFighter(player, target);
}

function attemptPunchGuardian(player) {
  const boxing = state.boxing;
  const guardian = boxing.guardians
    .filter((item) => !item.destroyed)
    .sort((left, right) => Math.hypot(left.x - player.x, left.y - player.y) - Math.hypot(right.x - player.x, right.y - player.y))[0];

  if (!guardian || Math.hypot(guardian.x - player.x, guardian.y - player.y) > BOXING_SETTINGS.punchRange + 12) {
    return false;
  }

  const element = BOXING_ELEMENTS[guardian.elementIndex];

  if (boxing.inventory[guardian.elementIndex] <= 0) {
    boxing.message = `这台机器人里藏着 ${element.label} 宝石。你还没吃到对应元素。`;
    pushBoxingLog(`靠近了 ${element.label} 宝石机器人，但还缺对应元素。`);
    spawnBoxingBurst(guardian.x, guardian.y, element.color, "挡住");
    boxing.cameraShake = Math.max(boxing.cameraShake, 0.18);
    return true;
  }

  boxing.inventory[guardian.elementIndex] -= 1;
  guardian.destroyed = true;
  boxing.brokenGemCount += 1;
  boxing.message = `${element.label} 宝石被击碎了。还剩 ${BOXING_ELEMENTS.length - boxing.brokenGemCount} 个。`;
  pushBoxingLog(`你击碎了 ${element.label} 宝石机器人。`);
  spawnBoxingBurst(guardian.x, guardian.y, element.color, "碎裂");
  boxing.cameraShake = Math.max(boxing.cameraShake, 0.32);
  return true;
}

function boxingPunchFighter(attacker, target) {
  const boxing = state.boxing;

  if (!attacker.alive || !target.alive) {
    return;
  }

  attacker.punchCooldown = attacker.isPlayer ? 0.32 : randomBetween(0.52, 0.88);
  target.hp = Math.max(0, target.hp - BOXING_SETTINGS.punchDamage);
  target.hitTimer = 0.24;
  target.vx += attacker.facingX * 180;
  target.vy += attacker.facingY * 180;
  spawnBoxingBurst(target.x, target.y - 8, attacker.color, `${BOXING_SETTINGS.punchDamage}`);
  boxing.cameraShake = Math.max(boxing.cameraShake, 0.16);

  if (attacker.isPlayer) {
    boxing.message = `这一拳打中了 ${target.name}。`;
  } else if (target.isPlayer) {
    boxing.message = `${attacker.name} 一拳打中了你。`;
    pushBoxingLog(boxing.message);
  }

  if (target.hp === 0) {
    handleBoxingKO(target, attacker);
  }
}

function handleBoxingKO(victim, attacker) {
  const boxing = state.boxing;

  victim.alive = false;
  victim.hitTimer = 0.7;
  victim.respawnTimer = boxing.mode === "group" && boxing.victoryMode === "gems" && !victim.isPlayer ? BOXING_SETTINGS.respawnDelay : 0;

  if (!victim.isPlayer) {
    maybeDropBoxingOrb(victim);
  }

  if (attacker.isPlayer) {
    pushBoxingLog(`你把 ${victim.name} 打趴下了。`);
  } else if (victim.isPlayer) {
    boxing.message = `${attacker.name} 把你打趴下了。`;
    pushBoxingLog(boxing.message);
  } else {
    pushBoxingLog(`${attacker.name} 把 ${victim.name} 打趴下了。`);
  }
}

function maybeDropBoxingOrb(victim) {
  const boxing = state.boxing;

  if (boxing.mode !== "group" || boxing.victoryMode !== "gems") {
    return;
  }

  const remainingIndexes = boxing.guardians.filter((guardian) => !guardian.destroyed).map((guardian) => guardian.elementIndex);
  const elementIndex = remainingIndexes.length > 0
    ? remainingIndexes[Math.floor(Math.random() * remainingIndexes.length)]
    : Math.floor(Math.random() * BOXING_ELEMENTS.length);

  boxing.orbs.push({
    id: `orb-${boxing.orbs.length}-${Math.round(boxing.elapsed * 1000)}`,
    elementIndex,
    x: victim.x,
    y: victim.y,
    life: 10,
    bob: Math.random() * Math.PI * 2
  });
}

function updateBoxingOrbs(dt) {
  const boxing = state.boxing;
  const player = getBoxingPlayer();

  boxing.orbs.forEach((orb) => {
    orb.life = Math.max(0, orb.life - dt);
    orb.bob += dt * 3.2;
  });

  boxing.orbs = boxing.orbs.filter((orb) => {
    if (orb.life <= 0) {
      return false;
    }

    if (!player || !player.alive) {
      return true;
    }

    if (Math.hypot(player.x - orb.x, player.y - orb.y) > 30) {
      return true;
    }

    boxing.inventory[orb.elementIndex] += 1;
    const element = BOXING_ELEMENTS[orb.elementIndex];
    boxing.message = `吃到了 ${element.label} 元素。现在可以击碎对应宝石。`;
    pushBoxingLog(`你吃到了 ${element.label} 元素。`);
    return false;
  });
}

function respawnBoxingFighter(fighter) {
  const player = getBoxingPlayer();
  const angle = Math.random() * Math.PI * 2;
  const radius = Math.min(BOXING_SETTINGS.arenaHalfWidth, BOXING_SETTINGS.arenaHalfHeight) - 24;
  fighter.x = Math.cos(angle) * radius * 0.7;
  fighter.y = Math.sin(angle) * radius * 0.62;

  if (player && Math.hypot(player.x - fighter.x, player.y - fighter.y) < 90) {
    fighter.x *= -1;
    fighter.y *= -1;
  }

  fighter.hp = fighter.maxHp;
  fighter.alive = true;
  fighter.vx = 0;
  fighter.vy = 0;
  fighter.hitTimer = 0;
  fighter.punchCooldown = 0.66;
  fighter.respawnTimer = 0;
}

function evaluateBoxingOutcome() {
  const boxing = state.boxing;
  const player = getBoxingPlayer();

  if (!player || !player.alive) {
    completeBoxingMatch(false, boxing.mode === "duel" ? "电脑把你打死了，这场 1v1 你输了。" : "你已经被打死了，这场乱斗结束。");
    return;
  }

  if (boxing.mode === "duel") {
    const enemyAlive = boxing.fighters.some((fighter) => !fighter.isPlayer && fighter.alive);

    if (!enemyAlive) {
      completeBoxingMatch(true, "电脑已经被你打死了，玩家胜利。");
    }

    return;
  }

  if (boxing.victoryMode === "gems") {
    if (boxing.brokenGemCount >= BOXING_ELEMENTS.length) {
      completeBoxingMatch(true, "八个宝石已经全部击碎，这条元素胜利路线完成。");
    }

    return;
  }

  const enemyAlive = boxing.fighters.some((fighter) => !fighter.isPlayer && fighter.alive);

  if (!enemyAlive) {
    completeBoxingMatch(true, "所有其他人都被打死了，你活到了最后。");
  }
}

function completeBoxingMatch(isWin, reason) {
  const boxing = state.boxing;

  if (boxing.phase !== "running") {
    return;
  }

  boxing.phase = "finished";
  boxing.status = isWin ? "win" : "lose";
  boxing.message = reason;
  clearBoxingInput();

  if (isWin) {
    boxing.wins += 1;
    boxing.clears += 1;
    pushBoxingLog("拳击小人大乱斗通关。");
    playBoxingVictoryMusic();
  } else {
    pushBoxingLog("这场拳击乱斗失败了。");
  }
}

function clearBoxingInput() {
  input.boxingLeft = false;
  input.boxingRight = false;
  input.boxingUp = false;
  input.boxingDown = false;
}

function clampBoxingFighterPosition(fighter) {
  fighter.x = clamp(fighter.x, -BOXING_SETTINGS.arenaHalfWidth, BOXING_SETTINGS.arenaHalfWidth);
  fighter.y = clamp(fighter.y, -BOXING_SETTINGS.arenaHalfHeight, BOXING_SETTINGS.arenaHalfHeight);
}

function spawnBoxingBurst(x, y, color, label) {
  state.boxing.hitBursts.push({
    x,
    y,
    color,
    label,
    life: 0.64
  });
}

function pushBoxingLog(text) {
  state.boxing.log.unshift(text);
  state.boxing.log = state.boxing.log.slice(0, 6);
  state.boxing.logDirty = true;
}

function getBoxingPlayer() {
  return state.boxing.fighters.find((fighter) => fighter.isPlayer) || null;
}

function buildFlagSetupMessage(flag = state.flag) {
  return flag.mode === "solo"
    ? "单人练习模式。连续看对 7 轮，不被指挥官的假动作骗到，就算你通关。"
    : "电脑竞速模式。你和电脑都背着气球飘在空中。谁举错、谁慢半拍，谁就会被射下来。";
}

function getFlagModeLabel(mode = state.flag.mode) {
  return mode === "solo" ? "单人练习" : "电脑竞速";
}

function getFlagRoundGoal() {
  return FLAG_SETTINGS.totalRounds;
}

function beginFlagMatch() {
  const previous = state.flag || {};
  const flag = createFlagState(previous);
  flag.mode = previous.mode || "duel";
  flag.phase = "running";
  flag.status = "running";
  flag.message = flag.mode === "solo"
    ? "看清楚最后真正举起的旗子，别抢在假动作时出手。"
    : "电脑也会一起盯着指挥官。谁更慢，谁先掉下去。";
  flag.log = [
    flag.mode === "solo"
      ? "单人练习开始。连续扛住 7 轮假动作。"
      : "电脑竞速开始。你和电脑都背着气球上天了。",
    "记住：看到最终旗色再举，不然会被假动作骗掉。"
  ];
  flag.logDirty = true;
  state.flag = flag;
  queueNextFlagSignal(true);
}

function queueNextFlagSignal(isFirstRound = false) {
  const flag = state.flag;

  flag.roundNumber = flag.clearedRounds + 1;
  flag.signal = createFlagSignal(flag.roundNumber, flag.mode);
  flag.waitTimer = isFirstRound ? 0.92 : randomBetween(FLAG_SETTINGS.roundDelayMin, FLAG_SETTINGS.roundDelayMax);
  flag.arrow = null;
  flag.finishOutcome = null;
  flag.resultTimer = 0;
  flag.commanderMood = "idle";
  resetFlagContestantRound(flag.player, "待命");
  resetFlagContestantRound(flag.rival, flag.mode === "solo" ? "未开启" : "待命");
  flag.message = `第 ${flag.roundNumber} 轮准备。盯住最后真正举起的旗子。`;
}

function createFlagSignal(roundNumber, mode) {
  const finalFlag = Math.random() < 0.5 ? "white" : "red";
  const fakeFlag = finalFlag === "white" ? "red" : "white";
  const fakeDuration = Math.max(FLAG_SETTINGS.fakeDurationMin, randomBetween(FLAG_SETTINGS.fakeDurationMin, FLAG_SETTINGS.fakeDurationMax) - (roundNumber - 1) * 0.004);
  const swingGap = Math.max(FLAG_SETTINGS.swingGapMin, randomBetween(FLAG_SETTINGS.swingGapMin, FLAG_SETTINGS.swingGapMax) - (roundNumber - 1) * 0.003);
  const responseWindow = clamp(FLAG_SETTINGS.responseWindowBase - (roundNumber - 1) * FLAG_SETTINGS.responseWindowStep, FLAG_SETTINGS.responseWindowMin, FLAG_SETTINGS.responseWindowBase);
  const biteChance = clamp(0.14 + (roundNumber - 1) * 0.035, 0.14, 0.34);
  const freezeChance = clamp(0.05 + (roundNumber - 1) * 0.012, 0.05, 0.14);
  const aiPlan = mode === "duel" ? buildFlagAIPlan(fakeFlag, finalFlag, fakeDuration, responseWindow, biteChance, freezeChance) : null;

  return {
    stage: "waiting",
    currentFlag: null,
    finalFlag,
    fakeFlag,
    fakeDuration,
    swingGap,
    responseWindow,
    timer: 0,
    finalShownAt: 0,
    deadlineAt: 0,
    resolved: false,
    aiPlan
  };
}

function buildFlagAIPlan(fakeFlag, finalFlag, fakeDuration, responseWindow, biteChance, freezeChance) {
  if (Math.random() < freezeChance) {
    return {
      source: "none",
      delay: responseWindow + 0.2,
      flag: null
    };
  }

  if (Math.random() < biteChance) {
    return {
      source: "fake",
      delay: Math.min(fakeDuration - 0.01, randomBetween(0.09, Math.max(0.1, fakeDuration - 0.012))),
      flag: fakeFlag
    };
  }

  return {
    source: "final",
    delay: clamp(randomBetween(0.24, 0.46) - Math.random() * 0.03, 0.16, responseWindow - 0.08),
    flag: finalFlag
  };
}

function resetFlagContestantRound(contestant, standbyText) {
  contestant.choice = null;
  contestant.choiceAt = 0;
  contestant.reactionMs = null;
  contestant.resultText = standbyText;
  contestant.correct = null;
  contestant.falseStart = false;
  contestant.winPose = false;
}

function handleFlagPrimaryAction() {
  const flag = state.flag;

  if (flag.phase === "setup") {
    flag.mode = "solo";
    flag.message = buildFlagSetupMessage(flag);
    renderFlagUI();
    return;
  }

  if (flag.phase === "running") {
    chooseFlag("white");
    return;
  }

  resetFlagGame(flag.mode);
  renderFlagShell();
  renderFlagUI();
}

function handleFlagSecondaryAction() {
  const flag = state.flag;

  if (flag.phase === "setup") {
    flag.mode = "duel";
    flag.message = buildFlagSetupMessage(flag);
    renderFlagUI();
    return;
  }

  if (flag.phase === "running") {
    chooseFlag("red");
    return;
  }

  goHome();
}

function handleFlagTertiaryAction() {
  const flag = state.flag;

  if (flag.phase === "setup") {
    beginFlagMatch();
    renderFlagUI();
    return;
  }

  if (flag.phase === "running") {
    resetFlagGame(flag.mode);
    renderFlagShell();
    renderFlagUI();
    return;
  }

  if (flag.status !== "win") {
    resetFlagGame(flag.mode === "solo" ? "duel" : "solo");
    renderFlagShell();
    renderFlagUI();
    return;
  }

  playFlagVictoryMusic();
}

function chooseFlag(color) {
  const flag = state.flag;
  const signal = flag.signal;

  if (flag.phase !== "running" || !signal) {
    return;
  }

  if (signal.stage !== "fake" && signal.stage !== "final") {
    flag.message = "指挥官还没真的举旗，先别乱举。";
    return;
  }

  if (flag.player.choice) {
    return;
  }

  recordFlagChoice(flag.player, color, flag.elapsed);

  if (flag.player.falseStart) {
    flag.message = `你在假动作时抢举了${getFlagChoiceLabel(color)}。等真正亮旗后就要倒霉了。`;
  } else if (flag.player.correct) {
    flag.message = `你举对了${getFlagChoiceLabel(color)}。看看电脑是不是更慢。`;
  } else {
    flag.message = `你举成了${getFlagChoiceLabel(color)}，但真正答案不是这个。`;
  }
}

function recordFlagChoice(contestant, color, atTime) {
  const flag = state.flag;
  const signal = flag.signal;

  contestant.choice = color;
  contestant.choiceAt = atTime;
  contestant.falseStart = signal.stage === "fake";

  if (contestant.falseStart) {
    contestant.correct = false;
    contestant.resultText = `被${getFlagChoiceLabel(color)}假动作骗了`;
    return;
  }

  contestant.reactionMs = Math.max(0, Math.round((atTime - signal.finalShownAt) * 1000));
  contestant.correct = color === signal.finalFlag;
  contestant.resultText = contestant.correct
    ? `${getFlagChoiceLabel(color)} ${contestant.reactionMs}ms`
    : `${getFlagChoiceLabel(color)} 举错`;
}

function markFlagTimeout(contestant) {
  contestant.choice = "timeout";
  contestant.choiceAt = state.flag.elapsed;
  contestant.reactionMs = null;
  contestant.correct = false;
  contestant.falseStart = false;
  contestant.resultText = "超时";
}

function updateFlag(dt) {
  const flag = state.flag;

  flag.elapsed += dt;
  updateFlagContestant(flag.player, dt);
  updateFlagContestant(flag.rival, dt);
  updateFlagConfetti(dt);

  if (flag.arrow) {
    updateFlagArrow(dt);
  }

  if (flag.phase === "setup" || flag.phase === "finished") {
    return;
  }

  if (flag.phase === "settling") {
    flag.resultTimer += dt;

    if (flag.finishOutcome && flag.resultTimer >= 1.02 && (!flag.arrow || flag.arrow.hit)) {
      finishFlagGame(flag.finishOutcome.isWin, flag.finishOutcome.reason);
    }

    return;
  }

  if (flag.waitTimer > 0) {
    flag.waitTimer = Math.max(0, flag.waitTimer - dt);

    if (flag.waitTimer === 0 && flag.signal) {
      flag.signal.stage = "fake";
      flag.signal.currentFlag = flag.signal.fakeFlag;
      flag.signal.timer = 0;
      flag.commanderMood = "fake";
      flag.message = `第 ${flag.roundNumber} 轮开始。指挥官先虚晃出了一面${getFlagChoiceLabel(flag.signal.fakeFlag)}。`;
    }

    return;
  }

  const signal = flag.signal;

  if (!signal) {
    return;
  }

  signal.timer += dt;

  if (signal.aiPlan && !flag.rival.choice) {
    maybeCommitFlagAI(signal);
  }

  if (signal.stage === "fake" && signal.timer >= signal.fakeDuration) {
    signal.stage = "gap";
    signal.currentFlag = null;
    signal.timer = 0;
    flag.commanderMood = "swing";
    flag.message = "别急，这下还不算，指挥官正在把旗子甩回来。";
    return;
  }

  if (signal.stage === "gap" && signal.timer >= signal.swingGap) {
    signal.stage = "final";
    signal.currentFlag = signal.finalFlag;
    signal.timer = 0;
    signal.finalShownAt = flag.elapsed;
    signal.deadlineAt = flag.elapsed + signal.responseWindow;
    flag.commanderMood = "final";
    flag.message = `真正答案亮出来了：${getFlagChoiceLabel(signal.finalFlag)}。快举一样的。`;
  }

  if (signal.stage !== "final" || signal.resolved) {
    return;
  }

  if (!flag.player.choice && flag.elapsed >= signal.deadlineAt) {
    markFlagTimeout(flag.player);
  }

  if (flag.mode === "duel" && !flag.rival.choice && flag.elapsed >= signal.deadlineAt) {
    markFlagTimeout(flag.rival);
  }

  const playerDone = Boolean(flag.player.choice);
  const rivalDone = flag.mode === "solo" ? true : Boolean(flag.rival.choice);

  if (playerDone && rivalDone) {
    resolveFlagRound();
  }
}

function maybeCommitFlagAI(signal) {
  const flag = state.flag;
  const aiPlan = signal.aiPlan;

  if (!aiPlan || flag.mode !== "duel") {
    return;
  }

  if (aiPlan.source === "fake" && signal.stage === "fake" && signal.timer >= aiPlan.delay) {
    recordFlagChoice(flag.rival, aiPlan.flag, flag.elapsed);
    return;
  }

  if (aiPlan.source === "final" && signal.stage === "final" && flag.elapsed - signal.finalShownAt >= aiPlan.delay) {
    recordFlagChoice(flag.rival, aiPlan.flag, flag.elapsed);
  }
}

function resolveFlagRound() {
  const flag = state.flag;
  const signal = flag.signal;
  const player = flag.player;
  const rival = flag.rival;

  if (!signal || signal.resolved) {
    return;
  }

  signal.resolved = true;

  if (!player.correct) {
    const reason = player.falseStart
      ? `你被${getFlagChoiceLabel(player.choice)}假动作骗到了，指挥官立刻瞄准你的气球。`
      : (player.choice === "timeout"
        ? "你慢了一拍没举旗，指挥官射爆了你的气球。"
        : `你举了${getFlagChoiceLabel(player.choice)}，但真正答案是${getFlagChoiceLabel(signal.finalFlag)}。`);
    triggerFlagArrow("player", reason, false);
    return;
  }

  if (flag.mode === "solo") {
    handleFlagRoundClear(`你在第 ${flag.roundNumber} 轮举对了${getFlagChoiceLabel(signal.finalFlag)}。`);
    return;
  }

  if (!rival.correct) {
    recordFlagRoundClear();
    const reason = rival.falseStart
      ? `电脑被${getFlagChoiceLabel(rival.choice)}假动作骗到了，它先被射破气球掉下去。`
      : (rival.choice === "timeout"
        ? "电脑看愣住了，迟迟没举旗，结果先掉下去了。"
        : `电脑举成了${getFlagChoiceLabel(rival.choice)}，你这轮直接赢了。`);
    triggerFlagArrow("rival", reason, true);
    return;
  }

  const delta = player.reactionMs - rival.reactionMs;

  if (Math.abs(delta) <= FLAG_SETTINGS.tieWindowMs) {
    handleFlagRoundClear(`你和电脑都举对了，几乎同时反应，只差 ${Math.abs(delta)}ms。`);
    return;
  }

  if (delta < 0) {
    recordFlagRoundClear();
    triggerFlagArrow("rival", `你比电脑快了 ${Math.abs(delta)}ms，这轮它先掉下去了。`, true);
    return;
  }

  triggerFlagArrow("player", `你比电脑慢了 ${delta}ms，指挥官把你的气球射破了。`, false);
}

function handleFlagRoundClear(reason) {
  recordFlagRoundClear();
  pushFlagLog(reason);

  if (state.flag.clearedRounds >= getFlagRoundGoal()) {
    const flag = state.flag;
    flag.player.winPose = true;
    finishFlagGame(true, flag.mode === "solo"
      ? "你连续顶住了全部 7 轮假动作，最后还稳稳飘在空中。"
      : "你和电脑硬撑到最后，但你始终没掉下去，这场飘飘举旗算你赢。");
    return;
  }

  queueNextFlagSignal();
  state.flag.message = `${reason} 下一轮会更快。`;
}

function recordFlagRoundClear() {
  const flag = state.flag;
  flag.clearedRounds += 1;
  flag.bestStreak = Math.max(flag.bestStreak, flag.clearedRounds);
}

function triggerFlagArrow(targetKey, reason, isWin) {
  const flag = state.flag;
  const target = targetKey === "player" ? flag.player : flag.rival;
  const startX = 214;
  const startY = 292;
  const targetX = targetKey === "player" ? 758 : 560;
  const targetY = target.y - 104;
  const dx = targetX - startX;
  const dy = targetY - startY;
  const distance = Math.max(1, Math.hypot(dx, dy));

  flag.phase = "settling";
  flag.status = isWin ? "win_pending" : "lose_pending";
  flag.finishOutcome = { targetKey, isWin, reason };
  flag.resultTimer = 0;
  flag.arrow = {
    x: startX,
    y: startY,
    vx: (dx / distance) * FLAG_SETTINGS.arrowSpeed,
    vy: (dy / distance) * FLAG_SETTINGS.arrowSpeed,
    rotation: Math.atan2(dy, dx),
    targetKey,
    hit: false
  };
  flag.commanderMood = "shoot";
  flag.message = reason;
  pushFlagLog(reason);
}

function updateFlagArrow(dt) {
  const flag = state.flag;
  const arrow = flag.arrow;

  if (!arrow || arrow.hit) {
    return;
  }

  arrow.x += arrow.vx * dt;
  arrow.y += arrow.vy * dt;

  const targetX = arrow.targetKey === "player" ? 758 : 560;
  const target = arrow.targetKey === "player" ? flag.player : flag.rival;
  const targetY = target.y - 104;

  if (Math.hypot(arrow.x - targetX, arrow.y - targetY) > 26) {
    return;
  }

  arrow.hit = true;
  target.balloonPop = 0.5;
  target.falling = true;
  target.vy = 0;
  target.winPose = false;

  if (arrow.targetKey === "rival") {
    flag.player.winPose = true;
    flag.commanderMood = "panic";
  } else {
    flag.commanderMood = "shoot";
  }
}

function updateFlagContestant(contestant, dt) {
  if (contestant.balloonPop > 0) {
    contestant.balloonPop = Math.max(0, contestant.balloonPop - dt);
  }

  if (!contestant.falling) {
    return;
  }

  contestant.vy += FLAG_SETTINGS.gravity * dt;
  contestant.y += contestant.vy * dt;

  if (contestant.y > 930) {
    contestant.fallen = true;
  }
}

function finishFlagGame(isWin, reason) {
  const flag = state.flag;

  flag.phase = "finished";
  flag.status = isWin ? "win" : "lose";
  flag.message = reason;
  flag.arrow = null;
  flag.finishOutcome = null;
  flag.signal = null;
  flag.waitTimer = 0;

  if (isWin) {
    flag.wins += 1;
    flag.player.winPose = true;
    spawnFlagConfetti(30);
    pushFlagLog("飘飘举旗通关。");
    playFlagVictoryMusic();
  } else {
    pushFlagLog("飘飘举旗失败了。");
  }
}

function spawnFlagConfetti(count) {
  const confetti = state.flag.confetti;

  for (let index = 0; index < count; index += 1) {
    confetti.push({
      x: randomBetween(140, 880),
      y: randomBetween(-90, 40),
      vx: randomBetween(-60, 60),
      vy: randomBetween(120, 280),
      spin: randomBetween(-5, 5),
      angle: randomBetween(0, Math.PI * 2),
      size: randomBetween(8, 16),
      color: ["#f45b5b", "#f7d95e", "#74d5b3", "#88b7ff", "#fff7ef"][index % 5],
      life: randomBetween(1.4, 2.6)
    });
  }
}

function updateFlagConfetti(dt) {
  const confetti = state.flag.confetti;

  state.flag.confetti = confetti.filter((piece) => {
    piece.life -= dt;

    if (piece.life <= 0) {
      return false;
    }

    piece.x += piece.vx * dt;
    piece.y += piece.vy * dt;
    piece.vy += 180 * dt;
    piece.angle += piece.spin * dt;
    return true;
  });
}

function pushFlagLog(text) {
  state.flag.log.unshift(text);
  state.flag.log = state.flag.log.slice(0, 6);
  state.flag.logDirty = true;
}

function getFlagChoiceLabel(color) {
  if (color === "white") {
    return "白旗";
  }

  if (color === "red") {
    return "红旗";
  }

  return "空手";
}

function handleTankPrimaryAction() {
  if (state.chapter !== "tank") {
    return;
  }

  if (state.tank.status === "running") {
    jumpTankPlayer();
    return;
  }

  resetTankGame();
  renderTankShell();
  renderTankUI();
}

function handleTankSecondaryAction() {
  if (state.chapter !== "tank") {
    return;
  }

  if (state.tank.status === "running") {
    activateTankShieldTap();
    return;
  }

  goHome();
}

function handleTankTertiaryAction() {
  if (state.chapter !== "tank") {
    return;
  }

  if (state.tank.status === "running") {
    useTankSword();
    return;
  }

  if (state.tank.status === "win") {
    playTankVictoryMusic();
    return;
  }

  resetTankGame();
  renderTankShell();
  renderTankUI();
}

function jumpTankPlayer() {
  const tank = state.tank;
  const player = tank.player;

  if (state.chapter !== "tank" || tank.status !== "running" || !player.onGround) {
    return;
  }

  player.onGround = false;
  player.vy = -TANK_SETTINGS.jumpVelocity;
  tank.message = tank.phase === "boss" ? "跳起来躲过 AK 子弹。" : "跳起来，准备踩爆前面的坦克。";
}

function raiseTankShield() {
  if (state.chapter !== "tank" || state.tank.status !== "running") {
    return;
  }

  state.tank.player.shieldTimer = Math.max(state.tank.player.shieldTimer, 0.08);
}

function activateTankShieldTap() {
  const tank = state.tank;

  if (state.chapter !== "tank" || tank.status !== "running") {
    return;
  }

  tank.player.shieldTimer = Math.max(tank.player.shieldTimer, TANK_SETTINGS.shieldTapDuration);
  tank.message = tank.phase === "boss" ? "盾牌举起来了，先挡住这轮扫射。" : "盾牌举起来了，炮弹撞上来就会被挡开。";
}

function useTankSword() {
  const tank = state.tank;
  const player = tank.player;

  if (state.chapter !== "tank" || tank.status !== "running" || player.swordCooldown > 0) {
    return;
  }

  player.swordTimer = TANK_SETTINGS.swordDuration;
  player.swordCooldown = TANK_SETTINGS.swordCooldown;
  tank.message = tank.phase === "boss" ? "激光剑已经甩出去了，瞄着 boss 近身时砍。" : "激光剑亮起来了，近身时可以切碎飞来的火力。";
  resolveTankSwordHits(true);
}

function updateTank(dt) {
  const tank = state.tank;
  const player = tank.player;
  const scrollSpeed = tank.phase === "boss"
    ? TANK_SETTINGS.runSpeed * 0.88
    : (tank.phase === "final" ? TANK_SETTINGS.runSpeed * 1.04 : TANK_SETTINGS.runSpeed);

  tank.elapsed += dt;
  tank.bursts.forEach((burst) => {
    burst.life = Math.max(0, burst.life - dt);
    burst.y -= dt * 34;
  });
  tank.bursts = tank.bursts.filter((burst) => burst.life > 0);

  player.prevY = player.y;
  player.shieldTimer = Math.max(0, player.shieldTimer - dt);
  player.swordTimer = Math.max(0, player.swordTimer - dt);
  player.swordCooldown = Math.max(0, player.swordCooldown - dt);
  player.invulnTimer = Math.max(0, player.invulnTimer - dt);
  player.hurtFlash = Math.max(0, player.hurtFlash - dt);
  player.runCycle += dt * (tank.phase === "boss" ? 6.2 : 8.6);

  if (!player.onGround || player.vy !== 0) {
    player.vy += TANK_SETTINGS.gravity * dt;
    player.y += player.vy * dt;

    if (player.y >= TANK_SETTINGS.groundY) {
      player.y = TANK_SETTINGS.groundY;
      player.vy = 0;
      player.onGround = true;
    }
  }

  if (tank.status !== "running") {
    return;
  }

  if (tank.phase === "running") {
    tank.remainingDistance = Math.max(TANK_SETTINGS.bossTriggerDistance, tank.remainingDistance - scrollSpeed * dt);
    tank.distance = TANK_SETTINGS.totalDistance - tank.remainingDistance;
    tank.spawnTimer -= dt;

    if (tank.spawnTimer <= 0) {
      maybeSpawnTankEnemy();
      tank.spawnTimer = randomBetween(TANK_SETTINGS.tankSpawnMin, TANK_SETTINGS.tankSpawnMax);
    }

    if (tank.remainingDistance <= TANK_SETTINGS.bossTriggerDistance) {
      maybeEnterTankBoss();
    }
  } else if (tank.phase === "boss") {
    tank.distance += scrollSpeed * dt * 0.38;
  } else if (tank.phase === "final") {
    tank.remainingDistance = Math.max(0, tank.remainingDistance - scrollSpeed * dt);
    tank.distance = TANK_SETTINGS.totalDistance - tank.remainingDistance;

    if (tank.flagX !== null) {
      tank.flagX -= scrollSpeed * dt;
    }

    if (tank.remainingDistance === 0 || (tank.flagX !== null && tank.flagX <= player.x + 52)) {
      winTankGame();
      return;
    }
  }

  tank.tanks.forEach((enemy) => {
    enemy.x -= scrollSpeed * dt;
    enemy.tread += dt * 6.8;
    enemy.shootTimer -= dt;

    if (enemy.shotsLeft > 0 && enemy.x <= 780 && enemy.shootTimer <= 0) {
      fireTankShell(enemy);
      enemy.shotsLeft -= 1;
      enemy.shootTimer = randomBetween(0.72, 1.08);
    }
  });
  tank.tanks = tank.tanks.filter((enemy) => !enemy.gone && enemy.x > -180);

  updateTankBoss(dt);

  tank.projectiles.forEach((projectile) => {
    projectile.x += projectile.vx * dt;
    projectile.y += projectile.vy * dt;

    if (projectile.kind === "shell") {
      projectile.vy += TANK_SETTINGS.gravity * 0.74 * dt;
      projectile.rotation += dt * 6.8;
    } else {
      projectile.rotation = Math.atan2(projectile.vy, projectile.vx);
    }
  });
  tank.projectiles = tank.projectiles.filter((projectile) => projectile.x > -120 && projectile.y < 840);

  resolveTankSwordHits(false);
  handleTankEnemyContacts();

  if (tank.status !== "running") {
    return;
  }

  handleTankProjectileContacts();
}

function maybeSpawnTankEnemy() {
  const tank = state.tank;

  if (tank.phase !== "running" || tank.remainingDistance <= TANK_SETTINGS.bossTriggerDistance + 140) {
    return;
  }

  if (tank.tanks.some((enemy) => enemy.x > 760)) {
    return;
  }

  tank.tanks.push({
    id: `tank-enemy-${Math.round(performance.now() * 10)}-${tank.tanks.length}`,
    x: 1060 + randomBetween(0, 90),
    width: TANK_SETTINGS.tankWidth + randomBetween(-6, 12),
    height: TANK_SETTINGS.tankHeight + randomBetween(-4, 6),
    tread: Math.random() * Math.PI * 2,
    shotsLeft: randomInt(1, 2),
    shootTimer: randomBetween(0.52, 1.08),
    gone: false
  });
}

function fireTankShell(enemy) {
  state.tank.projectiles.push({
    kind: "shell",
    x: enemy.x - enemy.width * 0.34,
    y: TANK_SETTINGS.groundY - enemy.height - 14,
    vx: -TANK_SETTINGS.shellSpeed,
    vy: randomBetween(-420, -352),
    radius: 16,
    rotation: 0,
    fromBoss: false
  });
}

function handleTankEnemyContacts() {
  const tank = state.tank;
  const player = tank.player;
  const playerLeft = player.x - 20;
  const playerRight = player.x + 20;

  for (const enemy of tank.tanks) {
    if (enemy.gone) {
      continue;
    }

    const left = enemy.x - enemy.width / 2;
    const right = enemy.x + enemy.width / 2;
    const top = TANK_SETTINGS.groundY - enemy.height - 6;
    const roofLeft = left - 18;
    const roofRight = right + 18;
    const roofOverlap = playerRight >= roofLeft && playerLeft <= roofRight;
    const bodyOverlap = playerRight >= left && playerLeft <= right;

    if (!roofOverlap) {
      continue;
    }

    // Any downward landing onto the tank roof counts, not just the exact middle line.
    const stomped = player.vy > 0
      && player.prevY <= top + 10
      && player.y >= top - 42
      && player.y <= top + 22;

    if (stomped) {
      destroyTankEnemy(enemy);
      player.vy = -TANK_SETTINGS.jumpVelocity * 0.58;
      player.onGround = false;
      player.y = top - 26;
      continue;
    }

    if (bodyOverlap && player.y > top - 24) {
      damageTankPlayer("你直接撞上坦克了。");
      return;
    }
  }
}

function handleTankProjectileContacts() {
  const tank = state.tank;
  const player = tank.player;
  const shieldActive = isTankShieldActive();
  const playerLeft = player.x - 20;
  const playerRight = player.x + 20;
  const playerTop = player.y - 96;
  const playerBottom = player.y + 4;
  const shieldX = player.x + 28;
  const shieldY = player.y - 52;

  tank.projectiles = tank.projectiles.filter((projectile) => {
    const hitShield = shieldActive
      && projectile.x <= shieldX + 36
      && projectile.x >= shieldX - 14
      && Math.abs(projectile.y - shieldY) <= 60;

    if (hitShield) {
      tank.blockStreak += 1;
      tank.bestBlockStreak = Math.max(tank.bestBlockStreak, tank.blockStreak);
      tank.message = projectile.fromBoss ? "盾牌挡住了一串 AK 子弹。" : "盾牌挡住了飞来的炮弹。";
      spawnTankBurst(projectile.x, projectile.y, "#8fd8ff", "挡");

      if (tank.blockStreak === 1 || tank.blockStreak % 3 === 0) {
        pushTankLog(tank.message);
      }

      return false;
    }

    const hitBody = projectile.x >= playerLeft - projectile.radius
      && projectile.x <= playerRight + projectile.radius
      && projectile.y >= playerTop - projectile.radius
      && projectile.y <= playerBottom + projectile.radius;

    if (hitBody) {
      damageTankPlayer(projectile.fromBoss ? "AK 子弹打中火柴人了。" : "炮弹砸中火柴人了。");
      return false;
    }

    return true;
  });
}

function resolveTankSwordHits(fromAction) {
  const tank = state.tank;
  const player = tank.player;

  if (player.swordTimer <= 0) {
    return;
  }

  const slashX = player.x + 66;
  const slashY = player.y - 54;
  let sliced = 0;

  tank.projectiles = tank.projectiles.filter((projectile) => {
    const inRange = Math.abs(projectile.x - slashX) <= 68 && Math.abs(projectile.y - slashY) <= 72;

    if (!inRange) {
      return true;
    }

    sliced += 1;
    spawnTankBurst(projectile.x, projectile.y, projectile.fromBoss ? "#ffd66a" : "#8cf7ff", "斩");
    return false;
  });

  if (tank.phase === "boss" && tank.boss.active && tank.boss.hitCooldown === 0) {
    const boss = tank.boss;
    const bossInRange = Math.abs(boss.x - slashX) <= 118 && Math.abs(boss.y - slashY) <= 108;

    if (bossInRange) {
      boss.hp = Math.max(0, boss.hp - 1);
      boss.hitCooldown = 0.56;
      boss.state = "hover";
      boss.attackTimer = 0;
      boss.fireTimer = 0.22;
      tank.score += 180;
      tank.bestScore = Math.max(tank.bestScore, tank.score);
      player.bossHits += 1;
      spawnTankBurst(boss.x, boss.y, "#8cf7ff", "砍中");
      tank.message = `激光剑砍中了 boss。还剩 ${boss.hp} 格血。`;
      pushTankLog(tank.message);

      if (boss.hp === 0) {
        defeatTankBoss();
      }

      return;
    }
  }

  if (sliced > 0 && fromAction) {
    tank.message = `激光剑切开了 ${sliced} 发火力。`;
  }
}

function updateTankBoss(dt) {
  const tank = state.tank;
  const boss = tank.boss;
  const player = tank.player;

  if (!boss.active || tank.status !== "running") {
    return;
  }

  boss.hitCooldown = Math.max(0, boss.hitCooldown - dt);

  if (boss.state === "enter") {
    boss.intro = Math.min(1.2, boss.intro + dt);
    boss.x = mix(1080, 780, clamp(boss.intro / 1.1, 0, 1));
    boss.y = boss.baseY + Math.sin(tank.elapsed * 2.8) * 34;

    if (boss.intro >= 1.1) {
      boss.state = "hover";
      tank.message = "大 boss 冲进来了，穿着飞行装拿着 AK47 开始扫射。";
      pushTankLog("最后的大 boss 登场了，穿着飞行装还抱着 AK47。");
    }

    return;
  }

  if (boss.state === "hover") {
    boss.fireTimer -= dt;
    boss.swoopTimer -= dt;
    boss.x += (780 - boss.x) * Math.min(1, dt * 3.4);
    boss.y = boss.baseY + Math.sin(tank.elapsed * 3.1) * 46;

    if (boss.fireTimer <= 0) {
      spawnBossBullet(1);

      if (Math.random() < 0.36) {
        spawnBossBullet(1.4);
      }

      boss.fireTimer = randomBetween(0.08, 0.16);
    }

    if (boss.swoopTimer <= 0) {
      boss.state = "swoop";
      boss.attackTimer = 0;
      boss.fireTimer = 0.14;
      boss.swoopTimer = randomBetween(1.78, 2.36);
      tank.message = "Boss 压低了飞行高度，激光剑现在更容易砍到。";
    }

    return;
  }

  if (boss.state === "swoop") {
    boss.attackTimer += dt;
    boss.fireTimer -= dt;
    const progress = clamp(boss.attackTimer / 0.96, 0, 1);
    boss.x = 780 - Math.sin(progress * Math.PI) * 240;
    boss.y = boss.baseY + Math.sin(progress * Math.PI) * 132;

    if (boss.fireTimer <= 0) {
      spawnBossBullet(0.56);
      boss.fireTimer = 0.18;
    }

    if (progress >= 1) {
      boss.state = "hover";
      boss.attackTimer = 0;
      boss.fireTimer = 0.24;
    }

    if (Math.abs(boss.x - player.x) < 74 && Math.abs((player.y - 56) - boss.y) < 76) {
      damageTankPlayer("Boss 贴脸冲了过来，直接把你撞翻了。");
    }
  }
}

function spawnBossBullet(spreadScale = 1) {
  const tank = state.tank;
  const boss = tank.boss;
  const player = tank.player;
  const originX = boss.x - 46;
  const originY = boss.y + 8;
  const targetX = player.x + randomBetween(-8, 16);
  const targetY = player.y - 56 + randomBetween(-42, 42) * spreadScale;
  const angle = Math.atan2(targetY - originY, targetX - originX);
  const speed = randomBetween(TANK_SETTINGS.bulletSpeed * 0.94, TANK_SETTINGS.bulletSpeed * 1.08);

  tank.projectiles.push({
    kind: "bullet",
    x: originX,
    y: originY,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius: 8,
    rotation: angle,
    fromBoss: true
  });
}

function destroyTankEnemy(enemy) {
  const tank = state.tank;

  if (enemy.gone) {
    return;
  }

  enemy.gone = true;
  tank.score += 100;
  tank.bestScore = Math.max(tank.bestScore, tank.score);
  tank.message = "火柴人一脚踩爆了一辆坦克，+100 分。";
  pushTankLog(tank.message);
  spawnTankBurst(enemy.x, TANK_SETTINGS.groundY - enemy.height, "#ffc95a", "+100");
}

function damageTankPlayer(reason) {
  const tank = state.tank;
  const player = tank.player;

  if (tank.status !== "running" || player.invulnTimer > 0) {
    return;
  }

  tank.lives -= 1;
  tank.blockStreak = 0;
  player.invulnTimer = TANK_SETTINGS.playerInvuln;
  player.hurtFlash = 0.42;
  player.vy = -320;
  player.onGround = false;
  input.tankShield = false;
  player.shieldTimer = 0;
  spawnTankBurst(player.x + 12, player.y - 60, "#ff7f6e", "中弹");

  if (tank.lives <= 0) {
    tank.lives = 0;
    tank.status = "lose";
    tank.phase = "finished";
    tank.message = `${reason} 五条命已经全部耗尽。`;
    pushTankLog("最后一条命也没了，火柴人大战坦克失败。");
    return;
  }

  tank.message = `${reason} 还剩 ${tank.lives} 条命。`;
  pushTankLog(tank.message);
}

function maybeEnterTankBoss() {
  const tank = state.tank;
  const boss = tank.boss;

  if (tank.phase !== "running" || boss.active) {
    return;
  }

  tank.phase = "boss";
  tank.remainingDistance = TANK_SETTINGS.bossTriggerDistance;
  boss.active = true;
  boss.state = "enter";
  boss.hp = boss.maxHp;
  boss.x = 1080;
  boss.y = boss.baseY;
  boss.fireTimer = 0.42;
  boss.swoopTimer = 2.2;
  boss.hitCooldown = 0;
  boss.attackTimer = 0;
  boss.intro = 0;
  tank.tanks = [];
  tank.projectiles = [];
  tank.message = "前面不是终点旗子，是穿飞行装拿着 AK47 的大 boss。";
  pushTankLog("前方压轴 boss 出现，先扛住它的疯狂扫射。");
}

function defeatTankBoss() {
  const tank = state.tank;
  const boss = tank.boss;

  boss.active = false;
  boss.state = "dead";
  tank.phase = "final";
  tank.remainingDistance = TANK_SETTINGS.finalSprintDistance;
  tank.flagX = 1020;
  tank.score += 500;
  tank.bestScore = Math.max(tank.bestScore, tank.score);
  tank.message = "Boss 被打爆了，终点旗子终于在前面升起来了。";
  pushTankLog("大 boss 被击落，最后冲向终点旗子。");

  for (let burst = 0; burst < 8; burst += 1) {
    spawnTankBurst(720 + randomBetween(-40, 40), 220 + randomBetween(-30, 30), burst % 2 === 0 ? "#ffd667" : "#ff8f77", "轰");
  }
}

function winTankGame() {
  const tank = state.tank;

  if (tank.status !== "running") {
    return;
  }

  tank.status = "win";
  tank.phase = "finished";
  tank.wins += 1;
  tank.bestScore = Math.max(tank.bestScore, tank.score);
  tank.message = `你冲到了终点旗子前，最终得分 ${tank.score} 分。`;
  pushTankLog("火柴人大战坦克通关。");
  playTankVictoryMusic();
}

function isTankShieldActive() {
  return input.tankShield || state.tank.player.shieldTimer > 0;
}

function spawnTankBurst(x, y, color, label) {
  state.tank.bursts.push({
    x,
    y,
    color,
    label,
    life: 0.62
  });
}

function pushTankLog(text) {
  state.tank.log.unshift(text);
  state.tank.log = state.tank.log.slice(0, 6);
  state.tank.logDirty = true;
}

function getTankPhaseLabel(tank = state.tank) {
  if (tank.status === "win") {
    return "冲线成功";
  }

  if (tank.status === "lose") {
    return "被打翻了";
  }

  if (tank.phase === "boss") {
    return "Boss 扫射";
  }

  if (tank.phase === "final") {
    return "终点冲刺";
  }

  return "平原推进";
}

function setupOddityRound() {
  const oddity = state.oddity;

  oddity.oddIndex = Math.floor(Math.random() * 4);
  oddity.oddTrait = ODDITY_SETTINGS.traits[Math.floor(Math.random() * ODDITY_SETTINGS.traits.length)];
  oddity.spinSpeed = ODDITY_SETTINGS.baseSpin + (oddity.round - 1) * 0.26;
  oddity.highlightIndex = null;
  oddity.highlightType = "";
  oddity.feedbackTimer = 0;
  oddity.advanceTimer = 0;
  oddity.roundSolved = false;
  oddity.message = `第 ${oddity.round} 轮开始。四个圆圈一直在转，找出那个不一样的。`;
}

function setupCoinRound() {
  const coin = state.coin;
  const roundConfig = COIN_ROUNDS[coin.round - 1];
  const previousCount = coin.currentCount;
  const currentCount = pickCoinCount(roundConfig, previousCount);
  const { options, correctIndex } = buildCoinOptions(currentCount);

  coin.rotation = Math.random() * Math.PI * 2;
  coin.rotationSpeed = roundConfig.spinSpeed;
  coin.currentCount = currentCount;
  coin.options = options;
  coin.correctIndex = correctIndex;
  coin.theme = roundConfig.theme;
  coin.highlightIndex = null;
  coin.highlightType = "";
  coin.feedbackTimer = 0;
  coin.advanceTimer = 0;
  coin.roundSolved = false;
  coin.message = `第 ${coin.round} 轮开始。数清楚这一圈金币，一共有多少枚。`;
}

function shuffleOddityRound(isManual) {
  const oddity = state.oddity;

  if (oddity.status !== "running" || oddity.roundSolved) {
    return;
  }

  const previousIndex = oddity.oddIndex;
  const previousTrait = oddity.oddTrait;

  do {
    oddity.oddIndex = Math.floor(Math.random() * 4);
    oddity.oddTrait = ODDITY_SETTINGS.traits[Math.floor(Math.random() * ODDITY_SETTINGS.traits.length)];
  } while (oddity.oddIndex === previousIndex && oddity.oddTrait === previousTrait);

  oddity.highlightIndex = null;
  oddity.highlightType = "";
  oddity.feedbackTimer = 0;
  oddity.message = "这一轮重新洗牌了，继续盯住那个不一样的。";

  if (isManual) {
    pushOddityLog("手动重新洗牌，本轮目标已经换位。");
  }
}

function updateOddity(dt) {
  const oddity = state.oddity;

  oddity.spinTime += dt * oddity.spinSpeed;

  if (oddity.feedbackTimer > 0) {
    oddity.feedbackTimer = Math.max(0, oddity.feedbackTimer - dt);

    if (oddity.feedbackTimer === 0 && oddity.highlightType === "wrong") {
      oddity.highlightIndex = null;
      oddity.highlightType = "";
    }
  }

  if (oddity.advanceTimer > 0) {
    oddity.advanceTimer = Math.max(0, oddity.advanceTimer - dt);

    if (oddity.advanceTimer === 0 && oddity.status === "running" && oddity.roundSolved && oddity.solvedCount < oddity.totalRounds) {
      oddity.round += 1;
      setupOddityRound();
    }
  }
}

function updateCoin(dt) {
  const coin = state.coin;

  coin.rotation += dt * coin.rotationSpeed;

  if (coin.feedbackTimer > 0) {
    coin.feedbackTimer = Math.max(0, coin.feedbackTimer - dt);

    if (coin.feedbackTimer === 0 && coin.highlightType === "wrong") {
      coin.highlightIndex = null;
      coin.highlightType = "";
    }
  }

  if (coin.advanceTimer > 0) {
    coin.advanceTimer = Math.max(0, coin.advanceTimer - dt);

    if (coin.advanceTimer === 0 && coin.status === "running" && coin.roundSolved && coin.solvedCount < coin.totalRounds) {
      coin.round += 1;
      setupCoinRound();
    }
  }
}

function guessOddity(index) {
  const oddity = state.oddity;

  if (state.chapter !== "oddity" || oddity.status !== "running" || oddity.roundSolved) {
    return;
  }

  if (index === oddity.oddIndex) {
    oddity.highlightIndex = index;
    oddity.highlightType = "correct";
    oddity.roundSolved = true;
    oddity.solvedCount += 1;
    oddity.streak += 1;
    oddity.bestStreak = Math.max(oddity.bestStreak, oddity.streak);

    if (oddity.solvedCount >= oddity.totalRounds) {
      oddity.status = "win";
      oddity.wins += 1;
      oddity.message = `找对了。${oddity.totalRounds} 轮全部完成，这局“转的不一样”通关。`;
      pushOddityLog("全部找对了，这局“转的不一样”通关。");
      playVictoryMusic();
    } else {
      oddity.message = `找对了。第 ${oddity.round} 轮通过，马上进入下一轮。`;
      oddity.advanceTimer = 0.9;
      pushOddityLog(`第 ${oddity.round} 轮找对了，继续下一轮。`);
    }

    return;
  }

  oddity.mistakes += 1;
  oddity.streak = 0;
  oddity.highlightIndex = index;
  oddity.highlightType = "wrong";
  oddity.feedbackTimer = 0.52;
  oddity.message = `${ODDITY_SETTINGS.labels[index]} 不是那个不一样的，再看一眼。`;
  pushOddityLog(`${ODDITY_SETTINGS.labels[index]} 选错了，这轮继续。`);
}

function chooseCoinAnswer(index) {
  const coin = state.coin;

  if (state.chapter !== "coins") {
    return;
  }

  if (coin.status === "win") {
    if (index === 0) {
      startCoinGame();
    } else if (index === 1) {
      goHome();
    } else {
      playCoinVictoryMusic();
    }

    return;
  }

  if (coin.status !== "running" || coin.roundSolved || index < 0 || index >= coin.options.length) {
    return;
  }

  if (index === coin.correctIndex) {
    coin.highlightIndex = index;
    coin.highlightType = "correct";
    coin.roundSolved = true;
    coin.solvedCount += 1;
    coin.streak += 1;
    coin.bestStreak = Math.max(coin.bestStreak, coin.streak);

    if (coin.solvedCount >= coin.totalRounds) {
      coin.status = "win";
      coin.wins += 1;
      coin.message = "答对了。四轮金币都数清楚了，这局“金币猜猜猜”通关。";
      pushCoinLog("四轮全部答对，金币猜猜猜通关。");
      playCoinVictoryMusic();
    } else {
      coin.message = `答对了。第 ${coin.round} 轮通过，下一轮会转得更快。`;
      coin.advanceTimer = 1;
      pushCoinLog(`第 ${coin.round} 轮答对了，准备进入下一轮。`);
    }

    return;
  }

  coin.mistakes += 1;
  coin.streak = 0;
  coin.highlightIndex = index;
  coin.highlightType = "wrong";
  coin.feedbackTimer = 0.6;
  coin.message = `${coin.options[index]} 枚不对，再数一圈。`;
  pushCoinLog(`选了 ${coin.options[index]} 枚，答错了，这轮继续。`);
}

function pickCoinCount(roundConfig, previousCount) {
  let count = randomInt(roundConfig.minCoins, roundConfig.maxCoins);

  if (roundConfig.minCoins !== roundConfig.maxCoins) {
    while (count === previousCount) {
      count = randomInt(roundConfig.minCoins, roundConfig.maxCoins);
    }
  }

  return count;
}

function buildCoinOptions(correctCount) {
  const wrongPool = [];

  for (let offset = 1; offset <= 3; offset += 1) {
    if (correctCount - offset >= 4) {
      wrongPool.push(correctCount - offset);
    }

    if (correctCount + offset <= 18) {
      wrongPool.push(correctCount + offset);
    }
  }

  shuffleArray(wrongPool);

  const options = [correctCount, wrongPool[0], wrongPool.find((value) => value !== wrongPool[0])];
  shuffleArray(options);

  return {
    options,
    correctIndex: options.indexOf(correctCount)
  };
}

function pushOddityLog(text) {
  state.oddity.log.unshift(text);
  state.oddity.log = state.oddity.log.slice(0, 5);
  state.oddity.logDirty = true;
}

function pushCoinLog(text) {
  state.coin.log.unshift(text);
  state.coin.log = state.coin.log.slice(0, 5);
  state.coin.logDirty = true;
}

function handleRacePrimaryAction() {
  if (state.chapter !== "race") {
    return;
  }

  if (state.race.phase === "setup") {
    adjustRaceCarCount(-1);
    return;
  }

  if (state.race.phase === "running") {
    moveRacePlayer(-1);
    return;
  }

  resetRaceGame(state.race.selectedCars);
  renderRaceShell();
  renderRaceUI();
}

function handleRaceSecondaryAction() {
  if (state.chapter !== "race") {
    return;
  }

  if (state.race.phase === "setup") {
    beginRaceHeat();
    return;
  }

  if (state.race.phase === "running") {
    triggerRaceBoost();
    return;
  }

  goHome();
}

function handleRaceTertiaryAction() {
  if (state.chapter !== "race") {
    return;
  }

  if (state.race.phase === "setup") {
    adjustRaceCarCount(1);
    return;
  }

  if (state.race.phase === "running") {
    moveRacePlayer(1);
    return;
  }

  playRaceVictoryMusic();
}

function adjustRaceCarCount(delta) {
  const race = state.race;

  if (state.chapter !== "race" || race.phase !== "setup") {
    return;
  }

  race.selectedCars = clamp(race.selectedCars + delta, RACE_SETTINGS.minCars, RACE_SETTINGS.maxCars);
  race.message = `当前准备 ${race.selectedCars} 台车同场竞争。按 Enter 或中间按钮开始比赛。`;
  renderRaceUI();
}

function beginRaceHeat() {
  const race = state.race;

  if (state.chapter !== "race" || race.phase !== "setup") {
    return;
  }

  race.phase = "running";
  race.status = "running";
  race.elapsed = 0;
  race.cameraProgress = 0;
  race.screenInkTimer = 0;
  race.playerFireCooldown = 0;
  race.playerBoostCooldown = 0;
  race.hornWave = 0;
  race.projectiles = [];
  race.finishOrder = [];
  race.racers = buildRaceRoster(race.selectedCars);
  const course = buildRaceCourse(race.selectedCars);
  race.hazards = course.hazards;
  race.pickups = course.pickups;
  race.message = `比赛开始。现在一共 ${race.selectedCars} 台车，盯住前三名，空格可以连续发火焰球。`;
  pushRaceLog(`${race.selectedCars} 台车同时发车，前三名争夺开始。`);
}

function buildRaceRoster(count) {
  const racers = [];
  const startXs = [-132, -48, 48, 132, -168, -84, 84, 168];

  for (let index = 0; index < count; index += 1) {
    racers.push(createRaceRacer(index, startXs[index] || 0, RACE_CAR_PALETTE[index]));
  }

  return racers;
}

function createRaceRacer(index, startX, palette) {
  return {
    id: `racer-${index}`,
    name: palette.name,
    color: palette.color,
    stripe: palette.stripe,
    isPlayer: index === 0,
    x: startX,
    targetX: startX,
    xVelocity: 0,
    progress: -index * 56,
    speed: 0,
    baseSpeed: index === 0 ? 192 : randomBetween(184, 208),
    boostTimer: 0,
    sprintTimer: 0,
    starTimer: 0,
    inkTimer: 0,
    stunTimer: 0,
    impactTimer: 0,
    fireCooldown: randomBetween(1.5, 2.8),
    aiDecisionTimer: randomBetween(0.28, 0.9),
    finished: false,
    place: 0,
    bob: Math.random() * Math.PI * 2
  };
}

function buildRaceCourse(carCount) {
  const hazards = [];
  const pickups = [];
  let hazardProgress = 220;
  let pickupProgress = 340;

  while (hazardProgress < RACE_SETTINGS.trackLength - 160) {
    const type = Math.random() < 0.56 ? "screwdriver" : "fence";
    hazards.push(createRaceHazard(hazards.length, type, hazardProgress, randomBetween(-182, 182)));

    if (Math.random() < 0.34 && hazardProgress < RACE_SETTINGS.trackLength - 320) {
      hazards.push(createRaceHazard(hazards.length, type === "fence" ? "screwdriver" : "fence", hazardProgress + randomBetween(12, 34), randomBetween(-196, 196)));
    }

    hazardProgress += randomBetween(108, 164) - Math.min(16, carCount * 1.4);
  }

  while (pickupProgress < RACE_SETTINGS.trackLength - 120) {
    pickups.push(createRacePickup(pickups.length, RACE_PICKUP_TYPES[Math.floor(Math.random() * RACE_PICKUP_TYPES.length)], pickupProgress, randomBetween(-176, 176)));
    pickupProgress += randomBetween(172, 242);
  }

  return { hazards, pickups };
}

function createRaceHazard(index, type, progress, x) {
  return {
    id: `race-hazard-${index}`,
    type,
    progress,
    x,
    width: type === "fence" ? 94 : 42,
    height: type === "fence" ? 24 : 42,
    cleared: false,
    spin: Math.random() * Math.PI * 2
  };
}

function createRacePickup(index, type, progress, x) {
  return {
    id: `race-pickup-${index}`,
    type,
    progress,
    x,
    collected: false,
    bob: Math.random() * Math.PI * 2
  };
}

function updateRace(dt) {
  const race = state.race;

  race.elapsed += dt;
  race.hornWave = Math.max(0, race.hornWave - dt);
  race.screenInkTimer = Math.max(0, race.screenInkTimer - dt);
  race.playerFireCooldown = Math.max(0, race.playerFireCooldown - dt);
  race.playerBoostCooldown = Math.max(0, race.playerBoostCooldown - dt);

  if (race.phase !== "running") {
    return;
  }

  race.racers.forEach((racer) => {
    racer.bob += dt * 7;
    racer.boostTimer = Math.max(0, racer.boostTimer - dt);
    racer.sprintTimer = Math.max(0, racer.sprintTimer - dt);
    racer.starTimer = Math.max(0, racer.starTimer - dt);
    racer.inkTimer = Math.max(0, racer.inkTimer - dt);
    racer.stunTimer = Math.max(0, racer.stunTimer - dt);
    racer.impactTimer = Math.max(0, racer.impactTimer - dt);
    racer.fireCooldown = Math.max(0, racer.fireCooldown - dt);

    if (racer.finished) {
      return;
    }

    if (!racer.isPlayer) {
      updateRaceAI(racer, race, dt);
    }

    let desiredSpeed = racer.baseSpeed;

    if (racer.boostTimer > 0) {
      desiredSpeed += 116;
    }

    if (racer.sprintTimer > 0) {
      desiredSpeed += 88;
    }

    if (racer.starTimer > 0) {
      desiredSpeed += 24;
    }

    if (racer.inkTimer > 0) {
      desiredSpeed -= 28;
    }

    if (racer.stunTimer > 0) {
      desiredSpeed = Math.min(desiredSpeed, 84);
    }

    racer.speed += (desiredSpeed - racer.speed) * Math.min(1, dt * 4.4);
    racer.x += (racer.targetX - racer.x) * Math.min(1, dt * 6.2) + racer.xVelocity * dt;
    racer.xVelocity *= Math.max(0, 1 - dt * 4.6);
    racer.x = clamp(racer.x, -RACE_SETTINGS.trackHalfWidth + 26, RACE_SETTINGS.trackHalfWidth - 26);
    racer.targetX = clamp(racer.targetX, -RACE_SETTINGS.trackHalfWidth + 26, RACE_SETTINGS.trackHalfWidth - 26);
    racer.progress += Math.max(54, racer.speed) * dt;

    if (racer.progress >= RACE_SETTINGS.trackLength) {
      markRaceFinish(racer);
    }
  });

  applyRaceHazards();
  applyRacePickups();
  updateRaceProjectiles(dt);
  applyRaceCarContacts();

  const player = getRacePlayer();
  race.cameraProgress = clamp(player ? player.progress - 120 : 0, 0, Math.max(0, RACE_SETTINGS.trackLength - RACE_SETTINGS.visibleDepth));

  if (race.finishOrder.length === race.racers.length && race.finishOrder.length > 0) {
    finishRaceHeat();
  }
}

function updateRaceAI(racer, race, dt) {
  racer.aiDecisionTimer -= dt;

  const nearbyHazard = race.hazards.find((hazard) => !hazard.cleared && hazard.progress > racer.progress && hazard.progress - racer.progress < 120 && Math.abs(hazard.x - racer.x) < hazard.width * 0.6);
  const nearbyPickup = race.pickups.find((pickup) => !pickup.collected && pickup.progress > racer.progress && pickup.progress - racer.progress < 130 && Math.abs(pickup.x - racer.x) < 120);

  if (nearbyHazard) {
    racer.targetX = clamp(racer.x + (nearbyHazard.x < racer.x ? 92 : -92), -RACE_SETTINGS.trackHalfWidth + 26, RACE_SETTINGS.trackHalfWidth - 26);
    racer.aiDecisionTimer = randomBetween(0.18, 0.42);
  } else if (nearbyPickup && Math.random() < 0.68) {
    racer.targetX = clamp(nearbyPickup.x, -RACE_SETTINGS.trackHalfWidth + 26, RACE_SETTINGS.trackHalfWidth - 26);
    racer.aiDecisionTimer = randomBetween(0.24, 0.56);
  } else if (racer.aiDecisionTimer <= 0) {
    racer.targetX = clamp(racer.targetX + randomBetween(-88, 88), -RACE_SETTINGS.trackHalfWidth + 26, RACE_SETTINGS.trackHalfWidth - 26);
    racer.aiDecisionTimer = randomBetween(0.36, 0.92);
  }

  const player = getRacePlayer(race);

  if (player && !player.finished && player.progress > racer.progress && player.progress - racer.progress < 180 && Math.abs(player.x - racer.x) < 30 && racer.fireCooldown === 0 && Math.random() < 0.015) {
    fireRaceProjectile(racer);
  }
}

function moveRacePlayer(direction) {
  const race = state.race;
  const player = getRacePlayer();

  if (state.chapter !== "race" || race.phase !== "running" || !player || player.finished) {
    return;
  }

  player.targetX = clamp(player.targetX + direction * RACE_SETTINGS.steeringStep, -RACE_SETTINGS.trackHalfWidth + 26, RACE_SETTINGS.trackHalfWidth - 26);
}

function triggerRaceBoost() {
  const race = state.race;
  const player = getRacePlayer();

  if (state.chapter !== "race" || race.phase !== "running" || !player || player.finished || race.playerBoostCooldown > 0) {
    return;
  }

  player.sprintTimer = Math.max(player.sprintTimer, 0.72);
  race.playerBoostCooldown = 0.34;
}

function fireRaceProjectile(source = getRacePlayer()) {
  const race = state.race;

  if (state.chapter !== "race" || race.phase !== "running" || !source || source.finished || source.fireCooldown > 0) {
    return;
  }

  source.fireCooldown = RACE_SETTINGS.fireCooldown;

  if (source.isPlayer) {
    race.playerFireCooldown = RACE_SETTINGS.fireCooldown;
  }

  race.projectiles.push({
    id: `race-fire-${race.projectiles.length}-${Math.round(race.elapsed * 1000)}`,
    sourceId: source.id,
    x: source.x,
    progress: source.progress + 52,
    speed: 436,
    age: 0,
    active: true,
    color: source.isPlayer ? "#ff8d4b" : "#ffb35a"
  });
}

function updateRaceProjectiles(dt) {
  const race = state.race;

  race.projectiles.forEach((projectile) => {
    if (!projectile.active) {
      return;
    }

    projectile.age += dt;
    projectile.progress += projectile.speed * dt;

    if (projectile.age > 1.8 || projectile.progress > RACE_SETTINGS.trackLength + 120) {
      projectile.active = false;
      return;
    }

    const source = race.racers.find((racer) => racer.id === projectile.sourceId);

    for (const racer of race.racers) {
      if (racer.id === projectile.sourceId || racer.finished) {
        continue;
      }

      if (Math.abs(racer.progress - projectile.progress) > 34 || Math.abs(racer.x - projectile.x) > 24) {
        continue;
      }

      projectile.active = false;

      if (racer.starTimer > 0) {
        break;
      }

      applyRaceKnockback(racer, projectile.x <= racer.x ? 1 : -1, 82, 0.64);

      if (source && source.isPlayer) {
        pushRaceLog(`你的火焰球命中了 ${racer.name}。`);
      } else if (racer.isPlayer) {
        race.message = "被火焰球打中了，车身被掀了一下。";
        pushRaceLog(`${source ? source.name : "对手"} 的火焰球打中了你。`);
      }

      break;
    }
  });

  race.projectiles = race.projectiles.filter((projectile) => projectile.active);
}

function applyRaceHazards() {
  const race = state.race;

  race.racers.forEach((racer) => {
    if (racer.finished || racer.impactTimer > 0) {
      return;
    }

    for (const hazard of race.hazards) {
      if (hazard.cleared) {
        continue;
      }

      if (Math.abs(hazard.progress - racer.progress) > 30 || Math.abs(hazard.x - racer.x) > hazard.width * 0.5 + 18) {
        continue;
      }

      if (racer.starTimer > 0) {
        hazard.cleared = true;

        if (racer.isPlayer) {
          pushRaceLog(`${hazard.type === "fence" ? "围栏" : "改锥"}被无敌星状态直接撞飞了。`);
        }

        break;
      }

      applyRaceKnockback(racer, hazard.x <= racer.x ? 1 : -1, hazard.type === "fence" ? 70 : 58, hazard.type === "fence" ? 0.78 : 0.58);

      if (racer.isPlayer) {
        race.message = hazard.type === "fence" ? "撞上围栏了，速度被卡住。" : "蹭到改锥了，车身被带偏。";
        pushRaceLog(race.message);
      }

      break;
    }
  });
}

function applyRacePickups() {
  const race = state.race;

  race.racers.forEach((racer) => {
    if (racer.finished) {
      return;
    }

    for (const pickup of race.pickups) {
      if (pickup.collected) {
        continue;
      }

      if (Math.abs(pickup.progress - racer.progress) > 28 || Math.abs(pickup.x - racer.x) > 26) {
        continue;
      }

      pickup.collected = true;
      triggerRacePickup(racer, pickup.type);
      break;
    }
  });
}

function triggerRacePickup(racer, type) {
  const race = state.race;

  if (type === "mushroom") {
    racer.boostTimer = Math.max(racer.boostTimer, 2.2);

    if (racer.isPlayer) {
      race.message = "加速蘑菇吃到了，小车猛地窜了出去。";
      pushRaceLog("你吃到了加速蘑菇。");
    }

    return;
  }

  if (type === "horn") {
    const hitCount = blastRaceNearby(racer);

    if (racer.isPlayer) {
      race.message = hitCount > 0 ? `喇叭震飞了 ${hitCount} 台车。` : "喇叭响了，但附近暂时没人。";
      pushRaceLog(race.message);
    }

    return;
  }

  if (type === "octopus") {
    const inkCount = inkRaceNearby(racer);

    if (racer.isPlayer) {
      race.message = inkCount > 0 ? `章鱼墨汁糊住了 ${inkCount} 台车。` : "章鱼喷墨了，但没糊到谁。";
      pushRaceLog(race.message);
    }

    return;
  }

  if (type === "star") {
    racer.starTimer = Math.max(racer.starTimer, 4.8);

    if (racer.isPlayer) {
      race.message = "无敌星到手，接下来碰到谁就撞飞谁。";
      pushRaceLog("你进入了无敌星状态。");
    }

    return;
  }

  const target = chompRaceNearby(racer);

  if (racer.isPlayer) {
    race.message = target ? `食人花一口吞掉了 ${target.name}，它被甩回后面了。` : "食人花探头了，但边上没人可吞。";
    pushRaceLog(race.message);
  }
}

function blastRaceNearby(source) {
  const race = state.race;
  let hitCount = 0;

  if (source.isPlayer) {
    race.hornWave = 0.42;
  }

  race.racers.forEach((racer) => {
    if (racer.id === source.id || racer.finished) {
      return;
    }

    if (Math.abs(racer.progress - source.progress) > 92 || Math.abs(racer.x - source.x) > 110) {
      return;
    }

    hitCount += 1;
    applyRaceKnockback(racer, racer.x >= source.x ? 1 : -1, 76, 0.52);

    if (racer.isPlayer) {
      race.message = `${source.name} 的喇叭把你和车一起震飞了。`;
      pushRaceLog(race.message);
    }
  });

  return hitCount;
}

function inkRaceNearby(source) {
  const race = state.race;
  const targets = race.racers
    .filter((racer) => racer.id !== source.id && !racer.finished)
    .filter((racer) => raceTargetDistance(source, racer) < 210)
    .sort((left, right) => raceTargetDistance(source, left) - raceTargetDistance(source, right))
    .slice(0, 2);

  targets.forEach((target) => {
    target.inkTimer = Math.max(target.inkTimer, 2.6);

    if (target.isPlayer) {
      race.screenInkTimer = Math.max(race.screenInkTimer, 2.6);
      race.message = `${source.name} 的章鱼墨汁把路都糊黑了。`;
      pushRaceLog(race.message);
    }
  });

  return targets.length;
}

function chompRaceNearby(source) {
  const race = state.race;
  const target = race.racers
    .filter((racer) => racer.id !== source.id && !racer.finished)
    .filter((racer) => raceTargetDistance(source, racer) < 180)
    .sort((left, right) => raceTargetDistance(source, left) - raceTargetDistance(source, right))[0];

  if (!target) {
    return null;
  }

  target.progress = Math.max(0, target.progress - 170);
  applyRaceKnockback(target, target.x >= source.x ? 1 : -1, 42, 0.86);

  if (target.isPlayer) {
    race.message = `${source.name} 放出的食人花把你一口叼回后面了。`;
    pushRaceLog(race.message);
  }

  return target;
}

function applyRaceCarContacts() {
  const race = state.race;

  for (let index = 0; index < race.racers.length; index += 1) {
    const left = race.racers[index];

    if (left.finished) {
      continue;
    }

    for (let inner = index + 1; inner < race.racers.length; inner += 1) {
      const right = race.racers[inner];

      if (right.finished) {
        continue;
      }

      if (Math.abs(left.progress - right.progress) > 34 || Math.abs(left.x - right.x) > 28) {
        continue;
      }

      if (left.starTimer > 0 && right.starTimer === 0) {
        applyRaceKnockback(right, right.x >= left.x ? 1 : -1, 92, 0.76);
        continue;
      }

      if (right.starTimer > 0 && left.starTimer === 0) {
        applyRaceKnockback(left, left.x >= right.x ? 1 : -1, 92, 0.76);
        continue;
      }

      const push = Math.max(10, (32 - Math.abs(left.x - right.x)) * 0.5);
      left.x -= push * 0.5;
      right.x += push * 0.5;
      left.targetX -= push * 0.18;
      right.targetX += push * 0.18;
    }
  }
}

function applyRaceKnockback(racer, direction, progressPenalty, stunDuration) {
  racer.progress = Math.max(0, racer.progress - progressPenalty);
  racer.stunTimer = Math.max(racer.stunTimer, stunDuration);
  racer.impactTimer = Math.max(racer.impactTimer, 0.52);
  racer.xVelocity += direction * 168;
}

function markRaceFinish(racer) {
  const race = state.race;

  if (racer.finished) {
    return;
  }

  racer.finished = true;
  racer.place = race.finishOrder.length + 1;
  racer.progress = RACE_SETTINGS.trackLength;
  racer.speed = 0;
  race.finishOrder.push(racer.id);
  pushRaceLog(`${racer.name} 冲过终点，拿到第 ${racer.place} 名。`);

  if (racer.isPlayer) {
    race.message = racer.place <= 3
      ? `你冲进了第 ${racer.place} 名，已经站上前三。`
      : `你以第 ${racer.place} 名冲线，前三已经被别人先拿走。`;
  }
}

function finishRaceHeat() {
  const race = state.race;
  const player = getRacePlayer();

  if (race.phase !== "running") {
    return;
  }

  race.phase = "finished";
  race.status = "finished";
  race.screenInkTimer = 0;

  if (player && player.place === 1) {
    race.wins += 1;
  }

  if (player && player.place > 0 && player.place <= 3) {
    race.podiums += 1;
  }

  race.message = player && player.place === 1
    ? "冠军拿下了。你的小车第一个冲线。"
    : (player && player.place <= 3
      ? `比赛结束。你拿到了第 ${player.place} 名，成功站上领奖台。`
      : `比赛结束。你这次是第 ${player ? player.place : "-"} 名，再冲一局还能翻盘。`);

  pushRaceLog("全员冲线，这场竞争赛结算完成。");
  playRaceVictoryMusic();
}

function pushRaceLog(text) {
  state.race.log.unshift(text);
  state.race.log = state.race.log.slice(0, 6);
  state.race.logDirty = true;
}

function getRacePlayer(race = state.race) {
  return race.racers.find((racer) => racer.isPlayer) || null;
}

function getRaceStandings() {
  return state.race.racers
    .slice()
    .sort((left, right) => {
      if (left.finished && right.finished) {
        return left.place - right.place;
      }

      if (left.finished) {
        return -1;
      }

      if (right.finished) {
        return 1;
      }

      return right.progress - left.progress;
    });
}

function raceTargetDistance(source, target) {
  return Math.abs(target.progress - source.progress) + Math.abs(target.x - source.x) * 0.72;
}

function buildChaseCourse(goalX) {
  const obstacles = [];
  let x = 300;
  let lastLane = Math.random() < 0.5 ? 0 : 1;
  let starPlaced = false;

  while (x < goalX - 260) {
    x += randomBetween(150, 250);
    const lane = Math.random() < 0.58 ? 1 - lastLane : randomLane();
    const progress = x / goalX;
    let type = pickChaseObstacleType(progress);
    let payload = null;

    if (type === "pipe") {
      if (!starPlaced && progress > 0.56 && progress < 0.78 && Math.random() < 0.46) {
        payload = "star";
        starPlaced = true;
      } else if (Math.random() < 0.62) {
        payload = "ghost";
      }
    }

    obstacles.push(createChaseObstacle(obstacles.length, x, lane, type, payload));
    lastLane = lane;

    if (Math.random() < 0.28 && x < goalX - 420) {
      const extraX = x + randomBetween(96, 156);
      const extraLane = 1 - lane;
      const extraType = Math.random() < 0.5 ? "barricade" : "pipe";
      const extraPayload = extraType === "pipe" && Math.random() < 0.45 ? "ghost" : null;
      obstacles.push(createChaseObstacle(obstacles.length, extraX, extraLane, extraType, extraPayload));
      x = extraX;
      lastLane = extraLane;
    }
  }

  if (!starPlaced) {
    let candidate = obstacles.find((obstacle) => obstacle.type === "pipe" && obstacle.worldX > goalX * 0.56 && obstacle.worldX < goalX * 0.78);

    if (!candidate) {
      candidate = obstacles[Math.max(0, Math.floor(obstacles.length * 0.62))];
      candidate.type = "pipe";
    }

    candidate.payload = "star";
  }

  return obstacles.sort((left, right) => left.worldX - right.worldX);
}

function createChaseObstacle(id, worldX, lane, type, payload) {
  return {
    id: `obstacle-${id}`,
    worldX,
    lane,
    type,
    payload: payload || null,
    triggered: false,
    starVisible: false,
    starCollected: false,
    burstTimer: 0,
    cleared: false,
    bob: Math.random() * Math.PI * 2
  };
}

function pickChaseObstacleType(progress) {
  const roll = Math.random();

  if (roll < 0.24 + progress * 0.14) {
    return "wall";
  }

  if (roll < 0.58) {
    return "barricade";
  }

  return "pipe";
}

function toggleChaseLane() {
  const chase = state.chase;

  if (state.chapter !== "chase" || chase.status !== "running" || chase.retreatMode) {
    return;
  }

  chase.runnerLane = 1 - chase.runnerLane;
}

function jumpChase() {
  const chase = state.chase;

  if (state.chapter !== "chase" || chase.status !== "running" || chase.retreatMode) {
    return;
  }

  if (chase.jumpTimer > 0) {
    return;
  }

  chase.jumpTimer = CHASE_SETTINGS.jumpDuration;
}

function updateChase(dt) {
  const chase = state.chase;

  chase.runnerLaneVisual += (chase.runnerLane - chase.runnerLaneVisual) * Math.min(1, dt * 11);
  chase.jumpTimer = Math.max(0, chase.jumpTimer - dt);
  chase.killCooldown = Math.max(0, chase.killCooldown - dt);
  chase.damageCooldown = Math.max(0, chase.damageCooldown - dt);

  chase.obstacles.forEach((obstacle) => {
    obstacle.burstTimer = Math.max(0, obstacle.burstTimer - dt);
    obstacle.bob += dt * 3.4;
  });

  if (chase.status !== "running") {
    return;
  }

  chase.elapsed += dt;
  chase.difficultyTimer += dt;

  if (!chase.retreatMode && chase.difficultyTimer >= 3.4) {
    chase.difficultyTimer = 0;
    chase.ghostCount += 1;
    chase.ghostLeadX += 24 + chase.ghostCount;
    pushChaseLog("后方又冒出一只幽灵，追兵变多了。");
  }

  if (chase.retreatMode) {
    chase.runnerWorldX -= 344 * dt;
    chase.ghostLeadX += (156 + chase.ghostCount * 3.2) * dt;

    if (chase.runnerWorldX <= chase.ghostLeadX + 26 && chase.killCooldown === 0) {
      defeatChaseGhost();
    }
  } else {
    const progress = clamp(chase.runnerWorldX / chase.goalX, 0, 1);
    const runnerSpeed = 276 + progress * 38;
    const ghostSpeed = 206 + chase.ghostCount * 2.8 + progress * 20;

    chase.runnerWorldX += runnerSpeed * dt;
    chase.ghostLeadX += ghostSpeed * dt;
  }

  triggerChaseObstacles();
  checkChaseCollisions();

  if (chase.status !== "running") {
    return;
  }

  if (!chase.invincible && chase.damageCooldown === 0 && chase.ghostLeadX >= chase.runnerWorldX - 34) {
    takeChaseDamage("幽灵拳套追上来了，扣掉 1 条命。");
    return;
  }

  if (!chase.retreatMode && chase.runnerWorldX >= chase.goalX) {
    winChase("冲进终点保护罩，幽灵被挡在外面了。", "shield");
  }
}

function triggerChaseObstacles() {
  const chase = state.chase;

  chase.obstacles.forEach((obstacle) => {
    if (obstacle.type !== "pipe" || obstacle.triggered || chase.runnerWorldX < obstacle.worldX - 112) {
      return;
    }

    obstacle.triggered = true;

    if (obstacle.payload === "ghost") {
      obstacle.burstTimer = 1.3;
      chase.ghostCount += 2;
      chase.ghostLeadX += 58;
      pushChaseLog("管道喷出新幽灵，追兵突然增多。");
    }

    if (obstacle.payload === "star") {
      obstacle.starVisible = true;
      pushChaseLog("前方管道喷出星星，可以碰到后反冲。");
    }
  });

  chase.obstacles.forEach((obstacle) => {
    if (!obstacle.starVisible || obstacle.starCollected || obstacle.lane !== chase.runnerLane) {
      return;
    }

    if (Math.abs(obstacle.worldX - chase.runnerWorldX) <= 38) {
      collectChaseStar(obstacle);
    }
  });
}

function collectChaseStar(obstacle) {
  const chase = state.chase;

  obstacle.starCollected = true;
  obstacle.starVisible = false;
  chase.starCollected = true;
  chase.invincible = true;
  chase.retreatMode = true;
  chase.resultText = "星星到手，小人变成彩虹色无敌状态，开始回头撞幽灵。";
  pushChaseLog("吃到星星，开始彩虹无敌反冲。");
}

function defeatChaseGhost() {
  const chase = state.chase;

  chase.killCooldown = 0.16;
  chase.ghostCount -= 1;
  chase.ghostsDefeated += 1;
  chase.ghostLeadX -= 36;
  pushChaseLog("彩虹反冲撞碎了一只幽灵。");

  if (chase.ghostCount <= 0) {
    winChase("彩虹无敌反冲成功，所有幽灵都被撞飞了。", "star");
  }
}

function checkChaseCollisions() {
  const chase = state.chase;

  if (chase.invincible || chase.damageCooldown > 0) {
    return;
  }

  const jumpHeight = getChaseJumpHeight(chase);

  for (const obstacle of chase.obstacles) {
    if (obstacle.cleared) {
      continue;
    }

    if (obstacle.worldX < chase.runnerWorldX - 90) {
      obstacle.cleared = true;
      continue;
    }

    if (obstacle.lane !== chase.runnerLane) {
      continue;
    }

    if (Math.abs(obstacle.worldX - chase.runnerWorldX) > getObstacleHalfWidth(obstacle.type) + 20) {
      continue;
    }

    if (obstacle.type === "wall") {
      obstacle.cleared = true;
      takeChaseDamage("撞上高墙了，这次扣 1 条命。");
      return;
    }

    if (obstacle.type === "barricade" && jumpHeight < 42) {
      obstacle.cleared = true;
      takeChaseDamage("路障没跳过去，扣 1 条命。");
      return;
    }

    if (obstacle.type === "pipe" && jumpHeight < 48) {
      obstacle.cleared = true;
      takeChaseDamage("管道没跳过去，扣 1 条命。");
      return;
    }

    obstacle.cleared = true;
  }
}

function takeChaseDamage(reason) {
  const chase = state.chase;

  if (chase.status !== "running" || chase.invincible || chase.damageCooldown > 0) {
    return;
  }

  chase.lives -= 1;

  if (chase.lives <= 0) {
    chase.lives = 0;
    chase.status = "lose";
    chase.resultText = `${reason} 十条命已经耗尽。`;
    pushChaseLog("最后一条命也没了，追逐游戏失败。");
    renderChaseShell();
    renderChaseUI();
    return;
  }

  chase.damageCooldown = 1.25;
  chase.runnerWorldX += 42;
  chase.ghostLeadX = Math.min(chase.ghostLeadX, chase.runnerWorldX - 180);
  chase.resultText = `${reason} 还剩 ${chase.lives} 条命。`;
  pushChaseLog(chase.resultText);
}

function loseChase(reason) {
  const chase = state.chase;

  if (chase.status !== "running") {
    return;
  }

  chase.status = "lose";
  chase.resultText = reason;
  pushChaseLog("这次没躲开，重新开始追逐游戏。");
  renderChaseShell();
  renderChaseUI();
}

function winChase(reason, mode) {
  const chase = state.chase;

  if (chase.status !== "running") {
    return;
  }

  chase.status = "win";
  chase.resultText = reason;
  chase.winMode = mode;
  pushChaseLog(mode === "star" ? "彩虹无敌路线通关。" : "保护罩路线通关。");
  playVictoryMusic();
  renderChaseShell();
  renderChaseUI();
}

function renderPhotoUI() {
  clearActionButtonStates();
  const photo = state.photo;
  const currentLevel = PHOTO_LEVELS[photo.levelIndex];

  elements.heroEyebrow.textContent = "Photo Game";
  elements.heroTitle.textContent = "拍照游戏 · 奇诺比奥拍照积分闯关";
  elements.heroLede.textContent = photo.chapterCleared
    ? "拍照游戏已经完成。你已经拍到了三张完全一致的目标照片，现在可以直接重开这一局，或者返回主页去选另一个游戏。"
    : "奇诺比奥持续跳舞，蜜蜂围着它绕飞。右侧会给出目标照片，只有你拍下的那一帧和目标造型完全一致，才能进入下一张目标。";

  elements.statLabelOne.textContent = "当前游戏";
  elements.statValueOne.textContent = "拍照";
  elements.statLabelTwo.textContent = "拍照总积分";
  elements.statValueTwo.textContent = String(photo.totalScore);
  elements.statLabelThree.textContent = "完美拍摄";
  elements.statValueThree.textContent = `${photo.perfectCount} / ${PHOTO_LEVELS.length}`;

  elements.modeBadge.textContent = "PHOTO";
  elements.stageName.textContent = photo.chapterCleared ? "拍照游戏完成 · 三张目标全部命中" : currentLevel.name;

  elements.chipLabelOne.textContent = "本次评分";
  elements.chipValueOne.textContent = String(photo.lastScore);
  elements.chipLabelTwo.textContent = "最高单拍";
  elements.chipValueTwo.textContent = String(photo.bestScore);
  elements.chipLabelThree.textContent = "本关拍摄";
  elements.chipValueThree.textContent = String(photo.levelShots);

  if (photo.chapterCleared) {
    elements.goalText.textContent = "三张目标照片都已经复刻成功。";
    elements.shotText.textContent = "这局拍照游戏已经通关，可以直接重开再玩一轮。";
    elements.statusText.textContent = "拍照游戏完成。你可以点“重新开始”，也可以按 Esc 返回主页面选别的游戏。";
  } else if (!photo.lastShot) {
    elements.goalText.textContent = `观察目标照片中的舞步和蜜蜂位置。本关节拍：每 ${currentLevel.stepMs} 毫秒切一拍。`;
    elements.shotText.textContent = "按下快门后，这里会显示你刚拍到的那一帧。";
    elements.statusText.textContent = "对准目标照片，等画面完全一致时按下快门。";
  } else if (photo.levelCleared) {
    elements.goalText.textContent = photo.levelIndex === PHOTO_LEVELS.length - 1 ? "全部目标完成，这局拍照游戏通关。" : "当前目标已命中，准备拍下一张。";
    elements.shotText.textContent = "这张照片和目标完全一致。";
    elements.statusText.textContent = photo.levelIndex === PHOTO_LEVELS.length - 1
      ? "拍照游戏完成，点击重新开始再玩一轮。"
      : "100 分到手，点击下一张目标继续。";
  } else {
    elements.goalText.textContent = "观察奇诺比奥动作和蜜蜂位置，目标不会自动暂停。";
    elements.shotText.textContent = buildPhotoHint(photo.lastShot, photo.target, photo.lastScore);
    elements.statusText.textContent = buildPhotoHint(photo.lastShot, photo.target, photo.lastScore);
  }

  setStageLegend([
    "空格或点按钮拍照",
    "R 重抽目标照片",
    "Enter 重开当前游戏",
    photo.chapterCleared ? "Esc 返回主页" : "只有 100 分才算命中"
  ]);

  setRules([
    "奇诺比奥的舞步和蜜蜂绕飞都按节拍切换。",
    "只有奇诺比奥和蜜蜂同时完全一致，才算命中。",
    "拍完全部三张目标照片，就算这一局拍照游戏通关。"
  ]);

  elements.actionPrimary.textContent = "快门拍照";
  elements.actionSecondary.textContent = "重抽目标";
  elements.actionTertiary.textContent = photo.chapterCleared
    ? "重新开始"
    : (photo.levelCleared ? "下一张目标" : "下一张目标");

  elements.actionPrimary.disabled = photo.levelCleared || photo.chapterCleared;
  elements.actionSecondary.disabled = photo.levelCleared || photo.chapterCleared;
  elements.actionTertiary.disabled = !(photo.levelCleared || photo.chapterCleared);
}

function buildPhotoHint(shot, target, score) {
  const poseGap = circularDistance(shot.pose, target.pose, PHOTO_POSES.length);
  const beeGap = circularDistance(shot.beeSlot, target.beeSlot, BEE_SLOTS);

  if (shot.key === target.key) {
    return "100 分，目标照片复刻成功。";
  }

  if (shot.pose === target.pose) {
    return `动作对上了，蜜蜂还差 ${beeGap} 格。当前 ${score} 分。`;
  }

  if (shot.beeSlot === target.beeSlot) {
    return `蜜蜂位置对了，奇诺比奥动作还差 ${poseGap} 拍。当前 ${score} 分。`;
  }

  if (score >= 80) {
    return `只差一点点，再盯住下一拍。当前 ${score} 分。`;
  }

  if (score >= 55) {
    return `构图接近了，但两个主体还没完全重合。当前 ${score} 分。`;
  }

  return `偏差还比较大，重新观察舞步和飞行轨迹。当前 ${score} 分。`;
}

function renderChaseShell() {
  clearActionButtonStates();
  elements.heroEyebrow.textContent = "Chase Game";
  elements.heroTitle.textContent = "追逐躲避游戏 · 幽灵追击";
  elements.heroLede.textContent = "一个小人持续往前跑，后面是一群戴着拳击手套的幽灵。前方只有两条路，墙只能换道，路障和管道可以跳。有的管道会喷出幽灵，有的会喷出星星。";

  elements.modeBadge.textContent = "CHASE";

  setStageLegend([
    "A D 或左右键换道",
    "空格或上键跳跃",
    "Enter 重开当前游戏",
    "Esc 返回主页"
  ]);

  setRules([
    "总共有 10 条命，被抓到或撞到障碍都会扣掉 1 条命。",
    "墙跳不过去，只能提前换到另一条路。",
    "路障和管道可以跳过去，但要卡好起跳时机。",
    "两种通关方式：吃到星星反冲消灭幽灵，或者冲进终点保护罩。"
  ]);

  elements.actionPrimary.textContent = "换道";
  elements.actionSecondary.textContent = "跳跃";
  elements.actionTertiary.textContent = "重新开始";
}

function renderOddityShell() {
  clearActionButtonStates();
  elements.heroEyebrow.textContent = "Odd One Out";
  elements.heroTitle.textContent = "转的不一样 · 四个圆圈里找那个不一样的";
  elements.heroLede.textContent = "四个圆圈里有四个和追逐躲避同款的小人，其中三个一样，只有一个不一样。圆圈和小人都在转，你要边转边抓出那个例外。";

  elements.modeBadge.textContent = "ODD";

  setStageLegend([
    "点圆圈或按 1-4 选答案",
    "R 重新洗牌",
    "Enter 重开当前游戏",
    "Esc 返回主页"
  ]);

  setRules([
    "四个圆圈里只有一个小人不一样，其他三个完全一样。",
    "圆圈持续旋转，必须在旋转中找出那个例外。",
    "一共 5 轮，全部找对就算这一局“转的不一样”通关。"
  ]);

  elements.actionPrimary.textContent = "重新洗牌";
  elements.actionSecondary.textContent = "重新开始";
  elements.actionTertiary.textContent = "返回主页";
}

function renderOddityUI() {
  clearActionButtonStates();
  const oddity = state.oddity;
  const progress = oddity.totalRounds === 0 ? 0 : oddity.solvedCount / oddity.totalRounds;

  elements.statLabelOne.textContent = "当前游戏";
  elements.statValueOne.textContent = "找不同";
  elements.statLabelTwo.textContent = "完成进度";
  elements.statValueTwo.textContent = `${oddity.solvedCount} / ${oddity.totalRounds}`;
  elements.statLabelThree.textContent = "最长连中";
  elements.statValueThree.textContent = String(oddity.bestStreak);

  elements.stageName.textContent = oddity.status === "win"
    ? "转的不一样完成 · 全部找出来了"
    : `转的不一样 · 第 ${oddity.round} 轮`;

  elements.chipLabelOne.textContent = "当前轮次";
  elements.chipValueOne.textContent = `${oddity.round} / ${oddity.totalRounds}`;
  elements.chipLabelTwo.textContent = "猜错次数";
  elements.chipValueTwo.textContent = String(oddity.mistakes);
  elements.chipLabelThree.textContent = "旋转速度";
  elements.chipValueThree.textContent = `${oddity.spinSpeed.toFixed(1)}x`;

  elements.oddRoundText.textContent = `${oddity.solvedCount} / ${oddity.totalRounds}`;
  elements.oddProgressFill.style.width = `${progress * 100}%`;
  elements.oddMistakeText.textContent = String(oddity.mistakes);
  elements.oddStreakText.textContent = String(oddity.bestStreak);

  if (oddity.status === "win") {
    elements.oddMissionText.textContent = "这局“转的不一样”已经通关。搞笑版胜利音乐会比之前更长一点。";
    elements.statusText.textContent = `${oddity.message} 可以按 Enter 直接再开一局。`;
  } else if (oddity.highlightType === "wrong") {
    elements.oddMissionText.textContent = "三个一样，一个不一样。选错不会结束，但会记一次失误。";
    elements.statusText.textContent = oddity.message;
  } else if (oddity.roundSolved) {
    elements.oddMissionText.textContent = "这一轮已经找对了，马上切到下一轮。";
    elements.statusText.textContent = oddity.message;
  } else {
    elements.oddMissionText.textContent = "四个圆圈和小人都在转。直接点圆圈，或者按 1、2、3、4 选择。";
    elements.statusText.textContent = oddity.message;
  }

  elements.actionPrimary.disabled = oddity.status !== "running" || oddity.roundSolved;
  elements.actionSecondary.disabled = false;
  elements.actionTertiary.disabled = false;

  if (oddity.logDirty) {
    elements.oddLog.innerHTML = oddity.log
      .slice(0, 5)
      .map((item) => `<div class="log-item">${item}</div>`)
      .join("");
    oddity.logDirty = false;
  }
}

function renderCoinShell() {
  clearActionButtonStates();
  elements.heroEyebrow.textContent = "Coin Count";
  elements.heroTitle.textContent = "金币猜猜猜 · 摩天轮数金币";
  elements.heroLede.textContent = "好多金币围成一个大圈，像摩天轮一样一直旋转。你要在旋转里数清楚金币数量，然后从下面三个答案里选出正确的那个。四轮会越来越快，而且每一轮背景都会换。";

  elements.modeBadge.textContent = "COIN";

  setStageLegend([
    "点下面答案或按 1-3 作答",
    "每过一轮转得更快",
    "R 或 Enter 重开当前游戏",
    "Esc 返回主页"
  ]);

  setRules([
    "每轮只有一个正确答案，另外两个都是干扰项。",
    "答错不会结束，但会记一次失误，要继续数清楚。",
    "一共 4 轮，每轮背景更换，旋转速度越来越快。",
    "四轮全部答对，这局“金币猜猜猜”才算通关。"
  ]);
}

function renderCoinUI() {
  const coin = state.coin;
  const roundConfig = COIN_ROUNDS[Math.min(coin.round - 1, COIN_ROUNDS.length - 1)];
  const progress = coin.totalRounds === 0 ? 0 : coin.solvedCount / coin.totalRounds;

  elements.statLabelOne.textContent = "当前游戏";
  elements.statValueOne.textContent = "金币";
  elements.statLabelTwo.textContent = "完成进度";
  elements.statValueTwo.textContent = `${coin.solvedCount} / ${coin.totalRounds}`;
  elements.statLabelThree.textContent = "最长连中";
  elements.statValueThree.textContent = String(coin.bestStreak);

  elements.stageName.textContent = coin.status === "win"
    ? "金币猜猜猜完成 · 四轮全部猜中"
    : roundConfig.name;

  elements.chipLabelOne.textContent = "当前轮次";
  elements.chipValueOne.textContent = `${coin.round} / ${coin.totalRounds}`;
  elements.chipLabelTwo.textContent = "旋转速度";
  elements.chipValueTwo.textContent = `${roundConfig.spinSpeed.toFixed(1)}x`;
  elements.chipLabelThree.textContent = "猜错次数";
  elements.chipValueThree.textContent = String(coin.mistakes);

  elements.coinRoundText.textContent = `${coin.solvedCount} / ${coin.totalRounds}`;
  elements.coinProgressFill.style.width = `${progress * 100}%`;
  elements.coinMistakeText.textContent = String(coin.mistakes);
  elements.coinStreakText.textContent = String(coin.bestStreak);

  if (coin.status === "win") {
    elements.coinMissionText.textContent = "四轮全部完成。现在可以直接再开一局，或者把可爱搞笑的胜利音乐再放一遍。";
    elements.statusText.textContent = `${coin.message} 胜利音乐已经切成长一点的版本。`;
  } else if (coin.highlightType === "wrong") {
    elements.coinMissionText.textContent = `背景：${COIN_THEMES[coin.theme].name}。答错不会结束，继续数清楚这一圈。`;
    elements.statusText.textContent = coin.message;
  } else if (coin.roundSolved) {
    elements.coinMissionText.textContent = "这一轮已经答对了，马上切到下一轮。";
    elements.statusText.textContent = coin.message;
  } else {
    elements.coinMissionText.textContent = `背景：${COIN_THEMES[coin.theme].name}。这一轮会以 ${roundConfig.spinSpeed.toFixed(1)} 倍速度旋转。`;
    elements.statusText.textContent = coin.message;
  }

  renderCoinChoices();
  renderCoinActionButtons();

  if (coin.logDirty) {
    renderCoinLog();
    coin.logDirty = false;
  }
}

function renderRaceShell() {
  clearActionButtonStates();
  elements.heroEyebrow.textContent = "Kart Battle";
  elements.heroTitle.textContent = "小车冲冲冲 · 乱斗竞争赛";
  elements.heroLede.textContent = "最少 4 台、最多 8 台小车同场竞争。你可以加速、左右挤位，还要躲开改锥和围栏。途中会刷出蘑菇、喇叭、章鱼、无敌星和食人花，空格还能连续发射火焰球。";

  elements.modeBadge.textContent = "RACE";

  setStageLegend([
    "左右键或 A D 挤位",
    "上键或中间按钮加速",
    "空格连续发火焰球",
    "R 重开，Esc 返回主页"
  ]);

  setRules([
    "开赛前先选参赛车数，最少 4 台，最多 8 台。",
    "这是竞争赛，重点是冲进前三名，最终会结算领奖台。",
    "改锥和围栏会卡速或撞偏，小心不要连续吃碰撞。",
    "蘑菇会加速，喇叭会震飞附近车辆，章鱼会喷墨挡路，无敌星能撞飞别人，食人花会把旁边对手吞回后面。"
  ]);
}

function renderRaceUI() {
  clearActionButtonStates();
  const race = state.race;
  const player = getRacePlayer();
  const standings = getRaceStandings();
  const playerPlace = player && player.place ? player.place : (player ? standings.findIndex((racer) => racer.id === player.id) + 1 : 0);
  const remainingDistance = player ? Math.max(0, RACE_SETTINGS.trackLength - player.progress) : RACE_SETTINGS.trackLength;

  elements.statLabelOne.textContent = "当前游戏";
  elements.statValueOne.textContent = "赛车";
  elements.statLabelTwo.textContent = "参赛车数";
  elements.statValueTwo.textContent = `${race.selectedCars} 台`;
  elements.statLabelThree.textContent = "冠军 / 领奖台";
  elements.statValueThree.textContent = `${race.wins} / ${race.podiums}`;

  if (race.phase === "setup") {
    elements.stageName.textContent = "小车冲冲冲 · 赛前选车数";
  } else if (race.phase === "running") {
    elements.stageName.textContent = "小车冲冲冲 · 前三争夺中";
  } else {
    elements.stageName.textContent = "小车冲冲冲完成 · 领奖台出炉";
  }

  elements.chipLabelOne.textContent = race.phase === "setup" ? "准备车数" : "当前名次";
  elements.chipValueOne.textContent = race.phase === "setup" ? `${race.selectedCars} 台` : `第 ${playerPlace || "-"} 名`;
  elements.chipLabelTwo.textContent = race.phase === "setup" ? "比赛目标" : "剩余距离";
  elements.chipValueTwo.textContent = race.phase === "setup" ? "冲进前三" : formatDistance(remainingDistance);
  elements.chipLabelThree.textContent = race.phase === "setup" ? "火焰球" : "火焰球状态";
  elements.chipValueThree.textContent = race.phase === "setup"
    ? "空格连发"
    : (race.playerFireCooldown > 0 ? "冷却" : "可发射");

  elements.racePlaceText.textContent = race.phase === "setup" ? "准备中" : `第 ${playerPlace || "-"} 名`;
  elements.raceCountText.textContent = `${race.selectedCars} 台`;
  elements.raceBoostText.textContent = player
    ? (player.boostTimer > 0 ? "蘑菇加速" : (player.sprintTimer > 0 ? "冲刺中" : (race.playerBoostCooldown > 0 ? "冷却中" : "待命")))
    : "待命";
  elements.raceItemText.textContent = player
    ? (player.starTimer > 0 ? "无敌星" : (race.screenInkTimer > 0 || player.inkTimer > 0 ? "被墨汁遮挡" : "无"))
    : "无";

  if (race.phase === "setup") {
    elements.raceMissionText.textContent = "先用左右按钮或左右键选择参赛车数，然后按中间按钮开赛。";
    elements.statusText.textContent = race.message;
  } else if (race.phase === "running") {
    elements.raceMissionText.textContent = playerPlace > 0 && playerPlace <= 3
      ? "你已经在前三里了，继续顶住后面追上来的车。"
      : "现在还没稳进前三，继续加速、抢道和干扰前车。";
    elements.statusText.textContent = race.message;
  } else {
    elements.raceMissionText.textContent = player && player.place <= 3
      ? "领奖台已经确定，你已经冲进前三。"
      : "领奖台已经确定，这次没进前三也可以直接重开再冲。";
    elements.statusText.textContent = race.message;
  }

  renderRaceSetupGrid();
  renderRaceStandings(standings, playerPlace);
  renderRaceActionButtons();

  if (race.logDirty) {
    renderRaceLog();
    race.logDirty = false;
  }
}

function renderBoxingShell() {
  clearActionButtonStates();
  elements.heroEyebrow.textContent = "Boxing Brawl";
  elements.heroTitle.textContent = "拳击小人大乱斗 · 双模式乱战";
  elements.heroLede.textContent = "先选打一对一还是群体 PK，再决定是靠拳头一路打死所有对手，还是走机器人、元素和宝石这条更乱的胜利路线。";

  elements.modeBadge.textContent = "BOX";

  setStageLegend([
    "W A S D 或方向键移动",
    "空格或中间按钮出拳",
    "设置阶段用 W S 换项、A D 改值",
    "R 重开，Esc 返回主页"
  ]);

  setRules([
    "1v1 模式下，玩家和电脑单挑，把电脑打死就是玩家胜利。",
    "群体 PK 最少 3 人，最多 12 人，其他人之间也会互殴。",
    "群体 PK 有两种胜利方式：打死所有其他人，或者收集元素后击碎 8 个藏在机器人身体里的宝石。"
  ]);
}

function renderBoxingUI() {
  clearActionButtonStates();
  const boxing = state.boxing;
  const player = getBoxingPlayer();
  const aliveOpponents = boxing.fighters.filter((fighter) => !fighter.isPlayer && fighter.alive).length;

  elements.statLabelOne.textContent = "当前游戏";
  elements.statValueOne.textContent = "拳击";
  elements.statLabelTwo.textContent = boxing.mode === "duel" ? "对手状态" : "当前人数";
  elements.statValueTwo.textContent = boxing.mode === "duel"
    ? (boxing.phase === "setup" ? "待开打" : `${aliveOpponents} 人还站着`)
    : `${boxing.mode === "duel" ? 2 : boxing.fighterCount} 人`;
  elements.statLabelThree.textContent = "拳击胜场";
  elements.statValueThree.textContent = String(boxing.wins);

  if (boxing.phase === "setup") {
    elements.stageName.textContent = "拳击小人大乱斗 · 赛前设置";
  } else if (boxing.status === "win") {
    elements.stageName.textContent = "拳击小人大乱斗完成 · 你赢了";
  } else if (boxing.status === "lose") {
    elements.stageName.textContent = "拳击小人大乱斗失败 · 你被打死了";
  } else {
    elements.stageName.textContent = boxing.mode === "duel" ? "拳击小人大乱斗 · 1v1 单挑" : "拳击小人大乱斗 · 群体混战";
  }

  elements.chipLabelOne.textContent = "模式";
  elements.chipValueOne.textContent = boxing.mode === "duel" ? "1v1" : "群体 PK";
  elements.chipLabelTwo.textContent = "人数";
  elements.chipValueTwo.textContent = `${boxing.mode === "duel" ? 2 : boxing.fighterCount} 人`;
  elements.chipLabelThree.textContent = "胜利方式";
  elements.chipValueThree.textContent = boxing.mode === "duel" ? "打死电脑" : (boxing.victoryMode === "gems" ? "击碎宝石" : "打死所有人");

  elements.boxingModeText.textContent = boxing.mode === "duel" ? "1v1" : "群体 PK";
  elements.boxingCountText.textContent = `${boxing.mode === "duel" ? 2 : boxing.fighterCount} 人`;
  elements.boxingVictoryText.textContent = boxing.mode === "duel" ? "击倒电脑" : (boxing.victoryMode === "gems" ? "击碎全部宝石" : "打死所有其他人");
  elements.boxingStatusMetricText.textContent = boxing.phase === "setup"
    ? "准备中"
    : (player && player.alive ? `${Math.max(0, Math.round((player.hp / player.maxHp) * 100))}% 体力` : "已倒下");

  if (boxing.phase === "setup") {
    elements.boxingMissionText.textContent = "先选模式、人数和胜利方法，再按开始进入拳击乱斗。";
  } else if (boxing.mode === "duel") {
    elements.boxingMissionText.textContent = "这是玩家和电脑的一对一。谁先被打死，谁就输。";
  } else if (boxing.victoryMode === "gems") {
    elements.boxingMissionText.textContent = `你已经击碎 ${boxing.brokenGemCount} / ${BOXING_ELEMENTS.length} 个宝石。先吃元素，再打对应机器人。`;
  } else {
    elements.boxingMissionText.textContent = `场上还站着 ${aliveOpponents} 个对手。所有别人都死掉，你就赢。`;
  }

  elements.statusText.textContent = boxing.message;

  renderBoxingSetupBoard();
  renderBoxingGemBoard();
  renderBoxingActionButtons();

  if (boxing.logDirty) {
    renderBoxingLog();
    boxing.logDirty = false;
  }
}

function renderFlagShell() {
  clearActionButtonStates();
  elements.heroEyebrow.textContent = "Flag Panic";
  elements.heroTitle.textContent = "飘飘举旗 · 假动作空中旗战";
  elements.heroLede.textContent = "指挥小人两只手拿着白旗和红旗，举旗时会先虚晃一下。你背着气球飘在空中，必须立刻举出同色旗子；举错、慢拍，或者比电脑慢，就会被一箭射破气球掉下去。";

  elements.modeBadge.textContent = "FLAG";

  setStageLegend([
    "A / 左键 / 1 举白旗",
    "D / 右键 / 2 举红旗",
    "R 重开，Esc 返回主页",
    "别被超快假动作骗走"
  ]);

  setRules([
    "指挥官每轮都会先用另一面旗子做一次超快虚晃，再给出真正答案。",
    "如果你在假动作时就抢举，等于直接上当，这轮会被射下来。",
    "电脑竞速模式里，双方都举对时还要比反应时间；慢的人掉下去。",
    "单人练习模式里，连续撑过 7 轮假动作和真动作，就算通关。"
  ]);
}

function renderFlagUI() {
  clearActionButtonStates();
  const flag = state.flag;
  const roundGoal = getFlagRoundGoal();
  const roundText = flag.phase === "running"
    ? `${Math.min(flag.roundNumber, roundGoal)} / ${roundGoal}`
    : `${flag.clearedRounds} / ${roundGoal}`;

  elements.statLabelOne.textContent = "当前游戏";
  elements.statValueOne.textContent = "举旗";
  elements.statLabelTwo.textContent = "当前模式";
  elements.statValueTwo.textContent = getFlagModeLabel(flag.mode);
  elements.statLabelThree.textContent = "举旗胜场";
  elements.statValueThree.textContent = String(flag.wins);

  if (flag.phase === "setup") {
    elements.stageName.textContent = "飘飘举旗 · 赛前上气球";
  } else if (flag.status === "win") {
    elements.stageName.textContent = "飘飘举旗完成 · 你还飘着";
  } else if (flag.status === "lose") {
    elements.stageName.textContent = "飘飘举旗失败 · 你掉下去了";
  } else if (flag.phase === "settling") {
    elements.stageName.textContent = "飘飘举旗 · 气球正在爆";
  } else {
    elements.stageName.textContent = `飘飘举旗 · 第 ${flag.roundNumber} 轮`;
  }

  elements.chipLabelOne.textContent = "模式";
  elements.chipValueOne.textContent = getFlagModeLabel(flag.mode);
  elements.chipLabelTwo.textContent = "完成轮数";
  elements.chipValueTwo.textContent = `${flag.clearedRounds} / ${roundGoal}`;
  elements.chipLabelThree.textContent = "最佳连过";
  elements.chipValueThree.textContent = String(flag.bestStreak);

  elements.flagModeText.textContent = getFlagModeLabel(flag.mode);
  elements.flagRoundText.textContent = roundText;
  elements.flagReactionText.textContent = flag.player.resultText;
  elements.flagRivalText.textContent = flag.mode === "solo" ? "未开启" : flag.rival.resultText;

  if (flag.phase === "setup") {
    elements.flagMissionText.textContent = "先选是单人练习还是电脑竞速，再开始这场飘飘举旗。";
  } else if (flag.phase === "settling") {
    elements.flagMissionText.textContent = flag.finishOutcome && flag.finishOutcome.targetKey === "player"
      ? "指挥官的箭已经出手了，你的气球正在爆开。"
      : "电脑的气球已经被射中，你还在空中摇摇晃晃。";
  } else if (flag.status === "win") {
    elements.flagMissionText.textContent = "你撑到了最后。现在可以重开一局，或者再把那段特别长的胜利音乐放一遍。";
  } else if (flag.status === "lose") {
    elements.flagMissionText.textContent = "这次被射下去了，下一次记得盯住最后真正举起的旗子。";
  } else {
    const liveFlag = flag.signal && flag.signal.currentFlag ? getFlagChoiceLabel(flag.signal.currentFlag) : "还没亮旗";
    elements.flagMissionText.textContent = flag.mode === "solo"
      ? `当前画面：${liveFlag}。单人练习里只要连续看对 7 轮，你就能一直飘着。`
      : `当前画面：${liveFlag}。电脑竞速里只要慢过电脑，也会立刻掉下去。`;
  }

  elements.statusText.textContent = flag.message;

  renderFlagSetupBoard();
  renderFlagActionButtons();

  if (flag.logDirty) {
    renderFlagLog();
    flag.logDirty = false;
  }
}

function renderTankShell() {
  clearActionButtonStates();
  elements.heroEyebrow.textContent = "Tank Rush";
  elements.heroTitle.textContent = "火柴人大战坦克 · 一路踩到飞行装 boss";
  elements.heroLede.textContent = "火柴人会一直往前走。前方不断有坦克开出来，还会发射炮弹。你要跳坦克、跳炮弹、手动举盾挡火力，最后还得拿激光剑去碰那个穿飞行装抱着 AK47 疯狂扫射的大 boss。";

  elements.modeBadge.textContent = "TANK";

  setStageLegend([
    "空格或上键跳跃",
    "A 或左键举盾挡炮弹",
    "D 或右键挥激光剑",
    "R 重开，Esc 返回主页"
  ]);

  setRules([
    "火柴人会自动前进，前方坦克和炮弹都会持续逼近。",
    "跳到坦克顶部会直接踩爆坦克并得分；正面撞上或被炮弹打中都会掉命。",
    "盾牌必须手动举起，只有举盾时才能稳稳挡住炮弹和一部分 boss 子弹。",
    "最后会遇到穿飞行装拿 AK47 的 boss，挡住扫射并用激光剑砍掉它。"
  ]);
}

function renderTankUI() {
  clearActionButtonStates();
  const tank = state.tank;
  const player = tank.player;
  const boss = tank.boss;
  const shieldActive = isTankShieldActive();
  const bossVisible = tank.phase === "boss" || tank.phase === "final" || tank.status === "win";

  elements.statLabelOne.textContent = "当前游戏";
  elements.statValueOne.textContent = "坦克";
  elements.statLabelTwo.textContent = "剩余生命";
  elements.statValueTwo.textContent = `${tank.lives} / ${tank.maxLives}`;
  elements.statLabelThree.textContent = "坦克胜场";
  elements.statValueThree.textContent = String(tank.wins);

  if (tank.status === "win") {
    elements.stageName.textContent = "火柴人大战坦克完成 · 终点旗子到手";
  } else if (tank.status === "lose") {
    elements.stageName.textContent = "火柴人大战坦克失败 · 被火力打翻";
  } else if (tank.phase === "boss") {
    elements.stageName.textContent = "火柴人大战坦克 · 飞行装 boss 疯狂扫射";
  } else if (tank.phase === "final") {
    elements.stageName.textContent = "火柴人大战坦克 · 冲向终点旗子";
  } else {
    elements.stageName.textContent = "火柴人大战坦克 · 平原推进";
  }

  elements.chipLabelOne.textContent = "剩余生命";
  elements.chipValueOne.textContent = `${tank.lives}`;
  elements.chipLabelTwo.textContent = "当前得分";
  elements.chipValueTwo.textContent = String(tank.score);
  elements.chipLabelThree.textContent = "Boss 伤害";
  elements.chipValueThree.textContent = bossVisible ? `${player.bossHits} / ${boss.maxHp}` : "未开打";

  elements.tankShieldText.textContent = shieldActive ? "举盾中" : "待命";
  elements.tankSwordText.textContent = player.swordTimer > 0
    ? "挥砍中"
    : (player.swordCooldown > 0 ? `冷却 ${player.swordCooldown.toFixed(1)}s` : "待命");
  elements.tankBossText.textContent = tank.phase === "boss"
    ? `剩 ${boss.hp} / ${boss.maxHp}`
    : (tank.phase === "final" || tank.status === "win" ? "已击落" : "未出现");
  elements.tankDistanceText.textContent = formatDistance(Math.max(0, tank.remainingDistance));
  elements.tankLivesText.textContent = `${tank.lives}`;
  elements.tankScoreText.textContent = `${tank.score}`;
  elements.tankPhaseText.textContent = getTankPhaseLabel(tank);
  elements.tankBlockText.textContent = String(tank.blockStreak);

  if (tank.status === "win") {
    elements.tankMissionText.textContent = "Boss 已经掉下去了，你也冲到了终点旗子前。现在可以再开一局，或者把胜利音乐重放一遍。";
  } else if (tank.status === "lose") {
    elements.tankMissionText.textContent = "这次火力没顶住。下一轮记得早点举盾，boss 俯冲时再出激光剑。";
  } else if (tank.phase === "boss") {
    elements.tankMissionText.textContent = "Boss 正在用 AK47 疯狂扫射。先举盾扛弹幕，等它压低高度时用激光剑砍它。";
  } else if (tank.phase === "final") {
    elements.tankMissionText.textContent = "Boss 已经被击落，前方只剩终点旗子。继续往前冲，不要在最后翻车。";
  } else {
    elements.tankMissionText.textContent = "火柴人会一直往前走。跳坦克、跳炮弹，或者用盾牌硬挡住飞来的炮弹。";
  }

  elements.statusText.textContent = tank.message;

  renderTankActionButtons();

  if (tank.logDirty) {
    renderTankLog();
    tank.logDirty = false;
  }
}

function renderChaseUI() {
  clearActionButtonStates();
  const chase = state.chase;
  const progress = clamp(chase.runnerWorldX / chase.goalX, 0, 1);
  const adventureScore = getAdventureScore();
  const dangerRatio = clamp(1 - ((chase.runnerWorldX - chase.ghostLeadX) / 300), 0, 1);

  elements.statLabelOne.textContent = "当前游戏";
  elements.statValueOne.textContent = "追逐";
  elements.statLabelTwo.textContent = "总冒险积分";
  elements.statValueTwo.textContent = String(adventureScore);
  elements.statLabelThree.textContent = "剩余命数";
  elements.statValueThree.textContent = `${chase.lives} / ${chase.maxLives}`;

  elements.stageName.textContent = chase.status === "win"
    ? "追逐游戏完成 · 成功脱身"
    : (chase.status === "lose" ? "追逐游戏失败 · 被幽灵追上" : "追逐躲避游戏 · 幽灵追击");

  elements.chipLabelOne.textContent = "当前车道";
  elements.chipValueOne.textContent = CHASE_SETTINGS.laneNames[chase.runnerLane];
  elements.chipLabelTwo.textContent = "剩余距离";
  elements.chipValueTwo.textContent = formatDistance(Math.max(0, chase.goalX - chase.runnerWorldX));
  elements.chipLabelThree.textContent = "已击败幽灵";
  elements.chipValueThree.textContent = String(chase.ghostsDefeated);

  elements.distanceFill.style.width = `${progress * 100}%`;
  elements.distanceText.textContent = `${Math.round(progress * 100)}%`;
  elements.dangerFill.style.width = `${dangerRatio * 100}%`;
  elements.dangerText.textContent = getDangerLabel(dangerRatio);
  elements.ghostFill.style.width = `${clamp(chase.ghostCount / 14, 0, 1) * 100}%`;
  elements.ghostText.textContent = `${Math.max(0, chase.ghostCount)} 只`;

  if (chase.status === "win") {
    elements.chaseMissionText.textContent = chase.winMode === "star"
      ? "星星路线通关：彩虹无敌反冲把幽灵全部撞飞了。"
      : "保护罩路线通关：冲进终点安全区，幽灵再也抓不到。";
    elements.statusText.textContent = `${chase.resultText} 胜利音乐已经触发。`;
  } else if (chase.status === "lose") {
    elements.chaseMissionText.textContent = "追逐游戏失败，可以直接重开这一局继续调节节奏。";
    elements.statusText.textContent = chase.resultText;
  } else if (chase.damageCooldown > 0) {
    elements.chaseMissionText.textContent = "刚刚掉了一条命，系统给了你一小段缓冲距离。";
    elements.statusText.textContent = chase.resultText;
  } else if (chase.invincible) {
    elements.chaseMissionText.textContent = "彩虹无敌中，正在反向冲刺，碰到幽灵就会直接撞碎。";
    elements.statusText.textContent = chase.resultText || "星星到手，回头撞碎所有幽灵。";
  } else {
    elements.chaseMissionText.textContent = "墙只能换道，路障和管道可以跳。注意会喷出新幽灵的管道，以及可能喷出星星的关键管道。";
    elements.statusText.textContent = getChaseRunningStatus(chase, dangerRatio);
  }

  elements.actionPrimary.disabled = chase.status !== "running" || chase.retreatMode;
  elements.actionSecondary.disabled = chase.status !== "running" || chase.retreatMode;
  elements.actionTertiary.disabled = false;

  if (chase.logDirty) {
    renderChaseLog();
    chase.logDirty = false;
  }
}

function renderChaseLog() {
  elements.chaseLog.innerHTML = state.chase.log
    .slice(0, 5)
    .map((item) => `<div class="log-item">${item}</div>`)
    .join("");
}

function renderCoinLog() {
  elements.coinLog.innerHTML = state.coin.log
    .slice(0, 5)
    .map((item) => `<div class="log-item">${item}</div>`)
    .join("");
}

function renderRaceSetupGrid() {
  const race = state.race;

  if (race.phase === "setup") {
    const chips = [];

    for (let count = RACE_SETTINGS.minCars; count <= RACE_SETTINGS.maxCars; count += 1) {
      chips.push(`<div class="race-setup-chip${count === race.selectedCars ? " active" : ""}"><strong>${count} 台</strong><span>${count === race.selectedCars ? "当前选择" : "可选人数"}</span></div>`);
    }

    elements.raceSetupGrid.innerHTML = chips.join("");
    return;
  }

  elements.raceSetupGrid.innerHTML = state.race.racers
    .map((racer) => `<div class="race-setup-chip${racer.isPlayer ? " player" : ""}"><strong>${racer.name}</strong><span>${racer.finished ? `第 ${racer.place} 名` : "竞速中"}</span></div>`)
    .join("");
}

function renderRaceStandings(standings, playerPlace) {
  if (state.race.phase === "setup") {
    elements.raceStandings.innerHTML = [
      `<div class="standing-row podium-1"><div class="standing-dot" style="background:#ffcf4f"></div><strong>第一名</strong><span>等你开赛后决出</span></div>`,
      `<div class="standing-row podium-2"><div class="standing-dot" style="background:#7ecbff"></div><strong>第二名</strong><span>竞争赛会实时更新</span></div>`,
      `<div class="standing-row podium-3"><div class="standing-dot" style="background:#ff9c56"></div><strong>第三名</strong><span>目标是冲进领奖台</span></div>`
    ].join("");
    return;
  }

  elements.raceStandings.innerHTML = standings
    .map((racer, index) => {
      const place = racer.place || (index + 1);
      const podiumClass = place === 1 ? " podium-1" : (place === 2 ? " podium-2" : (place === 3 ? " podium-3" : ""));
      const detail = racer.finished
        ? `已冲线 · 第 ${racer.place} 名`
        : (racer.isPlayer ? `你现在第 ${playerPlace} 名` : `距终点 ${formatDistance(Math.max(0, RACE_SETTINGS.trackLength - racer.progress))}`);

      return `<div class="standing-row${podiumClass}"><div class="standing-dot" style="background:${racer.color}"></div><strong>${place}. ${racer.name}</strong><span>${detail}</span></div>`;
    })
    .join("");
}

function renderRaceLog() {
  elements.raceLog.innerHTML = state.race.log
    .slice(0, 6)
    .map((item) => `<div class="log-item">${item}</div>`)
    .join("");
}

function renderFlagLog() {
  elements.flagLog.innerHTML = state.flag.log
    .slice(0, 6)
    .map((item) => `<div class="log-item">${item}</div>`)
    .join("");
}

function renderTankLog() {
  elements.tankLog.innerHTML = state.tank.log
    .slice(0, 6)
    .map((item) => `<div class="log-item">${item}</div>`)
    .join("");
}

function renderBoxingSetupBoard() {
  const boxing = state.boxing;
  const cursor = boxing.setupCursor;

  const modeChips = [
    `<div class="boxing-chip${boxing.mode === "duel" ? " active" : ""}${cursor === "mode" ? " focused" : ""}" data-kind="mode" data-value="duel">1v1</div>`,
    `<div class="boxing-chip${boxing.mode === "group" ? " active" : ""}${cursor === "mode" ? " focused" : ""}" data-kind="mode" data-value="group">群体 PK</div>`
  ].join("");

  const countChips = Array.from({ length: BOXING_SETTINGS.maxGroupFighters - BOXING_SETTINGS.minGroupFighters + 1 }, (_, index) => {
    const value = BOXING_SETTINGS.minGroupFighters + index;
    const disabled = boxing.mode === "duel";
    return `<div class="boxing-chip${boxing.fighterCount === value ? " active" : ""}${cursor === "count" ? " focused" : ""}${disabled ? " disabled" : ""}" data-kind="count" data-value="${value}">${value} 人</div>`;
  }).join("");

  const victoryChips = [
    `<div class="boxing-chip${boxing.victoryMode === "gems" ? " active" : ""}${cursor === "victory" ? " focused" : ""}${boxing.mode === "duel" ? " disabled" : ""}" data-kind="victory" data-value="gems">击碎宝石</div>`,
    `<div class="boxing-chip${boxing.victoryMode === "wipeout" ? " active" : ""}${cursor === "victory" ? " focused" : ""}${boxing.mode === "duel" ? " disabled" : ""}" data-kind="victory" data-value="wipeout">打死所有人</div>`
  ].join("");

  elements.boxingSetupBoard.innerHTML = `
    <div class="boxing-group">
      <div class="boxing-group-label">模式</div>
      <div class="boxing-chip-row">${modeChips}</div>
    </div>
    <div class="boxing-group">
      <div class="boxing-group-label">人数</div>
      <div class="boxing-chip-row">${countChips}</div>
    </div>
    <div class="boxing-group">
      <div class="boxing-group-label">胜利方法</div>
      <div class="boxing-chip-row">${victoryChips}</div>
    </div>
  `;
}

function renderFlagSetupBoard() {
  const flag = state.flag;
  const helper = flag.mode === "solo"
    ? "连续撑过 7 轮，就算这场练习通关。"
    : "和电脑拼速度，双方都举对时也要比较谁更快。";

  elements.flagSetupBoard.innerHTML = `
    <div class="flag-chip-row">
      <div class="flag-chip white${flag.mode === "solo" ? " active" : ""}" data-mode="solo">单人练习</div>
      <div class="flag-chip red${flag.mode === "duel" ? " active" : ""}" data-mode="duel">电脑竞速</div>
    </div>
    <p class="flag-setup-note">${helper}</p>
  `;
}

function renderBoxingGemBoard() {
  const boxing = state.boxing;

  if (boxing.mode === "duel") {
    elements.boxingGemBoard.innerHTML = `<div class="gem-chip"><strong>1v1 规则</strong><span>把电脑打死，玩家就直接胜利。</span></div>`;
    return;
  }

  if (boxing.victoryMode === "wipeout") {
    const aliveOpponents = boxing.fighters.filter((fighter) => !fighter.isPlayer && fighter.alive).length;
    elements.boxingGemBoard.innerHTML = `<div class="gem-chip"><strong>群体击倒战</strong><span>场上还站着 ${aliveOpponents} 个对手，其他人之间也会互殴。</span></div>`;
    return;
  }

  elements.boxingGemBoard.innerHTML = BOXING_ELEMENTS
    .map((element, index) => {
      const guardian = state.boxing.guardians[index];
      const broken = guardian ? guardian.destroyed : false;
      const ready = !broken && state.boxing.inventory[index] > 0;
      const className = `gem-chip${broken ? " broken" : (ready ? " ready" : "")}`;
      const detail = broken ? "宝石已碎" : (ready ? `已持有 ${state.boxing.inventory[index]} 个对应元素` : "还没拿到对应元素");
      return `<div class="${className}"><strong style="color:${element.color}">${element.label}</strong><span>${detail}</span></div>`;
    })
    .join("");
}

function renderBoxingLog() {
  elements.boxingLog.innerHTML = state.boxing.log
    .slice(0, 6)
    .map((item) => `<div class="log-item">${item}</div>`)
    .join("");
}

function getChaseRunningStatus(chase, dangerRatio) {
  if (dangerRatio > 0.72) {
    return "后方幽灵已经贴得很近，优先保证不撞墙。";
  }

  if (dangerRatio > 0.45) {
    return "压力开始上来了，先看前方哪一条路更干净。";
  }

  return "保持前进，尽量在安全路线上吃到星星，或者一路冲进终点保护罩。";
}

function getDangerLabel(dangerRatio) {
  if (dangerRatio > 0.72) {
    return "高";
  }

  if (dangerRatio > 0.45) {
    return "中";
  }

  return "低";
}

function getAdventureScore() {
  const photoScore = state.photo.totalScore;
  const chaseBase = state.chapter === "chase" || state.chase.status !== "ready"
    ? Math.max(0, state.chase.runnerWorldX - 36)
    : 0;
  const chaseScore = Math.max(
    0,
    Math.floor(chaseBase / 10) + state.chase.ghostsDefeated * 45 + (state.chase.status === "win" ? (state.chase.winMode === "star" ? 420 : 320) : 0)
  );

  return photoScore + chaseScore;
}

function renderPhotoTargetPhoto() {
  drawPhotoCanvas(contexts.target, elements.targetCanvas, state.photo.target, PHOTO_LEVELS[state.photo.levelIndex], "TARGET");
}

function renderPhotoShotPhoto() {
  drawPhotoCanvas(contexts.shot, elements.shotCanvas, state.photo.lastShot, PHOTO_LEVELS[state.photo.levelIndex], "SHOT");
}

function renderPhotoShotPlaceholder() {
  const ctx = contexts.shot;
  const { width, height } = elements.shotCanvas;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#fff7ea";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "rgba(103, 73, 40, 0.22)";
  ctx.fillRect(20, 20, width - 40, height - 40);
  ctx.strokeStyle = "rgba(91, 54, 14, 0.12)";
  ctx.setLineDash([8, 8]);
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, width - 60, height - 60);
  ctx.setLineDash([]);
  ctx.fillStyle = "rgba(86, 57, 30, 0.72)";
  ctx.font = "700 20px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("等待快门", width / 2, height / 2 - 4);
  ctx.font = "15px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.fillText("拍下那一帧后会显示在这里", width / 2, height / 2 + 24);
}

function drawPhotoCanvas(ctx, canvas, sceneState, level, label) {
  drawPhotoScene(ctx, canvas.width, canvas.height, sceneState, level);

  ctx.save();
  ctx.fillStyle = "rgba(255, 252, 246, 0.14)";
  ctx.fillRect(0, 0, canvas.width, 28);
  ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
  ctx.font = "700 12px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(label, 14, 18);
  ctx.textAlign = "right";
  ctx.fillText(level.name, canvas.width - 14, 18);
  ctx.restore();
}

function drawPhotoScene(ctx, width, height, sceneState, level) {
  if (!sceneState) {
    return;
  }

  const theme = PHOTO_THEMES[level.theme];
  const floorY = height * 0.79;
  const centerX = width * 0.53;
  const centerY = floorY - 48;
  const bee = beePosition(centerX, centerY - 120, sceneState.beeSlot);

  ctx.clearRect(0, 0, width, height);
  drawPhotoBackdrop(ctx, width, height, theme);
  drawPhotoFloor(ctx, width, height, floorY, theme);
  drawPhotoOrbitTrail(ctx, centerX, centerY - 120, sceneState.beeSlot, theme);

  if (!bee.front) {
    drawBee(ctx, bee.x, bee.y, sceneState.beeSlot);
  }

  drawToadShadow(ctx, centerX, floorY + 6, sceneState.pose);
  drawToad(ctx, centerX, centerY, sceneState.pose);

  if (bee.front) {
    drawBee(ctx, bee.x, bee.y, sceneState.beeSlot);
  }

  drawPhotoConfetti(ctx, width, height, theme);
}

function animate(now) {
  const dt = Math.min(0.05, (now - state.lastFrameAt) / 1000);
  state.lastFrameAt = now;

  if (state.chapter === "photo") {
    const liveState = getCurrentPhotoState(now);
    drawPhotoScene(contexts.stage, elements.stageCanvas.width, elements.stageCanvas.height, liveState, PHOTO_LEVELS[state.photo.levelIndex]);
  } else if (state.chapter === "chase") {
    updateChase(dt);
    drawChaseScene();
    drawChaseMiniMap();
    renderChaseUI();
  } else if (state.chapter === "flag") {
    updateFlag(dt);
    drawFlagScene();
    renderFlagUI();
  } else if (state.chapter === "tank") {
    updateTank(dt);
    drawTankScene();
    renderTankUI();
  } else if (state.chapter === "boxing") {
    updateBoxing(dt);
    drawBoxingScene();
    renderBoxingUI();
  } else if (state.chapter === "race") {
    updateRace(dt);
    drawRaceScene();
    renderRaceUI();
  } else if (state.chapter === "coins") {
    updateCoin(dt);
    drawCoinScene();
    renderCoinUI();
  } else if (state.chapter === "oddity") {
    updateOddity(dt);
    drawOddityScene();
    renderOddityUI();
  }

  window.requestAnimationFrame(animate);
}

function drawChaseScene() {
  const chase = state.chase;
  const ctx = contexts.stage;
  const width = elements.stageCanvas.width;
  const height = elements.stageCanvas.height;
  const laneYs = [height * 0.43, height * 0.68];
  const cameraX = clamp(chase.runnerWorldX - 230, -120, chase.goalX - 120);

  ctx.clearRect(0, 0, width, height);
  drawChaseBackdrop(ctx, width, height, chase);
  drawChaseRoad(ctx, width, height, laneYs, chase, cameraX);
  drawChaseFinishShield(ctx, width, height, laneYs, chase, cameraX);
  drawChaseObstacles(ctx, width, height, laneYs, chase, cameraX);
  drawChaseGhostPack(ctx, width, laneYs, chase, cameraX);
  drawChaseRunner(ctx, laneYs, chase, cameraX);
  drawChaseOverlay(ctx, width, height, chase);
}

function drawChaseMiniMap() {
  const chase = state.chase;
  const ctx = contexts.chaseMini;
  const width = elements.chaseMiniCanvas.width;
  const height = elements.chaseMiniCanvas.height;
  const left = 18;
  const right = width - 18;
  const topLane = 88;
  const bottomLane = 154;

  ctx.clearRect(0, 0, width, height);

  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#132645");
  gradient.addColorStop(1, "#09111e");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.fillRect(left, topLane - 20, right - left, 34);
  ctx.fillRect(left, bottomLane - 20, right - left, 34);

  const shieldX = mapRange(chase.goalX, 0, chase.goalX, left, right);
  ctx.fillStyle = "rgba(127, 207, 255, 0.22)";
  ctx.fillRect(shieldX - 10, topLane - 32, 16, 118);

  chase.obstacles.forEach((obstacle) => {
    const x = mapRange(obstacle.worldX, 0, chase.goalX, left, right);
    const y = obstacle.lane === 0 ? topLane : bottomLane;

    if (obstacle.type === "wall") {
      ctx.fillStyle = "#ff9b7a";
    } else if (obstacle.type === "barricade") {
      ctx.fillStyle = "#ffcf6d";
    } else {
      ctx.fillStyle = obstacle.payload === "star" ? "#8bd3ff" : "#5cc989";
    }

    ctx.fillRect(x - 4, y - 14, 8, 28);
  });

  const runnerX = mapRange(chase.runnerWorldX, 0, chase.goalX, left, right);
  const runnerY = chase.runnerLane === 0 ? topLane : bottomLane;
  const ghostX = mapRange(clamp(chase.ghostLeadX, 0, chase.goalX), 0, chase.goalX, left, right);
  const ghostY = runnerY;

  ctx.fillStyle = chase.invincible ? "#fff18c" : "#ff7f66";
  ctx.beginPath();
  ctx.arc(runnerX, runnerY, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(ghostX, ghostY, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
  ctx.font = "700 12px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("起点", left, 30);
  ctx.textAlign = "right";
  ctx.fillText("保护罩终点", right, 30);
}

function drawChaseBackdrop(ctx, width, height, chase) {
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#16315b");
  sky.addColorStop(0.48, "#0d1a31");
  sky.addColorStop(1, "#07111e");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(173, 216, 255, 0.12)";
  ctx.beginPath();
  ctx.arc(width * 0.16, height * 0.17, 44, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
  for (let index = 0; index < 9; index += 1) {
    const buildingX = (index * 120 + (state.chase.runnerWorldX * 0.08) % 80) % (width + 140) - 80;
    const buildingHeight = 70 + (index % 4) * 28;
    ctx.fillRect(buildingX, height * 0.28 - buildingHeight, 72, buildingHeight);
  }

  ctx.strokeStyle = "rgba(126, 187, 255, 0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width * 0.62, 0);
  ctx.lineTo(width * 0.36, height * 0.62);
  ctx.moveTo(width * 0.8, 0);
  ctx.lineTo(width * 0.52, height * 0.62);
  ctx.stroke();
}

function drawChaseRoad(ctx, width, height, laneYs, chase, cameraX) {
  const trackGradient = ctx.createLinearGradient(0, laneYs[0] - 70, 0, laneYs[1] + 70);
  trackGradient.addColorStop(0, "rgba(24, 42, 68, 0.92)");
  trackGradient.addColorStop(1, "rgba(11, 21, 36, 0.96)");

  laneYs.forEach((laneY) => {
    ctx.fillStyle = trackGradient;
    ctx.beginPath();
    roundedRectPath(ctx, 42, laneY - 50, width - 84, 98, 28);
    ctx.fill();
    ctx.strokeStyle = "rgba(134, 182, 255, 0.18)";
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  ctx.strokeStyle = "rgba(255, 240, 180, 0.32)";
  ctx.lineWidth = 4;

  laneYs.forEach((laneY) => {
    for (let dash = 0; dash < 12; dash += 1) {
      const dashX = 60 + ((dash * 110) - (cameraX * 0.7) % 110);
      ctx.beginPath();
      ctx.moveTo(dashX, laneY);
      ctx.lineTo(dashX + 46, laneY);
      ctx.stroke();
    }
  });

  const ghostGlow = clamp(1 - ((chase.runnerWorldX - chase.ghostLeadX) / 360), 0, 1);
  ctx.fillStyle = `rgba(255, 86, 98, ${0.08 + ghostGlow * 0.18})`;
  ctx.fillRect(0, 0, width, height);
}

function drawChaseFinishShield(ctx, width, height, laneYs, chase, cameraX) {
  const screenX = chase.goalX - cameraX;

  if (screenX < -120 || screenX > width + 120) {
    return;
  }

  const top = laneYs[0] - 84;
  const bottom = laneYs[1] + 74;

  ctx.save();
  ctx.fillStyle = "rgba(94, 200, 255, 0.18)";
  ctx.beginPath();
  ctx.ellipse(screenX + 24, (top + bottom) / 2, 76, 170, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(154, 228, 255, 0.62)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(screenX + 24, (top + bottom) / 2, 74, 168, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = "rgba(182, 240, 255, 0.86)";
  ctx.font = "700 16px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("保护罩", screenX + 24, laneYs[0] - 118);
}

function drawChaseObstacles(ctx, width, height, laneYs, chase, cameraX) {
  chase.obstacles.forEach((obstacle) => {
    const screenX = obstacle.worldX - cameraX;
    const laneY = laneYs[obstacle.lane];

    if (screenX < -90 || screenX > width + 90) {
      return;
    }

    if (obstacle.type === "wall") {
      drawWallObstacle(ctx, screenX, laneY);
    } else if (obstacle.type === "barricade") {
      drawBarricadeObstacle(ctx, screenX, laneY);
    } else {
      drawPipeObstacle(ctx, screenX, laneY, obstacle);
    }
  });
}

function drawWallObstacle(ctx, x, laneY) {
  ctx.save();
  ctx.fillStyle = "#b45d52";
  ctx.beginPath();
  roundedRectPath(ctx, x - 34, laneY - 64, 68, 92, 14);
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 233, 217, 0.3)";
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row += 1) {
    const y = laneY - 48 + row * 18;
    ctx.beginPath();
    ctx.moveTo(x - 30, y);
    ctx.lineTo(x + 30, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBarricadeObstacle(ctx, x, laneY) {
  ctx.save();
  ctx.fillStyle = "#ffc964";
  ctx.beginPath();
  roundedRectPath(ctx, x - 28, laneY - 28, 56, 42, 12);
  ctx.fill();

  ctx.strokeStyle = "#884a20";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 20, laneY - 18);
  ctx.lineTo(x + 20, laneY + 6);
  ctx.moveTo(x - 20, laneY + 6);
  ctx.lineTo(x + 20, laneY - 18);
  ctx.stroke();

  ctx.strokeStyle = "#e0b15a";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x - 18, laneY + 14);
  ctx.lineTo(x - 8, laneY + 34);
  ctx.moveTo(x + 18, laneY + 14);
  ctx.lineTo(x + 8, laneY + 34);
  ctx.stroke();
  ctx.restore();
}

function drawPipeObstacle(ctx, x, laneY, obstacle) {
  ctx.save();
  ctx.fillStyle = "#46a66d";
  ctx.beginPath();
  roundedRectPath(ctx, x - 24, laneY - 40, 48, 62, 12);
  ctx.fill();

  ctx.fillStyle = "#66cf8e";
  ctx.beginPath();
  roundedRectPath(ctx, x - 34, laneY - 52, 68, 18, 10);
  ctx.fill();

  if (obstacle.burstTimer > 0) {
    ctx.fillStyle = "rgba(240, 248, 255, 0.84)";
    ctx.beginPath();
    ctx.arc(x, laneY - 68 - obstacle.burstTimer * 16, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#23324a";
    ctx.beginPath();
    ctx.arc(x - 5, laneY - 72 - obstacle.burstTimer * 16, 2, 0, Math.PI * 2);
    ctx.arc(x + 5, laneY - 72 - obstacle.burstTimer * 16, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  if (obstacle.starVisible && !obstacle.starCollected) {
    drawStarPickup(ctx, x, laneY - 84 - Math.sin(obstacle.bob) * 6);
  }

  ctx.restore();
}

function drawStarPickup(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#ffe86b";
  ctx.beginPath();
  for (let index = 0; index < 5; index += 1) {
    const outerAngle = -Math.PI / 2 + (index * Math.PI * 2) / 5;
    const innerAngle = outerAngle + Math.PI / 5;
    const outerX = Math.cos(outerAngle) * 18;
    const outerY = Math.sin(outerAngle) * 18;
    const innerX = Math.cos(innerAngle) * 8;
    const innerY = Math.sin(innerAngle) * 8;

    if (index === 0) {
      ctx.moveTo(outerX, outerY);
    } else {
      ctx.lineTo(outerX, outerY);
    }

    ctx.lineTo(innerX, innerY);
  }
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.66)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function drawChaseGhostPack(ctx, width, laneYs, chase, cameraX) {
  const runnerScreenX = chase.runnerWorldX - cameraX;
  const gap = Math.max(0, chase.runnerWorldX - chase.ghostLeadX);
  const pressure = clamp(1 - ((gap - 70) / 360), 0, 1);
  const visibleGhosts = Math.min(chase.ghostCount, 10);
  const packFrontX = clamp(mix(86, runnerScreenX - 94, pressure), 68, runnerScreenX - 74);
  const fogLeft = Math.max(0, packFrontX - 210);
  const fogRight = Math.min(width, packFrontX + 38);

  ctx.save();
  const fog = ctx.createLinearGradient(fogLeft, 0, fogRight, 0);
  fog.addColorStop(0, `rgba(255, 120, 132, ${0.1 + pressure * 0.12})`);
  fog.addColorStop(1, "rgba(255, 120, 132, 0)");
  ctx.fillStyle = fog;
  ctx.fillRect(fogLeft, laneYs[0] - 92, fogRight - fogLeft, laneYs[1] - laneYs[0] + 184);
  ctx.restore();

  for (let index = 0; index < visibleGhosts; index += 1) {
    const column = Math.floor(index / 2);
    const laneIndex = index % 2;
    const x = packFrontX - column * 34 - laneIndex * 14;
    const y = laneYs[laneIndex] - 4 + Math.sin(chase.elapsed * 5 + index) * 4 + column * 2;
    const scale = Math.max(0.5, 0.98 - column * 0.08 - laneIndex * 0.03);

    ctx.save();
    ctx.globalAlpha = clamp(0.52 + pressure * 0.42 - column * 0.05, 0.26, 1);
    drawGhost(ctx, x, y, scale);
    ctx.restore();
  }

  if (chase.ghostCount > visibleGhosts) {
    const labelX = Math.max(48, packFrontX - Math.ceil(visibleGhosts / 2) * 34);
    const labelY = laneYs[0] - 72;
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.font = "700 20px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`+${chase.ghostCount - visibleGhosts}`, labelX, labelY);
  }
}

function drawGhost(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = "rgba(245, 250, 255, 0.92)";
  ctx.beginPath();
  ctx.moveTo(-24, 12);
  ctx.quadraticCurveTo(-26, -26, 0, -30);
  ctx.quadraticCurveTo(26, -26, 24, 12);
  ctx.lineTo(18, 24);
  ctx.lineTo(8, 16);
  ctx.lineTo(0, 24);
  ctx.lineTo(-8, 16);
  ctx.lineTo(-18, 24);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#1d2b3d";
  ctx.beginPath();
  ctx.arc(-8, -6, 3.2, 0, Math.PI * 2);
  ctx.arc(8, -6, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ef624e";
  ctx.beginPath();
  ctx.arc(-30, 4, 9, 0, Math.PI * 2);
  ctx.arc(30, 4, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#ef624e";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-18, 2);
  ctx.lineTo(-24, 5);
  ctx.moveTo(18, 2);
  ctx.lineTo(24, 5);
  ctx.stroke();
  ctx.restore();
}

function drawChaseRunner(ctx, laneYs, chase, cameraX) {
  const x = chase.runnerWorldX - cameraX;
  const laneY = mix(laneYs[0], laneYs[1], chase.runnerLaneVisual);
  const jumpHeight = getChaseJumpHeight(chase);

  ctx.save();
  ctx.translate(x, laneY - jumpHeight);

  if (chase.invincible) {
    const halo = ctx.createRadialGradient(0, -18, 8, 0, -18, 44);
    halo.addColorStop(0, "rgba(255, 255, 170, 0.78)");
    halo.addColorStop(1, "rgba(255, 255, 170, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, -18, 44, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = chase.invincible ? "#ffd966" : "#ff8c71";
  ctx.beginPath();
  ctx.arc(0, -32, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = chase.invincible ? "#6af4ff" : "#f9f2e8";
  ctx.beginPath();
  roundedRectPath(ctx, -16, -16, 32, 44, 12);
  ctx.fill();

  ctx.strokeStyle = chase.invincible ? "#ffffff" : "#3a2a1f";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-10, 28);
  ctx.lineTo(-14, 52);
  ctx.moveTo(10, 28);
  ctx.lineTo(14, 52);
  ctx.moveTo(-16, 0);
  ctx.lineTo(-30, 12);
  ctx.moveTo(16, 0);
  ctx.lineTo(30, 12);
  ctx.stroke();

  ctx.fillStyle = "#1d2026";
  ctx.beginPath();
  ctx.arc(-7, -35, 2.6, 0, Math.PI * 2);
  ctx.arc(7, -35, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawChaseOverlay(ctx, width, height, chase) {
  if (chase.invincible && chase.status === "running") {
    const band = ctx.createLinearGradient(0, 0, width, 0);
    band.addColorStop(0, "rgba(255, 119, 119, 0.18)");
    band.addColorStop(0.25, "rgba(255, 208, 102, 0.18)");
    band.addColorStop(0.5, "rgba(113, 219, 154, 0.18)");
    band.addColorStop(0.75, "rgba(123, 197, 255, 0.18)");
    band.addColorStop(1, "rgba(198, 144, 255, 0.18)");
    ctx.fillStyle = band;
    ctx.fillRect(0, 0, width, 46);
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.font = "700 18px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("彩虹无敌反冲中", width / 2, 30);
  }

  if (chase.status === "win" || chase.status === "lose") {
    ctx.fillStyle = "rgba(8, 14, 24, 0.58)";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = chase.status === "win" ? "#ffe48b" : "#ff9c8c";
    ctx.font = "700 44px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(chase.status === "win" ? "追逐通关" : "追击失败", width / 2, height / 2 - 18);
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.font = "18px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.fillText(chase.resultText, width / 2, height / 2 + 20);
  }
}

function drawFlagScene() {
  const flag = state.flag;
  const ctx = contexts.stage;
  const width = elements.stageCanvas.width;
  const height = elements.stageCanvas.height;

  ctx.clearRect(0, 0, width, height);
  drawFlagBackdrop(ctx, width, height, flag);
  drawFlagPlatforms(ctx, width, height);
  drawFlagWind(ctx, width, height, flag);
  drawFlagCommander(ctx, 218, 462, flag);

  if (flag.mode === "duel" || flag.phase !== "setup") {
    drawFlagContestant(ctx, 560, flag.rival.y, flag.rival, false, flag);
  } else {
    drawFlagSoloSign(ctx, 560, 360);
  }

  drawFlagContestant(ctx, 758, flag.player.y, flag.player, true, flag);

  if (flag.arrow) {
    drawFlagArrow(ctx, flag.arrow);
  }

  drawFlagConfetti(ctx, flag.confetti);
  drawFlagOverlay(ctx, width, height, flag);
}

function drawFlagBackdrop(ctx, width, height, flag) {
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#7ecbff");
  sky.addColorStop(0.38, "#b7ecff");
  sky.addColorStop(0.78, "#fff1c7");
  sky.addColorStop(1, "#ffd992");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(255, 255, 255, 0.56)";
  ctx.beginPath();
  ctx.ellipse(170, 110, 110, 28, 0, 0, Math.PI * 2);
  ctx.ellipse(750, 92, 146, 34, 0, 0, Math.PI * 2);
  ctx.ellipse(520, 156, 132, 26, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 240, 198, 0.45)";
  ctx.beginPath();
  ctx.arc(816, 104, 56, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(58, 142, 186, 0.12)";
  for (let index = 0; index < 14; index += 1) {
    const x = index * 84;
    const towerHeight = 58 + (index % 4) * 18;
    ctx.fillRect(x, height - 150 - towerHeight, 44, towerHeight);
  }

  ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
  for (let line = 0; line < 7; line += 1) {
    ctx.fillRect(0, 70 + line * 68, width, 2);
  }

  ctx.fillStyle = "rgba(36, 100, 126, 0.2)";
  ctx.fillRect(0, height - 150, width, 150);

  if (flag.phase === "setup") {
    ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
    ctx.font = "700 22px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("风很大，旗子会晃得飞快。", width / 2, 62);
  }
}

function drawFlagPlatforms(ctx, width, height) {
  const platforms = [
    { x: 84, y: 490, width: 280, height: 30, colorA: "#f29d4b", colorB: "#db6b34" },
    { x: 430, y: 520, width: 240, height: 28, colorA: "#7bc9ff", colorB: "#4ca6e3" },
    { x: 664, y: 548, width: 220, height: 28, colorA: "#ffbd74", colorB: "#f1834d" }
  ];

  platforms.forEach((platform) => {
    ctx.fillStyle = "rgba(0, 0, 0, 0.12)";
    ctx.beginPath();
    ctx.ellipse(platform.x + platform.width / 2, platform.y + 22, platform.width * 0.42, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    const gradient = ctx.createLinearGradient(platform.x, platform.y, platform.x + platform.width, platform.y);
    gradient.addColorStop(0, platform.colorA);
    gradient.addColorStop(1, platform.colorB);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    roundedRectPath(ctx, platform.x, platform.y, platform.width, platform.height, 16);
    ctx.fill();

    ctx.fillStyle = "rgba(255, 249, 236, 0.34)";
    ctx.fillRect(platform.x + 16, platform.y + 8, platform.width - 32, 6);
  });

  ctx.fillStyle = "rgba(112, 164, 188, 0.4)";
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(width * 0.4, height - 100);
  ctx.lineTo(width * 0.7, height);
  ctx.closePath();
  ctx.fill();
}

function drawFlagWind(ctx, width, height, flag) {
  ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
  ctx.lineWidth = 3;

  for (let index = 0; index < 5; index += 1) {
    const y = 140 + index * 88;
    const offset = (flag.elapsed * 120 + index * 60) % (width + 180);
    ctx.beginPath();
    ctx.moveTo(-120 + offset, y);
    ctx.bezierCurveTo(-20 + offset, y - 18, 48 + offset, y + 18, 150 + offset, y - 6);
    ctx.stroke();
  }
}

function drawFlagCommander(ctx, x, y, flag) {
  const signal = flag.signal;
  const raisedFlag = signal && signal.currentFlag ? signal.currentFlag : null;
  const bob = Math.sin(flag.elapsed * 3.2) * 3;
  const lean = flag.commanderMood === "shoot" ? -0.1 : (flag.commanderMood === "panic" ? 0.08 : 0);

  ctx.save();
  ctx.translate(x, y + bob);
  ctx.rotate(lean);

  ctx.fillStyle = "#3f6d42";
  ctx.beginPath();
  roundedRectPath(ctx, -42, 48, 84, 22, 10);
  ctx.fill();

  ctx.fillStyle = "#ffd98e";
  ctx.beginPath();
  ctx.arc(0, -56, 24, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1f2430";
  ctx.beginPath();
  ctx.arc(-8, -60, 3, 0, Math.PI * 2);
  ctx.arc(8, -60, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f98576";
  ctx.beginPath();
  ctx.arc(0, -46, 7, 0, Math.PI);
  ctx.fill();

  ctx.fillStyle = "#fd6d66";
  ctx.beginPath();
  roundedRectPath(ctx, -24, -32, 48, 70, 18);
  ctx.fill();

  ctx.fillStyle = "#fff4d6";
  ctx.fillRect(-8, -24, 16, 62);

  const whiteRaised = raisedFlag === "white";
  const redRaised = raisedFlag === "red";
  drawFlagArm(ctx, -24, -14, whiteRaised ? -1.32 : -0.78, 60, "#f6b274", "white");
  drawFlagArm(ctx, 24, -14, redRaised ? 1.12 : 0.66, 60, "#f6b274", "red");

  ctx.strokeStyle = "#6b4328";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-12, 36);
  ctx.lineTo(-18, 74);
  ctx.moveTo(12, 36);
  ctx.lineTo(18, 74);
  ctx.stroke();

  ctx.fillStyle = "#fff6f1";
  ctx.font = "700 18px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(flag.commanderMood === "shoot" ? "放箭" : "指挥官", 0, -94);
  ctx.restore();
}

function drawFlagContestant(ctx, x, y, contestant, isPlayer, flag) {
  const baseY = contestant.falling ? y : y + Math.sin(flag.elapsed * 2.8 + contestant.hoverPhase) * 6;
  const signal = flag.signal;
  const chosenFlag = contestant.choice === "white" || contestant.choice === "red"
    ? contestant.choice
    : (signal && signal.stage === "final" && contestant.winPose ? signal.finalFlag : null);
  const raiseAngle = chosenFlag === "white" ? -1.18 : (chosenFlag === "red" ? 1.04 : (contestant.winPose ? 0.86 : 0.42));
  const bodyColor = isPlayer ? "#fff7ef" : "#e9f5ff";
  const suitColor = isPlayer ? "#ff8f69" : "#6ab3ff";
  const balloonColor = isPlayer ? "#ff7b70" : "#7bc7ff";

  ctx.save();
  ctx.translate(x, baseY);

  ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
  ctx.beginPath();
  ctx.ellipse(0, 68, 46, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  if (contestant.balloonPop > 0) {
    const burstScale = 1 + contestant.balloonPop * 0.8;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
    ctx.lineWidth = 4;
    for (let index = 0; index < 6; index += 1) {
      const angle = (index / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(-16, -94);
      ctx.lineTo(-16 + Math.cos(angle) * 18 * burstScale, -94 + Math.sin(angle) * 18 * burstScale);
      ctx.stroke();
    }
  } else if (!contestant.fallen) {
    ctx.strokeStyle = "rgba(116, 84, 61, 0.6)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-6, -18);
    ctx.quadraticCurveTo(-16, -52, -16, -84);
    ctx.stroke();

    ctx.fillStyle = balloonColor;
    ctx.beginPath();
    ctx.ellipse(-16, -106, 34, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255, 0.26)";
    ctx.beginPath();
    ctx.ellipse(-26, -118, 9, 13, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#ffd8a8";
  ctx.beginPath();
  ctx.arc(0, -28, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1e2530";
  ctx.beginPath();
  ctx.arc(-6, -31, 2.4, 0, Math.PI * 2);
  ctx.arc(6, -31, 2.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = bodyColor;
  ctx.beginPath();
  roundedRectPath(ctx, -20, -10, 40, 56, 14);
  ctx.fill();

  ctx.fillStyle = suitColor;
  ctx.beginPath();
  roundedRectPath(ctx, -16, -6, 32, 42, 12);
  ctx.fill();

  ctx.fillStyle = isPlayer ? "#ffe26a" : "#d1f2ff";
  ctx.fillRect(-6, -6, 12, 42);

  ctx.fillStyle = isPlayer ? "#7fc6ff" : "#ffca78";
  ctx.beginPath();
  roundedRectPath(ctx, -24, -6, 12, 24, 8);
  ctx.fill();

  drawFlagArm(ctx, -18, -4, -0.88, 46, "#f6b274", null);
  drawFlagArm(ctx, 18, -4, raiseAngle, 50, "#f6b274", chosenFlag);

  ctx.strokeStyle = "#65412a";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-10, 44);
  ctx.lineTo(-12, 80);
  ctx.moveTo(10, 44);
  ctx.lineTo(12, 80);
  ctx.stroke();

  ctx.fillStyle = "#233040";
  ctx.beginPath();
  ctx.ellipse(-14, 84, 12, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(14, 84, 12, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
  ctx.font = "700 18px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(isPlayer ? "你" : "电脑", 0, -66);
  ctx.restore();
}

function drawFlagArm(ctx, shoulderX, shoulderY, angle, length, skinColor, flagColor) {
  ctx.save();
  ctx.translate(shoulderX, shoulderY);
  ctx.rotate(angle);
  ctx.strokeStyle = skinColor;
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, length);
  ctx.stroke();

  if (flagColor) {
    ctx.strokeStyle = "#7a5c44";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, length - 8);
    ctx.lineTo(0, length - 44);
    ctx.stroke();
    drawHandFlag(ctx, 0, length - 44, flagColor);
  }

  ctx.restore();
}

function drawHandFlag(ctx, x, y, flagColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = flagColor === "white" ? "#fffaf2" : "#ef4f4f";
  ctx.strokeStyle = flagColor === "white" ? "#c8bba3" : "#c43434";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(30, 8);
  ctx.lineTo(0, 18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawFlagArrow(ctx, arrow) {
  ctx.save();
  ctx.translate(arrow.x, arrow.y);
  ctx.rotate(arrow.rotation);
  ctx.fillStyle = "#7a4e27";
  ctx.fillRect(-18, -2, 36, 4);
  ctx.fillStyle = "#e8ecef";
  ctx.beginPath();
  ctx.moveTo(18, 0);
  ctx.lineTo(8, -6);
  ctx.lineTo(8, 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ff8b7e";
  ctx.beginPath();
  ctx.moveTo(-18, 0);
  ctx.lineTo(-26, -7);
  ctx.lineTo(-24, 0);
  ctx.lineTo(-26, 7);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFlagSoloSign(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
  ctx.beginPath();
  roundedRectPath(ctx, -66, -48, 132, 96, 18);
  ctx.fill();
  ctx.fillStyle = "rgba(40, 74, 94, 0.78)";
  ctx.font = "700 20px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("单人练习", 0, -8);
  ctx.font = "16px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.fillText("这里不放电脑", 0, 22);
  ctx.restore();
}

function drawFlagConfetti(ctx, confetti) {
  confetti.forEach((piece) => {
    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate(piece.angle);
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 3, piece.size, piece.size * 0.66);
    ctx.restore();
  });
}

function drawFlagOverlay(ctx, width, height, flag) {
  if (flag.phase === "running") {
    const signal = flag.signal;
    const label = signal && signal.currentFlag ? getFlagChoiceLabel(signal.currentFlag) : "准备";
    ctx.fillStyle = "rgba(255, 255, 255, 0.76)";
    ctx.font = "700 20px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`当前亮旗：${label}`, width / 2, 42);

    if (signal && signal.stage === "final") {
      const remain = Math.max(0, signal.deadlineAt - flag.elapsed);
      ctx.fillStyle = "rgba(37, 73, 88, 0.64)";
      ctx.beginPath();
      roundedRectPath(ctx, width / 2 - 112, 54, 224, 22, 11);
      ctx.fill();
      ctx.fillStyle = signal.finalFlag === "white" ? "#fff6e8" : "#ef5a58";
      ctx.beginPath();
      roundedRectPath(ctx, width / 2 - 110, 56, 220 * (remain / signal.responseWindow), 18, 9);
      ctx.fill();
    }
  }

  if (flag.phase === "settling" || flag.status === "win" || flag.status === "lose") {
    ctx.fillStyle = "rgba(17, 35, 48, 0.42)";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = flag.status === "lose" || (flag.finishOutcome && !flag.finishOutcome.isWin) ? "#ffd1c6" : "#fff1a8";
    ctx.font = "700 44px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    const title = flag.status === "lose" || (flag.finishOutcome && !flag.finishOutcome.isWin) ? "你掉下去了" : "你还飘着";
    ctx.fillText(title, width / 2, height / 2 - 22);
    ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
    ctx.font = "18px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.fillText(flag.message, width / 2, height / 2 + 20);
  }
}

function drawTankScene() {
  const tank = state.tank;
  const ctx = contexts.stage;
  const width = elements.stageCanvas.width;
  const height = elements.stageCanvas.height;

  ctx.clearRect(0, 0, width, height);
  drawTankBackdrop(ctx, width, height, tank);

  if (tank.phase === "final" || tank.status === "win") {
    drawTankFlag(ctx, tank.flagX === null ? width - 72 : tank.flagX, TANK_SETTINGS.groundY - 126, tank);
  }

  drawTankEnemies(ctx, tank);
  drawTankProjectiles(ctx, tank);

  if (tank.boss.active) {
    drawTankBoss(ctx, tank.boss, tank);
  }

  drawTankPlayer(ctx, tank.player, tank);
  drawTankBursts(ctx, tank.bursts);
  drawTankOverlay(ctx, width, height, tank);
}

function drawTankBackdrop(ctx, width, height, tank) {
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#8ad1ff");
  sky.addColorStop(0.46, "#d4f3ff");
  sky.addColorStop(0.86, "#ffe3a8");
  sky.addColorStop(1, "#d89a63");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(255, 255, 255, 0.54)";
  ctx.beginPath();
  ctx.ellipse(160, 118, 118, 30, 0, 0, Math.PI * 2);
  ctx.ellipse(490, 90, 128, 28, 0, 0, Math.PI * 2);
  ctx.ellipse(814, 138, 146, 34, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 234, 164, 0.42)";
  ctx.beginPath();
  ctx.arc(816, 102, 56, 0, Math.PI * 2);
  ctx.fill();

  const farScroll = (tank.distance * 0.18) % 260;
  ctx.fillStyle = "rgba(108, 150, 153, 0.28)";
  for (let hill = -1; hill < 6; hill += 1) {
    const x = hill * 220 - farScroll;
    ctx.beginPath();
    ctx.moveTo(x, TANK_SETTINGS.groundY + 34);
    ctx.quadraticCurveTo(x + 110, TANK_SETTINGS.groundY - 72 - (hill % 2) * 18, x + 220, TANK_SETTINGS.groundY + 34);
    ctx.closePath();
    ctx.fill();
  }

  const nearScroll = (tank.distance * 0.44) % 180;
  ctx.fillStyle = "rgba(180, 124, 82, 0.24)";
  for (let dune = -1; dune < 8; dune += 1) {
    const x = dune * 160 - nearScroll;
    ctx.beginPath();
    ctx.moveTo(x, TANK_SETTINGS.groundY + 86);
    ctx.quadraticCurveTo(x + 80, TANK_SETTINGS.groundY + 28 - (dune % 3) * 10, x + 160, TANK_SETTINGS.groundY + 86);
    ctx.closePath();
    ctx.fill();
  }

  ctx.fillStyle = "#5d4339";
  ctx.fillRect(0, TANK_SETTINGS.groundY + 26, width, height - TANK_SETTINGS.groundY - 26);
  ctx.fillStyle = "#7d5a43";
  ctx.fillRect(0, TANK_SETTINGS.groundY - 4, width, 34);
  ctx.fillStyle = "rgba(255, 222, 163, 0.24)";
  for (let marker = 0; marker < 12; marker += 1) {
    const x = ((marker * 92) - (tank.distance * 0.86)) % (width + 92);
    ctx.fillRect(x, TANK_SETTINGS.groundY + 10, 44, 5);
  }
}

function drawTankFlag(ctx, x, y, tank) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = "#f7f5ef";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 132);
  ctx.stroke();

  ctx.fillStyle = "#ef4f4f";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(56, 12 + Math.sin(tank.elapsed * 7.2) * 4);
  ctx.lineTo(0, 26);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
  ctx.font = "700 16px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("终点", 0, -12);
  ctx.restore();
}

function drawTankEnemies(ctx, tank) {
  tank.tanks.forEach((enemy) => {
    const top = TANK_SETTINGS.groundY - enemy.height;
    const left = enemy.x - enemy.width / 2;

    ctx.save();
    ctx.translate(left, top);

    ctx.fillStyle = "#243747";
    ctx.beginPath();
    roundedRectPath(ctx, 10, enemy.height - 14, enemy.width - 20, 18, 10);
    ctx.fill();

    ctx.strokeStyle = "#6c7e8b";
    ctx.lineWidth = 3;
    for (let tread = 0; tread < 4; tread += 1) {
      const treadX = 20 + tread * ((enemy.width - 40) / 3);
      ctx.beginPath();
      ctx.arc(treadX, enemy.height - 5, 8 + Math.sin(enemy.tread + tread) * 1.2, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = "#5a7d4c";
    ctx.beginPath();
    roundedRectPath(ctx, 0, 18, enemy.width, enemy.height - 26, 16);
    ctx.fill();

    ctx.fillStyle = "#6d935c";
    ctx.beginPath();
    roundedRectPath(ctx, 24, 0, enemy.width * 0.48, 34, 14);
    ctx.fill();

    ctx.strokeStyle = "#2e4337";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(enemy.width * 0.52, 18);
    ctx.lineTo(enemy.width * 0.9, 6);
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 244, 214, 0.2)";
    ctx.fillRect(14, 30, enemy.width - 28, 8);
    ctx.restore();
  });
}

function drawTankProjectiles(ctx, tank) {
  tank.projectiles.forEach((projectile) => {
    ctx.save();
    ctx.translate(projectile.x, projectile.y);
    ctx.rotate(projectile.rotation);

    if (projectile.kind === "shell") {
      ctx.fillStyle = "#4a4f57";
      ctx.beginPath();
      ctx.ellipse(0, 0, 18, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#808895";
      ctx.fillRect(-10, -3, 20, 6);
    } else {
      ctx.fillStyle = "#ffd667";
      ctx.fillRect(-8, -2, 16, 4);
      ctx.fillStyle = "#ff9867";
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(14, -4);
      ctx.lineTo(14, 4);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  });
}

function drawTankBoss(ctx, boss, tank) {
  ctx.save();
  ctx.translate(boss.x, boss.y);

  ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
  ctx.beginPath();
  ctx.ellipse(0, 118, 70, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#2a445c";
  ctx.beginPath();
  roundedRectPath(ctx, -38, -8, 76, 78, 24);
  ctx.fill();

  ctx.fillStyle = "#4e87be";
  ctx.beginPath();
  roundedRectPath(ctx, -50, 18, 24, 16, 8);
  roundedRectPath(ctx, 26, 18, 24, 16, 8);
  ctx.fill();

  ctx.fillStyle = "#ffd9ab";
  ctx.beginPath();
  ctx.arc(0, -28, 26, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1d2430";
  ctx.beginPath();
  ctx.arc(-9, -31, 3, 0, Math.PI * 2);
  ctx.arc(9, -31, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ff7060";
  ctx.beginPath();
  ctx.arc(0, -20, 8, 0, Math.PI);
  ctx.fill();

  ctx.strokeStyle = "#43596f";
  ctx.lineWidth = 12;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-34, 10);
  ctx.lineTo(-76, 16);
  ctx.moveTo(34, 10);
  ctx.lineTo(74, 18);
  ctx.stroke();

  ctx.strokeStyle = "#212b38";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(56, 18);
  ctx.lineTo(104, 14);
  ctx.stroke();
  ctx.fillStyle = "#343a44";
  ctx.fillRect(92, 6, 22, 12);

  const flamePulse = 1 + Math.sin(tank.elapsed * 16) * 0.16;
  ctx.fillStyle = "#ff965b";
  ctx.beginPath();
  ctx.moveTo(-24, 76);
  ctx.lineTo(-38, 110 * flamePulse);
  ctx.lineTo(-8, 94 * flamePulse);
  ctx.closePath();
  ctx.moveTo(24, 76);
  ctx.lineTo(38, 110 * flamePulse);
  ctx.lineTo(8, 94 * flamePulse);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
  ctx.font = "700 18px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Boss", 0, -64);
  ctx.restore();
}

function drawTankPlayer(ctx, player, tank) {
  const shieldActive = isTankShieldActive();
  const swordActive = player.swordTimer > 0;
  const bob = player.onGround ? Math.sin(player.runCycle) * 3 : 0;
  const runLeg = player.onGround ? Math.sin(player.runCycle) * 16 : -8;
  const runArm = player.onGround ? Math.sin(player.runCycle + Math.PI / 2) * 0.5 : 0.16;
  const alpha = player.invulnTimer > 0 && Math.floor(player.invulnTimer * 12) % 2 === 0 ? 0.48 : 1;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(player.x, player.y + bob);

  if (shieldActive) {
    ctx.fillStyle = "rgba(123, 210, 255, 0.24)";
    ctx.beginPath();
    ctx.ellipse(34, -50, 32, 50, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#9be0ff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(34, -50, 28, 46, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.strokeStyle = player.hurtFlash > 0 ? "#ff7d67" : "#1f2733";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, -78);
  ctx.lineTo(0, -16);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, -96, 16, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, -56);
  ctx.lineTo(-22, -34 + runArm * 20);
  ctx.moveTo(0, -56);
  ctx.lineTo(22, -40 - runArm * 18);
  ctx.moveTo(0, -16);
  ctx.lineTo(-14, 24 + runLeg);
  ctx.moveTo(0, -16);
  ctx.lineTo(14, 24 - runLeg);
  ctx.stroke();

  if (shieldActive) {
    ctx.fillStyle = "#d2f3ff";
    ctx.beginPath();
    ctx.ellipse(34, -50, 20, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#5fb8e8";
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  if (swordActive) {
    ctx.strokeStyle = "#8cf7ff";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(24, -42);
    ctx.lineTo(92, -66);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.82)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(26, -42);
    ctx.lineTo(88, -64);
    ctx.stroke();
  } else {
    ctx.strokeStyle = "#5fd2ff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(24, -40);
    ctx.lineTo(44, -46);
    ctx.stroke();
  }

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 16px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("你", 0, -124);
  ctx.restore();
}

function drawTankBursts(ctx, bursts) {
  bursts.forEach((burst) => {
    ctx.save();
    ctx.globalAlpha = burst.life / 0.62;
    ctx.fillStyle = burst.color;
    ctx.font = "700 18px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(burst.label, burst.x, burst.y);
    ctx.restore();
  });
}

function drawTankOverlay(ctx, width, height, tank) {
  ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
  ctx.font = "700 20px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`剩余生命 ${tank.lives} / ${tank.maxLives} · 得分 ${tank.score}`, width / 2, 42);

  if (tank.phase === "boss" && tank.boss.active) {
    ctx.fillStyle = "rgba(25, 44, 58, 0.62)";
    ctx.beginPath();
    roundedRectPath(ctx, width / 2 - 164, 56, 328, 22, 11);
    ctx.fill();
    ctx.fillStyle = "#ff7163";
    ctx.beginPath();
    roundedRectPath(ctx, width / 2 - 162, 58, 324 * (tank.boss.hp / tank.boss.maxHp), 18, 9);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 247, 235, 0.94)";
    ctx.font = "700 16px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.fillText("飞行装 AK47 Boss", width / 2, 72);
  }

  if (tank.status === "win" || tank.status === "lose") {
    ctx.fillStyle = "rgba(17, 35, 48, 0.42)";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = tank.status === "win" ? "#fff0a3" : "#ffd1c6";
    ctx.font = "700 44px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.fillText(tank.status === "win" ? "坦克战通关" : "坦克战失败", width / 2, height / 2 - 22);
    ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
    ctx.font = "18px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.fillText(tank.message, width / 2, height / 2 + 20);
  }
}

function drawBoxingScene() {
  const boxing = state.boxing;
  const ctx = contexts.stage;
  const width = elements.stageCanvas.width;
  const height = elements.stageCanvas.height;
  const shakeX = boxing.cameraShake > 0 ? randomBetween(-8, 8) * boxing.cameraShake : 0;
  const shakeY = boxing.cameraShake > 0 ? randomBetween(-8, 8) * boxing.cameraShake : 0;

  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(shakeX, shakeY);
  drawBoxingBackdrop(ctx, width, height, boxing);
  drawBoxingArena(ctx, width, height, boxing);

  if (boxing.phase === "setup") {
    drawBoxingSetupPreview(ctx, width, height, boxing);
  } else {
    drawBoxingGuardians(ctx, width, height, boxing);
    drawBoxingOrbs(ctx, width, height, boxing);
    drawBoxingFighters(ctx, width, height, boxing);
    drawBoxingBursts(ctx, width, height, boxing);
  }

  drawBoxingOverlay(ctx, width, height, boxing);
  ctx.restore();
}

function drawBoxingBackdrop(ctx, width, height, boxing) {
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#ffbf93");
  sky.addColorStop(0.48, "#ff90b6");
  sky.addColorStop(1, "#f4edf6");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(255, 255, 255, 0.38)";
  ctx.beginPath();
  ctx.ellipse(width * 0.2, height * 0.12, 94, 28, 0, 0, Math.PI * 2);
  ctx.ellipse(width * 0.78, height * 0.1, 130, 36, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(88, 39, 94, 0.14)";
  for (let index = 0; index < 16; index += 1) {
    const x = index * 68;
    const h = 62 + (index % 4) * 18;
    ctx.fillRect(x, height * 0.24 - h, 42, h);
  }

  ctx.fillStyle = "rgba(255, 239, 249, 0.24)";
  for (let row = 0; row < 9; row += 1) {
    for (let col = 0; col < 16; col += 1) {
      ctx.fillRect(12 + col * 60, height * 0.26 + row * 18, 10, 10);
    }
  }

  ctx.fillStyle = "rgba(72, 29, 73, 0.18)";
  ctx.fillRect(0, height - 92, width, 92);
}

function drawBoxingArena(ctx, width, height, boxing) {
  const centerX = width / 2;
  const centerY = height / 2 + 38;
  const arenaWidth = 720;
  const arenaHeight = 410;

  ctx.fillStyle = "rgba(84, 36, 88, 0.1)";
  ctx.beginPath();
  ctx.ellipse(centerX, centerY + 24, arenaWidth * 0.46, arenaHeight * 0.17, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fff7fb";
  ctx.beginPath();
  roundedRectPath(ctx, centerX - arenaWidth / 2, centerY - arenaHeight / 2, arenaWidth, arenaHeight, 42);
  ctx.fill();

  ctx.strokeStyle = "#ef6f95";
  ctx.lineWidth = 10;
  ctx.beginPath();
  roundedRectPath(ctx, centerX - arenaWidth / 2 + 18, centerY - arenaHeight / 2 + 18, arenaWidth - 36, arenaHeight - 36, 32);
  ctx.stroke();

  ctx.strokeStyle = "rgba(127, 96, 255, 0.6)";
  ctx.lineWidth = 6;
  for (let line = 0; line < 3; line += 1) {
    const offset = 28 + line * 18;
    ctx.beginPath();
    roundedRectPath(ctx, centerX - arenaWidth / 2 + offset, centerY - arenaHeight / 2 + offset, arenaWidth - offset * 2, arenaHeight - offset * 2, 28);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(239, 111, 149, 0.12)";
  ctx.beginPath();
  ctx.arc(centerX, centerY, 86, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(97, 38, 91, 0.76)";
  ctx.font = "700 22px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(boxing.phase === "setup" ? "准备开打" : "拳击小人大乱斗", centerX, centerY - 142);
}

function drawBoxingSetupPreview(ctx, width, height, boxing) {
  const previewCount = boxing.mode === "duel" ? 2 : boxing.fighterCount;
  const radius = 180;

  for (let index = 0; index < previewCount; index += 1) {
    const angle = (-Math.PI / 2) + (index / previewCount) * Math.PI * 2;
    const x = width / 2 + Math.cos(angle) * radius;
    const y = height / 2 + 28 + Math.sin(angle) * (radius * 0.68);
    const palette = index === 0 ? { color: "#ff6e73", gloveColor: "#fff2ef", isPlayer: true } : { color: RACE_CAR_PALETTE[index % RACE_CAR_PALETTE.length].color, gloveColor: "#f7f0ea", isPlayer: false };
    drawBoxingFighterBody(ctx, x, y, palette, 1, 1, 0);
  }

  if (boxing.mode === "group" && boxing.victoryMode === "gems") {
    BOXING_ELEMENTS.forEach((element, index) => {
      const angle = (-Math.PI / 2) + (index / BOXING_ELEMENTS.length) * Math.PI * 2;
      const x = width / 2 + Math.cos(angle) * 290;
      const y = height / 2 + 34 + Math.sin(angle) * 162;
      drawBoxingGuardian(ctx, x, y, element.color, false, element.label, 0);
    });
  }
}

function drawBoxingGuardians(ctx, width, height, boxing) {
  boxing.guardians.forEach((guardian) => {
    const element = BOXING_ELEMENTS[guardian.elementIndex];
    const x = boxingToScreenX(guardian.x, width);
    const y = boxingToScreenY(guardian.y, height);
    drawBoxingGuardian(ctx, x, y, element.color, guardian.destroyed, element.label, boxing.elapsed + guardian.pulse);
  });
}

function drawBoxingGuardian(ctx, x, y, color, destroyed, label, pulse) {
  ctx.save();
  ctx.translate(x, y);

  if (destroyed) {
    ctx.fillStyle = "rgba(109, 84, 117, 0.36)";
    ctx.beginPath();
    ctx.arc(0, 20, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(205, 193, 210, 0.64)";
    for (let piece = 0; piece < 5; piece += 1) {
      const angle = piece * (Math.PI * 2 / 5);
      ctx.beginPath();
      ctx.arc(Math.cos(angle) * 16, 2 + Math.sin(angle) * 12, 8 - piece * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  ctx.fillStyle = "rgba(109, 84, 117, 0.18)";
  ctx.beginPath();
  ctx.ellipse(0, 24, 42, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#d9d0e4";
  ctx.beginPath();
  roundedRectPath(ctx, -26, -34, 52, 64, 18);
  ctx.fill();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, -10, 16 + Math.sin(pulse * 2.2) * 1.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#283041";
  ctx.beginPath();
  ctx.arc(-8, -24, 3, 0, Math.PI * 2);
  ctx.arc(8, -24, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  ctx.font = "700 12px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, 0, 50);
  ctx.restore();
}

function drawBoxingOrbs(ctx, width, height, boxing) {
  boxing.orbs.forEach((orb) => {
    const element = BOXING_ELEMENTS[orb.elementIndex];
    const x = boxingToScreenX(orb.x, width);
    const y = boxingToScreenY(orb.y, height) + Math.sin(orb.bob) * 6;

    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = `${element.color}55`;
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = element.color;
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
    ctx.font = "700 11px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(element.label.slice(0, 1), 0, 4);
    ctx.restore();
  });
}

function drawBoxingFighters(ctx, width, height, boxing) {
  boxing.fighters
    .slice()
    .sort((left, right) => left.y - right.y)
    .forEach((fighter) => {
      const x = boxingToScreenX(fighter.x, width);
      const y = boxingToScreenY(fighter.y, height);
      const alpha = fighter.alive ? 1 : 0.38;
      drawBoxingFighterBody(ctx, x, y, fighter, alpha, fighter.alive ? 1 : 0.92, fighter.hitTimer);
    });
}

function drawBoxingFighterBody(ctx, x, y, fighter, alpha, scale, hitTimer) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.scale(scale, scale);

  ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
  ctx.beginPath();
  ctx.ellipse(0, 36, 22, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = fighter.color;
  ctx.beginPath();
  ctx.arc(0, -6, 16, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = hitTimer > 0 ? "#fff4b2" : "#f7f0ea";
  ctx.beginPath();
  roundedRectPath(ctx, -18, 8, 36, 42, 14);
  ctx.fill();

  ctx.strokeStyle = fighter.gloveColor;
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-14, 20);
  ctx.lineTo(-22 - fighter.facingX * 8, 8 + fighter.facingY * 8);
  ctx.moveTo(14, 20);
  ctx.lineTo(22 + fighter.facingX * 8, 8 + fighter.facingY * 8);
  ctx.moveTo(-8, 50);
  ctx.lineTo(-12, 72);
  ctx.moveTo(8, 50);
  ctx.lineTo(12, 72);
  ctx.stroke();

  ctx.fillStyle = "#1f1f27";
  ctx.beginPath();
  ctx.arc(-5, -9, 1.6, 0, Math.PI * 2);
  ctx.arc(5, -9, 1.6, 0, Math.PI * 2);
  ctx.fill();

  if (fighter.isPlayer) {
    ctx.fillStyle = "#fff8ef";
    ctx.font = "700 13px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("你", 0, -24);
  }

  if (fighter.alive) {
    const ratio = fighter.maxHp === 0 ? 0 : fighter.hp / fighter.maxHp;
    ctx.fillStyle = "rgba(48, 28, 49, 0.28)";
    ctx.fillRect(-20, -34, 40, 6);
    ctx.fillStyle = fighter.isPlayer ? "#ff7a78" : "#7ecbff";
    ctx.fillRect(-20, -34, 40 * ratio, 6);
  }

  ctx.restore();
}

function drawBoxingBursts(ctx, width, height, boxing) {
  boxing.hitBursts.forEach((burst) => {
    const x = boxingToScreenX(burst.x, width);
    const y = boxingToScreenY(burst.y, height);
    ctx.save();
    ctx.fillStyle = burst.color;
    ctx.font = "700 18px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.globalAlpha = burst.life / 0.64;
    ctx.fillText(burst.label, x, y);
    ctx.restore();
  });
}

function drawBoxingOverlay(ctx, width, height, boxing) {
  if (boxing.phase === "setup") {
    ctx.fillStyle = "rgba(95, 38, 91, 0.08)";
    ctx.fillRect(0, 0, width, 64);
    ctx.fillStyle = "rgba(88, 34, 85, 0.82)";
    ctx.font = "700 24px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("先在右边选模式、人数和胜利方法", width / 2, 42);
    return;
  }

  if (boxing.phase !== "finished") {
    return;
  }

  ctx.fillStyle = "rgba(30, 14, 36, 0.58)";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = boxing.status === "win" ? "#ffe48b" : "#ffb0a8";
  ctx.font = "700 44px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(boxing.status === "win" ? "拳击乱斗通关" : "拳击乱斗失败", width / 2, height / 2 - 16);
  ctx.fillStyle = "rgba(255, 246, 251, 0.92)";
  ctx.font = "20px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.fillText(boxing.message, width / 2, height / 2 + 20);
}

function boxingToScreenX(x, width) {
  return width / 2 + x * 0.96;
}

function boxingToScreenY(y, height) {
  return height / 2 + 34 + y * 0.92;
}

function drawRaceScene() {
  const race = state.race;
  const ctx = contexts.stage;
  const width = elements.stageCanvas.width;
  const height = elements.stageCanvas.height;
  const camera = race.cameraProgress;

  ctx.clearRect(0, 0, width, height);
  drawRaceBackdrop(ctx, width, height, race);
  drawRaceRoad(ctx, width, height, race, camera);

  if (race.phase === "setup") {
    drawRacePreviewCars(ctx, width, height, race);
    drawRaceSetupOverlay(ctx, width, height, race);
    return;
  }

  drawRaceFinishBanner(ctx, width, height, camera);
  drawRaceHazards(ctx, width, height, race, camera);
  drawRacePickups(ctx, width, height, race, camera);
  drawRaceProjectiles(ctx, width, height, race, camera);
  drawRaceCars(ctx, width, height, race, camera);
  drawRaceInkOverlay(ctx, width, height, race);
  drawRaceOverlay(ctx, width, height, race);
}

function drawRaceBackdrop(ctx, width, height, race) {
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#7bd0ff");
  sky.addColorStop(0.52, "#9ae6d8");
  sky.addColorStop(1, "#f3efe6");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(255, 255, 255, 0.38)";
  ctx.beginPath();
  ctx.ellipse(width * 0.22, height * 0.13, 110, 34, 0, 0, Math.PI * 2);
  ctx.ellipse(width * 0.76, height * 0.1, 138, 40, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(17, 64, 88, 0.12)";
  for (let index = 0; index < 20; index += 1) {
    const buildingWidth = 34 + (index % 3) * 12;
    const buildingHeight = 48 + (index % 4) * 16;
    ctx.fillRect(index * 50, height * 0.22 - buildingHeight, buildingWidth, buildingHeight);
  }

  ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
  for (let index = 0; index < 30; index += 1) {
    const x = 24 + ((index * 89 + race.elapsed * 26) % (width - 48));
    const y = 44 + ((index * 31) % 150);
    ctx.fillRect(x, y, 3, 3);
  }
}

function drawRaceRoad(ctx, width, height, race, camera) {
  const roadLeft = width * 0.23;
  const roadWidth = width * 0.54;
  const grass = ctx.createLinearGradient(0, 0, 0, height);
  grass.addColorStop(0, "#4ebe80");
  grass.addColorStop(1, "#2f8e61");
  ctx.fillStyle = grass;
  ctx.fillRect(0, height * 0.18, roadLeft - 12, height * 0.82);
  ctx.fillRect(roadLeft + roadWidth + 12, height * 0.18, width - roadLeft - roadWidth - 12, height * 0.82);

  const road = ctx.createLinearGradient(0, 0, 0, height);
  road.addColorStop(0, "#55697c");
  road.addColorStop(1, "#2a3947");
  ctx.fillStyle = road;
  ctx.fillRect(roadLeft, height * 0.18, roadWidth, height * 0.82);

  ctx.fillStyle = "#ffefe2";
  ctx.fillRect(roadLeft - 10, height * 0.18, 10, height * 0.82);
  ctx.fillRect(roadLeft + roadWidth, height * 0.18, 10, height * 0.82);

  ctx.strokeStyle = "rgba(255, 240, 197, 0.7)";
  ctx.lineWidth = 4;
  const dashHeight = 26;
  const dashGap = 18;
  const offset = (camera * 0.58) % (dashHeight + dashGap);

  for (let y = height - 120 + offset; y > height * 0.2; y -= dashHeight + dashGap) {
    ctx.beginPath();
    ctx.moveTo(width / 2, y);
    ctx.lineTo(width / 2, y - dashHeight);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
  ctx.fillRect(roadLeft + 12, height * 0.2, 10, height * 0.78);
  ctx.fillRect(roadLeft + roadWidth - 22, height * 0.2, 10, height * 0.78);
}

function drawRacePreviewCars(ctx, width, height, race) {
  const previewCars = RACE_CAR_PALETTE.slice(0, race.selectedCars);
  const baseY = height * 0.58;

  previewCars.forEach((car, index) => {
    const row = Math.floor(index / 4);
    const column = index % 4;
    const x = width * 0.32 + column * 132 + (row % 2 === 0 ? 0 : 62);
    const y = baseY + row * 92;
    drawRaceCar(ctx, x, y, {
      color: car.color,
      stripe: car.stripe,
      name: car.name,
      isPlayer: index === 0,
      starTimer: 0,
      inkTimer: 0,
      bob: index
    }, 1);
  });
}

function drawRaceSetupOverlay(ctx, width, height, race) {
  ctx.fillStyle = "rgba(13, 43, 59, 0.18)";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 42px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("选择车数再开赛", width / 2, 120);
  ctx.font = "20px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.fillText(`当前 ${race.selectedCars} 台车同场竞争，目标是冲进前三名`, width / 2, 156);
}

function drawRaceFinishBanner(ctx, width, height, camera) {
  const finishY = raceProgressToScreenY(RACE_SETTINGS.trackLength, camera, height);

  if (finishY < -40 || finishY > height + 40) {
    return;
  }

  ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
  ctx.fillRect(width * 0.23, finishY - 12, width * 0.54, 24);

  for (let index = 0; index < 12; index += 1) {
    ctx.fillStyle = index % 2 === 0 ? "#1b3141" : "#f4efe7";
    ctx.fillRect(width * 0.23 + index * (width * 0.54 / 12), finishY - 12, width * 0.54 / 12, 12);
    ctx.fillStyle = index % 2 === 0 ? "#f4efe7" : "#1b3141";
    ctx.fillRect(width * 0.23 + index * (width * 0.54 / 12), finishY, width * 0.54 / 12, 12);
  }
}

function drawRaceHazards(ctx, width, height, race, camera) {
  race.hazards.forEach((hazard) => {
    if (hazard.cleared) {
      return;
    }

    const x = raceXToScreenX(hazard.x, width);
    const y = raceProgressToScreenY(hazard.progress, camera, height);

    if (y < -60 || y > height + 60) {
      return;
    }

    if (hazard.type === "fence") {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = "#ffb15f";
      ctx.beginPath();
      roundedRectPath(ctx, -46, -12, 92, 24, 10);
      ctx.fill();
      ctx.strokeStyle = "#7a4318";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-26, -10);
      ctx.lineTo(0, 10);
      ctx.lineTo(26, -10);
      ctx.stroke();
      ctx.restore();
      return;
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(hazard.spin + race.elapsed * 3.2);
    ctx.strokeStyle = "#3b4c58";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-18, 0);
    ctx.lineTo(18, 0);
    ctx.moveTo(0, -18);
    ctx.lineTo(0, 18);
    ctx.stroke();
    ctx.fillStyle = "#8db6c8";
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function drawRacePickups(ctx, width, height, race, camera) {
  race.pickups.forEach((pickup) => {
    if (pickup.collected) {
      return;
    }

    const x = raceXToScreenX(pickup.x, width);
    const y = raceProgressToScreenY(pickup.progress, camera, height) + Math.sin(race.elapsed * 3 + pickup.bob) * 6;

    if (y < -40 || y > height + 40) {
      return;
    }

    drawRacePickup(ctx, x, y, pickup.type);
  });
}

function drawRacePickup(ctx, x, y, type) {
  ctx.save();
  ctx.translate(x, y);

  if (type === "mushroom") {
    ctx.fillStyle = "#ff735f";
    ctx.beginPath();
    ctx.arc(0, -4, 18, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff7ef";
    ctx.fillRect(-8, -4, 16, 18);
    ctx.beginPath();
    ctx.arc(-7, -8, 3, 0, Math.PI * 2);
    ctx.arc(0, -12, 3, 0, Math.PI * 2);
    ctx.arc(8, -8, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === "horn") {
    ctx.fillStyle = "#ffb356";
    ctx.beginPath();
    ctx.moveTo(-14, -6);
    ctx.lineTo(6, -14);
    ctx.lineTo(6, 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#f6f0e8";
    ctx.fillRect(6, -8, 12, 16);
  } else if (type === "octopus") {
    ctx.fillStyle = "#8f68ff";
    ctx.beginPath();
    ctx.arc(0, -4, 14, Math.PI, Math.PI * 2);
    ctx.lineTo(14, 8);
    for (let index = 0; index < 4; index += 1) {
      const tx = 8 - index * 5;
      ctx.quadraticCurveTo(tx, 18, tx - 4, 8);
    }
    ctx.closePath();
    ctx.fill();
  } else if (type === "star") {
    drawStarPickup(ctx, 0, 0);
  } else {
    ctx.fillStyle = "#44ab69";
    ctx.fillRect(-4, -2, 8, 20);
    ctx.fillStyle = "#f25757";
    ctx.beginPath();
    ctx.arc(0, -8, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff4ea";
    ctx.beginPath();
    ctx.arc(-5, -10, 2.5, 0, Math.PI * 2);
    ctx.arc(5, -10, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawRaceProjectiles(ctx, width, height, race, camera) {
  race.projectiles.forEach((projectile) => {
    const x = raceXToScreenX(projectile.x, width);
    const y = raceProgressToScreenY(projectile.progress, camera, height);

    if (y < -30 || y > height + 30) {
      return;
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = projectile.color;
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffe6a2";
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.lineTo(7, -4);
    ctx.lineTo(0, -8);
    ctx.lineTo(-7, -4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });
}

function drawRaceCars(ctx, width, height, race, camera) {
  race.racers
    .slice()
    .sort((left, right) => left.progress - right.progress)
    .forEach((racer) => {
      const x = raceXToScreenX(racer.x, width);
      const y = raceProgressToScreenY(racer.progress, camera, height);

      if (y < -80 || y > height + 80) {
        return;
      }

      drawRaceCar(ctx, x, y, racer, 1);
    });
}

function drawRaceCar(ctx, x, y, racer, scale) {
  ctx.save();
  ctx.translate(x, y + Math.sin(racer.bob) * 2);
  ctx.scale(scale, scale);

  if (racer.starTimer > 0) {
    const glow = ctx.createRadialGradient(0, 0, 6, 0, 0, 40);
    glow.addColorStop(0, "rgba(255, 244, 143, 0.7)");
    glow.addColorStop(1, "rgba(255, 244, 143, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 40, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
  ctx.beginPath();
  ctx.ellipse(0, 26, 24, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1d2934";
  ctx.fillRect(-19, -20, 8, 20);
  ctx.fillRect(11, -20, 8, 20);
  ctx.fillRect(-19, 2, 8, 20);
  ctx.fillRect(11, 2, 8, 20);

  ctx.fillStyle = racer.color;
  ctx.beginPath();
  roundedRectPath(ctx, -24, -28, 48, 58, 18);
  ctx.fill();

  ctx.fillStyle = racer.stripe;
  ctx.fillRect(-6, -20, 12, 42);
  ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
  ctx.beginPath();
  roundedRectPath(ctx, -16, -14, 32, 16, 8);
  ctx.fill();

  ctx.fillStyle = "#f6e5cf";
  ctx.beginPath();
  ctx.arc(0, 4, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1a2026";
  ctx.beginPath();
  ctx.arc(-4, 2, 1.5, 0, Math.PI * 2);
  ctx.arc(4, 2, 1.5, 0, Math.PI * 2);
  ctx.fill();

  if (racer.inkTimer > 0) {
    ctx.fillStyle = "rgba(17, 20, 28, 0.54)";
    ctx.beginPath();
    roundedRectPath(ctx, -24, -28, 48, 58, 18);
    ctx.fill();
  }

  if (racer.isPlayer) {
    ctx.fillStyle = "#fff7e8";
    ctx.font = "700 14px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("你", 0, -36);
  }

  ctx.restore();
}

function drawRaceInkOverlay(ctx, width, height, race) {
  if (race.screenInkTimer <= 0) {
    return;
  }

  ctx.save();
  ctx.fillStyle = `rgba(10, 12, 18, ${0.22 + race.screenInkTimer * 0.12})`;
  ctx.fillRect(0, 0, width, height);

  const splats = [
    [width * 0.18, height * 0.18, 88],
    [width * 0.78, height * 0.26, 74],
    [width * 0.24, height * 0.72, 92],
    [width * 0.84, height * 0.68, 80]
  ];

  ctx.globalCompositeOperation = "destination-out";
  splats.forEach(([x, y, radius]) => {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawRaceOverlay(ctx, width, height, race) {
  if (race.hornWave > 0) {
    ctx.strokeStyle = `rgba(255, 209, 122, ${race.hornWave * 1.8})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(width / 2, height - 132, 34 + race.hornWave * 120, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (race.phase !== "finished") {
    return;
  }

  const podium = getRaceStandings().slice(0, 3);
  ctx.fillStyle = "rgba(10, 26, 36, 0.56)";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#fff7e8";
  ctx.font = "700 44px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("领奖台出炉", width / 2, height / 2 - 122);

  const podiumHeights = [94, 64, 48];
  const podiumXs = [width / 2, width / 2 - 124, width / 2 + 124];

  podium.forEach((racer, index) => {
    const x = index === 0 ? podiumXs[0] : (index === 1 ? podiumXs[1] : podiumXs[2]);
    const boxHeight = podiumHeights[index];
    const y = height / 2 + 34 - boxHeight;

    ctx.fillStyle = racer.color;
    ctx.beginPath();
    roundedRectPath(ctx, x - 58, y, 116, boxHeight, 18);
    ctx.fill();
    ctx.fillStyle = "#fff8ec";
    ctx.font = "700 18px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.fillText(`${index + 1}`, x, y + 28);
    ctx.font = "700 20px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.fillText(racer.name, x, y - 14);
  });
}

function raceXToScreenX(x, width) {
  return width / 2 + x * 1.06;
}

function raceProgressToScreenY(progress, camera, height) {
  const scale = (height - 184) / RACE_SETTINGS.visibleDepth;
  return height - 126 - (progress - camera) * scale;
}

function drawCoinScene() {
  const coin = state.coin;
  const ctx = contexts.stage;
  const width = elements.stageCanvas.width;
  const height = elements.stageCanvas.height;
  const theme = COIN_THEMES[coin.theme];
  const wheel = {
    x: width * 0.52,
    y: height * 0.42,
    radius: 212
  };
  const tokens = getCoinTokens(wheel, coin.currentCount, coin.rotation);

  ctx.clearRect(0, 0, width, height);
  drawCoinBackdrop(ctx, width, height, theme, coin);

  ctx.save();
  ctx.strokeStyle = theme.support;
  ctx.lineWidth = 18;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(wheel.x - 108, height - 94);
  ctx.lineTo(wheel.x - 26, wheel.y + 22);
  ctx.moveTo(wheel.x + 108, height - 94);
  ctx.lineTo(wheel.x + 26, wheel.y + 22);
  ctx.stroke();

  ctx.fillStyle = "rgba(255, 245, 220, 0.92)";
  ctx.beginPath();
  roundedRectPath(ctx, wheel.x - 140, height - 118, 280, 36, 18);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = "rgba(255, 248, 229, 0.4)";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(wheel.x, wheel.y, wheel.radius + 16, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = theme.ring;
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(wheel.x, wheel.y, wheel.radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 243, 191, 0.42)";
  ctx.lineWidth = 4;
  tokens.forEach((token) => {
    ctx.beginPath();
    ctx.moveTo(wheel.x, wheel.y);
    ctx.lineTo(token.x, token.y);
    ctx.stroke();
  });
  ctx.restore();

  tokens
    .slice()
    .sort((left, right) => left.y - right.y)
    .forEach((token) => {
      drawCoinToken(ctx, token);
    });

  ctx.save();
  ctx.fillStyle = theme.hub;
  ctx.beginPath();
  ctx.arc(wheel.x, wheel.y, 46, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 251, 233, 0.82)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(wheel.x, wheel.y, 34, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = theme.text;
  ctx.font = "700 18px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("数一数", wheel.x, wheel.y + 6);
  ctx.restore();

  ctx.save();
  ctx.fillStyle = theme.text;
  ctx.font = "700 22px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`第 ${coin.round} 轮 · ${theme.name}`, width / 2, 58);
  ctx.restore();

  if (coin.status === "win") {
    drawCoinCelebration(ctx, width, height, coin);
  }
}

function drawCoinBackdrop(ctx, width, height, theme, coin) {
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, theme.skyTop);
  sky.addColorStop(1, theme.skyBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  if (coin.theme === "candy") {
    ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
    ctx.beginPath();
    ctx.ellipse(width * 0.22, height * 0.18, 90, 32, 0, 0, Math.PI * 2);
    ctx.ellipse(width * 0.74, height * 0.15, 120, 38, 0, 0, Math.PI * 2);
    ctx.fill();

    for (let index = 0; index < 9; index += 1) {
      const left = 82 + index * 96;
      ctx.strokeStyle = index % 2 === 0 ? theme.accent : theme.accentSoft;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(left, 116);
      ctx.lineTo(left + 48, 146);
      ctx.lineTo(left + 96, 116);
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(141, 211, 152, 0.55)";
    ctx.beginPath();
    ctx.moveTo(0, height - 180);
    ctx.quadraticCurveTo(width * 0.22, height - 250, width * 0.44, height - 184);
    ctx.quadraticCurveTo(width * 0.64, height - 126, width, height - 188);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();
  } else if (coin.theme === "harbor") {
    ctx.fillStyle = "rgba(255, 239, 190, 0.66)";
    ctx.beginPath();
    ctx.arc(width * 0.77, height * 0.16, 52, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(111, 199, 233, 0.52)";
    ctx.fillRect(0, height - 212, width, 82);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.26)";
    ctx.lineWidth = 3;
    for (let wave = 0; wave < 6; wave += 1) {
      const y = height - 196 + wave * 14;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= width; x += 54) {
        ctx.quadraticCurveTo(x + 14, y - 8, x + 27, y);
        ctx.quadraticCurveTo(x + 40, y + 8, x + 54, y);
      }
      ctx.stroke();
    }

    drawBalloon(ctx, 128, 124, 28, "#ff8f72");
    drawBalloon(ctx, 208, 158, 22, "#7fd3ff");
    drawBalloon(ctx, width - 142, 138, 26, "#fff2a0");
  } else if (coin.theme === "neon") {
    for (let index = 0; index < 36; index += 1) {
      const x = 40 + ((index * 79) % (width - 80));
      const y = 34 + ((index * 53) % 220);
      ctx.fillStyle = index % 3 === 0 ? "rgba(111, 233, 255, 0.78)" : (index % 3 === 1 ? "rgba(255, 194, 96, 0.78)" : "rgba(255, 126, 151, 0.72)");
      ctx.beginPath();
      ctx.arc(x, y, index % 2 === 0 ? 2 : 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "rgba(11, 21, 37, 0.56)";
    for (let building = 0; building < 10; building += 1) {
      const buildingX = building * 98;
      const buildingHeight = 80 + (building % 4) * 34;
      ctx.fillRect(buildingX, height - 180 - buildingHeight, 76, buildingHeight);
    }

    ctx.strokeStyle = "rgba(105, 233, 255, 0.4)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, height - 184);
    ctx.lineTo(width, height - 184);
    ctx.stroke();
  } else {
    for (let index = 0; index < 48; index += 1) {
      const x = 34 + ((index * 97) % (width - 68));
      const y = 28 + ((index * 61) % 260);
      const size = index % 4 === 0 ? 3 : 2;
      ctx.fillStyle = index % 5 === 0 ? "rgba(255, 231, 141, 0.92)" : "rgba(255, 255, 255, 0.72)";
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "rgba(142, 225, 255, 0.34)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(width * 0.16, 138);
    ctx.lineTo(width * 0.3, 114);
    ctx.lineTo(width * 0.38, 146);
    ctx.stroke();

    ctx.fillStyle = "rgba(155, 226, 124, 0.34)";
    ctx.beginPath();
    ctx.moveTo(0, height - 210);
    ctx.quadraticCurveTo(width * 0.26, height - 258, width * 0.48, height - 196);
    ctx.quadraticCurveTo(width * 0.66, height - 154, width, height - 206);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

    drawRocketDoodle(ctx, width - 176, 136, 0.88);
  }

  const ground = ctx.createLinearGradient(0, height - 180, 0, height);
  ground.addColorStop(0, theme.ground);
  ground.addColorStop(1, "rgba(50, 27, 11, 0.94)");
  ctx.fillStyle = ground;
  ctx.fillRect(0, height - 160, width, 160);
}

function getCoinTokens(wheel, count, rotation) {
  const tokens = [];

  for (let index = 0; index < count; index += 1) {
    const angle = rotation + (index / count) * Math.PI * 2;
    const depth = (Math.sin(angle) + 1) / 2;
    tokens.push({
      x: wheel.x + Math.cos(angle) * wheel.radius,
      y: wheel.y + Math.sin(angle) * wheel.radius,
      size: mix(28, 38, depth),
      glow: mix(0.2, 0.46, depth),
      angle
    });
  }

  return tokens;
}

function drawCoinToken(ctx, token) {
  ctx.save();
  ctx.translate(token.x, token.y);
  ctx.rotate(token.angle * 0.22);

  ctx.fillStyle = `rgba(255, 201, 77, ${token.glow})`;
  ctx.beginPath();
  ctx.arc(0, 0, token.size + 9, 0, Math.PI * 2);
  ctx.fill();

  const fill = ctx.createRadialGradient(-token.size * 0.26, -token.size * 0.3, token.size * 0.2, 0, 0, token.size);
  fill.addColorStop(0, "#fff6bf");
  fill.addColorStop(0.45, "#ffd45a");
  fill.addColorStop(1, "#d88f18");
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(0, 0, token.size, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 246, 214, 0.84)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, token.size - 5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(174, 105, 19, 0.36)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, token.size - 11, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(163, 98, 17, 0.82)";
  ctx.font = `700 ${Math.round(token.size * 0.95)}px 'Avenir Next', 'Trebuchet MS', sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText("$", 0, token.size * 0.3);
  ctx.restore();
}

function drawCoinCelebration(ctx, width, height, coin) {
  ctx.fillStyle = "rgba(255, 250, 232, 0.72)";
  ctx.fillRect(0, 0, width, height);

  for (let index = 0; index < 18; index += 1) {
    const x = 56 + ((index * 52 + coin.rotation * 66) % (width - 112));
    const y = 74 + ((index * 34) % (height - 148));
    ctx.fillStyle = index % 2 === 0 ? "rgba(255, 207, 92, 0.84)" : "rgba(112, 222, 182, 0.6)";
    ctx.beginPath();
    ctx.arc(x, y, index % 3 === 0 ? 8 : 5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#5d3a12";
  ctx.font = "700 44px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("金币猜猜猜通关", width / 2, height / 2 - 24);
  ctx.font = "20px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.fillText("四轮都数清楚了，下面还能再点一次长版胜利音乐", width / 2, height / 2 + 18);
}

function drawBalloon(ctx, x, y, radius, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.32)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x - radius * 0.24, y - radius * 0.16, radius * 0.36, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(109, 71, 28, 0.42)";
  ctx.beginPath();
  ctx.moveTo(x, y + radius);
  ctx.lineTo(x - 6, y + radius + 34);
  ctx.stroke();
  ctx.restore();
}

function drawRocketDoodle(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = "#fff3df";
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.quadraticCurveTo(28, 0, 0, 54);
  ctx.quadraticCurveTo(-28, 0, 0, -34);
  ctx.fill();

  ctx.fillStyle = "#ff8d65";
  ctx.beginPath();
  ctx.moveTo(0, -50);
  ctx.lineTo(16, -20);
  ctx.lineTo(-16, -20);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#7ae0ff";
  ctx.beginPath();
  ctx.arc(0, 4, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffd36b";
  ctx.beginPath();
  ctx.moveTo(-8, 54);
  ctx.lineTo(0, 84);
  ctx.lineTo(8, 54);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawOddityScene() {
  const oddity = state.oddity;
  const ctx = contexts.stage;
  const width = elements.stageCanvas.width;
  const height = elements.stageCanvas.height;
  const circles = getOddityCircles(width, height, oddity);

  oddity.circleLayout = circles;
  ctx.clearRect(0, 0, width, height);

  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#ffe58e");
  sky.addColorStop(0.46, "#ffc96a");
  sky.addColorStop(1, "#ffefce");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  for (let index = 0; index < 14; index += 1) {
    const x = 58 + ((index * 71 + oddity.spinTime * 46) % (width - 116));
    const y = 52 + (index % 5) * 92 + Math.sin(oddity.spinTime * 1.6 + index) * 14;
    ctx.fillStyle = index % 3 === 0 ? "rgba(255, 255, 255, 0.36)" : (index % 3 === 1 ? "rgba(109, 211, 220, 0.26)" : "rgba(255, 163, 102, 0.26)");
    ctx.beginPath();
    ctx.arc(x, y, 8 + (index % 3), 0, Math.PI * 2);
    ctx.fill();
  }

  circles.forEach((circle, index) => {
    drawOddityCircle(ctx, circle, index, oddity);
  });

  ctx.fillStyle = "rgba(111, 74, 17, 0.76)";
  ctx.font = "700 20px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("三个一样，一个不一样", width / 2, 58);

  if (oddity.status === "win") {
    ctx.fillStyle = "rgba(255, 250, 234, 0.72)";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#5a370f";
    ctx.font = "700 42px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.fillText("转的不一样通关", width / 2, height / 2 - 18);
    ctx.font = "20px 'Avenir Next', 'Trebuchet MS', sans-serif";
    ctx.fillText("你把那个不一样的全都抓出来了", width / 2, height / 2 + 18);
  }
}

function getOddityCircles(width, height, oddity) {
  const base = [
    { x: width * 0.31, y: height * 0.32 },
    { x: width * 0.69, y: height * 0.32 },
    { x: width * 0.31, y: height * 0.69 },
    { x: width * 0.69, y: height * 0.69 }
  ];

  return base.map((point, index) => {
    const wobble = oddity.spinTime * (0.82 + index * 0.08) + index * 1.35;
    return {
      index,
      x: point.x + Math.cos(wobble) * 12,
      y: point.y + Math.sin(wobble) * 12,
      radius: 112,
      spin: oddity.spinTime * (1.18 + index * 0.14) + index * 0.84
    };
  });
}

function drawOddityCircle(ctx, circle, index, oddity) {
  const isOdd = index === oddity.oddIndex;
  const isHighlighted = oddity.highlightIndex === index;
  const highlightColor = oddity.highlightType === "correct" ? "#54c787" : "#ef6d59";

  ctx.save();
  ctx.translate(circle.x, circle.y);

  ctx.fillStyle = "rgba(105, 67, 17, 0.12)";
  ctx.beginPath();
  ctx.arc(0, 8, circle.radius + 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = isHighlighted ? highlightColor : "#fff8eb";
  ctx.beginPath();
  ctx.arc(0, 0, circle.radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = isHighlighted ? "rgba(255, 255, 255, 0.92)" : "rgba(111, 74, 17, 0.22)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 0, circle.radius - 4, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.rotate(circle.spin);
  for (let segment = 0; segment < 8; segment += 1) {
    const angle = (segment / 8) * Math.PI * 2;
    ctx.strokeStyle = segment % 2 === 0 ? "rgba(255, 153, 86, 0.68)" : "rgba(100, 209, 204, 0.56)";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(0, 0, circle.radius - 18, angle, angle + Math.PI / 7);
    ctx.stroke();
  }
  ctx.restore();

  ctx.fillStyle = "rgba(255, 251, 241, 0.9)";
  ctx.beginPath();
  ctx.arc(0, 0, circle.radius - 26, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.rotate(circle.spin * 0.58);
  drawOddityRunner(ctx, 0, 12, 1.22, isOdd ? oddity.oddTrait : "base");
  ctx.restore();

  ctx.fillStyle = "#5c3a12";
  ctx.beginPath();
  ctx.arc(-64, -66, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fffaf0";
  ctx.font = "700 18px 'Avenir Next', 'Trebuchet MS', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(String(index + 1), -64, -59);

  ctx.restore();
}

function drawOddityRunner(ctx, x, y, scale, trait) {
  const headColor = trait === "head" ? "#77d6ff" : "#ff8c71";
  const bodyColor = trait === "body" ? "#c7ffe0" : "#f9f2e8";
  const shoeColor = trait === "shoes" ? "#5d7cff" : "#3a2a1f";
  const stripeColor = trait === "stripe" ? "#ef6c58" : "#ffd966";
  const leftArmAngle = trait === "arms" ? -1.28 : -0.8;
  const rightArmAngle = trait === "arms" ? 0.08 : 0.78;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = headColor;
  ctx.beginPath();
  ctx.arc(0, -42, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = bodyColor;
  ctx.beginPath();
  roundedRectPath(ctx, -18, -20, 36, 48, 12);
  ctx.fill();

  ctx.fillStyle = stripeColor;
  ctx.fillRect(-7, -20, 14, 48);

  ctx.strokeStyle = "#3a2a1f";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";

  ctx.save();
  ctx.translate(-14, -8);
  ctx.rotate(leftArmAngle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 26);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(14, -8);
  ctx.rotate(rightArmAngle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 26);
  ctx.stroke();
  ctx.restore();

  ctx.beginPath();
  ctx.moveTo(-8, 28);
  ctx.lineTo(-10, 52);
  ctx.moveTo(8, 28);
  ctx.lineTo(10, 52);
  ctx.stroke();

  ctx.fillStyle = "#1c2026";
  ctx.beginPath();
  ctx.arc(-7, -44, 2.4, 0, Math.PI * 2);
  ctx.arc(7, -44, 2.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = shoeColor;
  ctx.beginPath();
  ctx.ellipse(-12, 56, 10, 6, 0, 0, Math.PI * 2);
  ctx.ellipse(12, 56, 10, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawPhotoBackdrop(ctx, width, height, theme) {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, theme.skyTop);
  gradient.addColorStop(1, theme.skyBottom);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = theme.beam;
  ctx.beginPath();
  ctx.moveTo(width * 0.46, 0);
  ctx.lineTo(width * 0.66, height * 0.58);
  ctx.lineTo(width * 0.28, height * 0.58);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = theme.cloud;
  ctx.beginPath();
  ctx.ellipse(width * 0.26, height * 0.2, width * 0.12, height * 0.06, 0, 0, Math.PI * 2);
  ctx.ellipse(width * 0.72, height * 0.17, width * 0.16, height * 0.065, 0, 0, Math.PI * 2);
  ctx.fill();

  drawCurtain(ctx, 0, 0, width * 0.18, height, theme.curtainA, theme.curtainB, false);
  drawCurtain(ctx, width - width * 0.18, 0, width * 0.18, height, theme.curtainA, theme.curtainB, true);
}

function drawCurtain(ctx, x, y, width, height, colorA, colorB, rightSide) {
  const gradient = ctx.createLinearGradient(x, 0, x + width, 0);
  gradient.addColorStop(0, rightSide ? colorB : colorA);
  gradient.addColorStop(1, rightSide ? colorA : colorB);
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, width, height);

  ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
  for (let index = 0; index < 5; index += 1) {
    const stripeX = x + width * (0.12 + index * 0.18);
    ctx.beginPath();
    ctx.moveTo(stripeX, y);
    ctx.quadraticCurveTo(stripeX + (rightSide ? -18 : 18), y + height * 0.42, stripeX, y + height);
    ctx.lineWidth = 18;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    ctx.stroke();
  }
}

function drawPhotoFloor(ctx, width, height, floorY, theme) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
  ctx.beginPath();
  ctx.ellipse(width * 0.54, floorY + 8, width * 0.28, height * 0.065, 0, 0, Math.PI * 2);
  ctx.fill();

  const gradient = ctx.createLinearGradient(0, floorY - 24, 0, height);
  gradient.addColorStop(0, theme.floor);
  gradient.addColorStop(1, "rgba(33, 18, 8, 0.92)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(0, floorY - 30);
  ctx.quadraticCurveTo(width * 0.5, floorY - 80, width, floorY - 30);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.lineWidth = 2;
  for (let row = 0; row < 5; row += 1) {
    const y = floorY + row * 28;
    ctx.beginPath();
    ctx.moveTo(width * 0.24, y);
    ctx.lineTo(width * 0.84, y);
    ctx.stroke();
  }
}

function drawPhotoOrbitTrail(ctx, centerX, centerY, beeSlot, theme) {
  ctx.save();
  ctx.strokeStyle = theme.orbit;
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.ellipse(centerX, centerY, 148, 72, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  for (let index = 0; index < 5; index += 1) {
    const trailSlot = (beeSlot - index + BEE_SLOTS) % BEE_SLOTS;
    const point = beePosition(centerX, centerY, trailSlot);
    ctx.fillStyle = `rgba(255, 255, 255, ${0.14 - index * 0.02})`;
    ctx.beginPath();
    ctx.arc(point.x, point.y, 7 - index, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function beePosition(centerX, centerY, slot) {
  const angle = (slot / BEE_SLOTS) * Math.PI * 2 - Math.PI / 2;
  return {
    x: centerX + Math.cos(angle) * 148,
    y: centerY + Math.sin(angle) * 72,
    front: Math.sin(angle) > 0
  };
}

function drawBee(ctx, x, y, slot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(0.92, 0.92);

  const wingTilt = slot % 2 === 0 ? -0.35 : 0.35;

  ctx.fillStyle = "rgba(231, 249, 255, 0.76)";
  ctx.beginPath();
  ctx.ellipse(-10, -16, 20, 11, wingTilt, 0, Math.PI * 2);
  ctx.ellipse(10, -16, 20, 11, -wingTilt, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f0ba2f";
  ctx.beginPath();
  ctx.ellipse(0, 0, 24, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#4a2d0c";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-8, -15);
  ctx.lineTo(-8, 15);
  ctx.moveTo(4, -17);
  ctx.lineTo(4, 17);
  ctx.stroke();

  ctx.fillStyle = "#473118";
  ctx.beginPath();
  ctx.arc(-18, -1, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(-20, -4, 2.6, 0, Math.PI * 2);
  ctx.arc(-15, -4, 2.6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#2c2118";
  ctx.beginPath();
  ctx.arc(-20, -4, 1.2, 0, Math.PI * 2);
  ctx.arc(-15, -4, 1.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#2c2118";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-25, -11);
  ctx.quadraticCurveTo(-32, -24, -37, -18);
  ctx.moveTo(-18, -12);
  ctx.quadraticCurveTo(-20, -28, -8, -26);
  ctx.stroke();

  ctx.fillStyle = "#f6d991";
  ctx.beginPath();
  ctx.moveTo(24, -4);
  ctx.lineTo(38, 0);
  ctx.lineTo(24, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawToadShadow(ctx, x, y, poseIndex) {
  const pose = PHOTO_POSES[poseIndex];
  ctx.save();
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.beginPath();
  ctx.ellipse(x + pose.lean * 0.5, y, 94, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawToad(ctx, x, y, poseIndex) {
  const pose = PHOTO_POSES[poseIndex];

  ctx.save();
  ctx.translate(x + pose.lean, y - pose.bounce);

  drawBackpack(ctx);
  drawLegs(ctx, pose);
  drawBody(ctx);
  drawArm(ctx, -42, -108, 62, pose.leftArm);
  drawArm(ctx, 40, -108, 62, pose.rightArm);
  drawHead(ctx, pose);
  drawShoes(ctx, pose);
  ctx.restore();
}

function drawBackpack(ctx) {
  ctx.save();
  ctx.fillStyle = "#d4b07b";
  ctx.beginPath();
  roundedRectPath(ctx, -24, -148, 48, 56, 14);
  ctx.fill();

  ctx.strokeStyle = "#7b5129";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-24, -136);
  ctx.lineTo(-36, -94);
  ctx.moveTo(24, -136);
  ctx.lineTo(36, -94);
  ctx.stroke();
  ctx.restore();
}

function drawLegs(ctx, pose) {
  ctx.save();
  ctx.strokeStyle = "#f4ebdf";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(-18, -20);
  ctx.lineTo(-18 + pose.leftLeg, 34);
  ctx.moveTo(18, -20);
  ctx.lineTo(18 + pose.rightLeg, 34);
  ctx.stroke();
  ctx.restore();
}

function drawBody(ctx) {
  ctx.save();
  ctx.fillStyle = "#f5f1ea";
  ctx.beginPath();
  ctx.ellipse(0, -78, 48, 56, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1d65c1";
  ctx.beginPath();
  ctx.moveTo(-54, -118);
  ctx.quadraticCurveTo(-28, -90, -32, -28);
  ctx.lineTo(-8, -28);
  ctx.quadraticCurveTo(-16, -78, -8, -118);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(54, -118);
  ctx.quadraticCurveTo(28, -90, 32, -28);
  ctx.lineTo(8, -28);
  ctx.quadraticCurveTo(16, -78, 8, -118);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#f5cf3f";
  ctx.fillRect(-34, -118, 7, 80);
  ctx.fillRect(27, -118, 7, 80);
  ctx.restore();
}

function drawArm(ctx, shoulderX, shoulderY, length, angle) {
  ctx.save();
  ctx.translate(shoulderX, shoulderY);
  ctx.rotate(angle);
  ctx.strokeStyle = "#f1e1cf";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, length);
  ctx.stroke();

  ctx.fillStyle = "#f1e1cf";
  ctx.beginPath();
  ctx.arc(0, length + 4, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawHead(ctx, pose) {
  ctx.save();
  ctx.translate(0, -178);
  ctx.rotate(pose.capTilt);

  ctx.fillStyle = "#f6f1e8";
  ctx.beginPath();
  ctx.ellipse(0, 44, 44, 50, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#de2f2c";
  ctx.beginPath();
  ctx.ellipse(0, 8, 94, 58, 0, Math.PI, Math.PI * 2);
  ctx.quadraticCurveTo(92, 58, 0, 58);
  ctx.quadraticCurveTo(-92, 58, -94, 8);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#fffaf0";
  ctx.beginPath();
  ctx.ellipse(0, 18, 94, 54, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#de2f2c";
  ctx.beginPath();
  ctx.arc(-46, 4, 16, 0, Math.PI * 2);
  ctx.arc(0, -8, 18, 0, Math.PI * 2);
  ctx.arc(44, 8, 16, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f5f1ea";
  ctx.beginPath();
  ctx.ellipse(0, 52, 42, 46, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1d1c22";
  ctx.beginPath();
  ctx.arc(-14, 42, 5, 0, Math.PI * 2);
  ctx.arc(14, 42, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#c36f6c";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 56, 18, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  ctx.fillStyle = "#f0b4a8";
  ctx.beginPath();
  ctx.arc(-28, 55, 7, 0, Math.PI * 2);
  ctx.arc(28, 55, 7, 0, Math.PI * 2);
  ctx.fill();

  drawHeadLamp(ctx, pose.lampTilt);
  ctx.restore();
}

function drawHeadLamp(ctx, lampTilt) {
  ctx.save();
  ctx.rotate(lampTilt);
  ctx.strokeStyle = "#7f552d";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-36, 6);
  ctx.quadraticCurveTo(0, -36, 36, 6);
  ctx.stroke();

  ctx.fillStyle = "#ffd764";
  ctx.beginPath();
  ctx.arc(0, -30, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawShoes(ctx, pose) {
  ctx.save();
  ctx.fillStyle = "#7f4723";
  ctx.beginPath();
  ctx.ellipse(-18 + pose.leftLeg, 40, 22, 14, -0.2, 0, Math.PI * 2);
  ctx.ellipse(18 + pose.rightLeg, 40, 22, 14, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPhotoConfetti(ctx, width, height, theme) {
  const pieces = [
    [0.22, 0.34, 8, 0],
    [0.3, 0.62, 6, 1],
    [0.48, 0.28, 9, 2],
    [0.62, 0.54, 7, 0],
    [0.74, 0.36, 8, 1],
    [0.82, 0.64, 7, 2]
  ];

  pieces.forEach(([rx, ry, size, colorIndex]) => {
    ctx.fillStyle = theme.confetti[colorIndex];
    ctx.beginPath();
    roundedRectPath(ctx, width * rx, height * ry, size, size, 3);
    ctx.fill();
  });
}

function roundedRectPath(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);

  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
}

function pushChaseLog(text) {
  state.chase.log.unshift(text);
  state.chase.log = state.chase.log.slice(0, 5);
  state.chase.logDirty = true;
}

function clearActionButtonStates() {
  actionButtons.forEach((button) => {
    button.classList.remove("is-answer-correct", "is-answer-wrong");
  });
}

function renderCoinChoices() {
  elements.coinChoicePreview.innerHTML = state.coin.options
    .map((value, index) => {
      let className = "option-chip";

      if (state.coin.highlightIndex === index) {
        className += state.coin.highlightType === "correct" ? " correct" : " wrong";
      }

      return `<div class="${className}"><span>${index + 1} 号答案</span><strong>${value} 枚</strong></div>`;
    })
    .join("");
}

function renderCoinActionButtons() {
  clearActionButtonStates();
  const coin = state.coin;

  if (coin.status === "win") {
    elements.actionPrimary.textContent = "重新开始";
    elements.actionSecondary.textContent = "返回主页";
    elements.actionTertiary.textContent = "再放音乐";
    elements.actionPrimary.disabled = false;
    elements.actionSecondary.disabled = false;
    elements.actionTertiary.disabled = false;
    return;
  }

  actionButtons.forEach((button, index) => {
    const value = coin.options[index];
    button.textContent = `${index + 1} · ${value} 枚`;
    button.disabled = coin.status !== "running" || coin.roundSolved;

    if (coin.highlightIndex === index) {
      button.classList.add(coin.highlightType === "correct" ? "is-answer-correct" : "is-answer-wrong");
    }
  });
}

function renderBoxingActionButtons() {
  clearActionButtonStates();
  const boxing = state.boxing;

  if (boxing.phase === "setup") {
    if (boxing.setupCursor === "mode") {
      elements.actionPrimary.textContent = "切换模式";
      elements.actionTertiary.textContent = "切换模式";
    } else if (boxing.setupCursor === "count") {
      elements.actionPrimary.textContent = "人数 -1";
      elements.actionTertiary.textContent = "人数 +1";
    } else {
      elements.actionPrimary.textContent = "切换胜利法";
      elements.actionTertiary.textContent = "切换胜利法";
    }

    elements.actionSecondary.textContent = "开始乱斗";
    elements.actionPrimary.disabled = false;
    elements.actionSecondary.disabled = false;
    elements.actionTertiary.disabled = false;
    return;
  }

  if (boxing.phase === "running") {
    elements.actionPrimary.textContent = "左闪";
    elements.actionSecondary.textContent = "出拳";
    elements.actionTertiary.textContent = "右闪";
    elements.actionPrimary.disabled = false;
    elements.actionSecondary.disabled = false;
    elements.actionTertiary.disabled = false;
    return;
  }

  elements.actionPrimary.textContent = "再开一局";
  elements.actionSecondary.textContent = "返回主页";
  elements.actionTertiary.textContent = "再放音乐";
  elements.actionPrimary.disabled = false;
  elements.actionSecondary.disabled = false;
  elements.actionTertiary.disabled = false;
}

function renderFlagActionButtons() {
  clearActionButtonStates();
  const flag = state.flag;

  if (flag.phase === "setup") {
    elements.actionPrimary.textContent = "单人练习";
    elements.actionSecondary.textContent = "电脑竞速";
    elements.actionTertiary.textContent = "开始起飞";
    elements.actionPrimary.disabled = false;
    elements.actionSecondary.disabled = false;
    elements.actionTertiary.disabled = false;
    return;
  }

  if (flag.phase === "running") {
    elements.actionPrimary.textContent = "举白旗";
    elements.actionSecondary.textContent = "举红旗";
    elements.actionTertiary.textContent = "重新开始";
    elements.actionPrimary.disabled = Boolean(flag.player.choice);
    elements.actionSecondary.disabled = Boolean(flag.player.choice);
    elements.actionTertiary.disabled = false;
    return;
  }

  if (flag.phase === "settling") {
    elements.actionPrimary.textContent = "白旗锁定";
    elements.actionSecondary.textContent = "红旗锁定";
    elements.actionTertiary.textContent = "等结果";
    elements.actionPrimary.disabled = true;
    elements.actionSecondary.disabled = true;
    elements.actionTertiary.disabled = true;
    return;
  }

  elements.actionPrimary.textContent = "再来一局";
  elements.actionSecondary.textContent = "返回主页";
  elements.actionTertiary.textContent = flag.status === "win"
    ? "再放长音乐"
    : (flag.mode === "solo" ? "切到电脑竞速" : "切到单人练习");
  elements.actionPrimary.disabled = false;
  elements.actionSecondary.disabled = false;
  elements.actionTertiary.disabled = false;
}

function renderTankActionButtons() {
  clearActionButtonStates();
  const tank = state.tank;

  if (tank.status === "running") {
    elements.actionPrimary.textContent = "跳起来";
    elements.actionSecondary.textContent = "举盾";
    elements.actionTertiary.textContent = "激光剑";
    elements.actionPrimary.disabled = false;
    elements.actionSecondary.disabled = false;
    elements.actionTertiary.disabled = tank.player.swordCooldown > 0;
    return;
  }

  elements.actionPrimary.textContent = "再来一局";
  elements.actionSecondary.textContent = "返回主页";
  elements.actionTertiary.textContent = tank.status === "win" ? "再放音乐" : "立刻重试";
  elements.actionPrimary.disabled = false;
  elements.actionSecondary.disabled = false;
  elements.actionTertiary.disabled = false;
}

function renderRaceActionButtons() {
  clearActionButtonStates();
  const race = state.race;

  if (race.phase === "setup") {
    elements.actionPrimary.textContent = "少一辆";
    elements.actionSecondary.textContent = "开始比赛";
    elements.actionTertiary.textContent = "多一辆";
    elements.actionPrimary.disabled = false;
    elements.actionSecondary.disabled = false;
    elements.actionTertiary.disabled = false;
    return;
  }

  if (race.phase === "running") {
    elements.actionPrimary.textContent = "往左挤";
    elements.actionSecondary.textContent = "加速";
    elements.actionTertiary.textContent = "往右挤";
    elements.actionPrimary.disabled = false;
    elements.actionSecondary.disabled = false;
    elements.actionTertiary.disabled = false;
    return;
  }

  elements.actionPrimary.textContent = "再来一局";
  elements.actionSecondary.textContent = "返回主页";
  elements.actionTertiary.textContent = "再播音乐";
  elements.actionPrimary.disabled = false;
  elements.actionSecondary.disabled = false;
  elements.actionTertiary.disabled = false;
}

function setStageLegend(items) {
  elements.stageLegend.innerHTML = items
    .map((item, index) => {
      const dotClass = index === 0 ? "legend-dot" : (index === 1 ? "legend-dot amber" : "legend-dot blue");
      return `<span><i class="${dotClass}"></i>${item}</span>`;
    })
    .join("");
}

function setRules(items) {
  elements.rulesList.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function flashPhoto() {
  elements.flash.classList.add("active");
  window.setTimeout(() => elements.flash.classList.remove("active"), 120);
}

function ensureAudioReady() {
  if (audio.ctx) {
    if (audio.ctx.state === "suspended") {
      audio.ctx.resume();
    }

    return audio.ctx;
  }

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) {
    return null;
  }

  audio.ctx = new AudioContextClass();
  return audio.ctx;
}

function playVictoryMusic() {
  const ctx = ensureAudioReady();

  if (!ctx) {
    return;
  }

  const start = ctx.currentTime + 0.03;
  const notes = [
    [523.25, 0.12, "triangle", 0.08],
    [659.25, 0.12, "triangle", 0.08],
    [783.99, 0.12, "triangle", 0.08],
    [1046.5, 0.22, "square", 0.1],
    [880, 0.1, "triangle", 0.08],
    [698.46, 0.12, "triangle", 0.08],
    [932.33, 0.12, "square", 0.08],
    [783.99, 0.12, "triangle", 0.08],
    [659.25, 0.12, "triangle", 0.08],
    [987.77, 0.18, "square", 0.09],
    [1174.66, 0.14, "triangle", 0.08],
    [1318.51, 0.28, "sawtooth", 0.1]
  ];

  let cursor = start;
  notes.forEach(([frequency, duration, type, volume]) => {
    playTone(ctx, frequency, cursor, duration, type, volume);
    cursor += duration * 0.92;
  });

  playSlideTone(ctx, 780, 420, cursor + 0.02, 0.3, "sawtooth", 0.08);
  playSlideTone(ctx, 360, 680, cursor + 0.28, 0.32, "triangle", 0.07);
  playTone(ctx, 523.25, cursor + 0.58, 0.14, "square", 0.08);
  playTone(ctx, 659.25, cursor + 0.72, 0.2, "triangle", 0.08);
}

function playCoinVictoryMusic() {
  const ctx = ensureAudioReady();

  if (!ctx) {
    return;
  }

  const start = ctx.currentTime + 0.03;
  const melody = [
    [659.25, 0.18, "triangle", 0.07],
    [783.99, 0.16, "triangle", 0.07],
    [880, 0.16, "triangle", 0.08],
    [1046.5, 0.24, "square", 0.09],
    [880, 0.14, "triangle", 0.07],
    [987.77, 0.16, "triangle", 0.08],
    [1174.66, 0.22, "square", 0.09],
    [987.77, 0.16, "triangle", 0.08],
    [880, 0.16, "triangle", 0.07],
    [783.99, 0.18, "triangle", 0.07],
    [1046.5, 0.24, "square", 0.09],
    [1318.51, 0.32, "sawtooth", 0.1],
    [1174.66, 0.18, "triangle", 0.08],
    [1046.5, 0.18, "triangle", 0.08],
    [987.77, 0.22, "square", 0.08],
    [783.99, 0.28, "triangle", 0.08],
    [659.25, 0.2, "triangle", 0.07],
    [880, 0.34, "square", 0.09]
  ];
  const bass = [
    [220, 0, 0.28],
    [220, 0.34, 0.24],
    [246.94, 0.68, 0.24],
    [261.63, 1.02, 0.26],
    [196, 1.38, 0.28],
    [246.94, 1.72, 0.24],
    [293.66, 2.08, 0.28],
    [329.63, 2.44, 0.32],
    [196, 2.84, 0.28],
    [261.63, 3.18, 0.28]
  ];

  let cursor = start;
  melody.forEach(([frequency, duration, type, volume], index) => {
    playTone(ctx, frequency, cursor, duration, type, volume);

    if (index % 3 === 1) {
      playSlideTone(ctx, frequency * 0.92, frequency * 1.06, cursor + duration * 0.1, duration * 0.68, "triangle", 0.035);
    }

    cursor += duration * 0.9;
  });

  bass.forEach(([frequency, offset, duration]) => {
    playTone(ctx, frequency, start + offset, duration, "sine", 0.055);
  });

  for (let index = 0; index < 16; index += 1) {
    const chirpStart = start + index * 0.26;
    const base = index % 4 === 0 ? 1567.98 : (index % 4 === 1 ? 1318.51 : (index % 4 === 2 ? 1760 : 1396.91));
    playTone(ctx, base, chirpStart, 0.06, "triangle", 0.02);
  }

  playSlideTone(ctx, 560, 920, cursor + 0.04, 0.32, "sawtooth", 0.06);
  playSlideTone(ctx, 980, 620, cursor + 0.38, 0.36, "triangle", 0.06);
  playTone(ctx, 783.99, cursor + 0.76, 0.18, "square", 0.07);
  playTone(ctx, 1046.5, cursor + 0.94, 0.36, "triangle", 0.08);
}

function playRaceVictoryMusic() {
  const ctx = ensureAudioReady();

  if (!ctx) {
    return;
  }

  const start = ctx.currentTime + 0.03;
  const lead = [
    [523.25, 0.16, "square", 0.06],
    [659.25, 0.16, "square", 0.07],
    [783.99, 0.18, "triangle", 0.08],
    [880, 0.18, "triangle", 0.08],
    [1046.5, 0.28, "sawtooth", 0.09],
    [880, 0.16, "triangle", 0.07],
    [987.77, 0.18, "square", 0.08],
    [1174.66, 0.26, "triangle", 0.08],
    [1046.5, 0.16, "square", 0.07],
    [1318.51, 0.34, "sawtooth", 0.1]
  ];
  const bass = [
    [196, 0, 0.24],
    [220, 0.28, 0.24],
    [246.94, 0.56, 0.24],
    [261.63, 0.86, 0.24],
    [196, 1.14, 0.28],
    [293.66, 1.48, 0.28],
    [329.63, 1.82, 0.34]
  ];

  let cursor = start;
  lead.forEach(([frequency, duration, type, volume], index) => {
    playTone(ctx, frequency, cursor, duration, type, volume);

    if (index === 2 || index === 6) {
      playSlideTone(ctx, frequency * 0.9, frequency * 1.1, cursor, duration * 0.9, "triangle", 0.035);
    }

    cursor += duration * 0.9;
  });

  bass.forEach(([frequency, offset, duration]) => {
    playTone(ctx, frequency, start + offset, duration, "sine", 0.05);
  });

  playSlideTone(ctx, 260, 520, cursor + 0.02, 0.22, "sawtooth", 0.06);
  playSlideTone(ctx, 520, 310, cursor + 0.26, 0.22, "triangle", 0.06);
  playTone(ctx, 659.25, cursor + 0.56, 0.14, "square", 0.05);
  playTone(ctx, 1046.5, cursor + 0.72, 0.36, "triangle", 0.08);
}

function playBoxingVictoryMusic() {
  const ctx = ensureAudioReady();

  if (!ctx) {
    return;
  }

  const start = ctx.currentTime + 0.03;
  const lead = [
    [392, 0.16, "square", 0.06],
    [523.25, 0.16, "square", 0.07],
    [659.25, 0.18, "triangle", 0.08],
    [783.99, 0.22, "triangle", 0.08],
    [698.46, 0.14, "square", 0.07],
    [880, 0.22, "sawtooth", 0.09],
    [987.77, 0.28, "triangle", 0.08],
    [783.99, 0.16, "square", 0.07],
    [1174.66, 0.34, "sawtooth", 0.1]
  ];
  const bass = [
    [164.81, 0, 0.22],
    [196, 0.24, 0.22],
    [220, 0.48, 0.22],
    [246.94, 0.78, 0.22],
    [196, 1.08, 0.26],
    [261.63, 1.38, 0.26],
    [329.63, 1.72, 0.32]
  ];

  let cursor = start;
  lead.forEach(([frequency, duration, type, volume], index) => {
    playTone(ctx, frequency, cursor, duration, type, volume);

    if (index === 3 || index === 5) {
      playSlideTone(ctx, frequency * 0.88, frequency * 1.08, cursor + 0.02, duration * 0.8, "triangle", 0.04);
    }

    cursor += duration * 0.9;
  });

  bass.forEach(([frequency, offset, duration]) => {
    playTone(ctx, frequency, start + offset, duration, "sine", 0.05);
  });

  playSlideTone(ctx, 340, 620, cursor + 0.04, 0.22, "sawtooth", 0.06);
  playTone(ctx, 659.25, cursor + 0.36, 0.14, "square", 0.06);
  playTone(ctx, 987.77, cursor + 0.54, 0.3, "triangle", 0.08);
}

function playFlagVictoryMusic() {
  const ctx = ensureAudioReady();

  if (!ctx) {
    return;
  }

  const start = ctx.currentTime + 0.03;
  const lead = [
    [523.25, 0.14, "triangle", 0.055],
    [659.25, 0.14, "triangle", 0.058],
    [783.99, 0.14, "square", 0.06],
    [1046.5, 0.24, "square", 0.072],
    [880, 0.14, "triangle", 0.055],
    [698.46, 0.16, "triangle", 0.055],
    [523.25, 0.18, "square", 0.06],
    [659.25, 0.16, "triangle", 0.055],
    [783.99, 0.14, "square", 0.06],
    [987.77, 0.24, "triangle", 0.064],
    [1174.66, 0.16, "triangle", 0.058],
    [1318.51, 0.28, "sawtooth", 0.074],
    [1046.5, 0.14, "triangle", 0.056],
    [880, 0.14, "triangle", 0.056],
    [783.99, 0.14, "square", 0.058],
    [698.46, 0.18, "triangle", 0.056],
    [659.25, 0.16, "square", 0.06],
    [523.25, 0.22, "triangle", 0.06],
    [392, 0.18, "square", 0.056],
    [523.25, 0.18, "triangle", 0.056],
    [659.25, 0.18, "square", 0.06],
    [783.99, 0.18, "triangle", 0.062],
    [659.25, 0.14, "square", 0.056],
    [523.25, 0.16, "triangle", 0.056],
    [659.25, 0.16, "triangle", 0.058],
    [783.99, 0.18, "square", 0.062],
    [1046.5, 0.24, "triangle", 0.068],
    [1174.66, 0.16, "triangle", 0.058],
    [1318.51, 0.16, "square", 0.06],
    [1567.98, 0.36, "sawtooth", 0.076]
  ];
  const bass = [
    [196, 0, 0.24],
    [220, 0.28, 0.22],
    [246.94, 0.58, 0.22],
    [261.63, 0.88, 0.24],
    [196, 1.18, 0.24],
    [164.81, 1.5, 0.24],
    [220, 1.82, 0.24],
    [246.94, 2.14, 0.24],
    [196, 2.46, 0.28],
    [293.66, 2.82, 0.26],
    [329.63, 3.18, 0.3],
    [196, 3.56, 0.24],
    [220, 3.86, 0.24],
    [261.63, 4.18, 0.26],
    [329.63, 4.56, 0.34]
  ];

  let cursor = start;
  lead.forEach(([frequency, duration, type, volume], index) => {
    playTone(ctx, frequency, cursor, duration, type, volume);

    if (index % 5 === 2) {
      playSlideTone(ctx, frequency * 0.94, frequency * 1.06, cursor + 0.01, duration * 0.72, "triangle", 0.028);
    }

    if (index % 6 === 5) {
      playTone(ctx, frequency * 0.5, cursor + 0.02, duration * 0.86, "sine", 0.022);
    }

    cursor += duration * 0.9;
  });

  bass.forEach(([frequency, offset, duration]) => {
    playTone(ctx, frequency, start + offset, duration, "sine", 0.048);
  });

  for (let index = 0; index < 24; index += 1) {
    const offset = index * 0.22;
    const chirp = index % 4 === 0 ? 1567.98 : (index % 4 === 1 ? 1318.51 : (index % 4 === 2 ? 1760 : 1396.91));
    playTone(ctx, chirp, start + offset, 0.05, "triangle", 0.018);
  }

  playSlideTone(ctx, 420, 760, cursor + 0.04, 0.26, "sawtooth", 0.06);
  playSlideTone(ctx, 760, 360, cursor + 0.36, 0.28, "triangle", 0.06);
  playTone(ctx, 523.25, cursor + 0.72, 0.14, "square", 0.055);
  playTone(ctx, 659.25, cursor + 0.88, 0.16, "triangle", 0.058);
  playTone(ctx, 783.99, cursor + 1.04, 0.18, "square", 0.06);
  playTone(ctx, 1046.5, cursor + 1.22, 0.4, "triangle", 0.075);
  playSlideTone(ctx, 1046.5, 320, cursor + 1.68, 0.48, "sawtooth", 0.072);
  playTone(ctx, 261.63, cursor + 2.2, 0.22, "square", 0.05);
  playTone(ctx, 329.63, cursor + 2.42, 0.22, "square", 0.05);
  playTone(ctx, 392, cursor + 2.64, 0.6, "triangle", 0.06);
}

function playTankVictoryMusic() {
  const ctx = ensureAudioReady();

  if (!ctx) {
    return;
  }

  const start = ctx.currentTime + 0.03;
  const lead = [
    [392, 0.16, "square", 0.055],
    [523.25, 0.16, "triangle", 0.058],
    [659.25, 0.18, "square", 0.06],
    [783.99, 0.2, "triangle", 0.064],
    [880, 0.18, "triangle", 0.064],
    [987.77, 0.24, "sawtooth", 0.07],
    [783.99, 0.16, "triangle", 0.058],
    [659.25, 0.16, "square", 0.058],
    [523.25, 0.18, "triangle", 0.058],
    [659.25, 0.18, "square", 0.06],
    [783.99, 0.2, "triangle", 0.064],
    [1046.5, 0.28, "sawtooth", 0.074],
    [880, 0.16, "triangle", 0.06],
    [783.99, 0.16, "square", 0.06],
    [659.25, 0.18, "triangle", 0.058],
    [523.25, 0.22, "square", 0.06],
    [392, 0.2, "triangle", 0.056],
    [523.25, 0.18, "square", 0.058],
    [659.25, 0.18, "triangle", 0.06],
    [783.99, 0.2, "square", 0.064],
    [987.77, 0.24, "triangle", 0.07],
    [1174.66, 0.32, "sawtooth", 0.076]
  ];
  const bass = [
    [130.81, 0, 0.24],
    [164.81, 0.3, 0.22],
    [196, 0.58, 0.22],
    [220, 0.88, 0.24],
    [130.81, 1.2, 0.24],
    [164.81, 1.52, 0.22],
    [196, 1.84, 0.24],
    [246.94, 2.18, 0.26],
    [130.81, 2.56, 0.24],
    [196, 2.88, 0.24],
    [246.94, 3.22, 0.28]
  ];

  let cursor = start;
  lead.forEach(([frequency, duration, type, volume], index) => {
    playTone(ctx, frequency, cursor, duration, type, volume);

    if (index % 4 === 1) {
      playSlideTone(ctx, frequency * 0.92, frequency * 1.08, cursor + 0.01, duration * 0.7, "triangle", 0.03);
    }

    cursor += duration * 0.9;
  });

  bass.forEach(([frequency, offset, duration]) => {
    playTone(ctx, frequency, start + offset, duration, "sine", 0.046);
  });

  for (let index = 0; index < 18; index += 1) {
    const chirpStart = start + index * 0.24;
    const chirp = index % 3 === 0 ? 1318.51 : (index % 3 === 1 ? 1567.98 : 1760);
    playTone(ctx, chirp, chirpStart, 0.05, "triangle", 0.016);
  }

  playSlideTone(ctx, 300, 640, cursor + 0.06, 0.26, "sawtooth", 0.06);
  playSlideTone(ctx, 640, 360, cursor + 0.36, 0.26, "triangle", 0.06);
  playTone(ctx, 523.25, cursor + 0.7, 0.14, "square", 0.055);
  playTone(ctx, 783.99, cursor + 0.86, 0.18, "triangle", 0.064);
  playTone(ctx, 1174.66, cursor + 1.08, 0.42, "sawtooth", 0.074);
}

function playTone(ctx, frequency, start, duration, type, volume) {
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.04);
}

function playSlideTone(ctx, startFrequency, endFrequency, start, duration, type, volume) {
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(startFrequency, start);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, endFrequency), start + duration);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

function getChaseJumpHeight(chase) {
  if (chase.jumpTimer <= 0) {
    return 0;
  }

  const phase = 1 - chase.jumpTimer / CHASE_SETTINGS.jumpDuration;
  return Math.sin(phase * Math.PI) * 74;
}

function getObstacleHalfWidth(type) {
  if (type === "wall") {
    return 34;
  }

  if (type === "barricade") {
    return 28;
  }

  return 24;
}

function circularDistance(left, right, size) {
  const diff = Math.abs(left - right) % size;
  return Math.min(diff, size - diff);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function mix(start, end, amount) {
  return start + (end - start) * amount;
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(items) {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    const temp = items[index];
    items[index] = items[swapIndex];
    items[swapIndex] = temp;
  }

  return items;
}

function randomLane() {
  return Math.random() < 0.5 ? 0 : 1;
}

function mapRange(value, inMin, inMax, outMin, outMax) {
  const ratio = (value - inMin) / (inMax - inMin);
  return outMin + ratio * (outMax - outMin);
}

function formatDistance(value) {
  return `${Math.ceil(value / 10)} 米`;
}

initialize();
