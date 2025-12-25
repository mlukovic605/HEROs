const cardNames = [
  "Burstinatrix",
  "Clayman",
  "Sparkman",
  "Bubbleman",
  "Wildheart",
  "Bladedge",
  "Necroshade",
  "Prisma",
  "Ocean",
  "Woodsman",
  "Voltic",
  "Heat",
  "Lady Heat",
  "Stratos",
  "Shadow Mist",
  "Liquid Soldier",
  "Solid Soldier",
  "Honest Neos",
  "Spirit of Neos",
  "Blazeman",
  "Ice Edge",
  "Oceanic",
  "Phoenix Enforcer",
  "Flame Wingman",
  "Thunder Giant",
  "Rampart Blaster",
  "Tempest",
  "Mudballman",
  "Mariner",
  "Wildedge",
  "Shining Flare Wingman",
  "Steam Healer",
  "Electrum",
  "Darkbright",
  "Plasma Vice",
  "Inferno Wing",
  "Wild Wingman",
  "Necroid Shaman",
  "Gaia",
  "Absolute Zero",
  "The Shining",
  "Nova Master",
  "Escuridao",
  "Great Tornado",
  "Core",
  "Sunrise",
  "Brave Neos",
  "Cosmo Neos",
  "Nebula Neos",
  "Divine Neos",
  "Magma Neos",
  "Storm Neos",
  "Aqua Neos",
  "Flare Neos",
  "Dark Neos",
  "Glow Neos",
  "Air Neos",
  "Grand Neos",
  "Marine Neos",
  "Shining Neos Wingman",
  "Polymerization",
  "Miracle Fusion",
  "Parallel World Fusion",
  "O Oversoul",
  "E Emergency Call",
  "A Hero Lives",
  "Hero Signal",
  "Skyscraper",
  "Skyscraper 2 Hero City",
  "Hero Flash",
  "H Heated Heart",
  "R Righteous Justice",
  "Favorite Hero",
  "EN Shuffle",
  "Instant Contact",
  "Neos Fusion",
  "Wrath of Neos",
  "Fake Hero",
  "Hero Barrier",
  "Hero Blast",
  "Dark Law",
  "Acid",
  "Anki",
  "Dian",
  "Goka",
  "Koga",
  "Vapor",
  "Divine Wind",
  "Blast",
  "Chaos",
];

const gallery = document.getElementById("gallery");
const overlay = document.getElementById("overlay");
const overlayImg = document.getElementById("overlayImg");
const searchInput = document.getElementById("searchInput");

let scale = 1;
let posX = 0;
let posY = 0;
let isDragging = false;
let startX, startY;

function render(filter = "") {
  gallery.innerHTML = "";

  cardNames
    .filter((n) => n.toLowerCase().includes(filter.toLowerCase()))
    .forEach((name) => {
      const card = document.createElement("div");
      card.className = "card";

      const img = document.createElement("img");
      img.src = `images/${name}.jpg`;

      img.onclick = () => {
        scale = 1;
        posX = 0;
        posY = 0;
        overlayImg.src = img.src;
        updateTransform();
        overlay.style.display = "flex";
      };

      card.appendChild(img);
      gallery.appendChild(card);
    });
}

function updateTransform() {
  overlayImg.style.transform = `translate(${posX}px, ${posY}px) scale(${scale})`;
}

// ZOOM
overlayImg.onwheel = (e) => {
  e.preventDefault();
  scale += e.deltaY * -0.001;
  scale = Math.min(Math.max(scale, 0.5), 5);
  updateTransform();
};

// DRAG TO MOVE
overlayImg.onmousedown = (e) => {
  isDragging = true;
  startX = e.clientX - posX;
  startY = e.clientY - posY;
  overlayImg.style.cursor = "grabbing";
};

window.onmouseup = () => {
  isDragging = false;
  overlayImg.style.cursor = "grab";
};

window.onmousemove = (e) => {
  if (!isDragging) return;
  posX = e.clientX - startX;
  posY = e.clientY - startY;
  updateTransform();
};

// CLOSE
overlay.onclick = () => (overlay.style.display = "none");
overlay.oncontextmenu = (e) => {
  e.preventDefault();
  overlay.style.display = "none";
};
overlayImg.onclick = (e) => e.stopPropagation();

// SEARCH
searchInput.oninput = (e) => render(e.target.value);

// INIT
render();
