const STORAGE_KEY = "florida-bingo-state-v4";
const PROOF_DB_NAME = "florida-bingo-proofs-v1";
const PROOF_STORE = "proofs";

const players = ["Judah", "Skylar", "Brent", "Bobby", "Michelle"];

const playerTasks = {
  Judah: [
    {
      category: "Epic Theme Park",
      text: "Ride a major Epic coaster and rate it 1-10",
      points: 15
    },
    {
      category: "Universal Theme Park",
      text: "Pick one Harry Potter spell spot and cast it perfectly",
      points: 15
    },
    {
      category: "Islands of Adventure Theme Park",
      text: "Find the best Pokemon-like creature in a park gift shop and snap a photo",
      points: 15
    },
    {
      category: "Food",
      text: "Build your own Nintendo power snack combo from two different stands",
      points: 15
    },
    {
      category: "Challenge",
      text: "Bring home two souvenirs: one Harry Potter and one Nintendo themed",
      points: 25,
      isChallenge: true
    }
  ],
  Skylar: [
    {
      category: "Epic Theme Park",
      text: "Do a no-coaster adventure: complete one show or interactive attraction",
      points: 15
    },
    {
      category: "Universal Theme Park",
      text: "Find your favorite Mario Kart style racing vibe and take a winner pose photo",
      points: 15
    },
    {
      category: "Islands of Adventure Theme Park",
      text: "Visit a Harry Potter area and pick the best wand window display",
      points: 15
    },
    {
      category: "Food",
      text: "Try one colorful dessert and one fun drink",
      points: 15
    },
    {
      category: "Challenge",
      text: "Create a mini Disney-meets-Harry-Potter character story in 3 sentences",
      points: 25,
      isChallenge: true
    }
  ],
  Brent: [
    {
      category: "Epic Theme Park",
      text: "Do a no-coaster lap and find one Marvel-level epic set design detail",
      points: 15
    },
    {
      category: "Universal Theme Park",
      text: "Spot Simpsons or wrestling energy and capture the best themed photo",
      points: 15
    },
    {
      category: "Islands of Adventure Theme Park",
      text: "Complete one relaxed Nintendo-focused attraction or experience",
      points: 15
    },
    {
      category: "Food",
      text: "Try two new foods and rank them with quick notes",
      points: 15
    },
    {
      category: "Challenge",
      text: "As family hype host, announce a daily game-show scoreboard update",
      points: 25,
      isChallenge: true
    }
  ],
  Bobby: [
    {
      category: "Epic Theme Park",
      text: "Complete one no-coaster mission and find your favorite retro-style detail",
      points: 15
    },
    {
      category: "Universal Theme Park",
      text: "Find your best Marvel or Harry Potter themed photo spot",
      points: 15
    },
    {
      category: "Islands of Adventure Theme Park",
      text: "Hit one Nintendo or Donkey Kong themed area and call your top moment",
      points: 15
    },
    {
      category: "Food",
      text: "Find and rate the best fried chicken meal of the trip",
      points: 15
    },
    {
      category: "Challenge",
      text: "Beat someone in one retro game challenge and claim the arcade crown",
      points: 25,
      isChallenge: true
    }
  ],
  Michelle: [
    {
      category: "Epic Theme Park",
      text: "Ride one major coaster with Judah and get a victory photo after",
      points: 15
    },
    {
      category: "Universal Theme Park",
      text: "Do a full Harry Potter moment: wand area plus one themed shop",
      points: 15
    },
    {
      category: "Islands of Adventure Theme Park",
      text: "Choose a family-fun stop where both Judah and Skylar are smiling",
      points: 15
    },
    {
      category: "Food",
      text: "Pick a family-share food item everyone tries",
      points: 15
    },
    {
      category: "Challenge",
      text: "Create the best family memory photo featuring both kids",
      points: 25,
      isChallenge: true
    }
  ]
};

const extraCustomChallenges = [
  {
    category: "Challenge",
    text: "",
    points: 20,
    isCustomChallenge: true,
    isChallenge: true
  },
  {
    category: "Challenge",
    text: "",
    points: 20,
    isCustomChallenge: true,
    isChallenge: true
  }
];

const refs = {
  boardHead: document.querySelector("#boardHead"),
  boardBody: document.querySelector("#boardBody"),
  leaderboard: document.querySelector("#leaderboard"),
  hostMicLine: document.querySelector("#hostMicLine"),
  replayIntro: document.querySelector("#replayIntro"),
  tripState: document.querySelector("#tripState"),
  finishBoard: document.querySelector("#finishBoard"),
  introModal: document.querySelector("#introModal"),
  introLine: document.querySelector("#introLine"),
  nextIntroLine: document.querySelector("#nextIntroLine"),
  startShow: document.querySelector("#startShow"),
  skipIntro: document.querySelector("#skipIntro"),
  hostPersona: document.querySelector("#hostPersona"),
  roastLevel: document.querySelector("#roastLevel"),
  voiceName: document.querySelector("#voiceName"),
  voicePitch: document.querySelector("#voicePitch"),
  voiceRate: document.querySelector("#voiceRate"),
  voiceEnabled: document.querySelector("#voiceEnabled"),
  openStandings: document.querySelector("#openStandings"),
  standingsModal: document.querySelector("#standingsModal"),
  splashModal: document.querySelector("#splashModal"),
  startFromSplash: document.querySelector("#startFromSplash"),
  closeStandings: document.querySelector("#closeStandings"),
  standingsDate: document.querySelector("#standingsDate"),
  standingsWinner: document.querySelector("#standingsWinner"),
  standingsList: document.querySelector("#standingsList"),
  hudCurrentLine: document.querySelector("#hudCurrentLine"),
  hudHistory: document.querySelector("#hudHistory"),
  shareStandings: document.querySelector("#shareStandings"),
  resetButtons: document.querySelectorAll("#resetBoard, .js-reset-board"),
  applyRules: document.querySelector("#applyRules"),
  firstBonus: document.querySelector("#firstBonus"),
  hardBonus: document.querySelector("#hardBonus"),
  itemPenalty: document.querySelector("#itemPenalty"),
  challengePenalty: document.querySelector("#challengePenalty"),
  cellTemplate: document.querySelector("#cellTemplate")
};

