// Cấu hình Firebase Realtime Database của bạn
// (Đã điền sẵn theo ảnh dự án xmas-phong-ke-toan của bạn — bạn có thể kiểm tra lại ký tự apiKey nếu cần)
window.NOEL_FIREBASE_CONFIG = {
apiKey: "AIzaSyAotRRzQ2BDmldlrst5HnZ5U_7OiQAUMIY",
  authDomain: "xmas-phong-ke-toan.firebaseapp.com",
  databaseURL: "https://xmas-phong-ke-toan-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "xmas-phong-ke-toan",
  storageBucket: "xmas-phong-ke-toan.firebasestorage.app",
  messagingSenderId: "937575787597",
  appId: "1:937575787597:web:fde9bec8ab273bcb3f4004",
  measurementId: "G-S99PL65JY1"
};

function isFirebaseConfigured() {
  const cfg = window.NOEL_FIREBASE_CONFIG || {};
  return cfg.apiKey && !cfg.apiKey.includes("YOUR_") && cfg.databaseURL && !cfg.databaseURL.includes("YOUR_");
}

function escapeHtml(str) {
  return String(str || "").replace(/[&<>"']/g, s => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  }[s]));
}

function uid(prefix = "m") {
  return prefix + "_" + Math.random().toString(36).slice(2, 9);
}

function randomRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function renderAvatar(member, sizeClass) {
  const initial = (member?.name || "?").trim().charAt(0).toUpperCase();
  if (member && member.avatar) {
    return `<img class="${sizeClass}" src="${escapeHtml(member.avatar)}" alt="${escapeHtml(member.name)}" onerror="this.outerHTML='<div class=${sizeClass}>${escapeHtml(initial)}</div>'" />`;
  }
  return `<div class="${sizeClass}">${escapeHtml(initial)}</div>`;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Hoán vị không điểm cố định (derangement): không ai nhận quà của chính mình
function generateDerangement(ids) {
  const n = ids.length;
  if (n < 2) return {};
  let receivers = [...ids];
  let valid = false;
  for (let attempt = 0; attempt < 300; attempt++) {
    receivers = shuffle(receivers);
    valid = ids.every((id, idx) => id !== receivers[idx]);
    if (valid) break;
  }
  if (!valid) {
    receivers = ids.map((_, idx) => ids[(idx + 1) % n]);
  }
  const map = {};
  ids.forEach((id, idx) => { map[id] = receivers[idx]; });
  return map;
}

// Nhạc Noel bằng Web Audio API
let musicPlaying = false;
let audioCtx = null;
let musicTimer = null;
const melody = [
  [659, 0.25], [659, 0.25], [659, 0.5],
  [659, 0.25], [659, 0.25], [659, 0.5],
  [659, 0.25], [784, 0.25], [523, 0.35], [587, 0.15], [659, 0.8],
  [698, 0.25], [698, 0.25], [698, 0.35], [698, 0.15],
  [698, 0.25], [659, 0.25], [659, 0.25], [659, 0.125], [659, 0.125],
  [659, 0.25], [587, 0.25], [587, 0.25], [659, 0.25], [587, 0.5], [784, 0.5]
];
let noteIdx = 0;

function playNextNote() {
  if (!musicPlaying) return;
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const [freq, dur] = melody[noteIdx];
  noteIdx = (noteIdx + 1) % melody.length;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.09, audioCtx.currentTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + dur + 0.02);

  musicTimer = setTimeout(playNextNote, dur * 1000 * 1.12);
}

function toggleMusic(btnId = "btn-music") {
  const btn = document.getElementById(btnId);
  musicPlaying = !musicPlaying;
  if (musicPlaying) {
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    if (btn) btn.textContent = "🔇 Tắt nhạc Noel";
    playNextNote();
  } else {
    clearTimeout(musicTimer);
    if (btn) btn.textContent = "🎵 Bật nhạc Noel";
  }
}

function startSnow(canvasId = "snow-canvas") {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const flakes = Array.from({ length: 85 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1,
    d: Math.random() * 0.9 + 0.4,
    s: Math.random() * 0.6 - 0.3
  }));

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,0.82)";
    ctx.beginPath();
    for (const f of flakes) {
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    }
    ctx.fill();
    for (const f of flakes) {
      f.y += f.d;
      f.x += f.s + Math.sin(f.y * 0.01) * 0.35;
      if (f.y > canvas.height + 5) f.y = -5;
      if (f.x > canvas.width + 5) f.x = -5;
      if (f.x < -5) f.x = canvas.width + 5;
    }
    requestAnimationFrame(frame);
  }
  frame();
}
