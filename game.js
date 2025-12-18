// Emoji Arcade: A Memory Matching Game - The JavaScript
document.addEventListener("DOMContentLoaded", () => {
  // The game states
  const gameState = {
    cards: [],
    flippedCards: [],
    matchedPairs: 0,
    moves: 0,
    totalPairs: 8, // Defaults to the medium difficulty
    gameStarted: false,
    gamePaused: false,
    timer: 0,
    timerInterval: null,
    canFlip: true,
    currentCardIndex: 0, // Hopefully tracks the focused card for arrow key navigation
    gridColumns: 4, // The "default" grid columns
    currentTheme: "", // Should track the current theme
  };

  // Emoji sets with different themes
  const emojiSets = {
    animals: {
      emojis: ["🐶", "🐱", "🐭", "🐷", "🐰", "🐮", "🐻", "🦇", "🦉", "🐸"],
      name: "Animals",
      icon: "🐱",
    },
    fruits: {
      emojis: ["🍏", "🍐", "🍒", "🍋", "🍌", "🍉", "🍑", "🍍", "🥝", "🥭"],
      name: "Fruits",
      icon: "🍌",
    },
    faces: {
      emojis: ["🤠", "😂", "🥰", "😎", "🤔", "😴", "🥸", "🤯", "🥳", "😭"],
      name: "Faces",
      icon: "🥸",
    },
    objects: {
      emojis: ["📎", "💻", "✏️", "📏", "✉️", "📌", "🔖", "🪪", "✂️", "📗"],
      name: "Objects",
      icon: "📏",
    },
    nature: {
      emojis: ["🌹", "🌳", "🌸", "🏵️", "🌵", "🌿", "🍀", "🍁", "🍂", "🍄"],
      name: "Nature",
      icon: "🌿",
    },
    food: {
      emojis: ["🍕", "🍔", "🌮", "🍣", "🥓", "🍜", "☕", "🌯", "🥪", "🥨"],
      name: "Food",
      icon: "🍕",
    },
    travel: {
      emojis: ["✈️", "🚂", "🚗", "⛵", "🚀", "🚌", "🚎", "🚁", "🛴", "🚲"],
      name: "Travel",
      icon: "✈️",
    },
    sports: {
      emojis: ["⚽", "🏀", "🎾", "🏈", "⚾", "🥌", "🏓", "🥋", "🥊", "🎿"],
      name: "Sports",
      icon: "⚽",
    },
  };

  // Get theme names as an array for the random selections
  const themeNames = Object.keys(emojiSets);

  // The DOM Elements (Kinda important to have)
  const elements = {
    gameBoard: document.getElementById("game-board"),
    movesCounter: document.getElementById("moves-counter"),
    matchesCounter: document.getElementById("matches-counter"),
    timerDisplay: document.getElementById("timer"),
    newGameBtn: document.getElementById("new-game-btn"),
    hintBtn: document.getElementById("hint-btn"),
    pauseBtn: document.getElementById("pause-btn"),
    playAgainBtn: document.getElementById("play-again-btn"),
    victoryMessage: document.getElementById("victory-message"),
    finalMoves: document.getElementById("final-moves"),
    finalTime: document.getElementById("final-time"),
    finalScore: document.getElementById("final-score"),
    difficultySelect: document.getElementById("difficulty-select"),
  };

  // Creates the theme display element
  function createThemeDisplay() {
    const themeDisplay = document.createElement("div");
    themeDisplay.className = "theme-display";
    themeDisplay.id = "theme-display";
    themeDisplay.setAttribute("aria-label", "Current emoji theme");

    const themeIcon = document.createElement("span");
    themeIcon.className = "theme-icon";
    themeIcon.id = "theme-icon";

    const themeText = document.createElement("span");
    themeText.className = "theme-text";
    themeText.id = "theme-text";

    themeDisplay.appendChild(themeIcon);
    themeDisplay.appendChild(themeText);

    const header = document.querySelector(".game-header");
    header.appendChild(themeDisplay);

    return themeDisplay;
  }

  // Creates and inserts the theme display
  const themeDisplay = createThemeDisplay();
  const themeIcon = document.getElementById("theme-icon");
  const themeText = document.getElementById("theme-text");

  // My difficulty configurations
  const difficultyConfigs = {
    easy: { pairs: 6, columns: 4, gridClass: "easy" },
    medium: { pairs: 8, columns: 4, gridClass: "medium" },
    hard: { pairs: 10, columns: 5, gridClass: "hard" },
  };

  // Initializes the game here
  function initGame() {
    resetGameState();
    selectRandomTheme();
    createCards();
    renderBoard();
    updateUI();
    updateThemeDisplay();
    // Focus the first card for keyboard navigation
    setTimeout(() => {
      if (gameState.cards.length > 0 && gameState.cards[0].element) {
        gameState.cards[0].element.focus();
        gameState.currentCardIndex = 0;
      }
    }, 100);
  }

  // Selects a random theme
  function selectRandomTheme() {
    // Filters out themes that don't have enough emojis for current difficulty. Made more as a fallback during testing.
    const difficulty = elements.difficultySelect.value;
    const requiredPairs = difficultyConfigs[difficulty].pairs;

    // Gets the themes that should have enough emojis
    const availableThemes = themeNames.filter((themeName) => {
      return emojiSets[themeName].emojis.length >= requiredPairs;
    });

    // Selects a random theme from the available ones
    const randomIndex = Math.floor(Math.random() * availableThemes.length);
    gameState.currentTheme = availableThemes[randomIndex];
  }

  // Updates the theme display
  function updateThemeDisplay() {
    const theme = emojiSets[gameState.currentTheme];
    themeIcon.textContent = theme.icon;
    themeText.textContent = theme.name;

    // Adds a title attribute for accessibility
    themeDisplay.setAttribute("title", `Current theme: ${theme.name}`);
  }

  // Resets the game state
  function resetGameState() {
    const difficulty = elements.difficultySelect.value;
    const config = difficultyConfigs[difficulty];

    gameState.totalPairs = config.pairs;
    gameState.gridColumns = config.columns;
    gameState.matchedPairs = 0;
    gameState.moves = 0;
    gameState.flippedCards = [];
    gameState.cards = [];
    gameState.gameStarted = false;
    gameState.gamePaused = false;
    gameState.canFlip = true;
    gameState.currentCardIndex = 0;

    // Resets the timer
    if (gameState.timerInterval) {
      clearInterval(gameState.timerInterval);
    }
    gameState.timer = 0;

    // Hides the victory message
    elements.victoryMessage.classList.add("hidden");

    // Updates the pair matches counter
    updateMatchesCounter();
  }

  // Creates cards based on the choosen difficulty
  function createCards() {
    const difficulty = elements.difficultySelect.value;
    const config = difficultyConfigs[difficulty];

    // Gets the emojis for the current theme
    const emojis = [...emojiSets[gameState.currentTheme].emojis];

    // Selects the required number of emojis and hopefully duplicates them
    const selectedEmojis = emojis.slice(0, config.pairs);
    const cardEmojis = [...selectedEmojis, ...selectedEmojis];

    // Shuffles the cards (IT'S TIME TO D-D-D-DUEL!)
    shuffleArray(cardEmojis);

    // Creates the card objects
    gameState.cards = cardEmojis.map((emoji, index) => ({
      id: index,
      emoji: emoji,
      isFlipped: false,
      isMatched: false,
      element: null,
      row: Math.floor(index / config.columns),
      col: index % config.columns,
    }));
  }

  // Renders the game board
  function renderBoard() {
    const difficulty = elements.difficultySelect.value;
    const config = difficultyConfigs[difficulty];

    // Clears the game board
    elements.gameBoard.innerHTML = "";
    elements.gameBoard.className = "game-board " + config.gridClass;

    // Creates and appends the card elements
    gameState.cards.forEach((card, index) => {
      const cardElement = createCardElement(card, index);
      card.element = cardElement;
      elements.gameBoard.appendChild(cardElement);
    });
  }

  // Creates a single card (element)
  function createCardElement(card, index) {
    const cardElement = document.createElement("div");
    cardElement.className = "card";
    cardElement.tabIndex = 0;
    cardElement.setAttribute("role", "gridcell");
    cardElement.setAttribute(
      "aria-label",
      `Memory card ${index + 1}, click to flip`
    );
    cardElement.dataset.id = card.id;
    cardElement.dataset.index = index;
    cardElement.dataset.row = card.row;
    cardElement.dataset.col = card.col;

    // Front of card (Front here refers to the state it is when the game is launched.)
    const front = document.createElement("div");
    front.className = "card-front";
    front.textContent = "?";

    // Back of card (Should have the emoji. Took a while to impliment so.. I dunno.)
    const back = document.createElement("div");
    back.className = "card-back";
    back.textContent = card.emoji;

    cardElement.appendChild(front);
    cardElement.appendChild(back);

    // Adds a click event
    cardElement.addEventListener("click", () => handleCardClick(card.id));

    // Adds keyboard support (Man.. This thing.. I feel like I bruteforced it. I've remade this game 4 times already due to getting stuck with implimenting this..)
    cardElement.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleCardClick(card.id);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        moveFocus("right");
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        moveFocus("left");
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        moveFocus("down");
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        moveFocus("up");
        // Added a way to go to the start and end to the game. Don't have thise buttons on my laptop, and are also not critical for game movement, therefore unmentioned in the controll info section.)
      } else if (e.key === "Home") {
        e.preventDefault();
        focusFirstCard();
      } else if (e.key === "End") {
        e.preventDefault();
        focusLastCard();
      }
    });

    // Tracks the focus for arrow key navigation
    cardElement.addEventListener("focus", () => {
      gameState.currentCardIndex = index;
    });

    return cardElement;
  }

  // Handles the card clicks
  function handleCardClick(cardId) {
    if (!gameState.canFlip || gameState.gamePaused) return;

    const card = gameState.cards.find((c) => c.id === cardId);

    // Keeps it from double flipping if already fliped or already matched (The cards I mean, not my fingers)
    if (!card || card.isFlipped || card.isMatched) return;

    // Should start the timer on first move (Thought about also doing this if hitting the "Hint" button, but.. If you wanna' cheat, I won't stop you.)
    if (!gameState.gameStarted) {
      startTimer();
      gameState.gameStarted = true;
    }

    // Flips the card
    flipCard(card);

    // Adds to the flipped cards
    gameState.flippedCards.push(card);

    // Checks if two cards are flipped
    if (gameState.flippedCards.length === 2) {
      gameState.moves++;
      updateUI();

      // Check for a pair match
      checkForMatch();
    }
  }

  // Flips a card
  function flipCard(card) {
    card.isFlipped = true;
    card.element.classList.add("flipped");
  }

  // Unflips a card
  function unflipCard(card) {
    card.isFlipped = false;
    card.element.classList.remove("flipped");
  }

  // Checks if flipped cards match
  function checkForMatch() {
    const [card1, card2] = gameState.flippedCards;

    gameState.canFlip = false;

    if (card1.emoji === card2.emoji) {
      // Cards matches
      setTimeout(() => {
        card1.isMatched = true;
        card2.isMatched = true;
        card1.element.classList.add("matched");
        card2.element.classList.add("matched");

        gameState.matchedPairs++;
        updateMatchesCounter();

        gameState.flippedCards = [];
        gameState.canFlip = true;

        // Checks for victory (WP!)
        if (gameState.matchedPairs === gameState.totalPairs) {
          endGame();
        }
      }, 500);
    } else {
      // Cards don't match :(
      setTimeout(() => {
        unflipCard(card1);
        unflipCard(card2);

        gameState.flippedCards = [];
        gameState.canFlip = true;
      }, 1000);
    }
  }

  // Starts the game timer. Think both me and Marte had some problems getting this to work. And I decided to use it in the score as well.. (Pog?)
  function startTimer() {
    if (gameState.timerInterval) {
      clearInterval(gameState.timerInterval);
    }

    gameState.timerInterval = setInterval(() => {
      if (!gameState.gamePaused) {
        gameState.timer++;
        updateTimerDisplay();
      }
    }, 1000);
  }

  // Updates the timer display
  function updateTimerDisplay() {
    const minutes = Math.floor(gameState.timer / 60);
    const seconds = gameState.timer % 60;
    elements.timerDisplay.textContent = `${minutes}:${seconds
      .toString()
      .padStart(2, "0")}`;
  }

  // Updates the UI correctly (This time)
  function updateUI() {
    elements.movesCounter.textContent = gameState.moves;
    updateTimerDisplay();
  }

  // Updates matches counter
  function updateMatchesCounter() {
    elements.matchesCounter.textContent = `${gameState.matchedPairs} / ${gameState.totalPairs}`;
  }

  // Ends the game (GG)
  function endGame() {
    clearInterval(gameState.timerInterval);

    // Calculates score (higher is better. The 300 base time score is a result of me asking Marte for a random number between 1-5 multiplied with the base score of a 100 which I choose arbitrarily.)
    const timeBonus = Math.max(0, 300 - gameState.timer); // 5 minute max (I'm not evil enough to push someone into the negatives.)
    const movesBonus = Math.max(0, 100 - gameState.moves);
    const difficultyMultiplier = {
      // Me being lazy and not wanting to deal with too large numbers, cuz that might mess with how the score page looks..
      easy: 1,
      medium: 1.5,
      hard: 2,
    }[elements.difficultySelect.value];

    const score = Math.round((timeBonus + movesBonus) * difficultyMultiplier);

    // Updates the victory message
    elements.finalMoves.textContent = gameState.moves;
    elements.finalTime.textContent = elements.timerDisplay.textContent;
    elements.finalScore.textContent = score;

    // Shows the victory message
    setTimeout(() => {
      elements.victoryMessage.classList.remove("hidden");
      elements.playAgainBtn.focus();
    }, 500);
  }

  // Shows the hint (Flip all cards briefly. Made something simmilar happen by mistake on a previous iteration of this game, and thought it was cool.. So I tried to do it properly here.)
  function showHint() {
    if (gameState.gamePaused || !gameState.canFlip) return;

    gameState.canFlip = false;

    // Flips all the unmatched cards
    const unmatchedCards = gameState.cards.filter(
      (card) => !card.isMatched && !card.isFlipped
    );

    unmatchedCards.forEach((card) => {
      card.element.classList.add("flipped");
    });

    // Flips them all back after delay
    setTimeout(() => {
      unmatchedCards.forEach((card) => {
        card.element.classList.remove("flipped");
      });
      gameState.canFlip = true;
    }, 2000);
  }

  // Toggles a pause state (Everyone needs a pee break from time to time)
  function togglePause() {
    gameState.gamePaused = !gameState.gamePaused;

    if (gameState.gamePaused) {
      elements.pauseBtn.innerHTML = '<span class="btn-icon">▶️</span> Resume';
      elements.pauseBtn.setAttribute("aria-label", "Resume the game timer");
    } else {
      elements.pauseBtn.innerHTML = '<span class="btn-icon">⏸️</span> Pause';
      elements.pauseBtn.setAttribute("aria-label", "Pause the game timer");
    }
  }

  // The functions of the arrow key navigations. (Took a while to figure this out, ngl.)
  function moveFocus(direction) {
    const currentIndex = gameState.currentCardIndex;
    const totalCards = gameState.cards.length;

    if (totalCards === 0) return;

    let newIndex = currentIndex;

    switch (direction) {
      case "right":
        newIndex = (currentIndex + 1) % totalCards;
        break;
      case "left":
        newIndex = (currentIndex - 1 + totalCards) % totalCards;
        break;
      case "down":
        // Moves down one row (and adds a gridColumns)
        newIndex = Math.min(
          currentIndex + gameState.gridColumns,
          totalCards - 1
        );
        break;
      case "up":
        // Move up one row (subtracts a gridColumns)
        newIndex = Math.max(currentIndex - gameState.gridColumns, 0);
        break;
    }

    // Focuses on the new card
    if (gameState.cards[newIndex] && gameState.cards[newIndex].element) {
      gameState.cards[newIndex].element.focus();
      gameState.currentCardIndex = newIndex;
    }
  }

  function focusFirstCard() {
    if (gameState.cards.length > 0 && gameState.cards[0].element) {
      gameState.cards[0].element.focus();
      gameState.currentCardIndex = 0;
    }
  }

  function focusLastCard() {
    const lastIndex = gameState.cards.length - 1;
    if (lastIndex >= 0 && gameState.cards[lastIndex].element) {
      gameState.cards[lastIndex].element.focus();
      gameState.currentCardIndex = lastIndex;
    }
  }

  // A function to shuffle the array
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // Event Listeners
  elements.newGameBtn.addEventListener("click", initGame);
  elements.playAgainBtn.addEventListener("click", initGame);
  elements.hintBtn.addEventListener("click", showHint);
  elements.pauseBtn.addEventListener("click", togglePause);
  elements.difficultySelect.addEventListener("change", initGame);

  // The global keyboard shortcuts (Again this was a pain to impliment, but now most of the things work atm so.. I'll perhaps fix up this messy implimentation later.. One day.)
  document.addEventListener("keydown", (e) => {
    // Stops interferance with the arrow keys navigation when focused on cards
    const isCardFocused = document.activeElement.classList.contains("card");

    if (!isCardFocused) {
      // The hint btn (when not focused on a card, no idea how to make it do that if you're focused on a card)
      if (e.key === "h" || e.key === "H") {
        e.preventDefault();
        showHint();
      }

      // Escape for new game (Seems to work correctly)
      if (e.key === "Escape") {
        e.preventDefault();
        initGame();
      }

      // Tried to make it so you could also hit "P" for pause, but doesn't seem to work unless no cards are focused.
      if (e.key === "p" || e.key === "P") {
        e.preventDefault();
        togglePause();
      }

      // Arrow keys to navigate to first card if not already on a card
      if (e.key.startsWith("Arrow") && gameState.cards.length > 0) {
        e.preventDefault();
        focusFirstCard();
      }

      // T for new theme (Random theme works, but also only if you're not focused on a cardrandom)
      if (e.key === "t" || e.key === "T") {
        e.preventDefault();
        selectRandomTheme();
        initGame();
      }
    }

    // The tab key should skip to next focusable element after last card
    if (e.key === "Tab" && document.activeElement.classList.contains("card")) {
      const lastCardIndex = gameState.cards.length - 1;
      if (
        document.activeElement.dataset.index == lastCardIndex &&
        !e.shiftKey
      ) {
        // If moving forwards from last card, lets default tab behavior happen again
      } else if (document.activeElement.dataset.index == 0 && e.shiftKey) {
        // If moving backwards from first card, lets default tab behavior happen again
      } else {
        // Uses arrow navigation instead of tab within the grid
        e.preventDefault();
        if (e.shiftKey) {
          moveFocus("left");
        } else {
          moveFocus("right");
        }
      }
    }
  });

  // Gets some modal elements, used for the score-info etc.
  const scoreInfoBtn = document.getElementById("score-info-btn");
  const scoreModal = document.getElementById("score-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  // Opens the score modal
  scoreInfoBtn.addEventListener("click", () => {
    scoreModal.classList.remove("hidden");
    modalCloseBtn.focus();
  });

  // Closes the score modal
  modalCloseBtn.addEventListener("click", () => {
    scoreModal.classList.add("hidden");
    scoreInfoBtn.focus();
  });

  // Closest the modal also with the "Esc" key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !scoreModal.classList.contains("hidden")) {
      scoreModal.classList.add("hidden");
      scoreInfoBtn.focus();
    }
  });

  // Closes the modal when clicking outside content. Was the main exit method before I added the modal above.
  scoreModal.addEventListener("click", (e) => {
    if (e.target === scoreModal) {
      scoreModal.classList.add("hidden");
      scoreInfoBtn.focus();
    }
  });

  // Handles if the logo fails loading
  function handleLogoError() {
    const logo = document.querySelector(".game-logo");
    if (logo) {
      logo.classList.add("error");
      console.log("Game logo failed to load, showing fallback title");
    }
  }

  // Checks if my logo is loaded successfully
  window.addEventListener("load", () => {
    const logo = document.querySelector(".game-logo");
    if (logo) {
      // Checks if the logo blows up (isn't loaded properly)
      if (!logo.complete || logo.naturalHeight === 0) {
        handleLogoError();
      }

      // Added an error event listener, used during testing, but I don't see why I should remove it. (Could come in handy.)
      logo.addEventListener("error", handleLogoError);
    }
  });

  // Finally initializes the game. ("Link, start!"")
  initGame();
});
