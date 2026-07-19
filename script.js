// ===============================
// AP-X: ONE ROOM, 60 SECONDS
// ===============================

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");

const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");
const nextRoomButton = document.getElementById("nextRoomButton");

const playerNameInput = document.getElementById("playerName");
const subjectName = document.getElementById("subjectName");
const failedSubjectName = document.getElementById("failedSubjectName");

const timerElement = document.getElementById("timer");
const timerFill = document.getElementById("timerFill");
const timerContainer = document.querySelector(".timer-container");

const room = document.getElementById("room");
const roomNumber = document.getElementById("roomNumber");

const darkOverlay = document.getElementById("darkOverlay");
const redFlash = document.getElementById("redFlash");
const roomGlitch = document.getElementById("roomGlitch");

const wallClock = document.getElementById("wallClock");
const mirror = document.getElementById("mirror");
const mirrorMessage = document.getElementById("mirrorMessage");
const mirrorShadow = document.getElementById("mirrorShadow");

const door = document.getElementById("door");
const doorEye = document.getElementById("doorEye");

const airVent = document.getElementById("airVent");
const ventNote = document.getElementById("ventNote");

const securityCamera = document.getElementById("securityCamera");

const switchBox = document.getElementById("switchBox");
const switchToggle = document.getElementById("switchToggle");

const redButton = document.getElementById("redButton");
const paperNote = document.getElementById("paperNote");
const radio = document.getElementById("radio");
const flashlight = document.getElementById("flashlight");

const mysteryBox = document.getElementById("mysteryBox");
const boxCode = document.getElementById("boxCode");

const looseTile = document.getElementById("looseTile");
const tileKey = document.getElementById("tileKey");

const shadowEntity = document.getElementById("shadowEntity");
const flashlightBeam = document.getElementById("flashlightBeam");

const apxStatus = document.getElementById("apxStatus");
const apxMessage = document.getElementById("apxMessage");

const clueOne = document.getElementById("clueOne");
const clueTwo = document.getElementById("clueTwo");
const clueThree = document.getElementById("clueThree");

const keyInventory = document.getElementById("keyInventory");
const flashlightInventory = document.getElementById(
  "flashlightInventory"
);

const logMessages = document.getElementById("logMessages");

const interactionMessage = document.getElementById(
  "interactionMessage"
);
const interactionIcon = document.getElementById("interactionIcon");
const interactionText = document.getElementById("interactionText");

const inspectionPopup = document.getElementById("inspectionPopup");
const closeInspection = document.getElementById("closeInspection");
const inspectionLabel = document.getElementById("inspectionLabel");
const inspectionTitle = document.getElementById("inspectionTitle");
const inspectionVisual = document.getElementById("inspectionVisual");
const inspectionDescription = document.getElementById(
  "inspectionDescription"
);
const inspectionAction = document.getElementById("inspectionAction");

const successPopup = document.getElementById("successPopup");
const gameOverPopup = document.getElementById("gameOverPopup");

const successMessage = document.getElementById("successMessage");
const finalTime = document.getElementById("finalTime");
const finalMistakes = document.getElementById("finalMistakes");
const finalClues = document.getElementById("finalClues");

const gameOverTitle = document.getElementById("gameOverTitle");
const gameOverMessage = document.getElementById("gameOverMessage");

const jumpscare = document.getElementById("jumpscare");

const keypadDisplay = document.getElementById("keypadDisplay");
const keypadButtons = document.querySelectorAll(
  ".keypad-buttons button"
);

const mistakeIcons = document.querySelectorAll(
  "#mistakeIcons span"
);

// ===============================
// GAME STATE
// ===============================

let playerName = "APARNA";
let currentRoom = 1;

let timeLeft = 60;
let mistakes = 0;
let timerInterval = null;
let gameRunning = false;

let enteredCode = "";

let foundMirrorClue = false;
let foundVentClue = false;
let foundBoxClue = false;

let hasFlashlight = false;
let hasKey = false;
let lightsOff = false;

let redButtonPressed = false;
let shadowActive = false;

