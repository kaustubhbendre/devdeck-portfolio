// typing animation
const typingText = document.getElementById("typing");
const fullText = "Full Stack Developer";
let letterIndex = 0;

function typeOnce() {
  if (letterIndex < fullText.length) {
    typingText.textContent += fullText[letterIndex++];
    setTimeout(typeOnce, 90);
  }
}
typeOnce();

// show animation on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
});

document.querySelectorAll(".card").forEach((card) => observer.observe(card));
observer.observe(document.querySelector(".skills"));

// contact form
const form = document.getElementById("contact-form");
const msg = document.getElementById("form-msg");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  fetch(form.action, {
    method: "POST",
    body: new FormData(form),
    headers: { Accept: "application/json" }
  }).then(() => {
    msg.innerText = "Message sent successfully";
    msg.style.color = "#a855f7";
    form.reset();
  });
});

// mouse glow
const glow = document.querySelector(".mouse-glow");

document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

// dark / light mode
const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeBtn.textContent = document.body.classList.contains("light") ? "☾" : "☀";
  themeBtn.style.fontSize = "20px";
});

// background wavy lines
const canvas = document.getElementById("lines");
const ctx = canvas.getContext("2d");
let move = 0;

function drawLines() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = document.body.classList.contains("light")
    ? "rgba(0, 0, 0, 0.14)"
    : "rgba(160, 160, 255, 0.16)";

  for (let y = 0; y < canvas.height; y += 28) {
    ctx.beginPath();
    for (let x = 0; x <= canvas.width; x += 10) {
      const wave = Math.sin(x * 0.01 + y * 0.02 + move) * 18;
      x == 0 ? ctx.moveTo(x, y + wave) : ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }

  move += 0.01;
  requestAnimationFrame(drawLines);
}
drawLines();