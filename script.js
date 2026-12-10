// ===== EDIT YOUR DATA HERE =====
const techSkills = [
  ["HTML5","devicon-html5-plain colored"], ["CSS3","devicon-css3-plain colored"],
  ["JavaScript","devicon-javascript-plain colored"], ["React","devicon-react-original colored"],
  // ["Redux","devicon-redux-original colored"], 
  ["Tailwind CSS","devicon-tailwindcss-original colored"],
  ["Node.js","devicon-nodejs-plain colored"], //["Express","devicon-express-original"],
  ["MongoDB","devicon-mongodb-plain colored"], ["SQL","devicon-mysql-plain colored"]
];
const tools = [
  ["Git","devicon-git-plain colored"], ["GitHub","devicon-github-original"],
  ["Postman","devicon-postman-plain colored"], ["VS Code","devicon-vscode-plain colored"],
  ["Netlify","devicon-netlify-plain colored"], ["Render","devicon-nodejs-plain"]
];
// First 3 show by default, the rest appear on "View more projects"
const projects = [
  { title:"Smart Vision Aid", desc:"Smart Vision Aid for the Physically abled Blind individuals.For communicating with their environment using voice assistant", stack:["React","Redux Toolkit","Node.js","Express","MongoDB"], drivelink:"https://drive.google.com/drive/folders/19CvVOGHKSBcB9WAm4UNC57uBIiV5WFqR?usp=drive_link", live:"https://drive.google.com/drive/folders/19CvVOGHKSBcB9WAm4UNC57uBIiV5WFqR?usp=drive_link", img:"https://res.cloudinary.com/hsbbrk3a/image/upload/f_auto/q_auto/A_Fly_on_the_Wall_of_Your_Own_Life_-_Yanko_Design.jpg" },
  { title:"FoodMunch", desc:"Very Basic Food ordering App with Frontend Technologies HTML & CSS.", stack:["HTML","Tailwind CSS","CSS"], github:"https://github.com/Bhanusubramanyam/foodmunchbs", live:"foodmunchofbs.ccbp.tech", img:"https://res.cloudinary.com/hsbbrk3a/image/upload/f_auto/q_auto/Screenshot_2026-12-10_001612.png" },
  { title:"Rainbow Juniors", desc:"Rainbow Juniors is a front end application of an online learning portal made for 1-5 elementary schooling kids, with lots of interactive elements.", stack:["HTML","CSS","Tailwind css"], github:"https://github.com/Bhanusubramanyam/Tagged-Dangerous", live:"https://tagged-dangerous.vercel.app/", img:"https://res.cloudinary.com/hsbbrk3a/image/upload/f_auto/q_auto/Screenshot_2026-12-01_110242.png" },
  //{ title:"WeatherNow", desc:"Weather app that shows current conditions and a 5-day forecast for any city.", stack:["React","REST API","CSS"], github:"https://github.com/asha-rao/weathernow", live:"https://weathernow.netlify.app", img:"https://placehold.co/600x340?text=WeatherNow" }
];
// ===== END OF DATA =====

const skillCard = ([name, icon]) => `<div class="card"><i class="${icon}"></i>${name}</div>`;
document.getElementById("techSkills").innerHTML = techSkills.map(skillCard).join("");
document.getElementById("tools").innerHTML = tools.map(skillCard).join("");

document.getElementById("projectGrid").innerHTML = projects.map((p, i) => `
  <div class="card project ${i > 2 ? "hidden" : ""}">
    <img src="${p.img}" alt="${p.title} cover">
    <div class="project-body">
      <h4>${p.title}</h4><p>${p.desc}</p>
      <div class="tags">${p.stack.map(s => `<span>${s}</span>`).join("")}</div>
      <a href="${p.github}" target="_blank" class="btn btn-outline">GitHub</a>
      <a href="${p.live}" target="_blank" class="btn btn-primary">Live Demo</a>
    </div>
  </div>`).join("");

const moreBtn = document.getElementById("moreBtn");
if (projects.length <= 3) moreBtn.style.display = "none";
moreBtn.onclick = () => {
  const hidden = document.querySelectorAll(".project.hidden");
  const showing = hidden.length === 0;
  document.querySelectorAll(".project").forEach((el, i) => { if (i > 2) el.classList.toggle("hidden", showing); });
  moreBtn.textContent = showing ? "View more projects" : "Show fewer projects";
};

// Mobile menu
const navLinks = document.getElementById("navLinks");
document.getElementById("menuBtn").onclick = () => navLinks.classList.toggle("open");
navLinks.querySelectorAll("a").forEach(a => a.onclick = () => navLinks.classList.remove("open"));