let currentInspectionAction = null;

// Room 1 answer: mirror 7, vent 4, box 2
const correctCode = "742";

// ===============================
// START / RESET
// ===============================

startButton.addEventListener("click", startGame);
restartButton.addEventListener("click", startGame);

nextRoomButton.addEventListener("click", () => {
  successPopup.classList.add("hidden");
  currentRoom++;

  resetRoom();

  roomNumber.textContent = String(currentRoom).padStart(2, "0");

  showMessage(
    "!",
    `Room ${String(currentRoom).padStart(2, "0")} is not ready yet. Room 01 has restarted.`
  );

  currentRoom = 1;
  roomNumber.textContent = "01";
});

function startGame() {
  playerName =
    playerNameInput.value.trim().toUpperCase() || "APARNA";

  subjectName.textContent = playerName;
  failedSubjectName.textContent = `SUBJECT: ${playerName}`;

  startScreen.classList.add("hidden");
  gameOverPopup.classList.add("hidden");
  successPopup.classList.add("hidden");
  inspectionPopup.classList.add("hidden");

  gameScreen.classList.remove("hidden");

  currentRoom = 1;
  roomNumber.textContent = "01";

  resetRoom();
}

function resetRoom() {
  clearInterval(timerInterval);

  timeLeft = 60;
  mistakes = 0;
  enteredCode = "";

  gameRunning = true;

  foundMirrorClue = false;
  foundVentClue = false;
  foundBoxClue = false;

  hasFlashlight = false;
  hasKey = false;
  lightsOff = false;

  redButtonPressed = false;
  shadowActive = false;

  timerElement.textContent = "60";
  timerFill.style.width = "100%";
  timerContainer.classList.remove("danger");

  keypadDisplay.textContent = "_ _ _";

  room.classList.remove("lights-off", "red-mode", "shake");
  darkOverlay.classList.remove("active");
  roomGlitch.classList.add("hidden");

  mirrorMessage.classList.add("hidden");
  mirrorShadow.classList.add("hidden");

  ventNote.classList.add("hidden");

  mysteryBox.classList.remove("open");
  boxCode.classList.add("hidden");

  looseTile.classList.remove("moved");
  tileKey.classList.add("hidden");

  door.classList.remove("open");
  doorEye.classList.add("hidden");

  shadowEntity.classList.add("hidden");
  flashlightBeam.classList.add("hidden");

  switchToggle.classList.remove("off");

  clueOne.textContent = "?";
  clueTwo.textContent = "?";
  clueThree.textContent = "?";

  clueOne.classList.remove("found");
  clueTwo.classList.remove("found");
  clueThree.classList.remove("found");

  keyInventory.classList.remove("active");
  flashlightInventory.classList.remove("active");

  keyInventory.innerHTML = "<span>EMPTY</span>";
  flashlightInventory.innerHTML = "<span>EMPTY</span>";

  mistakeIcons.forEach((icon) => {
    icon.classList.remove("used");
  });

  logMessages.innerHTML = `
    <p>&gt; Subject entered Room 01.</p>
    <p>&gt; Exit protocol activated.</p>
  `;

  setApxMessage(
    "You have 60 seconds.",
    "Do not open the door."
  );

  startTimer();
}

// ===============================
// TIMER
// ===============================

function startTimer() {
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    if (!gameRunning) return;

    timeLeft--;

    timerElement.textContent = String(timeLeft).padStart(2, "0");
    timerFill.style.width = `${(timeLeft / 60) * 100}%`;

    if (timeLeft <= 15) {
      timerContainer.classList.add("danger");
    }

    if (timeLeft === 45) {
      flickerLights();
      showMessage("!", "The ceiling light flickered.");
    }

    if (timeLeft === 35) {
      doorEye.classList.remove("hidden");

      setTimeout(() => {
        doorEye.classList.add("hidden");
      }, 2500);

      addLog("Something looked through the door window.");
    }

    if (timeLeft === 25 && !hasFlashlight) {
      setApxMessage(
        "The room is getting darker.",
        "The flashlight may be useful."
      );
    }

    if (timeLeft === 18 && !shadowActive) {
      activateShadow();
    }

    if (timeLeft <= 0) {
      endGame(
        "TIME EXPIRED",
        "The door disappeared before you could escape."
      );
    }
  }, 1000);
}

