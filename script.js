const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
const messageText = document.getElementById("message");
const closeBtn = document.getElementById("close");

// 🎵 Música SOLO para el 23
const proposalMusic = new Audio("musica.mp3");
proposalMusic.loop = true;

// 📅 RANGO
const startDate = new Date(2025, 11, 22); // 22 dic 2025
const endDate = new Date(2025, 11, 31);   // 31 dic 2025

// 💌 MENSAJES
const messages = {
  "2025-12-22": "💖 Hoy empezó algo bonito entre nosotros...",
  "2025-12-23": "💖 Tengo algo muy importante que preguntarte...\n\n¿Quieres ser mi novia? 💍",
  "2025-12-24": "🎄 Esta Navidad pensé en ti más de lo normal",
  "2025-12-25": "🎁 Mi mejor regalo eres tú",
  "2025-12-26": "✨ Gracias por existir",
  "2025-12-27": "💞 Cada día me gustas más",
  "2025-12-28": "🌙 Buenas noches, siempre estás en mis pensamientos",
  "2025-12-29": "🔥 Contigo todo se siente diferente",
  "2025-12-30": "💫 Gracias por llegar a mi vida",
  "2025-12-31": "🎆 Cerrar el año contigo sería perfecto"
};

// 📅 Fecha segura (sin errores de zona horaria)
function formatDateLocal(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// 🔐 Guardar días abiertos
function markAsOpened(key) {
  localStorage.setItem(`opened-${key}`, "true");
}
function isOpened(key) {
  return localStorage.getItem(`opened-${key}`) === "true";
}

// 💕 Animación diaria
function romanticAnimation() {
  document.querySelectorAll(".heart").forEach(h => h.remove());
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 2 + Math.random() * 2 + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
  }
}

// 💍 Animación especial 23
function specialProposalAnimation() {
  document.querySelectorAll(".sparkle").forEach(s => s.remove());
  for (let i = 0; i < 40; i++) {
    const s = document.createElement("div");
    s.className = "sparkle";
    s.innerText = "💖";
    s.style.left = Math.random() * 100 + "vw";
    s.style.top = Math.random() * 100 + "vh";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 3000);
  }
}

// ⏳ Contador hasta las 21:00
function showCountdown() {
  const target = new Date(2025, 11, 23, 21, 0, 0);
  const now = new Date();
  const diff = target - now;

  if (diff <= 0) return;

  const h = Math.floor(diff / (1000 * 60 * 60));
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  showMessage(`⏳ Aún no es hora...\n\nFaltan ${h}h ${m}m ${s}s 💖`);
}

// 🔓 Abrir día
function openDay(date) {
  const now = new Date();
  const key = formatDateLocal(date);

  // ⏰ Bloqueo especial
  if (key === "2025-12-23") {
    const unlock = new Date(2025, 11, 23, 21, 0, 0);
    if (now < unlock) {
      showCountdown();
      return;
    }
  }

  // 📅 Solo el día correcto
  if (
    now.getFullYear() !== date.getFullYear() ||
    now.getMonth() !== date.getMonth() ||
    now.getDate() !== date.getDate()
  ) {
    showMessage("📅 Este mensaje solo se puede abrir el día correcto 💖");
    return;
  }

  markAsOpened(key);
  const el = document.querySelector(`.day[data-date="${key}"]`);
  if (el) el.classList.add("opened");

  romanticAnimation();

  if (key === "2025-12-23") {
    specialProposalAnimation();
    proposalMusic.play();
  }

  showMessage(messages[key]);
}

// 🗓️ Generar calendario
for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
  const div = document.createElement("div");
  div.className = "day";

  const copy = new Date(d);
  const key = formatDateLocal(copy);

  div.textContent = d.getDate() + "/12";
  div.dataset.date = key;

  if (isOpened(key)) div.classList.add("opened");

  div.onclick = () => openDay(copy);
  calendar.appendChild(div);
}

// 💬 Modal
function showMessage(text) {
  messageText.innerText = text;
  modal.classList.remove("hidden");
}
closeBtn.onclick = () => {
  modal.classList.add("hidden");
  stopMusic();
};

function stopMusic() {
  proposalMusic.pause();
  proposalMusic.currentTime = 0;
}