const defaultRules = {
  firstBonus: 1.3,
  hardBonus: 1.2,
  itemPenalty: 5,
  challengePenalty: 20,
  hardThreshold: 20
};

const hostProfiles = {
  retro: {
    label: "Retro Host",
    introLead:
      "Good evening, sunshine tourists. Welcome to a perfectly normal competition that will absolutely affect family bragging rights.",
    completionLines: [
      "{player} just scored. Miracles happen.",
      "{player} checked one off. Somewhere a producer is weeping with pride.",
      "{player} did the thing. Document this for history."
    ],
    finalLead: "And now, the moment where we pretend this was always fair."
  },
  announcer: {
    label: "Announcer",
    introLead: "Live from Florida, where humidity wins and dignity loses, it is time to play.",
    completionLines: [
      "Breaking news: {player} completed a challenge without legal counsel.",
      "{player} advances on the board. Cameras, do not zoom in too far.",
      "{player} delivered. Skeptics in shambles."
    ],
    finalLead: "Final results are in. Please hold all dramatic reactions until the credits."
  },
  hype: {
    label: "Hype Host",
    introLead: "Family legends are about to be made. Also probably bad selfies. Let us go.",
    completionLines: [
      "{player} came in hot and grabbed points.",
      "{player} just cooked on that challenge. Absolutely disrespectful to the scoreboard.",
      "{player} is moving like the final round started early."
    ],
    finalLead: "This is the final reveal. Crowd noise level: unnecessary."
  }
};

const playerCompletionLines = {
  Judah: [
    "Judah just scored like he unlocked creative mode in real life.",
    "Judah completed another one. Tech support for the family is now permanent.",
    "Judah is stacking points faster than blocks in a speed build.",
    "Judah checked it off and made it look suspiciously easy."
  ],
  Skylar: [
    "Skylar scored and probably made two new friends doing it.",
    "Skylar keeps cruising. Social energy plus scoreboard energy is unfair.",
    "Skylar nailed another task with main-character confidence.",
    "Skylar just turned vibes into measurable points."
  ],
  Brent: [
    "Brent lands another one like a wrestling finisher out of nowhere.",
    "Brent scored and still found time to review the production quality.",
    "Brent completed that challenge with veteran promo timing.",
    "Brent just added points like it was a title defense."
  ],
  Bobby: [
    "Bobby scored again. Retro instincts remain undefeated.",
    "Bobby just completed one with arcade final-level focus.",
    "Bobby adds points like he's tuning a perfect grill temperature.",
    "Bobby checked it off and looked like he had the strategy guide."
  ],
  Michelle: [
    "Michelle clears another one with quiet champion behavior.",
    "Michelle scores and keeps the whole show from collapsing.",
    "Michelle just solved that challenge like a puzzle speedrun.",
    "Michelle adds points with wizard-level calm."
  ]
};

let state = buildInitialState();
let introIndex = 0;
let availableVoices = [];

init();

function init() {
  loadState();
  setRuleInputs();
  refreshVoiceOptions();
  syncHostControlsFromState();
  renderBoard();
  renderLeaderboard();
  renderStandings();
  renderHostMicLine(hostProfiles[state.hostPersona]?.introLead || "Showtime.");
  renderHostHud();
  bindEvents();
  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = refreshVoiceOptions;
  }
  if (!state.splashSeen) {
    openSplashModal();
  } else if (!state.introDone) {
    openIntroModal();
  }
}

function buildInitialState() {
  const perPlayer = {};
  players.forEach((name) => {
    perPlayer[name] = {
      usedScaredyCat: false,
      items: buildPlayerItems(name)
    };
  });

  return {
    rules: { ...defaultRules },
    ended: false,
    completedAt: null,
    splashSeen: false,
    introDone: false,
    hostPersona: "retro",
    roastLevel: "mild",
    voiceName: "",
    voicePitch: 0.88,
    voiceRate: 1.02,
    voiceEnabled: true,
    hostLog: [],
    randomBags: {},
    randomLastPick: {},
    players: perPlayer
  };
}

function buildPlayerItems(playerName) {
  const tasks = playerTasks[playerName] || [];
  const combinedTasks = [...tasks, ...extraCustomChallenges];
  return combinedTasks.map((task, idx) => ({
    id: `${playerName}-task-${idx}`,
    bonusKey: `slot-${idx}`,
    text: task.text,
    category: task.category,
    points: task.points,
    done: false,
    doneAt: null,
    hasProof: false,
    skipped: false,
    isCustomChallenge: Boolean(task.isCustomChallenge),
    isChallenge: Boolean(task.isChallenge)
  }));
}

function bindEvents() {
  refs.boardBody.addEventListener("change", onBoardChange);
  refs.boardBody.addEventListener("click", onBoardClick);
  refs.applyRules.addEventListener("click", onApplyRules);
  refs.finishBoard.addEventListener("click", onFinishBoard);
  refs.startFromSplash.addEventListener("click", onStartFromSplash);
  refs.replayIntro.addEventListener("click", onReplayIntro);
  refs.nextIntroLine.addEventListener("click", onNextIntroLine);
  refs.startShow.addEventListener("click", onStartShow);
  refs.skipIntro.addEventListener("click", onSkipIntro);
  refs.hostPersona.addEventListener("change", onHostPersonaChange);
  refs.roastLevel.addEventListener("change", onRoastLevelChange);
  refs.voiceName.addEventListener("change", onVoiceNameChange);
  refs.voicePitch.addEventListener("input", onVoicePitchChange);
  refs.voiceRate.addEventListener("input", onVoiceRateChange);
  refs.voiceEnabled.addEventListener("change", onVoiceToggleChange);
  refs.openStandings.addEventListener("click", openStandingsModal);
  refs.closeStandings.addEventListener("click", closeStandingsModal);
  refs.standingsModal.addEventListener("click", onModalBackdropClick);
  refs.shareStandings.addEventListener("click", onShareStandings);
  refs.resetButtons.forEach((button) => {
    button.addEventListener("click", onResetBoard);
  });
}