// ===============================
// OBJECT INTERACTIONS
// ===============================

paperNote.addEventListener("click", () => {
  openInspection({
    label: "MESSAGE FOUND",
    title: "Strange Note",
    visual: "📝",
    description:
      'The paper says: "The mirror shows the truth."',
    button: "CLOSE",
    action: () => {
      setApxMessage(
        "The note is correct.",
        "Or maybe it wants you to believe that."
      );

      addLog("Note inspected: The mirror shows the truth.");
    }
  });
});

mirror.addEventListener("click", () => {
  if (!lightsOff) {
    openInspection({
      label: "MIRROR",
      title: "Your Reflection",
      visual: "?",
      description:
        "The mirror looks ordinary, but something is hidden behind the light.",
      button: "CLOSE",
      action: () => {
        showMessage("?", "Maybe the room should be darker.");
      }
    });

    return;
  }

  if (!foundMirrorClue) {
    foundMirrorClue = true;

    mirrorMessage.classList.remove("hidden");

    revealClue(clueOne, "7");
    addLog("Mirror clue discovered: 7.");

    showMessage("7", "The mirror revealed the first number.");

    setApxMessage(
      "You found the first number.",
      "Do not assume the numbers are in order."
    );
  } else {
    showMessage("7", "The mirror still shows number 7.");
  }
});

switchBox.addEventListener("click", () => {
  lightsOff = !lightsOff;

  switchToggle.classList.toggle("off", lightsOff);
  room.classList.toggle("lights-off", lightsOff);

  if (lightsOff) {
    showMessage("!", "The lights are off.");

    addLog("Main lights disabled.");

    if (hasFlashlight) {
      flashlightBeam.classList.remove("hidden");
    }

    setTimeout(() => {
      if (lightsOff) {
        mirrorShadow.classList.remove("hidden");

        setTimeout(() => {
          mirrorShadow.classList.add("hidden");
        }, 1300);
      }
    }, 800);
  } else {
    showMessage("☀", "The lights are back on.");
    flashlightBeam.classList.add("hidden");
    mirrorShadow.classList.add("hidden");

    addLog("Main lights restored.");
  }
});

airVent.addEventListener("click", () => {
  if (!hasFlashlight) {
    openInspection({
      label: "AIR VENT",
      title: "Something Is Inside",
      visual: "▤",
      description:
        "The vent is too dark. You cannot see what is hidden inside.",
      button: "CLOSE",
      action: () => {
        showMessage("!", "You need a light source.");
      }
    });

    return;
  }

  if (!foundVentClue) {
    foundVentClue = true;
    ventNote.classList.remove("hidden");

    revealClue(clueTwo, "4");
    addLog("Vent clue discovered: 4.");

    openInspection({
      label: "CLUE FOUND",
      title: "Vent Note",
      visual: "4",
      description:
        "A folded paper inside the vent contains the number 4.",
      button: "TAKE CLUE",
      action: () => {
        showMessage("4", "Second number discovered.");
      }
    });
  } else {
    showMessage("4", "The vent contained number 4.");
  }
});

flashlight.addEventListener("click", () => {
  if (hasFlashlight) {
    showMessage("🔦", "You already have the flashlight.");
    return;
  }

  openInspection({
    label: "ITEM FOUND",
    title: "Flashlight",
    visual: "🔦",
    description:
      "An old flashlight. The battery is weak, but it still works.",
    button: "TAKE FLASHLIGHT",
    action: () => {
      hasFlashlight = true;

      flashlightInventory.classList.add("active");
      flashlightInventory.innerHTML = "<span>🔦 FLASHLIGHT</span>";

      flashlight.style.visibility = "hidden";

      if (lightsOff) {
        flashlightBeam.classList.remove("hidden");
      }

      addLog("Flashlight added to inventory.");
      showMessage("🔦", "Move your mouse to control the light.");
    }
  });
});

