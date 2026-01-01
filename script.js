// ===== 10 → 0 COUNTDOWN =====
const counterEl = document.getElementById("bigCounter");
const counterText = document.getElementById("counterText");
const videoCard = document.getElementById("videoCard");

let count = 10;

const countdown = setInterval(() => {
  counterEl.textContent = count;

  counterEl.style.animation = "none";
  counterEl.offsetHeight;
  counterEl.style.animation = "pop .6s ease";

  if (count === 0) {
    clearInterval(countdown);
    counterEl.textContent = "🎉";
    counterText.textContent = "Happy New Year ❤️";

    setTimeout(() => {
      videoCard.classList.remove("hidden");
      videoCard.scrollIntoView({ behavior: "smooth" });
    }, 800);
  }

  count--;
}, 1000);

// ===== SPARKLES BACKGROUND =====
const canvas = document.getElementById("sparkles");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

const stars = Array.from({ length: 90 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 1.8 + 0.8,
  v: Math.random() * 0.6 + 0.2,
  a: Math.random() * 0.7 + 0.3,
}));

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars) {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${s.a})`;
    ctx.fill();

    s.y += s.v;
    if (s.y > canvas.height) {
      s.y = -10;
      s.x = Math.random() * canvas.width;
    }
  }
  requestAnimationFrame(animate);
}
animate();
