// PERSONALIZE THIS SECTION
const PERSONAL = {
  name: "Caroline ",
  letter: "If I could give you one thing in this world, it would be the ability to see yourself through my eyes. Then you would understand how special you are to me, how your smile can soften the hardest day, and how grateful I am that our paths crossed."
};

document.getElementById("herName").textContent = PERSONAL.name;
document.getElementById("letterText").textContent = PERSONAL.letter;

const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "Pause our song";
      musicToggle.setAttribute("aria-label", "Pause background music");
    } catch (error) {
      musicLabel.textContent = "Add your MP3 first";
    }
  } else {
    music.pause();
    musicLabel.textContent = "Play our song";
    musicToggle.setAttribute("aria-label", "Play background music");
  }
});

document.getElementById("beginBtn").addEventListener("click", () => {
  document.getElementById("letter").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("surpriseBtn").addEventListener("click", () => {
  document.getElementById("surpriseMessage").classList.add("show");
  createPetals(18);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

function createPetals(amount = 8) {
  const holder = document.querySelector(".petals");
  for (let i = 0; i < amount; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = Math.random() > 0.5 ? "✿" : "♥";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = (10 + Math.random() * 15) + "px";
    petal.style.animationDuration = (7 + Math.random() * 8) + "s";
    petal.style.animationDelay = (Math.random() * 2) + "s";
    holder.appendChild(petal);
    setTimeout(() => petal.remove(), 17000);
  }
}
createPetals(16);
setInterval(() => createPetals(5), 7000);