mysteryBox.addEventListener("click", () => {
  if (!hasKey) {
    openInspection({
      label: "LOCKED OBJECT",
      title: "Mystery Box",
      visual: "🔒",
      description:
        "The box is locked. A small keyhole is visible on the front.",
      button: "CLOSE",
      action: () => {
        showMessage("🗝", "Find a key.");
      }
    });

    return;
  }

  if (!foundBoxClue) {
    foundBoxClue = true;

    mysteryBox.classList.add("open");
    boxCode.classList.remove("hidden");

    revealClue(clueThree, "2");
    addLog("Box clue discovered: 2.");

    openInspection({
      label: "CLUE FOUND",
      title: "Inside the Box",
      visual: "2",
      description:
        "The final number is written inside the locked box.",
      button: "TAKE CLUE",
      action: () => {
        showMessage("2", "You now have all three numbers.");
        setApxMessage(
          "Three numbers found.",
          "The order matters."
        );
      }
    });
  } else {
    showMessage("2", "The box contains number 2.");
  }
});

looseTile.addEventListener("click", () => {
  if (!looseTile.classList.contains("moved")) {
    looseTile.classList.add("moved");
    tileKey.classList.remove("hidden");

    showMessage("!", "Something was hidden under the tile.");
    addLog("Loose tile moved.");
    return;
  }

  if (!hasKey) {
    openInspection({
      label: "ITEM FOUND",
      title: "Small Key",
      visual: "🗝",
      description:
        "A small metal key was hidden beneath the floor tile.",
      button: "TAKE KEY",
      action: () => {
        hasKey = true;

        keyInventory.classList.add("active");
        keyInventory.innerHTML = "<span>🗝 KEY</span>";

        tileKey.classList.add("hidden");

        addLog("Small key added to inventory.");
        showMessage("🗝", "The key may open the box.");
      }
    });
  }
});

wallClock.addEventListener("click", () => {
  openInspection({
    label: "WALL CLOCK",
    title: "Stopped Clock",
    visual: "8:42",
    description:
      "The clock stopped at 8:42. The last two digits feel important, but this may be a trap.",
    button: "CLOSE",
    action: () => {
      addLog("Clock inspected: 8:42.");
      showMessage("?", "Not every number is part of the code.");
    }
  });
});

radio.addEventListener("click", () => {
  playRadioNoise();

  openInspection({
    label: "AUDIO SIGNAL",
    title: "Broken Radio",
    visual: "87.4",
    description:
      'Through the static, a voice whispers: "Mirror. Vent. Box."',
    button: "TURN OFF",
    action: () => {
      setApxMessage(
        "The radio gave you an order.",
        "Mirror. Vent. Box."
      );

      addLog("Radio sequence received: Mirror, Vent, Box.");
    }
  });
});

securityCamera.addEventListener("click", () => {
  triggerGlitch();

  setApxMessage(
    "Stop touching the camera.",
    "You are being observed."
  );

  showMessage("●", "The camera moved toward you.");

  addLog("Security camera manually disturbed.");
});

redButton.addEventListener("click", () => {
  if (redButtonPressed) {
    showMessage("!", "The button is no longer responding.");
    return;
  }

  redButtonPressed = true;

  redFlash.classList.add("active");
  room.classList.add("red-mode");

  setTimeout(() => {
    redFlash.classList.remove("active");
  }, 400);

  addMistake(10);

  setApxMessage(
    "You pressed the forbidden button.",
    "Something has entered the room."
  );

  addLog("Emergency button pressed.");

  triggerGlitch();
  activateShadow();

  setTimeout(() => {
    room.classList.remove("red-mode");
  }, 5000);
});

door.addEventListener("click", () => {
  if (enteredCode !== correctCode) {
    addMistake(5);

    doorEye.classList.remove("hidden");

    setTimeout(() => {
      doorEye.classList.add("hidden");
    }, 1600);

    showMessage("!", "The door is still locked.");
    addLog("Door opened without valid exit code.");
    return;
  }

  if (!hasKey) {
    showMessage("🗝", "The keypad is unlocked, but the door needs a key.");
    return;
  }

  completeRoom();
});

