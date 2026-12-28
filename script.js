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