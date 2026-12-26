// when user clicks View My Projects button, scroll to projects
document.querySelector(".hero button").addEventListener("click", function() {
  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
});

console.log("DevDeck loaded successfully");

// typing animation
const roles = ["Full Stack Developer", "Python Developer", "AI Agent Developer"];
let roleIndex = 0;
let charIndex = 0;

function typeText() {
  let currentRole = roles[roleIndex];
  document.getElementById("typing").textContent = currentRole.slice(0, charIndex);
  charIndex++;

  if (charIndex > currentRole.length) {
    charIndex = 0;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeText, 1200);
  } else {
    setTimeout(typeText, 90);
  }
}
typeText();

// admin login system
const ADMIN_PASSWORD = "Kaustubh@09"; // change this to your own password

const modal = document.getElementById("loginModal");
const addBox = document.getElementById("addProjectBox");

document.getElementById("adminBtn").onclick = () => modal.style.display = "flex";
document.getElementById("closeLogin").onclick = () => modal.style.display = "none";

document.getElementById("loginBtn").onclick = function() {
  let pass = document.getElementById("adminPassword").value;
  if (pass === ADMIN_PASSWORD) {
    modal.style.display = "none";
    addBox.style.display = "block";
    document.getElementById("adminBtn").textContent = "Admin Mode ON";
    alert("Login successful. Now you can add projects.");
  } else {
    document.getElementById("loginMsg").textContent = "Wrong password";
  }
};

document.getElementById("logoutBtn").onclick = function() {
  addBox.style.display = "none";
  document.getElementById("adminBtn").textContent = "Admin Login";
};

// add project and save in browser
document.getElementById("addProjectBtn").onclick = function() {
  let title = document.getElementById("pTitle").value;
  let desc = document.getElementById("pDesc").value;
  let tech = document.getElementById("pTech").value;
  let link = document.getElementById("pLink").value;

  if (!title || !desc) {
    alert("Please enter title and description");
    return;
  }

  let project = { title, desc, tech, link };
  let projects = JSON.parse(localStorage.getItem("devdeckProjects")) || [];
  projects.push(project);
  localStorage.setItem("devdeckProjects", JSON.stringify(projects));

  showProject(project);
  alert("Project added successfully");
};

function showProject(p) {
  let card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <span>${p.tech}</span>
    <br><br>
    <a href="${p.link}" target="_blank"><button>GitHub</button></a>
  `;
  document.querySelector(".project-container").appendChild(card);
}

// load saved projects on page refresh
let saved = JSON.parse(localStorage.getItem("devdeckProjects")) || [];
saved.forEach(showProject);

// contact form - opens gmail with message ready
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let name = document.getElementById("cName").value;
  let email = document.getElementById("cEmail").value;
  let msg = document.getElementById("cMsg").value;

  let subject = encodeURIComponent("Message from DevDeck - " + name);
  let body = encodeURIComponent(msg + "\n\nFrom: " + name + " (" + email + ")");

  window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=kaustubhbendre0@gmail.com&su=${subject}&body=${body}`, "_blank");
});