// ===============================
// KEYPAD
// ===============================

keypadButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!gameRunning) return;

    const key = button.dataset.key;

    if (key === "clear") {
      enteredCode = "";
      updateKeypad();
      return;
    }

    if (key === "enter") {
      verifyCode();
      return;
    }

    if (enteredCode.length < 3) {
      enteredCode += key;
      updateKeypad();
    }
  });
});

function updateKeypad() {
  const display = enteredCode.padEnd(3, "_").split("").join(" ");
  keypadDisplay.textContent = display;
}

function verifyCode() {
  if (enteredCode.length < 3) {
    showMessage("!", "Enter three numbers.");
    return;
  }

  if (enteredCode === correctCode) {
    keypadDisplay.textContent = "OPEN";
    keypadDisplay.style.color = "#75ff8d";

    showMessage("✓", "Exit code accepted.");
    addLog("Correct exit code entered.");

    setApxMessage(
      "The keypad is unlocked.",
      "Now use the key and open the door."
    );
  } else {
    keypadDisplay.textContent = "ERROR";
    keypadDisplay.style.color = "#ff375f";

    addMistake(7);
    triggerGlitch();

    setApxMessage(
      "Incorrect code.",
      "The room removed seven seconds."
    );

    setTimeout(() => {
      enteredCode = "";
      keypadDisplay.style.color = "";
      updateKeypad();
    }, 1000);
  }
}

// ===============================
// FLASHLIGHT MOVEMENT
// ===============================

room.addEventListener("mousemove", (event) => {
  if (!hasFlashlight || !lightsOff) return;

  const roomBounds = room.getBoundingClientRect();

  const x =
    ((event.clientX - roomBounds.left) / roomBounds.width) * 100;

  const y =
    ((event.clientY - roomBounds.top) / roomBounds.height) * 100;

  flashlightBeam.style.setProperty("--x", `${x}%`);
  flashlightBeam.style.setProperty("--y", `${y}%`);
});

// ===============================
// POPUP
// ===============================

function openInspection(config) {
  if (!gameRunning) return;

  inspectionLabel.textContent = config.label;
  inspectionTitle.textContent = config.title;
  inspectionVisual.textContent = config.visual;
  inspectionDescription.textContent = config.description;
  inspectionAction.textContent = config.button;

  currentInspectionAction = config.action || null;

  inspectionPopup.classList.remove("hidden");
}

inspectionAction.addEventListener("click", () => {
  if (typeof currentInspectionAction === "function") {
    currentInspectionAction();
  }

  inspectionPopup.classList.add("hidden");
  currentInspectionAction = null;
});

closeInspection.addEventListener("click", () => {
  inspectionPopup.classList.add("hidden");
  currentInspectionAction = null;
});

// ===============================
// GAME EFFECTS
// ===============================

function revealClue(element, value) {
  element.textContent = value;
  element.classList.add("found");
}

function addMistake(timePenalty = 5) {
  mistakes++;

  timeLeft = Math.max(0, timeLeft - timePenalty);

  timerElement.textContent = String(timeLeft).padStart(2, "0");
  timerFill.style.width = `${(timeLeft / 60) * 100}%`;

  if (mistakeIcons[mistakes - 1]) {
    mistakeIcons[mistakes - 1].classList.add("used");
  }

  shakeRoom();

  showMessage(
    "−",
    `${timePenalty} seconds removed.`
  );

  if (mistakes >= 3) {
    triggerJumpscare();

    setTimeout(() => {
      endGame(
        "TOO MANY MISTAKES",
        "The room detected too many incorrect actions."
      );
    }, 1200);
  }

  if (timeLeft <= 0) {
    endGame(
      "TIME EXPIRED",
      "The room removed your remaining time."
    );
  }
}

function shakeRoom() {
  room.classList.remove("shake");

  void room.offsetWidth;

  room.classList.add("shake");

  setTimeout(() => {
    room.classList.remove("shake");
  }, 400);
}