function syncHostControlsFromState() {
  refs.hostPersona.value = state.hostPersona || "retro";
  refs.roastLevel.value = state.roastLevel || "mild";
  refs.voicePitch.value = String(state.voicePitch ?? 0.88);
  refs.voiceRate.value = String(state.voiceRate ?? 1.02);
  refs.voiceEnabled.checked = Boolean(state.voiceEnabled);
  if (refs.voiceName.options.length > 0) {
    refs.voiceName.value = state.voiceName || "";
  }
}

function onReplayIntro() {
  openIntroModal();
}

function onStartFromSplash() {
  state.splashSeen = true;
  saveState();
  closeSplashModal();
  if (!state.introDone) {
    openIntroModal();
  }
}

function onNextIntroLine() {
  const lines = getIntroLines();
  if (introIndex < lines.length - 1) {
    introIndex += 1;
    renderIntroLine(lines[introIndex]);
  }
  toggleIntroButtons();
}

function onStartShow() {
  state.introDone = true;
  saveState();
  closeIntroModal();
  renderHostMicLine("Round one is live. Try to be legendary and hydrated.");
}

function onSkipIntro() {
  state.introDone = true;
  saveState();
  closeIntroModal();
  renderHostMicLine("Intro skipped. Fine. We both know you'll come back for the drama.");
}

function onHostPersonaChange(event) {
  state.hostPersona = event.target.value;
  saveState();
  if (!refs.introModal.classList.contains("hidden")) {
    const lines = getIntroLines();
    renderIntroLine(lines[introIndex]);
  } else {
    renderHostMicLine(hostProfiles[state.hostPersona]?.introLead || "Showtime.");
  }
}

function onRoastLevelChange(event) {
  state.roastLevel = event.target.value;
  saveState();
  const line = `Roast level set to ${state.roastLevel}. You asked for this.`;
  renderHostMicLine(line);
  speakLine(line);
}

function onVoiceNameChange(event) {
  state.voiceName = event.target.value;
  saveState();
}

function onVoicePitchChange(event) {
  state.voicePitch = sanitizeNumber(event.target.value, 0.88, 0.6, 1.6);
  saveState();
}

function onVoiceRateChange(event) {
  state.voiceRate = sanitizeNumber(event.target.value, 1.02, 0.7, 1.4);
  saveState();
}

function onVoiceToggleChange(event) {
  state.voiceEnabled = event.target.checked;
  saveState();
  if (!state.voiceEnabled) {
    stopVoice();
  }
}

function openIntroModal() {
  introIndex = 0;
  syncHostControlsFromState();
  refs.introModal.classList.remove("hidden");
  refs.introModal.setAttribute("aria-hidden", "false");
  const lines = getIntroLines();
  renderIntroLine(lines[introIndex]);
  toggleIntroButtons();
}

function closeIntroModal() {
  refs.introModal.classList.add("hidden");
  refs.introModal.setAttribute("aria-hidden", "true");
  stopVoice();
}

function openSplashModal() {
  refs.splashModal.classList.remove("hidden");
  refs.splashModal.setAttribute("aria-hidden", "false");
}

function closeSplashModal() {
  refs.splashModal.classList.add("hidden");
  refs.splashModal.setAttribute("aria-hidden", "true");
}

function toggleIntroButtons() {
  const atEnd = introIndex >= getIntroLines().length - 1;
  refs.nextIntroLine.classList.toggle("hidden", atEnd);
  refs.startShow.classList.toggle("hidden", !atEnd);
}

function getIntroLines() {
  const profile = hostProfiles[state.hostPersona] || hostProfiles.retro;
  const roastNote =
    state.roastLevel === "mega-savage"
      ? "Roast level is mega savage. Emotional damage is now part of production."
      : state.roastLevel === "savage"
      ? "Roast level is set to savage, so yes, I am legally allowed to be dramatic."
      : state.roastLevel === "spicy"
        ? "Roast level is spicy. Light teasing enabled."
        : "Roast level is mild. I will mostly behave.";
  return [
    profile.introLead,
    "I am your cartoony shadow host, Question Mark. I appear from darkness and paperwork.",
    "Judah, brown-haired tech wizard with glasses: Minecraft, Roblox, books, gadgets. You were born to optimize this board.",
    "Skylar, social MVP and Judah's co-pilot in almost everything: your mission is fun, friends, and strategic chaos.",
    "Brent, pro wrestling bike-tech combo: no top-rope moves in the parks, but full points for style.",
    "Bobby, grill master and retro game collector: if this scoreboard were charcoal, you'd already be preheating it.",
    "Michelle, Harry Potter and puzzle champion: if anyone can solve this board with grace, it's you.",
    roastNote,
    "Rules reminder: complete tasks for points, bonuses can stack, one Scaredy-Cat skip per person.",
    "When you finish, I reveal the standings and crown the winner. Friendly trash talk is highly encouraged."
  ];
}

function renderIntroLine(line) {
  refs.introLine.textContent = line;
  renderHostMicLine(line);
  speakLine(line);
}

function renderHostMicLine(line) {
  refs.hostMicLine.textContent = line;
  if (!Array.isArray(state.hostLog)) {
    state.hostLog = [];
  }
  if (line && state.hostLog[0] !== line) {
    state.hostLog.unshift(line);
    state.hostLog = state.hostLog.slice(0, 20);
  }
  renderHostHud();
}

function renderHostHud() {
  const latest = state.hostLog?.[0] || refs.hostMicLine.textContent || "Host warming up.";
  refs.hudCurrentLine.textContent = latest;
  refs.hudHistory.innerHTML = "";
  (state.hostLog || []).slice(0, 6).forEach((line) => {
    const item = document.createElement("div");
    item.className = "host-hud-line";
    item.textContent = line;
    refs.hudHistory.appendChild(item);
  });
}

