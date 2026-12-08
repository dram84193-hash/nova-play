
let balance = 1000;
let crashRunning = false;

function updateBalance() {
  document.getElementById("balance").textContent = balance;
  document.getElementById("wallet-balance").textContent = balance;
  document.getElementById("profile-balance").textContent = balance;
}

function toggleMenu() {
  document.getElementById("menu").classList.toggle("active");
}

// CRASH DEMO - NO BETTING OR MONEY
function playCrash() {
  if (crashRunning) return;

  crashRunning = true;

  const result = document.getElementById("crash-result");
  result.textContent = "🚀 Starting...";

  let multiplier = 1.00;

  const game = setInterval(() => {
    multiplier += 0.15;

    result.textContent =
      "🚀 " + multiplier.toFixed(2) + "x";

    if (multiplier >= 3.00) {
      clearInterval(game);
      result.textContent =
        "✨ Demo finished at " + multiplier.toFixed(2) + "x";
      crashRunning = false;
    }
  }, 400);
}

// DICE DEMO - RANDOM NUMBER ONLY
function playDice() {
  const result = document.getElementById("dice-result");

  result.textContent = "🎲 Rolling...";

  setTimeout(() => {
    const number = Math.floor(Math.random() * 6) + 1;

    result.textContent =
      "🎲 You rolled: " + number;
  }, 700);
}

updateBalance();

