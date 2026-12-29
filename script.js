// for typing words in hero
let words = ["Full Stack Developer", "Python Developer", "Web Developer"];
let a = 0;
let b = 0;

function typing() {
  let word = words[a];
  document.getElementById("typing").textContent = word.slice(0, b);
  b++;

  if (b > word.length) {
    b = 0;
    a++;
    if (a == words.length) a = 0;
    setTimeout(typing, 1200);
  } else {
    setTimeout(typing, 90);
  }
}

typing();

// animation when scrolling
let cards = document.querySelectorAll(".card");

let observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

cards.forEach(function (card) {
  observer.observe(card);
});

// skills animation on scroll
let skillsSection = document.querySelector(".skills");

let skillObserver = new IntersectionObserver(function (entries) {
  if (entries[0].isIntersecting) {
    skillsSection.classList.add("show");
  }
});

skillObserver.observe(skillsSection);

// contact form message
let form = document.getElementById("contact-form");
let msg = document.getElementById("form-msg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  fetch(form.action, {

    method: "POST",
    body: new FormData(form),
    headers: {
      Accept: "application/json"
    }

  }).then(function () {
    msg.innerText = "Message sent successfully";
    msg.style.color = "#a855f7";
    form.reset();
  });
});

// mouse glow 
let glow = document.querySelector(".mouse-glow");

document.addEventListener("mousemove", function (e) {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

// dark light mode
let themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light");
});

// background wavy lines
let canvas = document.getElementById("lines");
let ctx = canvas.getContext("2d");
let move = 0;

function drawLines() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (document.body.classList.contains("light")) {
    ctx.strokeStyle = "rgba(0, 0, 0, 0.14)";
  } else {
    ctx.strokeStyle = "rgba(160, 160, 255, 0.16)";
  }

  for (let y = 0; y < canvas.height; y += 28) {
    ctx.beginPath();
    for (let x = 0; x <= canvas.width; x += 10) {
      let wave = Math.sin(x * 0.01 + y * 0.02 + move) * 18;
      if (x == 0) {
        ctx.moveTo(x, y + wave);
      } else {
        ctx.lineTo(x, y + wave);
      }
    }
    ctx.stroke();
  }

  move += 0.01;
  requestAnimationFrame(drawLines);
}

drawLines();

// hero name moves down on scroll
const heroName = document.querySelector(".hero h1");

window.addEventListener("scroll", function () {
  const y = window.scrollY;
  if (y < 600) {
    heroName.style.transform = "translateY(" + y * 0.35 + "px)";
    heroName.style.opacity = 1 - y / 700;
  }
});