function speakLine(line) {
  if (!state.voiceEnabled || !window.speechSynthesis) {
    return;
  }

  stopVoice();
  const utterance = new SpeechSynthesisUtterance(line);
  utterance.rate = sanitizeNumber(state.voiceRate, 1.02, 0.7, 1.4);
  utterance.pitch = sanitizeNumber(state.voicePitch, 0.88, 0.6, 1.6);
  if (state.voiceName) {
    const selected = availableVoices.find((voice) => voice.name === state.voiceName);
    if (selected) {
      utterance.voice = selected;
    }
  }
  window.speechSynthesis.speak(utterance);
}

function stopVoice() {
  if (window.speechSynthesis && window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
  }
}

function announceCompletion(player, item) {
  const base = getNextCompletionLine(player);
  const tease = getPlayerTease(player);
  const line = `${base} ${tease}`;
  renderHostMicLine(line);
  speakLine(line);
}

function announceFinalReveal() {
  const standings = getSortedStandings();
  const winner = standings[0];
  const profile = hostProfiles[state.hostPersona] || hostProfiles.retro;
  const lead = profile.finalLead;
  const winnerLine = winner
    ? `${winner.name} wins with ${winner.score} points. Please act surprised.`
    : "No winner detected. I blame humidity.";
  const line = `${lead} ${winnerLine}`;
  renderHostMicLine(line);
  speakLine(line);
}

function getPlayerTease(player) {
  const teasesByLevel = {
    mild: {
      Judah: [
        "Judah's inner Minecraft engineer approves.",
        "Judah just optimized the route like a tech manual.",
        "Judah is making this scoreboard look programmable."
      ],
      Skylar: [
        "Skylar stays social and still steals points. Efficient.",
        "Skylar made it look easy and probably made a new friend doing it.",
        "Skylar keeps turning good vibes into points."
      ],
      Brent: [
        "Brent scores like a surprise wrestling comeback.",
        "Brent is quietly stacking points like a veteran.",
        "Brent keeps scoring and pretending it's no big deal."
      ],
      Bobby: [
        "Bobby plays this like a retro final boss.",
        "Bobby looks locked in like it's an arcade high-score run.",
        "Bobby keeps landing clean completions."
      ],
      Michelle: [
        "Michelle does calm wizard energy and cashes in.",
        "Michelle moves like this board is a puzzle she already solved.",
        "Michelle keeps delivering clutch points."
      ]
    },
    spicy: {
      Judah: [
        "Judah is speedrunning this like the board has admin commands.",
        "Judah is operating on patch notes the rest of us never got.",
        "Judah completed that before the adults finished discussing it."
      ],
      Skylar: [
        "Skylar made friends and points at the same time. Suspiciously talented.",
        "Skylar just social-engineered another score.",
        "Skylar keeps winning with charisma and timing."
      ],
      Brent: [
        "Brent entered like a mid-carder and left like a headliner.",
        "Brent just cut a promo on the scoreboard and won.",
        "Brent keeps posting points with old-school confidence."
      ],
      Bobby: [
        "Bobby is treating this board like a vintage cartridge with no save file.",
        "Bobby is playing this like a speedrun with no mistakes.",
        "Bobby keeps farming points like he's in the bonus level."
      ],
      Michelle: [
        "Michelle solved that like a puzzle app on triple speed.",
        "Michelle just cast a spell and the points appeared.",
        "Michelle keeps landing clean completions while everyone panics."
      ]
    },
    savage: {
      Judah: [
        "Judah is 12 and already managing this operation better than most adults here.",
        "Judah is running this show and still has time for side quests.",
        "Judah is making this look like a beginner tutorial for everyone else."
      ],
      Skylar: [
        "Skylar copied Judah's fun strategy and somehow improved it. Ruthless.",
        "Skylar keeps stealing scenes and points in the same move.",
        "Skylar turned family game night into a personal highlight reel."
      ],
      Brent: [
        "Brent talks big, scores bigger, and still blames the bike seat.",
        "Brent just buried that challenge and cut a victory promo.",
        "Brent keeps adding points like the belt is on the line."
      ],
      Bobby: [
        "Bobby is dominating like this board owes him fried chicken and royalties.",
        "Bobby keeps scoring like he found the hidden developer menu.",
        "Bobby is out here speedrunning adults."
      ],
      Michelle: [
        "Michelle cast one imaginary spell and the scoreboard obeyed.",
        "Michelle solved that challenge while everyone else rebooted.",
        "Michelle is playing on hard mode and still smiling."
      ]
    },
    "mega-savage": {
      Judah: [
        "Judah is running this like a startup CEO and the adults are unpaid interns.",
        "Judah is carrying this operation before middle school lunch.",
        "Judah completed that so fast the scoreboard requested parental guidance."
      ],
      Skylar: [
        "Skylar turned sibling imitation into a masterclass and left no survivors.",
        "Skylar just made teamwork look like a competitive advantage.",
        "Skylar keeps scoring like she wrote the rules during breakfast."
      ],
      Brent: [
        "Brent delivered a full wrestling promo and then actually backed it up.",
        "Brent just hit a main-event finish on that task.",
        "Brent is scoring like every challenge disrespected him first."
      ],
      Bobby: [
        "Bobby is farming points like retro cheat codes are enabled.",
        "Bobby is playing like an unlocked final character.",
        "Bobby just completed that with zero mercy settings."
      ],
      Michelle: [
        "Michelle solved the board like the rest of you were tutorial mode.",
        "Michelle just one-shotted that challenge in broad daylight.",
        "Michelle keeps turning chaos into completed objectives."
      ]
    }
  };
  const level = teasesByLevel[state.roastLevel] ? state.roastLevel : "mild";
  const pool = teasesByLevel[level][player] || ["Scoreboard updated."];
  return drawFromNonRepeatingBag(`tease:${level}:${player}`, pool);
}

