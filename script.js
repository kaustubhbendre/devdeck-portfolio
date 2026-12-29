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

let sunIcon = [STRIPPED 262 bytes];

let moonIcon = [STRIPPED 169 bytes];

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeBtn.innerHTML = moonIcon;
  } else {
    themeBtn.innerHTML = sunIcon;
  }
});