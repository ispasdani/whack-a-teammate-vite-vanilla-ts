document.addEventListener("DOMContentLoaded", () => {
  const menu = document.getElementById("menu") as HTMLDivElement;
  const game = document.getElementById("game") as HTMLDivElement;
  const startButton = document.getElementById(
    "startButton"
  ) as HTMLButtonElement;
  const playerNameInput = document.getElementById(
    "playerName"
  ) as HTMLInputElement;
  const moleImageSelect = document.getElementById(
    "moleImage"
  ) as HTMLSelectElement;
  const scoreDisplay = document.getElementById("score") as HTMLHeadingElement;
  const playerDisplay = document.getElementById("player") as HTMLHeadingElement;
  const timerDisplay = document.getElementById("timer") as HTMLHeadingElement;
  const grid = document.getElementById("grid") as HTMLDivElement;

  let score = 0;
  let gameActive = false;
  let moleInterval: number | undefined;
  let timerInterval: number | undefined;
  let playerName = "";
  let selectedImage = moleImageSelect.value;
  let timeLeft = 30;

  // Create 9 holes
  for (let i = 0; i < 9; i++) {
    const hole = document.createElement("div");
    hole.classList.add("hole");
    const mole = document.createElement("div");
    mole.classList.add("mole");
    hole.appendChild(mole);
    grid.appendChild(hole);
  }

  const holes = document.querySelectorAll(
    ".hole"
  ) as NodeListOf<HTMLDivElement>;
  const moles = document.querySelectorAll(
    ".mole"
  ) as NodeListOf<HTMLDivElement>;

  function startGame() {
    if (!playerNameInput.value.trim()) {
      alert("Please enter your name!");
      return;
    }
    playerName = playerNameInput.value.trim();
    playerDisplay.textContent = `Player: ${playerName}`;
    selectedImage = moleImageSelect.value;
    moles.forEach((mole) => {
      mole.style.backgroundImage = `url('/assets/${selectedImage}')`;
      mole.style.backgroundColor = "#8B4513";
    });
    // Verify image load
    const img = new Image();
    img.src = `/assets/${selectedImage}`;
    img.onerror = () => {
      alert("Failed to load mole image. Using default background.");
    };
    score = 0;
    timeLeft = 30;
    scoreDisplay.textContent = `Score: ${score}`;
    timerDisplay.textContent = `Time: ${timeLeft}s`;
    menu.classList.add("hidden");
    game.classList.remove("hidden");
    gameActive = true;
    spawnMole();
    startTimer();
  }

  function startTimer() {
    timerInterval = setInterval(() => {
      timeLeft--;
      timerDisplay.textContent = `Time: ${timeLeft}s`;
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        gameActive = false;
        clearTimeout(moleInterval);
        moles.forEach((mole) => mole.classList.remove("active"));
        alert(`Game Over, ${playerName}! Your final score is ${score}.`);
        returnToMenu();
      }
    }, 1000);
  }

  function spawnMole() {
    if (!gameActive) return;
    moles.forEach((mole) => mole.classList.remove("active"));
    const randomHole = Math.floor(Math.random() * holes.length);
    moles[randomHole].classList.add("active");
    setTimeout(() => {
      moles[randomHole].classList.remove("active");
      if (gameActive) {
        moleInterval = setTimeout(spawnMole, 200);
      }
    }, 1000);
  }

  function hitMole(event: Event) {
    const mole = event.target as HTMLDivElement;
    if (mole.classList.contains("mole") && mole.classList.contains("active")) {
      mole.classList.remove("active");
      score++;
      scoreDisplay.textContent = `Score: ${score}`;
      clearTimeout(moleInterval);
      if (gameActive) {
        moleInterval = setTimeout(spawnMole, 100);
      }
    }
  }

  function returnToMenu() {
    gameActive = false;
    clearTimeout(moleInterval);
    clearInterval(timerInterval);
    moles.forEach((mole) => mole.classList.remove("active"));
    game.classList.add("hidden");
    menu.classList.remove("hidden");
    playerNameInput.value = "";
    timeLeft = 30;
    timerDisplay.textContent = `Time: ${timeLeft}s`;
  }

  startButton.addEventListener("click", startGame);
  moles.forEach((mole) => mole.addEventListener("click", hitMole));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && gameActive) {
      returnToMenu();
    }
  });
});