function getNextCompletionLine(player) {
  const lines = playerCompletionLines[player] || [`${player} scored. Somehow.`];
  return drawFromNonRepeatingBag(`completion:${player}`, lines);
}

function drawFromNonRepeatingBag(key, pool) {
  if (!Array.isArray(pool) || pool.length === 0) {
    return "Scoreboard updated.";
  }

  if (!state.randomBags || typeof state.randomBags !== "object") {
    state.randomBags = {};
  }
  if (!state.randomLastPick || typeof state.randomLastPick !== "object") {
    state.randomLastPick = {};
  }

  let bag = Array.isArray(state.randomBags[key]) ? state.randomBags[key] : [];
  if (bag.length === 0) {
    bag = shuffleArray(pool.map((_, index) => index));
    if (pool.length > 1 && state.randomLastPick[key] === bag[bag.length - 1]) {
      const swapIndex = bag.length - 2;
      const temp = bag[swapIndex];
      bag[swapIndex] = bag[bag.length - 1];
      bag[bag.length - 1] = temp;
    }
  }

  const pickIndex = bag.pop();
  state.randomBags[key] = bag;
  state.randomLastPick[key] = pickIndex;
  return pool[pickIndex];
}

function shuffleArray(values) {
  const arr = [...values];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  return arr;
}

async function onBoardChange(event) {
  if (state.ended) {
    event.preventDefault();
    return;
  }

  if (event.target.classList.contains("photo-input")) {
    await onPhotoSelected(event);
    return;
  }

  if (!event.target.classList.contains("done-checkbox")) {
    return;
  }

  const player = event.target.dataset.player;
  const itemId = event.target.dataset.item;
  const item = findItem(player, itemId);

  if (!item || item.skipped) {
    return;
  }

  const wasDone = item.done;
  item.done = event.target.checked;
  item.doneAt = item.done ? Date.now() : null;
  persistAndRender();
  if (!wasDone && item.done) {
    announceCompletion(player, item);
  }
}

function onBoardClick(event) {
  const photoButton = event.target.closest(".photo-btn");
  if (photoButton) {
    if (state.ended) {
      return;
    }

    const player = photoButton.dataset.player;
    const itemId = photoButton.dataset.item;
    const input = refs.boardBody.querySelector(
      `.photo-input[data-player="${player}"][data-item="${itemId}"]`
    );
    if (input) {
      input.click();
    }
    return;
  }

  const clearPhotoButton = event.target.closest(".clear-photo-btn");
  if (clearPhotoButton) {
    if (state.ended) {
      return;
    }

    const player = clearPhotoButton.dataset.player;
    const itemId = clearPhotoButton.dataset.item;
    clearPhotoProof(player, itemId);
    return;
  }

  const editButton = event.target.closest(".edit-btn");
  if (editButton) {
    if (state.ended) {
      return;
    }

    const player = editButton.dataset.player;
    const itemId = editButton.dataset.item;
    openTaskEditor(player, itemId);
    return;
  }

  const button = event.target.closest(".skip-btn");
  if (!button || state.ended) {
    return;
  }

  const player = button.dataset.player;
  const itemId = button.dataset.item;
  const playerState = state.players[player];
  const item = findItem(player, itemId);

  if (!playerState || !item || !item.isChallenge || playerState.usedScaredyCat) {
    return;
  }

  playerState.usedScaredyCat = true;
  item.skipped = true;
  item.done = false;
  item.doneAt = null;
  persistAndRender();
}

async function onPhotoSelected(event) {
  const input = event.target;
  const player = input.dataset.player;
  const itemId = input.dataset.item;
  const item = findItem(player, itemId);
  if (!item || !input.files || input.files.length === 0) {
    return;
  }

  try {
    const sourceFile = input.files[0];
    const optimizedBlob = await optimizeImageBlob(sourceFile);
    await saveProofBlob(getProofKey(player, itemId), optimizedBlob);
    item.hasProof = true;
  } catch (error) {
    window.alert("Could not save photo proof on this device/browser.");
  }
  input.value = "";
  persistAndRender();
}

async function clearPhotoProof(player, itemId) {
  const item = findItem(player, itemId);
  if (!item) {
    return;
  }

  try {
    await deleteProofBlob(getProofKey(player, itemId));
  } catch (error) {
    window.alert("Could not clear photo proof on this device/browser.");
    return;
  }
  item.hasProof = false;
  persistAndRender();
}

function openTaskEditor(player, itemId) {
  const item = findItem(player, itemId);
  if (!item) {
    return;
  }

  const nextText = window.prompt("Edit task text", item.text);
  if (nextText === null) {
    return;
  }

  const trimmedText = nextText.trim();
  if (!trimmedText) {
    window.alert("Task text cannot be empty.");
    return;
  }

  const nextPointsRaw = window.prompt("Edit points (1-100)", String(item.points));
  if (nextPointsRaw === null) {
    return;
  }

  const parsedPoints = Number(nextPointsRaw);
  if (!Number.isFinite(parsedPoints) || parsedPoints < 1 || parsedPoints > 100) {
    window.alert("Points must be a number between 1 and 100.");
    return;
  }

  item.text = trimmedText;
  item.points = Math.round(parsedPoints);
  persistAndRender();
}

function onApplyRules() {
  if (state.ended) {
    return;
  }

  state.rules.firstBonus = sanitizeNumber(refs.firstBonus.value, defaultRules.firstBonus, 1, 3);
  state.rules.hardBonus = sanitizeNumber(refs.hardBonus.value, defaultRules.hardBonus, 1, 3);
  state.rules.itemPenalty = sanitizeNumber(refs.itemPenalty.value, defaultRules.itemPenalty, 0, 25);
  state.rules.challengePenalty = sanitizeNumber(
    refs.challengePenalty.value,
    defaultRules.challengePenalty,
    0,
    50
  );

  persistAndRender();
}

function onFinishBoard() {
  if (state.ended) {
    return;
  }

  state.ended = true;
  state.completedAt = Date.now();
  persistAndRender();
  announceFinalReveal();
  openStandingsModal();
}

