// ----------------------------
// Créer un cœur normal
// ----------------------------
function createHeart() {
  const h = document.createElement("div"); // créer div
  h.className = "heart"; // classe heart
  h.innerHTML = "💖"; // emoji cœur
  h.style.left = Math.random() * 100 + "vw"; // position horizontale aléatoire
  h.style.animationDuration = (Math.random() * 1.2 + 1.5) + "s"; // durée aléatoire
  h.style.fontSize = (Math.random() * 1 + 2) + "rem"; // taille aléatoire
  document.body.appendChild(h); // ajouter au body
  setTimeout(() => h.remove(), 3500); // supprimer après 3.5s
}

// ----------------------------
// Créer un cœur brisé
// ----------------------------
function createHeartBroken() {
  const h = document.createElement("div"); // créer div
  h.className = "heart"; // classe heart
  h.innerHTML = "💔"; // emoji cœur brisé
  h.style.left = Math.random() * 100 + "vw"; // position horizontale aléatoire
  h.style.animationDuration = "2.5s"; // durée fixe
  h.style.fontSize = (Math.random() * 1 + 2) + "rem"; // taille aléatoire
  document.body.appendChild(h); // ajouter au body
  setTimeout(() => h.remove(), 3500); // supprimer après 3.5s
}

// ----------------------------
// Cœurs initiaux sur la page d'accueil
// ----------------------------
let initialHearts = setInterval(createHeart, 200); // créer un cœur toutes les 200ms

// Variables pour intervalles dynamiques
let heartsInterval = null;
let brokenHeartsInterval = null;

// ----------------------------
// Récupérer le cadeau et compteur clics
// ----------------------------
const giftBox = document.getElementById("giftBox"); // cadeau
let giftClickCount = 0; // compteur de clics sur le cadeau

// ----------------------------
// Fonction pour placer le cadeau aléatoirement sans recouvrir le texte
// ----------------------------
function placeGiftBox() {
  const texte = document.getElementById("merciMessage"); // texte fixe
  const texteRect = texte.getBoundingClientRect(); // récupérer position et taille
  const windowWidth = window.innerWidth; // largeur fenêtre
  const windowHeight = window.innerHeight; // hauteur fenêtre
  const giftWidth = giftBox.offsetWidth; // largeur cadeau
  const giftHeight = giftBox.offsetHeight; // hauteur cadeau

  let top, left;
  let tries = 0; // compteur d'essais pour éviter boucle infinie
  const maxTries = 50; // max 50 essais

  do {
    top = Math.random() * (windowHeight - giftHeight); // top aléatoire
    left = Math.random() * (windowWidth - giftWidth); // left aléatoire
    tries++;
  } while (
    tries < maxTries &&
    top < texteRect.bottom + 10 &&
    top + giftHeight > texteRect.top
  );

  giftBox.style.position = "absolute"; // position absolue
  giftBox.style.top = top + "px"; // appliquer top
  giftBox.style.left = left + "px"; // appliquer left
}

// ----------------------------
// Clic sur la page d'accueil
// ----------------------------
document.getElementById("startText").onclick = () => {
  const music = document.getElementById("musicOui"); // musique OUI

  setTimeout(() => {
    clearInterval(initialHearts); // arrêter cœurs initiaux
    document.getElementById("startText").style.display = "none"; // cacher accueil
    document.getElementById("questionContainer").style.display = "flex"; // montrer question

    document.body.style.cursor = "default"; // curseur normal
    document.getElementById("volumeControl").style.display = "block"; // afficher slider volume

    music.volume = 0.1;
    music.play(); // musique démarre

    setInterval(createHeart, 150); // cœurs continuent pendant la question
  }, 5000);
};

// ----------------------------
// Slider volume
// ----------------------------
document.getElementById("volumeSlider").oninput = (e) => {
  document.getElementById("musicOui").volume = e.target.value; // musique OUI
  document.getElementById("musicNon").volume = e.target.value; // musique NON
};

// ----------------------------
// Bouton envoyer
// ----------------------------
document.getElementById("submitAnswer").onclick = () => {
  const rep = document.querySelector("input[name='reponse']:checked");
  if (!rep) return;

  document.getElementById("questionContainer").style.display = "none";

  const musicOui = document.getElementById("musicOui");
  const musicNon = document.getElementById("musicNon");

  // Arrêter tout intervalle de cœurs en cours
  if (heartsInterval) clearInterval(heartsInterval);
  if (brokenHeartsInterval) clearInterval(brokenHeartsInterval);

  if (rep.value === "oui") {
    musicNon.pause();
    musicOui.play();
    document.getElementById("merciMessage").style.display = "flex";
    giftBox.style.display = "block";
    placeGiftBox();
    heartsInterval = setInterval(createHeart, 100);
  } else {
    musicOui.pause();
    musicNon.currentTime = 0;
    musicNon.play();
    document.getElementById("nonMessage").style.display = "flex";
    document.getElementById("retryButton").style.display = "block";
    brokenHeartsInterval = setInterval(createHeartBroken, 120);
  }
};

// ----------------------------
// Bouton Réessayer
// ----------------------------
document.getElementById("retryButton").onclick = () => {
  if (brokenHeartsInterval) {
    clearInterval(brokenHeartsInterval);
    brokenHeartsInterval = null;
  }

  document.getElementById("nonMessage").style.display = "none";
  document.getElementById("retryButton").style.display = "none";
  document.getElementById("questionContainer").style.display = "flex";
};

// ----------------------------
// Déplacer le cadeau à chaque clic et gérer le 3ᵉ clic
// ----------------------------
giftBox.addEventListener("click", () => {
  giftClickCount++;

  if (giftClickCount < 3) {
    placeGiftBox();
  } else {
    window.location.href = "cadenas.html"; // redirection vers la page du cadenas
  }
});