function flickerLights() {
  darkOverlay.classList.add("active");

  setTimeout(() => {
    darkOverlay.classList.remove("active");
  }, 180);

  setTimeout(() => {
    darkOverlay.classList.add("active");
  }, 300);

  setTimeout(() => {
    darkOverlay.classList.remove("active");
  }, 450);
}

function triggerGlitch() {
  roomGlitch.classList.remove("hidden");

  shakeRoom();

  setTimeout(() => {
    roomGlitch.classList.add("hidden");
  }, 700);
}

function activateShadow() {
  if (shadowActive || !gameRunning) return;

  shadowActive = true;
  shadowEntity.classList.remove("hidden");

  showMessage("!", "Something appeared inside the room.");

  addLog("Unknown entity detected.");

  setTimeout(() => {
    if (!gameRunning) return;

    shadowEntity.classList.add("hidden");
    shadowActive = false;
  }, 7500);
}

function triggerJumpscare() {
  jumpscare.classList.remove("hidden");
  playScareSound();

  setTimeout(() => {
    jumpscare.classList.add("hidden");
  }, 900);
}

// ===============================
// SUCCESS / FAILURE
// ===============================

function completeRoom() {
  if (!gameRunning) return;

  gameRunning = false;
  clearInterval(timerInterval);

  door.classList.add("open");

  setApxMessage(
    "Exit protocol complete.",
    "You escaped Room 01."
  );

  addLog("Door unlocked successfully.");

  setTimeout(() => {
    finalTime.textContent = String(timeLeft).padStart(2, "0");
    finalMistakes.textContent = mistakes;
    finalClues.textContent =
      `${countFoundClues()}/3`;

    successMessage.textContent =
      mistakes === 0
        ? `${playerName}, you escaped without making a single mistake.`
        : `${playerName}, you escaped before the room could change again.`;

    successPopup.classList.remove("hidden");
  }, 1100);
}

function endGame(title, message) {
  if (!gameRunning) return;

  gameRunning = false;
  clearInterval(timerInterval);

  gameOverTitle.textContent = title;
  gameOverMessage.textContent = message;

  failedSubjectName.textContent =
    `SUBJECT: ${playerName}`;

  gameOverPopup.classList.remove("hidden");
}

function countFoundClues() {
  return [
    foundMirrorClue,
    foundVentClue,
    foundBoxClue
  ].filter(Boolean).length;
}

// ===============================
// AP-X / LOG / MESSAGE
// ===============================

function setApxMessage(normalText, dangerText = "") {
  apxMessage.innerHTML = `
    <p>${normalText}</p>
    ${
      dangerText
        ? `<p class="danger-text">${dangerText}</p>`
        : ""
    }
  `;
}

function addLog(text) {
  const log = document.createElement("p");
  log.textContent = `> ${text}`;

  logMessages.appendChild(log);
  logMessages.scrollTop = logMessages.scrollHeight;
}

let messageTimeout = null;

function showMessage(icon, text) {
  clearTimeout(messageTimeout);

  interactionIcon.textContent = icon;
  interactionText.textContent = text;

  interactionMessage.classList.remove("hidden");

  messageTimeout = setTimeout(() => {
    interactionMessage.classList.add("hidden");
  }, 2600);
}

// ===============================
// SIMPLE SOUND EFFECTS
// ===============================

function playRadioNoise() {
  try {
    const audioContext =
      new (window.AudioContext || window.webkitAudioContext)();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sawtooth";
    oscillator.frequency.value = 87;

    gain.gain.setValueAtTime(0.08, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + 0.5
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.5);
  } catch (error) {
    console.log("Audio unavailable.");
  }
}

function playScareSound() {
  try {
    const audioContext =
      new (window.AudioContext || window.webkitAudioContext)();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sawtooth";
    oscillator.frequency.setValueAtTime(
      170,
      audioContext.currentTime
    );

    oscillator.frequency.exponentialRampToValueAtTime(
      45,
      audioContext.currentTime + 0.7
    );

    gain.gain.setValueAtTime(0.25, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + 0.8
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.8);
  } catch (error) {
    console.log("Audio unavailable.");
  }
}
/* ROOM 02 OPEN BUTTON — SAFE FIX */