async function onResetBoard() {
  if (!window.confirm("Reset all progress and scores?")) {
    return;
  }

  await clearAllProofBlobs().catch(() => {});
  state = buildInitialState();
  persistAndRender();
  closeIntroModal();
  closeStandingsModal();
  openSplashModal();
}

function renderBoard() {
  renderHeader();
  renderBodyRows();
  refs.openStandings.classList.toggle("hidden", !state.ended);
  refs.tripState.textContent = state.ended
    ? `Board complete and locked.`
    : "Board is active. Keep playing.";
}

function renderHeader() {
  const tr = document.createElement("tr");

  players.forEach((name) => {
    const th = document.createElement("th");
    const summary = computePlayerScore(name);
    th.innerHTML = `
      <div class="player-header">
        <div class="player-name">${name}</div>
        <div class="player-mini">${summary.completed}/${summary.total} done · ${summary.score} pts</div>
      </div>
    `;
    tr.appendChild(th);
  });

  refs.boardHead.innerHTML = "";
  refs.boardHead.appendChild(tr);
}

function renderBodyRows() {
  refs.boardBody.innerHTML = "";
  const rowCount = Math.max(...players.map((name) => state.players[name].items.length));

  for (let row = 0; row < rowCount; row += 1) {
    const tr = document.createElement("tr");

    players.forEach((name) => {
      const td = document.createElement("td");
      const item = state.players[name].items[row];
      if (!item) {
        tr.appendChild(td);
        return;
      }

      const cell = refs.cellTemplate.content.firstElementChild.cloneNode(true);
      cell.classList.toggle("done", item.done);
      cell.classList.toggle("challenge", item.isChallenge);
      cell.classList.toggle("custom-challenge", Boolean(item.isCustomChallenge));
      cell.classList.toggle("skipped", item.skipped);

      cell.querySelector(".category").textContent = item.category;
      cell.querySelector(".points").textContent = `${item.points} pts`;
      cell.querySelector(".item-text").textContent = item.text || "Empty custom challenge (tap Edit Task)";

      const checkbox = cell.querySelector(".done-checkbox");
      checkbox.checked = item.done;
      checkbox.disabled = state.ended || item.skipped;
      checkbox.dataset.player = name;
      checkbox.dataset.item = item.id;

      const actionsRow = document.createElement("div");
      actionsRow.className = "cell-actions";

      const editBtn = document.createElement("button");
      editBtn.className = "edit-btn";
      editBtn.type = "button";
      editBtn.dataset.player = name;
      editBtn.dataset.item = item.id;
      editBtn.textContent = "Edit Task";
      editBtn.disabled = state.ended;
      actionsRow.appendChild(editBtn);

      const photoBtn = document.createElement("button");
      photoBtn.className = "photo-btn";
      photoBtn.type = "button";
      photoBtn.dataset.player = name;
      photoBtn.dataset.item = item.id;
      photoBtn.textContent = item.hasProof ? "Retake Photo" : "Photo Proof";
      photoBtn.disabled = state.ended;
      actionsRow.appendChild(photoBtn);

      const photoInput = document.createElement("input");
      photoInput.className = "photo-input hidden";
      photoInput.type = "file";
      photoInput.accept = "image/*";
      photoInput.setAttribute("capture", "environment");
      photoInput.dataset.player = name;
      photoInput.dataset.item = item.id;
      actionsRow.appendChild(photoInput);

      if (item.hasProof) {
        const clearBtn = document.createElement("button");
        clearBtn.className = "clear-photo-btn";
        clearBtn.type = "button";
        clearBtn.dataset.player = name;
        clearBtn.dataset.item = item.id;
        clearBtn.textContent = "Clear Photo";
        clearBtn.disabled = state.ended;
        actionsRow.appendChild(clearBtn);
      }

      if (item.isChallenge) {
        const skipBtn = document.createElement("button");
        skipBtn.className = "skip-btn";
        skipBtn.type = "button";
        skipBtn.dataset.player = name;
        skipBtn.dataset.item = item.id;
        skipBtn.textContent = item.skipped ? "Scaredy-Cat Used" : "Use Scaredy-Cat";
        skipBtn.disabled = state.ended || state.players[name].usedScaredyCat || item.done || item.skipped;
        actionsRow.appendChild(skipBtn);
      }

      if (item.hasProof) {
        const proofWrap = document.createElement("div");
        proofWrap.className = "proof-wrap";
        const proofMeta = document.createElement("div");
        proofMeta.className = "proof-meta";
        proofMeta.textContent = "Photo proof attached";
        const proofImage = document.createElement("img");
        proofImage.className = "proof-thumb";
        proofImage.alt = `${name} proof`;
        loadProofThumb(proofImage, getProofKey(name, item.id));
        proofWrap.appendChild(proofMeta);
        proofWrap.appendChild(proofImage);
        cell.appendChild(proofWrap);
      }

      cell.appendChild(actionsRow);
      td.appendChild(cell);
      tr.appendChild(td);
    });

    refs.boardBody.appendChild(tr);
  }
}

function renderLeaderboard() {
  const snapshots = getSortedStandings();
  const topScore = Math.max(1, snapshots[0]?.score || 1);

  refs.leaderboard.innerHTML = "";

  snapshots.forEach((entry, idx) => {
    const row = document.createElement("div");
    row.className = "score-row";

    const rank = document.createElement("div");
    rank.className = "rank-badge";
    rank.textContent = `#${idx + 1}`;

    const bar = document.createElement("div");
    bar.className = "score-bar";

    const fill = document.createElement("span");
    fill.style.width = `${Math.round((entry.score / topScore) * 100)}%`;
    bar.appendChild(fill);

    const meta = document.createElement("div");
    meta.className = "score-meta";
    const penaltyText = state.ended && entry.penalties > 0 ? ` (-${entry.penalties} penalty)` : "";
    meta.textContent = `${entry.name}: ${entry.score} pts${penaltyText}`;

    row.appendChild(rank);
    row.appendChild(bar);
    row.appendChild(meta);
    refs.leaderboard.appendChild(row);
  });
}

