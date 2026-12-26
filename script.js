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

function showProject(p, index) {
  let card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <span>${p.tech}</span>
    <br><br>
    <a href="${p.link}" target="_blank"><button>GitHub</button></a>
    <button onclick="deleteProject(${index})" style="background:#ef4444;">Delete</button>
  `;
  document.querySelector(".project-container").appendChild(card);
}

function deleteProject(index) {
  let projects = JSON.parse(localStorage.getItem("devdeckProjects")) || [];
  projects.splice(index, 1);
  localStorage.setItem("devdeckProjects", JSON.stringify(projects));
  location.reload();
}

// load saved projects on page refresh
let saved = JSON.parse(localStorage.getItem("devdeckProjects")) || [];
saved.forEach((p, i) => showProject(p, i));

// contact form - direct send with formspree, no redirect
document.getElementById("contactForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  const form = e.target;
  const btn = document.getElementById("sendBtn");
  const msg = document.getElementById("formMsg");

  btn.textContent = "Sending...";
  btn.disabled = true;

  const response = await fetch(form.action, {
    method: "POST",
    body: new FormData(form),
    headers: { "Accept": "application/json" }
  });

  if (response.ok) {
    msg.textContent = "Message sent successfully. I will reply soon.";
    msg.style.color = "#38bdf8";
    form.reset();
  } else {
    msg.textContent = "Something went wrong. Please email me directly.";
    msg.style.color = "red";
  }

  btn.textContent = "Send Message";
  btn.disabled = false;
});