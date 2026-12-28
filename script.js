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