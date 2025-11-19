const particleContainer = document.getElementById("particleContainer");
const loveText = document.getElementById("loveText");
const chrono = document.getElementById("chrono");

// ----------------------------
// Générer les particules
// ----------------------------
const particles = [];
const particleCount = 200;

for (let i = 0; i < particleCount; i++) {
  const p = document.createElement("div");
  p.className = "particle";
  p.style.top = Math.random() * window.innerHeight + "px";
  p.style.left = Math.random() * window.innerWidth + "px";
  particleContainer.appendChild(p);
  particles.push(p);
}

// ----------------------------
// Faire les particules former un cœur après 2.5s
// ----------------------------
setTimeout(() => {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const scale = 15; // taille du cœur
  particles.forEach((p, i) => {
    const t = i / particleCount * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2*Math.cos(3*t) - Math.cos(4*t));
    p.style.transition = "all 2s ease";
    p.style.left = (centerX + x*scale) + "px";
    p.style.top = (centerY + y*scale) + "px";
  });

  // Afficher le texte après le mouvement
  setTimeout(() => { loveText.style.opacity = 1; }, 2000);
}, 2500);

// ----------------------------
// Chronomètre depuis le début de votre couple
// ----------------------------
const startDate = new Date("2023-06-01T00:00:00"); // mettre la date exacte
function updateChrono() {
  const now = new Date();
  const diff = now - startDate;
  const days = Math.floor(diff / (1000*60*60*24));
  const hours = Math.floor((diff / (1000*60*60)) % 24);
  const minutes = Math.floor((diff / (1000*60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  chrono.textContent = `Depuis ${days} jours, ${hours}h ${minutes}m ${seconds}s ❤️`;
}
setInterval(updateChrono, 1000);
updateChrono();