function renderStandings() {
  const standings = getSortedStandings();
  refs.standingsList.innerHTML = "";

  if (!state.ended) {
    refs.standingsDate.textContent = "Finish the board to lock results.";
    refs.standingsWinner.textContent = "";
    return;
  }

  refs.standingsDate.textContent = `Completed: ${formatCompletedDate(state.completedAt)}`;
  const winner = standings[0];
  refs.standingsWinner.textContent = winner
    ? `Winner: ${winner.name} with ${winner.score} points`
    : "Winner: TBD";

  standings.forEach((entry, idx) => {
    const row = document.createElement("div");
    row.className = "standings-item";
    row.innerHTML = `
      <div class="rank-badge">#${idx + 1}</div>
      <div>
        <div class="standings-name">${entry.name}</div>
        <div class="standings-meta">${entry.completed}/${entry.total} completed · ${entry.penalties} penalties</div>
      </div>
      <div class="standings-score">${entry.score} pts</div>
    `;
    refs.standingsList.appendChild(row);
  });
}

function getSortedStandings() {
  const snapshots = players.map((name) => ({ name, ...computePlayerScore(name) }));
  snapshots.sort((a, b) => b.score - a.score);
  return snapshots;
}

function computePlayerScore(player) {
  const playerState = state.players[player];
  const items = playerState.items;
  let base = 0;
  let bonuses = 0;
  let penalties = 0;

  items.forEach((item) => {
    if (item.done) {
      base += item.points;

      if (item.points >= state.rules.hardThreshold) {
        bonuses += Math.round(item.points * (state.rules.hardBonus - 1));
      }

      if (isFirstCompletion(player, item)) {
        bonuses += Math.round(item.points * (state.rules.firstBonus - 1));
      }
    }
  });

  if (state.ended) {
    items.forEach((item) => {
      if (!item.done && !item.skipped) {
        penalties += item.isChallenge ? state.rules.challengePenalty : state.rules.itemPenalty;
      }
    });
  }

  const completed = items.filter((item) => item.done || item.skipped).length;
  const total = items.length;
  const score = Math.max(0, base + bonuses - penalties);

  return {
    base,
    bonuses,
    penalties,
    completed,
    total,
    score
  };
}

function isFirstCompletion(player, item) {
  if (!item.bonusKey || !item.doneAt) {
    return false;
  }

  let firstTimestamp = Infinity;
  let anyCompleted = false;

  players.forEach((name) => {
    const candidate = state.players[name].items.find(
      (playerItem) => playerItem.bonusKey === item.bonusKey
    );
    if (candidate && candidate.done && candidate.doneAt) {
      anyCompleted = true;
      firstTimestamp = Math.min(firstTimestamp, candidate.doneAt);
    }
  });

  if (!anyCompleted || firstTimestamp === Infinity) {
    return false;
  }

  const current = findItem(player, item.id);
  return Boolean(current && current.done && current.doneAt === firstTimestamp);
}

function findItem(player, itemId) {
  return state.players[player]?.items.find((item) => item.id === itemId) || null;
}

function setRuleInputs() {
  refs.firstBonus.value = state.rules.firstBonus;
  refs.hardBonus.value = state.rules.hardBonus;
  refs.itemPenalty.value = state.rules.itemPenalty;
  refs.challengePenalty.value = state.rules.challengePenalty;
}

function sanitizeNumber(value, fallback, min, max) {
  const parsed = Number(value);
  if (Number.isNaN(parsed)) {
    return fallback;
  }

  return Math.min(max, Math.max(min, parsed));
}

function persistAndRender() {
  saveState();
  renderBoard();
  renderLeaderboard();
  renderStandings();
  renderHostHud();
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return;
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return;
    }

    state = parsed;
    normalizeLoadedState();
  } catch (error) {
    console.warn("Could not load saved state", error);
  }
}

function normalizeLoadedState() {
  if (typeof state.splashSeen !== "boolean") {
    state.splashSeen = false;
  }
  if (typeof state.introDone !== "boolean") {
    state.introDone = false;
  }
  if (typeof state.voiceEnabled !== "boolean") {
    state.voiceEnabled = true;
  }
  if (!hostProfiles[state.hostPersona]) {
    state.hostPersona = "retro";
  }
  if (!["mild", "spicy", "savage"].includes(state.roastLevel)) {
    if (state.roastLevel !== "mega-savage") {
      state.roastLevel = "mild";
    }
  }
  if (typeof state.voiceName !== "string") {
    state.voiceName = "";
  }
  if (typeof state.voicePitch !== "number") {
    state.voicePitch = 0.88;
  }
  if (typeof state.voiceRate !== "number") {
    state.voiceRate = 1.02;
  }
  if (!Array.isArray(state.hostLog)) {
    state.hostLog = [];
  }
  if (!state.randomBags || typeof state.randomBags !== "object") {
    state.randomBags = {};
  }
  if (!state.randomLastPick || typeof state.randomLastPick !== "object") {
    state.randomLastPick = {};
  }
  if (!["mild", "spicy", "savage", "mega-savage"].includes(state.roastLevel)) {
    state.roastLevel = "mild";
  }

  players.forEach((name) => {
    const playerState = state.players?.[name];
    if (!playerState || !Array.isArray(playerState.items)) {
      return;
    }

    playerState.items.forEach((item, idx) => {
      if (typeof item.hasProof !== "boolean") {
        item.hasProof = false;
      }
      if (typeof item.isCustomChallenge !== "boolean") {
        item.isCustomChallenge = item.category === "Challenge" && idx >= 5;
      }
    });
  });
}