(() => {
  const room2Button = document.getElementById("nextRoomButton");
  const room2Section = document.getElementById("mirrorRoom");

  if (!room2Button || !room2Section) {
    console.log("Room 02 button or section not found");
    return;
  }

  room2Button.onclick = function () {
    const room1Screen = document.getElementById("gameScreen");
    const room1Success = document.getElementById("successPopup");

    if (room1Success) {
      room1Success.classList.add("hidden");
    }

    if (room1Screen) {
      room1Screen.classList.add("hidden");
    }

    room2Section.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    console.log("Room 02 opened");
  };
})();
/* ROOM 02 KEYPAD FIX */

(() => {
  let enteredCode = "";

  const screen = document.getElementById("mirrorKeypadScreen");
  const keys = document.querySelectorAll(".mirror-key");
  const message = document.getElementById("mirrorApxMessage");
  const identityPopup = document.getElementById("identityPopup");

  function updateScreen() {
    if (!screen) return;

    screen.textContent = enteredCode
      .padEnd(3, "_")
      .split("")
      .join(" ");
  }

  keys.forEach((button) => {
    button.addEventListener("click", function () {
      const value = this.dataset.key;

      if (value === "clear") {
        enteredCode = "";
        updateScreen();
        return;
      }

      if (value === "enter") {
        if (enteredCode === "813") {
          if (message) {
            message.textContent =
              "Code accepted. Identity verification required.";
          }

          const doorLight =
            document.querySelector(".mirror-door-light");

          const doorLabel =
            document.querySelector(".mirror-door-label");

          if (doorLight) {
            doorLight.style.background = "#61ffe1";
            doorLight.style.boxShadow =
              "0 0 18px #61ffe1";
          }

          if (doorLabel) {
            doorLabel.textContent = "IDENTITY CHECK";
          }

          if (identityPopup) {
            identityPopup.classList.remove("hidden");
          }
        } else {
          if (message) {
            message.textContent =
              "Wrong code. Reflections reverse everything.";
          }

          enteredCode = "";
          updateScreen();
        }

        return;
      }

      if (enteredCode.length < 3) {
        enteredCode += value;
        updateScreen();
      }
    });
  });

  updateScreen();
})();
/* FINAL TEST BUTTON FIX */

const choosePlayer = document.getElementById("choosePlayerBtn");
const chooseClone = document.getElementById("chooseCloneBtn");

if (choosePlayer) {
  choosePlayer.onclick = function () {
    document.getElementById("identityPopup").classList.add("hidden");
    document.getElementById("mirrorSuccess").classList.remove("hidden");
  };
}

if (chooseClone) {
  chooseClone.onclick = function () {
    document.getElementById("identityPopup").classList.add("hidden");
    document.getElementById("mirrorFailed").classList.remove("hidden");
  };
}
/* ROOM 03 BUTTON TEMP FIX */

(() => {
  const room3Button = document.getElementById("startRoomThreeBtn");

  if (!room3Button) return;

  room3Button.onclick = function () {
    alert("Room 03 abhi create nahi hua hai.");
  };
})();
/* BUTTON FIXES */

const room3Btn = document.getElementById("startRoomThreeBtn");

if (room3Btn) {
    room3Btn.onclick = function () {
        alert("Room 03 Coming Soon!");

        document.getElementById("mirrorSuccess").classList.add("hidden");
    };
}

const retryBtn = document.getElementById("restartMirrorRoomBtn");

if (retryBtn) {
    retryBtn.onclick = function () {

        document.getElementById("mirrorFailed").classList.add("hidden");

        document.getElementById("identityPopup").classList.add("hidden");

        document.getElementById("mirrorPopup").classList.add("hidden");

        document.getElementById("mirrorRoom").classList.remove("hidden");

        location.reload();   // abhi ke liye Room 02 restart
    };
}