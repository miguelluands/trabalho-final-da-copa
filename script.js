// DARK MODE

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeBtn.innerHTML = "☀️";
  } else {
    themeBtn.innerHTML = "🌙";
  }
});


// CONTAGEM REGRESSIVA

const countdown = document.getElementById("countdown");

// Data exemplo da Copa
const worldCupDate = new Date("June 11, 2026 00:00:00").getTime();

function updateCountdown() {

  const now = new Date().getTime();

  const distance = worldCupDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) /
    (1000 * 60)
  );

  const seconds = Math.floor(
    (distance % (1000 * 60)) / 1000
  );

  countdown.innerHTML = `
    ${days}d ${hours}h ${minutes}m ${seconds}s
  `;

  if (distance < 0) {
    countdown.innerHTML = "A Copa começou!";
  }
}

setInterval(updateCountdown, 1000);