function refreshVoiceOptions() {
  if (!refs.voiceName || !window.speechSynthesis) {
    return;
  }

  availableVoices = window.speechSynthesis.getVoices() || [];
  const current = state.voiceName || "";
  refs.voiceName.innerHTML = "";

  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "System Default";
  refs.voiceName.appendChild(defaultOption);

  availableVoices.forEach((voice) => {
    const option = document.createElement("option");
    option.value = voice.name;
    option.textContent = `${voice.name} (${voice.lang})`;
    refs.voiceName.appendChild(option);
  });

  const exists = availableVoices.some((voice) => voice.name === current);
  refs.voiceName.value = exists ? current : "";
  if (!exists && state.voiceName !== "") {
    state.voiceName = "";
    saveState();
  }
}

function saveState() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getProofKey(player, itemId) {
  return `${player}:${itemId}`;
}

function openProofDb() {
  if (!("indexedDB" in window)) {
    return Promise.reject(new Error("IndexedDB unavailable"));
  }

  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(PROOF_DB_NAME, 1);
    request.onerror = () => reject(request.error);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(PROOF_STORE)) {
        db.createObjectStore(PROOF_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
  });
}

async function saveProofBlob(key, blob) {
  const db = await openProofDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(PROOF_STORE, "readwrite");
    tx.objectStore(PROOF_STORE).put(blob, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

async function getProofBlob(key) {
  const db = await openProofDb();
  const blob = await new Promise((resolve, reject) => {
    const tx = db.transaction(PROOF_STORE, "readonly");
    const request = tx.objectStore(PROOF_STORE).get(key);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
  db.close();
  return blob;
}

async function deleteProofBlob(key) {
  const db = await openProofDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(PROOF_STORE, "readwrite");
    tx.objectStore(PROOF_STORE).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

async function clearAllProofBlobs() {
  const db = await openProofDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(PROOF_STORE, "readwrite");
    tx.objectStore(PROOF_STORE).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

async function optimizeImageBlob(file) {
  if (!window.createImageBitmap || !window.OffscreenCanvas) {
    return file;
  }

  const bitmap = await window.createImageBitmap(file);
  const maxSize = 1200;
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  return canvas.convertToBlob({ type: "image/jpeg", quality: 0.82 });
}

function loadProofThumb(img, key) {
  getProofBlob(key)
    .then((blob) => {
      if (!blob) {
        return;
      }
      const url = URL.createObjectURL(blob);
      img.src = url;
      img.addEventListener(
        "load",
        () => {
          URL.revokeObjectURL(url);
        },
        { once: true }
      );
    })
    .catch(() => {});
}

function openStandingsModal() {
  if (!state.ended) {
    return;
  }

  refs.standingsModal.classList.remove("hidden");
  refs.standingsModal.setAttribute("aria-hidden", "false");
}

function closeStandingsModal() {
  refs.standingsModal.classList.add("hidden");
  refs.standingsModal.setAttribute("aria-hidden", "true");
}

function onModalBackdropClick(event) {
  if (event.target === refs.standingsModal) {
    closeStandingsModal();
  }
}

function formatCompletedDate(timestamp) {
  if (!timestamp) {
    return "Not finished";
  }

  return new Date(timestamp).toLocaleString();
}

async function onShareStandings() {
  if (!state.ended) {
    return;
  }

  const standings = getSortedStandings();
  const shareText = buildStandingsText(standings);
  const blob = await buildStandingsPng(standings);
  if (!blob) {
    window.alert("Could not create standings image.");
    return;
  }

  const filename = "florida-bingo-standings.png";
  const file = new File([blob], filename, { type: "image/png" });

  if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
    try {
      await navigator.share({
        title: "Florida Bingo Final Standings",
        text: shareText,
        files: [file]
      });
      return;
    } catch (error) {
      if (error && error.name === "AbortError") {
        return;
      }
    }
  }

  downloadBlob(blob, filename);
  window.alert("PNG downloaded. You can attach it to a text or email.");
}

function buildStandingsText(standings) {
  const lines = standings.map((entry, idx) => `${idx + 1}. ${entry.name}: ${entry.score} pts`);
  return `Florida Bingo Final Standings\n${lines.join("\n")}`;
}

async function buildStandingsPng(standings) {
  const canvas = document.createElement("canvas");
  const width = 1080;
  const rowHeight = 130;
  const height = 420 + standings.length * rowHeight;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return null;
  }

  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, "#18114a");
  bg.addColorStop(0.5, "#25378d");
  bg.addColorStop(1, "#172b5f");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(255, 77, 160, 0.2)";
  ctx.fillRect(0, 0, width, 200);
  ctx.fillStyle = "rgba(48, 232, 217, 0.24)";
  ctx.fillRect(0, 170, width, 180);

  ctx.fillStyle = "#ffd46a";
  ctx.font = "700 64px 'DM Sans', sans-serif";
  ctx.fillText("Florida Bingo Showdown", 70, 95);
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 38px 'DM Sans', sans-serif";
  ctx.fillText("Final Standings", 70, 145);

  ctx.fillStyle = "#dff9ff";
  ctx.font = "500 28px 'DM Sans', sans-serif";
  ctx.fillText(`Completed: ${formatCompletedDate(state.completedAt)}`, 70, 194);

  let y = 260;
  standings.forEach((entry, idx) => {
    const cardGradient = ctx.createLinearGradient(70, y, width - 70, y + 90);
    cardGradient.addColorStop(0, "#fff1cf");
    cardGradient.addColorStop(1, "#ffe4f4");
    ctx.fillStyle = cardGradient;
    roundRect(ctx, 70, y, width - 140, 96, 18);
    ctx.fill();

    ctx.fillStyle = "#45226f";
    ctx.font = "800 34px 'DM Sans', sans-serif";
    ctx.fillText(`#${idx + 1} ${entry.name}`, 100, y + 56);
    ctx.font = "600 24px 'DM Sans', sans-serif";
    ctx.fillText(`${entry.completed}/${entry.total} complete`, 100, y + 84);

    ctx.fillStyle = "#043f6a";
    ctx.font = "800 36px 'DM Sans', sans-serif";
    ctx.fillText(`${entry.score} pts`, width - 290, y + 64);

    y += rowHeight;
  });

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), "image/png");
  });
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function downloadBlob(blob, filename) {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
}
