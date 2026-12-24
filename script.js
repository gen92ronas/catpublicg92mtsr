/* ============================================================================
   GENERASI 92 RONAS
   VERSION 2.0.0
   MAIN JAVASCRIPT (FIXED DOWNLOADER + EDGE SCROLL + PRESS FX + GAME CENTER + AUTH/CHAT)
   Developer: M. Nizar Ali
============================================================================ */

"use strict";

/* ============================================================================
   1. APP CONFIGURATION & CONSTANTS
============================================================================ */

const APP_CONFIG = Object.freeze({
  name: "GENERASI 92 RONAS",
  version: "2.0.0",
  developer: "M. Nizar Ali",
  whatsapp: "62895337727870",
  releaseDate: "25 Desember 2026",
  address: "Mojokerto - Kemlagi - Beratkulon",
  inAppLogoUrl: "https://instasize.com/api/image/1679b53bbc7c24b67c5b4bb10b855b33d491d491dd2b0095e7eb0187f6b6f1f5.jpeg",
  tiktokApiBase: "https://www.tikwm.com/api/",
  gameUrls: Object.freeze({
    chess: "https://catur-ronas.netlify.app",
    tictactoe: "https://tttrns.netlify.app",
    pacman: "https://pacmanrns.netlify.app",
    bomb: "https://gamebomrns.netlify.app",
    blockblast: "https://blockblastrns.netlify.app"
  }),
  loadingDrawMs: 2600,
  loadingProgressMs: 3000,
  maxHistoryItems: 50,
  maxBgBytes: 2 * 1024 * 1024,
  maxFontBytes: 3 * 1024 * 1024
});

const STORAGE_KEYS = Object.freeze({
  settings: "ronas_settings_v2",
  history: "ronas_download_history_v2",
  achievements: "ronas_achievements_v2",
  loginDays: "ronas_login_days_v2",
  requests: "ronas_requests_v2",
  voicePref: "ronas_voice_pref_v2",
  session: "gen_session",
  chatMessages: "ronas_chat_messages_v2"
});

const DEFAULT_SETTINGS = Object.freeze({
  color: "#a0a0a0",
  blur: 16,
  opacity: 12,
  background: ""
});

/* ============================================================================
   2. DOM UTILITIES
============================================================================ */

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const getElement = id => document.getElementById(id);

function on(id, event, callback, options) {
  const element = getElement(id);
  if (!element) return null;
  element.addEventListener(event, callback, options);
  return element;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function createEl(tag, className = "", text = "") {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

function formatRupiah(value) {
  return "Rp" + Number(value || 0).toLocaleString("id-ID");
}

function showMessage(element, message) {
  if (!element) return;
  element.textContent = String(message || "");
  element.classList.remove("hidden");
}

function hideMessage(element) {
  if (!element) return;
  element.textContent = "";
  element.classList.add("hidden");
}

/* ============================================================================
   3. STORAGE SYSTEM
============================================================================ */

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null || raw === undefined) return fallback;
    return JSON.parse(raw);
  } catch (error) {
    console.warn("[RONAS] Storage read error:", key, error);
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn("[RONAS] Storage write error:", key, error);
    return false;
  }
}

/* ============================================================================
   4. STUDENT DATA
============================================================================ */

const students = {
  A: [
    "M. Arsyad Umar", "M. Amin Setiawan", "M. Ardiansyah", "Maulana Lhabib",
    "A. Arif Ramdhani", "M. Wahyu Samudra", "M. Afkar Rayhan Sahwa Ichsan",
    "M. Al Adli Zakka", "M. Ravi Bintang", "M. Aqif Amrullah",
    "Andrey Epsallov Atmedwiriyo", "A. Farhan Mubarok"
  ],
  B: [
    "Haikal Atharizz Khalev Prasetyo", "Selvi Kusuma nur ayni", "Ananda kholifatul azizah",
    "Nanda Vania Alexana", "Chillya Millati Izzah", "Alysa Dian Muvida",
    "ARZAKI ARFA NOVELLA", "Muhammad Zeo Yusuf Jabbar", "Novia alifatur rohmah",
    "Azzahra Puteri Nabila", "AISYAH QURROTA A'YUN", "SILVIA FEBIYOLLA N.H",
    "Hoirul jaka", "NADYA ALYSSA AZAHRA", "Mukhammad Mukhlason", "M.Nizar ali",
    "M Abid Fathur Rohman", "Putri Lituhayu Asmarakandi Ayah", "Najwa Khaira yasrin",
    "Ananda :Chity Zesa Azalea", "zahirah putri azzahro", "Moch. Nasril ilham",
    "Muchammad Sulthan Aryachi El Zied", "Muhammad hafiz ataa hibbatullah",
    "ABI FAHMI NUR FAZA", "Imelda ziadatur rif'a", "Anisa Putri Mei", "Anisa Nur Aqillah"
  ],
  C: [
    "M. Nazriel Irham", "M. Alvino Rusdaniansyah Akbar", "M. Akbar Al Zazwan",
    "A. Akbar", "M. Aquillani", "M. Robby Afatullah", "Abid", "M. Vicko", "M. Revano"
  ],
  D: [
    "M. Fadhil Maulana", "M. Ali Ma'shum Jauhari", "Antares Dwi",
    "Alfath Shofwan Nur", "M Arya Panjalu"
  ]
};

const classTotals = { A: 32, B: 28, C: 29, D: 16 };

/* ============================================================================
   5. MUSIC DATA (40 SLOT)
============================================================================ */

const songs = [
  { title: "Surat Cinta Untuk Starla", artist: "Koleksi Musik", url: "https://www.image2url.com/r2/default/audio/1797781051286-f77652c8-d645-428f-a954-667d1b9a00ee.mp3", direct: true },
  { title: "My Heart", artist: "Koleksi Musik", url: "https://pdftolink.io/file/r2_dXNlcnMvZ3Vlc3QvZTAyNmZlMDYtODk3Yy00MmNiLWJhZTctNTg2MDIwYjYwMzEyLm1wMw/", direct: true },
  { title: "Dj Hilang Harapan", artist: "Koleksi Musik", url: "https://jumpshare.com/s/gdMzITbxz1WwnmQDAhgl", direct: false },
  { title: "Karena Kamu", artist: "Koleksi Musik", url: null },
  { title: "Sarana X Duka", artist: "Koleksi Musik", url: null },
  { title: "Bi Sahara", artist: "Koleksi Musik", url: null },
  { title: "Kembali Pulang", artist: "Koleksi Musik", url: null },
  { title: "Nenek Ku Pahlawan", artist: "Koleksi Musik", url: null },
  { title: "Tumpukan Jerami", artist: "Koleksi Musik", url: null },
  { title: "Luka Negara B. Indo", artist: "Koleksi Musik", url: null },
  { title: "Gusdur - Pendekar Rakyat", artist: "Koleksi Musik", url: null },
  { title: "Negoro Angin", artist: "Koleksi Musik", url: null },
  { title: "Mendua", artist: "Koleksi Musik", url: null },
  { title: "Country Rouds", artist: "Koleksi Musik", url: null },
  { title: "On My Way", artist: "Koleksi Musik", url: null },
  { title: "Ignite X Alone", artist: "Koleksi Musik", url: null },
  { title: "Gala Gala", artist: "Koleksi Musik", url: null },
  { title: "Minggu Malas", artist: "Koleksi Musik", url: null },
  { title: "Sesi Potret", artist: "Koleksi Musik", url: null },
  { title: "Alun-Alun Nganjuk", artist: "Koleksi Musik", url: null },
  { title: "Birds (Feat Elisa)", artist: "Koleksi Musik", url: null },
  { title: "Teh Hijau", artist: "Tulus", url: null },
  { title: "Risk It All", artist: "Koleksi Musik", url: null },
  { title: "Baad Gheyabo", artist: "Koleksi Musik", url: null },
  ...Array.from({ length: 16 }, () => ({ title: "ComingSoon", artist: "GENERASI 92 RONAS", url: null, comingSoon: true }))
];

/* ============================================================================
   6. STORE APPS, MISSIONS & PORSENI DATA
============================================================================ */

const storeApps = {
  auvalys: {
    name: "Auvalys v5.0.5",
    developer: "Auvalys Music",
    category: "music",
    status: "Tersedia",
    icon: "AV",
    downloadUrl: "https://www.mediafire.com/file/6hn6rsnvg0nkyvf/Auvalys-5.0.5.apk/file",
    description: "Aplikasi pemutar musik Auvalys versi 5.0.5.",
    tutorial: "Download, lalu pasang.\nJika error atau tidak bisa dipasang, silahkan hubungi admin untuk meminta tutorial lengkap.",
    extraLinks: []
  },
  freefire: {
    name: "Free Fire Old Chrono",
    developer: "Chrono Projects",
    category: "game",
    status: "Tersedia",
    icon: "FF",
    downloadUrl: "https://www.mediafire.com/file/7uu33kmy5apwvxn/CHRONO_ANDROID_FIX_STABLE.apk/file",
    description: "Versi Free Fire Old Chrono (Android Fix Stable).",
    tutorial: "1. Download game nya dulu.\n2. Buat akun di link Register di bawah.\n3. Jangan lupa salin ID yang dikasih, dan beri passwordnya.\n4. Setelah itu verifikasi ID nya di link Verify di bawah.\n5. Jika sudah, masuk ke game Free Fire nya lalu mainkan.",
    extraLinks: [
      { label: "REGISTER AKUN CHRONO", url: "https://core.chronoprojects.com/chrono/register" },
      { label: "VERIFIKASI ID CHRONO", url: "https://chronoprojects.com/verify" }
    ]
  },
  comingsoon: {
    name: "Aplikasi Lainnya",
    developer: "RONAS COLLECTION",
    category: "tools",
    status: "Coming Soon",
    icon: "92",
    downloadUrl: "",
    description: "Aplikasi baru akan ditambahkan pada pembaruan berikutnya.",
    tutorial: "Informasi aplikasi ini belum tersedia.",
    extraLinks: []
  }
};

const missions = [
  { id: "download50", title: "Downloader Beginner", description: "Gunakan downloader sebanyak 50 kali.", reward: 5000, target: 50, unit: "penggunaan" },
  { id: "download100", title: "Downloader Expert", description: "Gunakan downloader sebanyak 100 kali.", reward: 15000, target: 100, unit: "penggunaan" },
  { id: "chess5", title: "Chess Master", description: "Menangkan 5 pertandingan melawan bot Hard.", reward: 50000, target: 5, unit: "kemenangan" },
  { id: "block500", title: "Block Blast Champion", description: "Raih skor 500.000 pada Block Blast.", reward: 25000, target: 500000, unit: "skor" },
  { id: "login10", title: "Loyal Member", description: "Login selama 10 hari berbeda.", reward: 5000, target: 10, unit: "hari" },
  { id: "login30", title: "Legendary Member", description: "Login selama 30 hari berbeda.", reward: 30000, target: 30, unit: "hari" }
];

const PORSENI_ACHIEVEMENT_COUNT = 14;

const PORSENI_DATA = {
  title: "PORSENI — JUARA UMUM",
  subtitle: "Dokumentasi resmi 14 pencapaian angkatan GENERASI 92 RONAS.",
  photo: "https://instasize.com/api/image/6c58c439da3d52a17d25dd18a162c106825a1a6b2309165a767035f728161912.jpeg",
  totalCount: PORSENI_ACHIEVEMENT_COUNT,
  winners: [
    { name: "April", medal: "Juara 3 Lari 100M Putri" },
    { name: "Siti", medal: "Juara 3 Lari 400M Putri" },
    { name: "Nasril", medal: "Juara 3 Lari 3.000M Putra" },
    { name: "Nizar", medal: "Juara 3 Lompat Jauh Putra" }
  ]
};

/* ============================================================================
   7. LED PRESS-ONLY FX + RIPPLE
============================================================================ */

function installButtonPressFx() {
  const selector = [
    ".nav-item", ".icon-button", ".primary-button", ".secondary-button",
    ".download-save", ".store-detail-button", ".store-category",
    ".class-card", ".game-card", ".music-control", ".play-control",
    ".history-view", ".history-delete", ".history-clear-button",
    ".bot-question-button", ".format-card", ".floating-ryzen-bot",
    ".ronas-select-trigger", ".ronas-modal-btn", ".ronas-select-option",
    "#skipLoading"
  ].join(", ");

  let activeLedEl = null;
  let ledTimer = null;

  document.addEventListener("pointerdown", event => {
    const target = event.target.closest(selector);
    if (!target) return;

    if (activeLedEl && activeLedEl !== target) {
      activeLedEl.classList.remove("is-led-active");
    }
    clearTimeout(ledTimer);
    activeLedEl = target;
    target.classList.add("is-led-active");

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.55;
    const ripple = createEl("span", "ronas-ripple");
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;

    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 580);
  }, { passive: true });

  const turnOffLed = () => {
    if (!activeLedEl) return;
    const el = activeLedEl;
    clearTimeout(ledTimer);
    ledTimer = setTimeout(() => {
      el.classList.remove("is-led-active");
      if (activeLedEl === el) activeLedEl = null;
    }, 650);
  };

  document.addEventListener("pointerup", turnOffLed, { passive: true });
  document.addEventListener("pointercancel", turnOffLed, { passive: true });
}

/* ============================================================================
   8. SCROLL EDGE-FOCUS SCALE + OPACITY ENGINE
============================================================================ */

const EdgeScrollFocus = (() => {
  let rafId = null;
  let lastScrollY = window.scrollY || 0;
  let scrollDirection = 1;

  const targetSelector = [
    ".welcome-section", ".ryzen-welcome", ".hero-banner", ".section-heading",
    ".stat-card", ".class-card", ".info-card", ".downloader-card",
    ".download-preview", ".download-history", ".store-app-card",
    ".game-card", ".music-player", ".music-list", ".mission-card",
    ".form-card", ".achievement-summary", ".porseni-card",
    ".achievement-item", ".preset-card", ".am-premium-card",
    ".bot-chat-container", ".settings-card", ".about-card"
  ].join(", ");

  function update() {
    rafId = null;
    const currentY = window.scrollY || 0;
    if (currentY !== lastScrollY) {
      scrollDirection = currentY > lastScrollY ? 1 : -1;
      lastScrollY = currentY;
    }

    const vh = window.innerHeight || 800;
    const topZone = vh * 0.22;
    const bottomZone = vh * 0.78;
    const centerY = vh * 0.5;

    const activePage = $(".page.active");
    if (!activePage) return;

    $$(targetSelector, activePage).forEach(el => {
      if (el.classList.contains("hidden")) return;
      el.classList.add("ronas-scroll-focus");

      const rect = el.getBoundingClientRect();
      if (rect.height <= 0) return;

      if (rect.bottom < -40 || rect.top > vh + 40) {
        el.style.transform = `scale(0.91) translateY(${scrollDirection > 0 ? 12 : -12}px)`;
        el.style.opacity = "0.28";
        return;
      }

      const elCenter = rect.top + rect.height * 0.5;
      let edgeFactor = 0;

      if (elCenter < topZone) {
        edgeFactor = clamp((topZone - elCenter) / (topZone + rect.height * 0.35), 0, 1);
      } else if (elCenter > bottomZone) {
        edgeFactor = clamp((elCenter - bottomZone) / (vh - bottomZone + rect.height * 0.35), 0, 1);
      }

      const dirBias = (scrollDirection > 0 && elCenter > centerY) || (scrollDirection < 0 && elCenter < centerY) ? 0.05 : 0;
      const t = clamp(edgeFactor + dirBias, 0, 1);

      const scale = 1 - t * 0.085;
      const opacity = 1 - t * 0.58;
      const shiftY = elCenter < centerY ? -t * 6 : t * 6;

      el.style.transform = `scale(${scale.toFixed(4)}) translateY(${shiftY.toFixed(2)}px)`;
      el.style.opacity = opacity.toFixed(3);
    });
  }

  function schedule() {
    if (rafId) return;
    rafId = requestAnimationFrame(update);
  }

  function init() {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    schedule();
  }

  return { init, schedule };
})();

/* ============================================================================
   9. CUSTOM POPUP MODAL & CUSTOM SELECT PICKER
============================================================================ */

const RonasUI = (() => {
  let styleInjected = false;
  let modalBackdrop, modalTitle, modalBody, modalActions, activeModalResolver = null;
  let selectBackdrop, selectTitle, selectList;

  function injectStyles() {
    if (styleInjected) return;
    styleInjected = true;

    const style = createEl("style");
    style.id = "ronas-custom-ui-styles";
    style.textContent = `
      .ronas-modal-backdrop { position: fixed; inset: 0; z-index: 12000; display: grid; place-items: center; padding: 20px; background: rgba(0, 0, 0, 0.74); backdrop-filter: blur(14px); opacity: 0; visibility: hidden; transition: opacity 0.25s ease, visibility 0.25s ease; }
      .ronas-modal-backdrop.is-open { opacity: 1; visibility: visible; }
      .ronas-modal-card { width: min(100%, 400px); padding: 24px 22px 20px; border-radius: 24px; border: 1px solid rgba(255, 255, 255, 0.22); background: linear-gradient(165deg, rgba(36, 36, 36, 0.96), rgba(10, 10, 10, 0.98)); box-shadow: 0 24px 70px rgba(0, 0, 0, 0.7); color: #f5f5f5; transform: translateY(18px) scale(0.95); transition: transform 0.3s var(--press-ease); }
      .ronas-modal-backdrop.is-open .ronas-modal-card { transform: translateY(0) scale(1); }
      .ronas-modal-eyebrow { display: inline-block; font-size: 9px; font-weight: 800; letter-spacing: 2.2px; color: #b5b5b5; margin-bottom: 8px; }
      .ronas-modal-title { font-size: 18px; font-weight: 800; margin-bottom: 8px; }
      .ronas-modal-body { font-size: 12px; line-height: 1.65; color: #ccc; margin-bottom: 20px; }
      .ronas-modal-actions { display: flex; gap: 10px; justify-content: flex-end; }
      .ronas-modal-btn { min-height: 42px; padding: 0 18px; border-radius: 13px; border: 1px solid rgba(255, 255, 255, 0.18); background: rgba(255, 255, 255, 0.08); color: #fff; font-size: 11px; font-weight: 800; letter-spacing: 1px; transition: transform 0.2s var(--press-ease); }
      .ronas-modal-btn:active { transform: scale(0.93); }
      .ronas-modal-btn.is-primary { background: linear-gradient(120deg, #fff, #9c9c9c); color: #0d0d0d; border-color: rgba(255, 255, 255, 0.7); }

      .ronas-native-select-hidden { position: absolute !important; opacity: 0 !important; pointer-events: none !important; width: 0 !important; height: 0 !important; }
      .ronas-select-trigger { width: 100%; min-height: 48px; padding: 13px 16px; border-radius: 14px; border: 1px solid rgba(255, 255, 255, 0.16); background: linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(0, 0, 0, 0.35)); color: #f5f5f5; font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: space-between; gap: 12px; text-align: left; transition: transform 0.2s var(--press-ease), border-color 0.2s ease; }
      .ronas-select-trigger:active { transform: scale(0.97); }
      .ronas-select-backdrop { position: fixed; inset: 0; z-index: 11900; display: flex; align-items: flex-end; justify-content: center; padding: 14px; background: rgba(0, 0, 0, 0.74); backdrop-filter: blur(12px); opacity: 0; visibility: hidden; transition: opacity 0.24s ease, visibility 0.24s ease; }
      .ronas-select-backdrop.is-open { opacity: 1; visibility: visible; }
      .ronas-select-sheet { width: min(100%, 480px); max-height: 76vh; display: flex; flex-direction: column; border-radius: 26px; border: 1px solid rgba(255, 255, 255, 0.22); background: linear-gradient(180deg, rgba(32, 32, 32, 0.96), rgba(9, 9, 9, 0.98)); overflow: hidden; transform: translateY(36px); transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1); }
      .ronas-select-backdrop.is-open .ronas-select-sheet { transform: translateY(0); }
      .ronas-select-handle { width: 42px; height: 4px; border-radius: 999px; background: rgba(255, 255, 255, 0.26); margin: 12px auto 6px; }
      .ronas-select-header { display: flex; align-items: center; justify-content: space-between; padding: 6px 20px 14px; border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
      .ronas-select-close { width: 32px; height: 32px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.16); background: rgba(255, 255, 255, 0.08); color: #fff; font-size: 16px; }
      .ronas-select-list { padding: 10px; overflow-y: auto; display: grid; gap: 6px; }
      .ronas-select-option { width: 100%; padding: 14px 16px; border-radius: 15px; border: 1px solid transparent; background: rgba(255, 255, 255, 0.04); color: #e6e6e6; font-size: 13px; font-weight: 600; display: flex; align-items: center; justify-content: space-between; text-align: left; transition: transform 0.18s var(--press-ease), background 0.18s ease; }
      .ronas-select-option:active { transform: scale(0.96); }
      .ronas-select-option.is-selected { background: rgba(255, 255, 255, 0.16); border-color: rgba(255, 255, 255, 0.42); color: #fff; }
      .ronas-select-radio { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(255, 255, 255, 0.5); display: grid; place-items: center; }
      .ronas-select-option.is-selected .ronas-select-radio::after { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #fff; }
    `;
    document.head.appendChild(style);
  }

  function ensureModal() {
    if (modalBackdrop) return;
    injectStyles();
    modalBackdrop = createEl("div", "ronas-modal-backdrop");
    const card = createEl("div", "ronas-modal-card");
    modalTitle = createEl("h3", "ronas-modal-title");
    modalBody = createEl("p", "ronas-modal-body");
    modalActions = createEl("div", "ronas-modal-actions");
    card.append(createEl("span", "ronas-modal-eyebrow", "GENERASI 92 RONAS"), modalTitle, modalBody, modalActions);
    modalBackdrop.appendChild(card);
    document.body.appendChild(modalBackdrop);
    modalBackdrop.addEventListener("click", e => { if (e.target === modalBackdrop) resolveModal(false); });
  }

  function resolveModal(res) {
    modalBackdrop?.classList.remove("is-open");
    const cb = activeModalResolver;
    activeModalResolver = null;
    if (cb) cb(res);
  }

  function alert(message, title = "Informasi") {
    ensureModal();
    return new Promise(resolve => {
      activeModalResolver = () => resolve(true);
      modalTitle.textContent = title;
      modalBody.textContent = String(message || "");
      modalActions.replaceChildren();
      const ok = createEl("button", "ronas-modal-btn is-primary", "OKE");
      ok.type = "button";
      ok.addEventListener("click", () => resolveModal(true));
      modalActions.appendChild(ok);
      modalBackdrop.classList.add("is-open");
    });
  }

  function confirm(message, title = "Konfirmasi") {
    ensureModal();
    return new Promise(resolve => {
      activeModalResolver = resolve;
      modalTitle.textContent = title;
      modalBody.textContent = String(message || "");
      modalActions.replaceChildren();
      const cancel = createEl("button", "ronas-modal-btn", "BATAL");
      cancel.type = "button";
      cancel.addEventListener("click", () => resolveModal(false));
      const ok = createEl("button", "ronas-modal-btn is-primary", "LANJUTKAN");
      ok.type = "button";
      ok.addEventListener("click", () => resolveModal(true));
      modalActions.append(cancel, ok);
      modalBackdrop.classList.add("is-open");
    });
  }

  function ensureSelectSheet() {
    if (selectBackdrop) return;
    injectStyles();
    selectBackdrop = createEl("div", "ronas-select-backdrop");
    const sheet = createEl("div", "ronas-select-sheet");
    const header = createEl("div", "ronas-select-header");
    selectTitle = createEl("strong", "", "Pilih Opsi");
    const closeBtn = createEl("button", "ronas-select-close", "x");
    closeBtn.type = "button";
    closeBtn.addEventListener("click", () => selectBackdrop.classList.remove("is-open"));
    header.append(selectTitle, closeBtn);
    selectList = createEl("div", "ronas-select-list");
    sheet.append(createEl("div", "ronas-select-handle"), header, selectList);
    selectBackdrop.appendChild(sheet);
    document.body.appendChild(selectBackdrop);
    selectBackdrop.addEventListener("click", e => { if (e.target === selectBackdrop) selectBackdrop.classList.remove("is-open"); });
  }

  function syncSelectTrigger(selectEl, triggerEl) {
    const opt = selectEl.options[selectEl.selectedIndex];
    const label = triggerEl.querySelector(".ronas-select-value");
    if (label) label.textContent = opt ? opt.textContent : "Pilih opsi";
  }

  function upgradeAllSelects() {
    injectStyles();
    $$("select").forEach(selectEl => {
      if (selectEl.dataset.ronasUpgraded === "true") return;
      selectEl.dataset.ronasUpgraded = "true";
      selectEl.classList.add("ronas-native-select-hidden");

      const trigger = createEl("button", "ronas-select-trigger");
      trigger.type = "button";
      trigger.append(createEl("span", "ronas-select-value"), createEl("span", "", "v"));
      selectEl.insertAdjacentElement("afterend", trigger);
      syncSelectTrigger(selectEl, trigger);

      trigger.addEventListener("click", () => {
        ensureSelectSheet();
        const lbl = selectEl.closest("form, .settings-card, .page")?.querySelector(`label[for="${selectEl.id}"]`)?.textContent;
        selectTitle.textContent = lbl || "Pilih Opsi";
        selectList.replaceChildren();

        [...selectEl.options].forEach(option => {
          const btn = createEl("button", "ronas-select-option");
          btn.type = "button";
          btn.classList.toggle("is-selected", option.value === selectEl.value);
          btn.append(createEl("span", "", option.textContent), createEl("span", "ronas-select-radio"));
          btn.addEventListener("click", () => {
            selectEl.value = option.value;
            selectEl.dispatchEvent(new Event("change", { bubbles: true }));
            syncSelectTrigger(selectEl, trigger);
            selectBackdrop.classList.remove("is-open");
          });
          selectList.appendChild(btn);
        });
        selectBackdrop.classList.add("is-open");
      });

      selectEl.addEventListener("change", () => syncSelectTrigger(selectEl, trigger));
    });
  }

  return { alert, confirm, upgradeAllSelects };
})();

/* ============================================================================
   10. IN-APP LOGO & 2-STAGE LOADER
============================================================================ */

function applyInAppLogos() {
  $$(".brand-logo, .info-logo, .about-logo, .in-app-logo-slot").forEach(box => {
    if (box.querySelector(".in-app-logo-img")) return;
    box.textContent = "";
    const img = document.createElement("img");
    img.src = APP_CONFIG.inAppLogoUrl;
    img.alt = "Logo GENERASI 92 RONAS";
    img.className = "in-app-logo-img";
    img.loading = "lazy";
    box.appendChild(img);
  });
}

const loader = getElement("loader");
const loaderProgress = getElement("loaderProgress");
const loaderPercent = getElement("loaderPercent");
const loaderText = getElement("loaderText");
const skipLoading = getElement("skipLoading");
const app = getElement("app");

let loadingFinished = false;
let loadingRaf = null;
let loadingDrawTimer = null;

function finishLoading() {
  if (loadingFinished) return;
  loadingFinished = true;
  clearTimeout(loadingDrawTimer);
  if (loadingRaf) cancelAnimationFrame(loadingRaf);
  if (loaderProgress) loaderProgress.style.width = "100%";
  if (loaderPercent) loaderPercent.textContent = "100%";
  if (loaderText) loaderText.textContent = "SELESAI";
  setTimeout(() => {
    loader?.classList.add("finished");
    showGateAfterLoader();
  }, 240);
}

function startProgressStage() {
  if (loadingFinished) return;
  loader?.classList.add("show-progress");
  const start = performance.now();
  function step(now) {
    if (loadingFinished) return;
    const raw = clamp((now - start) / APP_CONFIG.loadingProgressMs, 0, 1);
    const eased = 1 - Math.pow(1 - raw, 3);
    if (loaderProgress) loaderProgress.style.width = `${(eased * 100).toFixed(2)}%`;
    if (loaderPercent) loaderPercent.textContent = `${Math.round(eased * 100)}%`;
    if (raw < 1) loadingRaf = requestAnimationFrame(step);
    else finishLoading();
  }
  loadingRaf = requestAnimationFrame(step);
}

if (loader) {
  loadingDrawTimer = setTimeout(startProgressStage, APP_CONFIG.loadingDrawMs);
} else {
  showGateAfterLoader();
}

skipLoading?.addEventListener("click", () => {
  finishLoading();
  speakGreeting(getGreetingByHour(new Date().getHours()), true);
});

/* ============================================================================
   11. CLOCK & AUTO-VOICE GREETING (ANTI-DELAY)
============================================================================ */

let greetingVoiceEnabled = readStorage(STORAGE_KEYS.voicePref, true);
let lastGreetingPeriod = "";
let pendingGreetingText = "";

function getGreetingByHour(hour) {
  if (hour >= 4 && hour < 11) return "Selamat pagi";
  if (hour >= 11 && hour < 15) return "Selamat siang";
  if (hour >= 15 && hour < 18) return "Selamat sore";
  return "Selamat malam";
}

function syncGreetingVoiceButton() {
  const btn = getElement("toggleGreetingVoice");
  if (!btn) return;
  btn.textContent = greetingVoiceEnabled ? "ON" : "MUTE";
  btn.title = greetingVoiceEnabled ? "Suara ucapan: ON" : "Suara ucapan: OFF";
}

function speakGreeting(message, force = false) {
  const phrase = `${message}. Selamat datang di GENERASI 92 RONAS.`;
  pendingGreetingText = phrase;
  if (!greetingVoiceEnabled && !force) return;
  if (!("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(phrase);
    utter.lang = "id-ID";
    utter.rate = 1.02;
    utter.onstart = () => { pendingGreetingText = ""; $$(".bot-svg-icon").forEach(s => s.classList.add("is-talking")); };
    utter.onend = utter.onerror = () => $$(".bot-svg-icon").forEach(s => s.classList.remove("is-talking"));
    window.speechSynthesis.speak(utter);
  } catch {}
}

function installAutoVoiceUnlock() {
  const unlock = () => {
    if (greetingVoiceEnabled && pendingGreetingText) {
      const text = pendingGreetingText;
      pendingGreetingText = "";
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "id-ID";
        window.speechSynthesis.speak(u);
      } catch {}
    }
    document.removeEventListener("pointerdown", unlock);
    document.removeEventListener("keydown", unlock);
  };
  document.addEventListener("pointerdown", unlock, { passive: true });
  document.addEventListener("keydown", unlock, { passive: true });
}

on("toggleGreetingVoice", "click", () => {
  greetingVoiceEnabled = !greetingVoiceEnabled;
  writeStorage(STORAGE_KEYS.voicePref, greetingVoiceEnabled);
  syncGreetingVoiceButton();
  if (greetingVoiceEnabled) speakGreeting(getGreetingByHour(new Date().getHours()), true);
  else if ("speechSynthesis" in window) { window.speechSynthesis.cancel(); $$(".bot-svg-icon").forEach(s => s.classList.remove("is-talking")); }
});

function updateClock() {
  const now = new Date();
  if (getElement("realtimeClock")) getElement("realtimeClock").textContent = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  if (getElement("realtimeDate")) getElement("realtimeDate").textContent = now.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const period = getGreetingByHour(now.getHours());
  if (getElement("ryzenGreeting")) getElement("ryzenGreeting").textContent = period;
  if (getElement("ryzenGreetingDescription")) getElement("ryzenGreetingDescription").textContent = "Selamat datang di GENERASI 92 RONAS.";
  if (period !== lastGreetingPeriod) { lastGreetingPeriod = period; speakGreeting(period, true); }
}

syncGreetingVoiceButton();
installAutoVoiceUnlock();
updateClock();
setInterval(updateClock, 1000);

/* ============================================================================
   12. NAVIGATION & SIDEBAR
============================================================================ */

const navItems = $$(".nav-item");
const pages = $$(".page");
const breadcrumb = getElement("breadcrumb");
const sidebar = getElement("sidebar");
const sidebarOverlay = getElement("sidebarOverlay");

const pageNames = {
  home: "Beranda",
  chat: "Chat Public",
  downloader: "Downloader",
  downloads: "Download Aplikasi",
  game: "Game Center",
  music: "Musik",
  missions: "Misi & Hadiah",
  request: "Request",
  achievements: "Prestasi",
  preset: "Preset Alight Motion",
  alightmotion: "Alight Motion Premium",
  settings: "Pengaturan",
  about: "Tentang Aplikasi",
  bot: "Ryzen Bot"
};

function closeSidebarMenu() { sidebar?.classList.remove("open"); sidebarOverlay?.classList.remove("show"); }
on("openSidebar", "click", () => { sidebar?.classList.add("open"); sidebarOverlay?.classList.add("show"); });
on("closeSidebar", "click", closeSidebarMenu);
on("sidebarOverlay", "click", closeSidebarMenu);

function openPage(pageName) {
  const target = getElement(`page-${pageName}`);
  if (!target) return;
  pages.forEach(p => p.classList.remove("active"));
  navItems.forEach(n => n.classList.toggle("active", n.dataset.page === pageName));
  target.classList.add("active");
  if (breadcrumb) breadcrumb.textContent = pageNames[pageName] || pageName;
  closeSidebarMenu();
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => EdgeScrollFocus.schedule(), 60);
}

navItems.forEach(item => item.addEventListener("click", () => openPage(item.dataset.page)));
$$("[data-go]").forEach(btn => btn.addEventListener("click", () => openPage(btn.dataset.go)));

/* ============================================================================
   13. STUDENTS
============================================================================ */

$$("[data-class]").forEach(button => {
  button.addEventListener("click", () => {
    const cls = button.dataset.class;
    const names = students[cls];
    const section = getElement("studentSection");
    const list = getElement("studentList");
    if (!names || !section || !list) return;
    getElement("studentTitle").textContent = `KELAS 8${cls}`;
    list.replaceChildren();
    for (let i = 0; i < classTotals[cls]; i++) {
      const row = createEl("div", "student-item");
      const nm = createEl("span", "student-name" + (names[i] ? "" : " student-empty"), names[i] || "Data belum tersedia");
      row.append(createEl("span", "student-number", String(i + 1).padStart(2, "0")), nm);
      list.appendChild(row);
    }
    section.classList.remove("hidden");
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
on("closeStudents", "click", () => getElement("studentSection")?.classList.add("hidden"));

/* ============================================================================
   14. TIKTOK DOWNLOADER (FIXED VALIDATION + SAFE PREVIEW)
============================================================================ */

let downloadHistory = readStorage(STORAGE_KEYS.history, []);
if (!Array.isArray(downloadHistory)) downloadHistory = [];

const downloadUrl = getElement("downloadUrl");
const downloadButton = getElement("downloadButton");
const downloadMessage = getElement("downloadMessage");
const downloadHistoryElement = getElement("downloadHistory");
const downloadPreview = getElement("downloadPreview");
const previewMediaContainer = getElement("previewMediaContainer");
const previewVideo = getElement("previewVideo");
const previewAudio = getElement("previewAudio");
const previewTitle = getElement("previewTitle");
const saveDownload = getElement("saveDownload");

function normalizeTikTokUrl(raw) {
  let value = String(raw || "").trim();
  if (!value) return "";
  if (!/^https?:\/\//i.test(value)) value = "https://" + value;
  return value;
}

function isValidTikTokUrl(value) {
  try {
    const parsed = new URL(value);
    const host = parsed.hostname.toLowerCase();
    return (parsed.protocol === "https:" || parsed.protocol === "http:") &&
      (host === "tiktok.com" || host.endsWith(".tiktok.com"));
  } catch {
    return false;
  }
}

function detectVideoType(w, h) {
  if (!w || !h) return "Unknown";
  const r = w / h;
  return r < 0.9 ? "Portrait" : (r > 1.1 ? "Landscape" : "Square");
}

function hideDownloadPreview() {
  if (previewVideo) {
    previewVideo.pause();
    previewVideo.removeAttribute("src");
    previewVideo.removeAttribute("poster");
    previewVideo.onloadedmetadata = null;
    previewVideo.onerror = null;
    previewVideo.classList.add("hidden");
  }
  if (previewAudio) {
    previewAudio.pause();
    previewAudio.removeAttribute("src");
    previewAudio.classList.add("hidden");
  }
  getElement("videoInformation")?.classList.add("hidden");
  downloadPreview?.classList.add("hidden");
}

window.showDownloadPreview = function(url, format, data = {}) {
  if (!downloadPreview || !saveDownload || !url) return;
  hideDownloadPreview();
  downloadPreview.classList.remove("hidden");

  if (format === "mp3") {
    if (previewAudio) {
      previewAudio.src = url;
      previewAudio.classList.remove("hidden");
      previewAudio.load();
    }
    if (previewTitle) previewTitle.textContent = "Preview Audio";
    saveDownload.href = url;
    saveDownload.setAttribute("download", "ronas-tiktok.mp3");
    EdgeScrollFocus.schedule();
    return;
  }

  saveDownload.href = url;
  saveDownload.setAttribute("download", "ronas-tiktok.mp4");
  if (previewTitle) previewTitle.textContent = "Preview Video - Memuat...";

  const author = data.author || {};
  const info = getElement("videoInformation");
  if (info) info.classList.remove("hidden");
  if (getElement("videoAuthorName")) getElement("videoAuthorName").textContent = author.nickname || "Kreator TikTok";
  if (getElement("videoAuthorUsername")) {
    const u = author.unique_id || author.uniqueId || "";
    getElement("videoAuthorUsername").textContent = u ? `@${u}` : "Username tidak tersedia";
  }
  if (getElement("videoDescription")) getElement("videoDescription").textContent = data.title || "Tidak ada deskripsi video.";
  if (getElement("videoDuration")) getElement("videoDuration").textContent = `Durasi: ${data.duration || "-"} detik`;
  if (getElement("videoResolution")) getElement("videoResolution").textContent = "Resolusi: membaca...";

  const avatar = getElement("videoAuthorAvatar");
  if (avatar) {
    if (author.avatar) { avatar.src = author.avatar; avatar.classList.remove("hidden"); }
    else avatar.classList.add("hidden");
  }

  if (previewVideo) {
    if (data.cover) previewVideo.poster = data.cover;
    previewVideo.onloadedmetadata = function() {
      const w = this.videoWidth, h = this.videoHeight;
      if (!w || !h) return;
      const type = detectVideoType(w, h);
      if (previewMediaContainer) {
        previewMediaContainer.style.aspectRatio = `${w} / ${h}`;
        previewMediaContainer.style.width = type === "Portrait" ? "min(100%, 360px)" : "100%";
      }
      if (previewTitle) previewTitle.textContent = `Preview Video - ${type}`;
      if (getElement("videoResolution")) getElement("videoResolution").textContent = `Resolusi: ${w} x ${h} (${type})`;
    };
    previewVideo.onerror = () => {
      if (previewTitle) previewTitle.textContent = "Preview video terbatas (pakai tombol SIMPAN FILE)";
    };
    previewVideo.src = url;
    previewVideo.playsInline = true;
    previewVideo.classList.remove("hidden");
    previewVideo.load();
  }
  EdgeScrollFocus.schedule();
};

async function fetchTikTokViaTikWM(tiktokUrl) {
  const endpoint = `${APP_CONFIG.tiktokApiBase}?url=${encodeURIComponent(tiktokUrl)}&hd=1`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch(endpoint, { signal: controller.signal });
    if (!res.ok) throw new Error("Server downloader tidak merespons.");
    const json = await res.json();
    if (json.code !== 0 || !json.data) throw new Error(json.msg || "Video tidak ditemukan.");
    return json.data;
  } catch (err) {
    if (err.name === "AbortError") throw new Error("Permintaan terlalu lama. Coba lagi.");
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

function saveDownloadHistory(url, format) {
  downloadHistory.unshift({ url, format, date: new Date().toLocaleString("id-ID") });
  downloadHistory = downloadHistory.slice(0, APP_CONFIG.maxHistoryItems);
  writeStorage(STORAGE_KEYS.history, downloadHistory);
  renderDownloadHistory();
}

function renderDownloadHistory() {
  if (!downloadHistoryElement) return;
  downloadHistoryElement.replaceChildren();
  if (!downloadHistory.length) {
    downloadHistoryElement.appendChild(createEl("p", "empty-state", "Belum ada riwayat aktivitas."));
    return;
  }

  downloadHistory.forEach((item, index) => {
    const row = createEl("div", "history-item");
    const info = createEl("div", "history-info");
    info.append(createEl("strong", "", item.url), createEl("small", "", item.date || "-"));

    const actions = createEl("div", "history-actions");
    const viewBtn = createEl("button", "history-view", "VIEW");
    viewBtn.type = "button";
    viewBtn.dataset.action = "view";
    viewBtn.dataset.index = index;

    const delBtn = createEl("button", "history-delete", "HAPUS");
    delBtn.type = "button";
    delBtn.dataset.action = "delete";
    delBtn.dataset.index = index;

    actions.append(viewBtn, delBtn);
    row.append(info, createEl("span", "history-type", (item.format || "mp4").toUpperCase()), actions);
    downloadHistoryElement.appendChild(row);
  });
}

downloadHistoryElement?.addEventListener("click", async event => {
  const btn = event.target.closest("button[data-action]");
  if (!btn) return;
  const idx = Number(btn.dataset.index);
  const item = downloadHistory[idx];
  if (!item) return;

  if (btn.dataset.action === "delete") {
    downloadHistory.splice(idx, 1);
    writeStorage(STORAGE_KEYS.history, downloadHistory);
    renderDownloadHistory();
    return;
  }

  if (btn.dataset.action === "view") {
    btn.disabled = true;
    btn.textContent = "LOADING...";
    try {
      const data = await fetchTikTokViaTikWM(item.url);
      const format = item.format || "mp4";
      const fileUrl = format === "mp3" ? (data.music || data.music_info?.play) : (data.hdplay || data.play || data.wmplay);
      if (!fileUrl) throw new Error("Media tidak tersedia lagi.");
      window.showDownloadPreview(fileUrl, format, data);
      downloadPreview?.scrollIntoView({ behavior: "smooth", block: "center" });
      showMessage(downloadMessage, "Preview riwayat berhasil dimuat ulang.");
    } catch (err) {
      showMessage(downloadMessage, err.message || "Gagal membuka riwayat.");
    } finally {
      btn.disabled = false;
      btn.textContent = "VIEW";
    }
  }
});

on("clearDownloadHistory", "click", async () => {
  if (!downloadHistory.length) return;
  const ok = await RonasUI.confirm("Yakin ingin menghapus semua riwayat downloader?", "Hapus Riwayat");
  if (!ok) return;
  downloadHistory = [];
  writeStorage(STORAGE_KEYS.history, downloadHistory);
  renderDownloadHistory();
});

downloadButton?.addEventListener("click", async () => {
  hideMessage(downloadMessage);
  const url = normalizeTikTokUrl(downloadUrl?.value);
  if (!url) return showMessage(downloadMessage, "Masukkan tautan TikTok terlebih dahulu.");
  if (!isValidTikTokUrl(url)) return showMessage(downloadMessage, "Tautan TikTok tidak valid.");

  const format = $('input[name="downloadFormat"]:checked')?.value || "mp4";
  downloadButton.disabled = true;
  downloadButton.textContent = "MEMPROSES...";
  hideDownloadPreview();

  try {
    const data = await fetchTikTokViaTikWM(url);
    const fileUrl = format === "mp3" ? (data.music || data.music_info?.play) : (data.hdplay || data.play || data.wmplay);
    if (!fileUrl) throw new Error("File dengan format tersebut tidak tersedia.");
    window.showDownloadPreview(fileUrl, format, data);
    saveDownloadHistory(url, format);
    showMessage(downloadMessage, "Berhasil diproses! Preview tersedia di bawah.");
    downloadPreview?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (err) {
    showMessage(downloadMessage, err.message || "Gagal memproses video.");
  } finally {
    downloadButton.disabled = false;
    downloadButton.textContent = "DOWNLOAD";
  }
});

renderDownloadHistory();

/* ============================================================================
   15. APP STORE, GAMES, MUSIC, MISSIONS, REQUEST, PORSENI, BOT & SETTINGS
============================================================================ */

let activeStoreCategory = "all";
const filterStoreApps = () => {
  const kw = (getElement("appStoreSearch")?.value || "").toLowerCase().trim();
  $$(".store-app-card").forEach(card => {
    const ok = (card.dataset.app || "").includes(kw) && (activeStoreCategory === "all" || card.dataset.category === activeStoreCategory);
    card.classList.toggle("hidden", !ok);
  });
};
on("appStoreSearch", "input", filterStoreApps);
$$(".store-category").forEach(btn => btn.addEventListener("click", () => {
  activeStoreCategory = btn.dataset.category;
  $$(".store-category").forEach(b => b.classList.toggle("active", b === btn));
  filterStoreApps();
}));

$$("[data-app-detail]").forEach(btn => btn.addEventListener("click", () => {
  const data = storeApps[btn.dataset.appDetail];
  const detail = getElement("appStoreDetail");
  if (!data || !detail) return;
  getElement("storeDetailTitle").textContent = data.name;
  getElement("storeDetailDeveloper").textContent = data.developer;
  getElement("storeDetailCategory").textContent = data.category.toUpperCase();
  getElement("storeDetailStatus").textContent = data.status;
  getElement("storeDetailIcon").textContent = data.icon;
  getElement("storeDetailDescription").textContent = data.description;

  const tutBox = getElement("storeTutorialContent");
  if (tutBox) {
    tutBox.replaceChildren();
    const p = createEl("p", "", data.tutorial);
    tutBox.appendChild(p);
  }

  const dlBtn = getElement("storeDownloadButton");
  if (dlBtn) {
    if (data.downloadUrl) {
      dlBtn.href = data.downloadUrl;
      dlBtn.textContent = `DOWNLOAD ${data.name.toUpperCase()}`;
      dlBtn.classList.remove("hidden");
    } else {
      dlBtn.classList.add("hidden");
    }
  }

  const extra = getElement("storeExtraLinks");
  if (extra) {
    extra.replaceChildren();
    (data.extraLinks || []).forEach(l => {
      const a = createEl("a", "secondary-button full-button", l.label);
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      extra.appendChild(a);
    });
  }
  detail.classList.remove("hidden");
  detail.scrollIntoView({ behavior: "smooth", block: "start" });
}));
on("closeAppStoreDetail", "click", () => getElement("appStoreDetail")?.classList.add("hidden"));

/* Game Center */
$$("[data-game]").forEach(btn => btn.addEventListener("click", () => {
  const key = (btn.dataset.game || "").toLowerCase().trim();
  const url = APP_CONFIG.gameUrls[key];
  if (url) {
    window.location.href = url;
    return;
  }
  const area = getElement("gameArea");
  const content = getElement("gameContent");
  if (getElement("gameTitle")) getElement("gameTitle").textContent = (key || "GAME").toUpperCase();
  if (content) {
    content.replaceChildren();
    const wrap = createEl("div", "game-placeholder");
    wrap.append(
      createEl("h2", "", "COMING SOON"),
      createEl("p", "", "Game sedang dalam pengembangan."),
      createEl("span", "game-status", "UNDER DEVELOPMENT")
    );
    content.appendChild(wrap);
  }
  area?.classList.remove("hidden");
}));
on("closeGame", "click", () => getElement("gameArea")?.classList.add("hidden"));

/* Music */
const audioPlayer = getElement("audioPlayer");
const playSongButton = getElement("playSong");
const musicSeek = getElement("musicSeek");
const musicVisualizer = getElement("musicVisualizer");
let currentSongIndex = 0;

const fmtAudio = s => Number.isFinite(s) ? `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "00:00";

function renderMusicList() {
  const list = getElement("musicList");
  if (!list) return;
  list.replaceChildren();
  songs.forEach((song, i) => {
    const hasAudio = Boolean(song.url);
    const badge = song.comingSoon ? "COMING SOON" : (hasAudio ? (song.direct ? "PLAY" : "LINK") : "NO AUDIO");
    const btn = createEl("button", "music-item" + (hasAudio ? "" : " is-locked") + (i === currentSongIndex ? " active" : ""));
    btn.type = "button";
    const info = createEl("span");
    info.append(createEl("strong", "", song.title), createEl("small", "", song.artist));
    btn.append(createEl("span", "music-index", String(i + 1).padStart(2, "0")), info, createEl("span", "music-badge" + (hasAudio ? " is-ready" : ""), badge));
    btn.addEventListener("click", () => loadAndPlaySong(i, true));
    list.appendChild(btn);
  });
}

function loadAndPlaySong(i, autoPlay = false) {
  currentSongIndex = i;
  const song = songs[i];
  if (getElement("songTitle")) getElement("songTitle").textContent = song.title;
  if (getElement("songArtist")) getElement("songArtist").textContent = song.url ? (song.direct ? song.artist : `${song.artist} · Buka tautan eksternal`) : `${song.artist} · File belum tersedia`;

  const extWrap = getElement("musicExternalWrap");
  const extLink = getElement("musicExternalLink");
  if (extWrap && extLink) {
    if (song.url && !song.direct) { extLink.href = song.url; extWrap.classList.remove("hidden"); }
    else extWrap.classList.add("hidden");
  }

  audioPlayer?.pause();
  if (playSongButton) playSongButton.textContent = "PLAY";
  musicVisualizer?.classList.remove("playing");
  if (musicSeek) musicSeek.value = 0;

  if (audioPlayer) {
    if (song.url && song.direct) {
      audioPlayer.src = song.url;
      if (autoPlay) audioPlayer.play().then(() => { playSongButton.textContent = "PAUSE"; musicVisualizer?.classList.add("playing"); }).catch(() => {});
    } else { audioPlayer.removeAttribute("src"); audioPlayer.load(); }
  }
  renderMusicList();
}

on("playSong", "click", () => {
  const song = songs[currentSongIndex];
  if (!song?.url || !song.direct || !audioPlayer) return;
  if (audioPlayer.paused) audioPlayer.play().then(() => { playSongButton.textContent = "PAUSE"; musicVisualizer?.classList.add("playing"); }).catch(() => {});
  else { audioPlayer.pause(); playSongButton.textContent = "PLAY"; musicVisualizer?.classList.remove("playing"); }
});
on("prevSong", "click", () => loadAndPlaySong((currentSongIndex - 1 + songs.length) % songs.length, true));
on("nextSong", "click", () => loadAndPlaySong((currentSongIndex + 1) % songs.length, true));
audioPlayer?.addEventListener("timeupdate", () => {
  if (!audioPlayer.duration || !musicSeek) return;
  musicSeek.value = (audioPlayer.currentTime / audioPlayer.duration) * 100;
  if (getElement("currentTime")) getElement("currentTime").textContent = fmtAudio(audioPlayer.currentTime);
  if (getElement("duration")) getElement("duration").textContent = fmtAudio(audioPlayer.duration);
});
musicSeek?.addEventListener("input", () => { if (audioPlayer?.duration) audioPlayer.currentTime = (Number(musicSeek.value) / 100) * audioPlayer.duration; });
loadAndPlaySong(0, false);

/* Missions & Login Days */
const loginDays = readStorage(STORAGE_KEYS.loginDays, []);
const today = new Date().toLocaleDateString("en-CA");
if (!loginDays.includes(today)) { loginDays.push(today); writeStorage(STORAGE_KEYS.loginDays, loginDays); }

const mBox = getElement("missionList");
if (mBox) {
  missions.forEach(m => {
    const p = m.id.startsWith("login") ? Math.min(loginDays.length, m.target) : Math.min(downloadHistory.length, m.target);
    const card = createEl("article", "mission-card");
    const top = createEl("div", "mission-top");
    const info = createEl("div");
    info.append(createEl("h3", "", m.title), createEl("p", "", m.description));
    top.append(info, createEl("strong", "mission-reward", formatRupiah(m.reward)));

    const bar = createEl("div", "mission-progress");
    const fill = createEl("span");
    fill.style.width = `${(p / m.target) * 100}%`;
    bar.appendChild(fill);

    const bot = createEl("div", "mission-bottom");
    const btn = createEl("button", "", "MENUNGGU VERIFIKASI");
    btn.disabled = true;
    bot.append(createEl("span", "", `${p} / ${m.target} ${m.unit}`), btn);
    card.append(top, bar, bot);
    mBox.appendChild(card);
  });
}

/* Porseni */
const porseniSection = getElement("porseniSection");
if (porseniSection) {
  const card = createEl("article", "porseni-card glass");
  const wrap = createEl("div", "porseni-photo-wrap");
  const img = document.createElement("img");
  img.src = PORSENI_DATA.photo;
  img.alt = PORSENI_DATA.title;
  img.loading = "lazy";
  wrap.appendChild(img);

  const body = createEl("div", "porseni-body");
  const grid = createEl("div", "porseni-winners");
  PORSENI_DATA.winners.forEach(w => {
    const item = createEl("div", "porseni-winner-item");
    item.append(createEl("strong", "", w.name), createEl("span", "", w.medal));
    grid.appendChild(item);
  });
  body.append(createEl("h2", "", PORSENI_DATA.title), createEl("p", "", PORSENI_DATA.subtitle), grid);
  card.append(wrap, body);
  porseniSection.appendChild(card);
}
if (getElement("achievementCount")) getElement("achievementCount").textContent = PORSENI_ACHIEVEMENT_COUNT;

/* Request Form */
on("requestForm", "submit", e => {
  e.preventDefault();
  const name = getElement("requestName")?.value.trim() || "";
  const category = getElement("requestCategory")?.value || "";
  const message = getElement("requestMessage")?.value.trim() || "";
  if (!name || !category || !message) return showMessage(getElement("requestFeedback"), "Lengkapi seluruh data terlebih dahulu.");
  const reqs = readStorage(STORAGE_KEYS.requests, []);
  reqs.push({ name, category, message, date: new Date().toLocaleString("id-ID") });
  writeStorage(STORAGE_KEYS.requests, reqs);
  showMessage(getElement("requestFeedback"), "Request berhasil disimpan pada perangkat ini.");
  e.target.reset();
  $$("select").forEach(sel => sel.dispatchEvent(new Event("change")));
});

/* Ryzen Bot */
const botAnswers = {
  downloader: "Downloader TikTok tersedia di halaman Downloader. Masukkan tautan TikTok.",
  download: "Buka Download Aplikasi untuk Auvalys v5.0.5 dan Free Fire Old Chrono.",
  music: "Lagu #1-#3 sudah tersedia linknya di 40 slot musik.",
  game: "Game Center mengarah ke Catur, Pacman, Block Blast, Bom, dan TicTacToe versi RONAS.",
  settings: "Atur warna tema, blur, opacity, background, dan font di Pengaturan.",
  preset: "Preset Alight Motion 5MB, XML, dan contohnya tersedia di menu Preset.",
  admin: `Hubungi ${APP_CONFIG.developer} (WA: ${APP_CONFIG.whatsapp}).`
};
let botTalkTimer = null;
$$("[data-bot-question]").forEach(btn => btn.addEventListener("click", () => {
  const box = getElement("botChatMessages");
  if (!box) return;
  const add = (txt, who) => {
    const w = createEl("div", `bot-message bot-message-${who}`);
    const c = createEl("div", "bot-message-content");
    c.append(createEl("strong", "", who === "user" ? "Kamu" : "Ryzen Bot"), createEl("p", "", txt));
    w.append(createEl("div", "bot-message-avatar", who === "user" ? "YOU" : "RB"), c);
    box.appendChild(w);
    box.scrollTop = box.scrollHeight;
  };
  add(btn.textContent.trim(), "user");
  setTimeout(() => {
    const ans = botAnswers[btn.dataset.botQuestion] || "Belum ada jawaban.";
    add(ans, "assistant");
    clearTimeout(botTalkTimer);
    $$(".bot-svg-icon").forEach(s => s.classList.add("is-talking"));
    botTalkTimer = setTimeout(() => $$(".bot-svg-icon").forEach(s => s.classList.remove("is-talking")), 1600);
  }, 260);
}));

/* Floating Bot Drag */
const floatingBot = getElement("floatingRyzenBot");
if (floatingBot) {
  let dragging = false, moved = false, sx = 0, sy = 0, il = 0, it = 0;
  floatingBot.addEventListener("click", () => {
    if (floatingBot.dataset.dragged === "true") { floatingBot.dataset.dragged = "false"; return; }
    openPage("bot");
  });
  floatingBot.addEventListener("pointerdown", e => {
    dragging = true; moved = false;
    const r = floatingBot.getBoundingClientRect();
    sx = e.clientX; sy = e.clientY; il = r.left; it = r.top;
    floatingBot.style.right = "auto"; floatingBot.style.bottom = "auto";
    floatingBot.style.left = `${r.left}px`; floatingBot.style.top = `${r.top}px`;
    floatingBot.setPointerCapture(e.pointerId);
  });
  floatingBot.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.hypot(dx, dy) > 5) moved = true;
    floatingBot.style.left = `${clamp(il + dx, 0, window.innerWidth - floatingBot.offsetWidth)}px`;
    floatingBot.style.top = `${clamp(it + dy, 0, window.innerHeight - floatingBot.offsetHeight)}px`;
  });
  const stop = () => { if (!dragging) return; dragging = false; if (moved) floatingBot.dataset.dragged = "true"; };
  floatingBot.addEventListener("pointerup", stop);
  floatingBot.addEventListener("pointercancel", stop);
}

/* Settings */
let currentSettings = { ...DEFAULT_SETTINGS, ...readStorage(STORAGE_KEYS.settings, DEFAULT_SETTINGS) };
let customFontUrl = null;

function applySettings(s) {
  const color = s.color || DEFAULT_SETTINGS.color;
  const blur = Number(s.blur ?? DEFAULT_SETTINGS.blur);
  const opacity = Number(s.opacity ?? DEFAULT_SETTINGS.opacity);
  document.documentElement.style.setProperty("--theme-color", color);
  document.documentElement.style.setProperty("--glass-blur", `${blur}px`);
  document.documentElement.style.setProperty("--glass-opacity", String(opacity / 100));
  if (getElement("themeColor")) getElement("themeColor").value = color;
  if (getElement("themeColorValue")) getElement("themeColorValue").textContent = color.toUpperCase();
  if (getElement("blurRange")) getElement("blurRange").value = blur;
  if (getElement("blurValue")) getElement("blurValue").textContent = `${blur}px`;
  if (getElement("opacityRange")) getElement("opacityRange").value = opacity;
  if (getElement("opacityValue")) getElement("opacityValue").textContent = `${opacity}%`;
  document.body.style.backgroundImage = s.background ? `linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.8)), url("${s.background}")` : "";
}

on("themeColor", "input", e => { currentSettings.color = e.target.value; applySettings(currentSettings); });
on("blurRange", "input", e => { currentSettings.blur = Number(e.target.value); applySettings(currentSettings); });
on("opacityRange", "input", e => { currentSettings.opacity = Number(e.target.value); applySettings(currentSettings); });
on("backgroundUpload", "change", async e => {
  const f = e.target.files?.[0];
  if (!f) return;
  if (!["image/jpeg", "image/png"].includes(f.type)) { await RonasUI.alert("Gunakan gambar JPG atau PNG.", "Format"); e.target.value = ""; return; }
  if (f.size > APP_CONFIG.maxBgBytes) { await RonasUI.alert("Ukuran maksimal 2 MB.", "Ukuran"); e.target.value = ""; return; }
  const r = new FileReader();
  r.onload = () => { currentSettings.background = r.result; applySettings(currentSettings); };
  r.readAsDataURL(f);
});
on("removeBackground", "click", () => { currentSettings.background = ""; applySettings(currentSettings); });
on("fontUpload", "change", async e => {
  const f = e.target.files?.[0];
  if (!f) return;
  if (!/\.(ttf|otf|woff|woff2)$/i.test(f.name)) { await RonasUI.alert("Format font tidak didukung.", "Font"); e.target.value = ""; return; }
  if (f.size > APP_CONFIG.maxFontBytes) { await RonasUI.alert("Ukuran font maksimal 3 MB.", "Font"); e.target.value = ""; return; }
  if (customFontUrl) URL.revokeObjectURL(customFontUrl);
  customFontUrl = URL.createObjectURL(f);
  const font = new FontFace("RonasCustomFont", `url("${customFontUrl}")`);
  font.load().then(lf => {
    document.fonts.add(lf);
    document.body.style.fontFamily = '"RonasCustomFont", Arial, sans-serif';
    RonasUI.alert("Font berhasil diterapkan.", "Font Custom");
  });
});
on("removeFont", "click", () => {
  document.body.style.fontFamily = "";
  if (customFontUrl) { URL.revokeObjectURL(customFontUrl); customFontUrl = null; }
});
on("saveSettings", "click", () => {
  writeStorage(STORAGE_KEYS.settings, currentSettings);
  showMessage(getElement("settingsFeedback"), "Pengaturan berhasil disimpan.");
});
on("resetSettings", "click", async () => {
  const ok = await RonasUI.confirm("Kembalikan pengaturan ke bawaan?", "Reset Pengaturan");
  if (!ok) return;
  currentSettings = { ...DEFAULT_SETTINGS };
  writeStorage(STORAGE_KEYS.settings, currentSettings);
  applySettings(currentSettings);
  showMessage(getElement("settingsFeedback"), "Pengaturan direset.");
});

/* ============================================================================
   16. GLOBAL AUTH GATE & CHAT PUBLIC
============================================================================ */

async function hashPassword(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function getSessionUser() {
  return readStorage(STORAGE_KEYS.session, null);
}

function setSessionUser(user) {
  if (user) writeStorage(STORAGE_KEYS.session, user);
  else localStorage.removeItem(STORAGE_KEYS.session);
}

function syncChatAuthUI() {
  const user = getSessionUser();
  const chatGate = getElement("chatAuthGate");
  const chatRoom = getElement("chatRoomWrap");
  const activeUserEl = getElement("chatActiveUser");

  if (user && user.username) {
    chatGate?.classList.add("hidden");
    chatRoom?.classList.remove("hidden");
    if (activeUserEl) activeUserEl.textContent = `@${user.username}`;
    renderChatMessages();
  } else {
    chatGate?.classList.remove("hidden");
    chatRoom?.classList.add("hidden");
  }
}

function showGateAfterLoader() {
  const gate = getElement("globalAuthGate");
  const user = getSessionUser();

  if (user && user.username) {
    gate?.classList.add("hidden");
    app?.classList.remove("hidden");
    EdgeScrollFocus.schedule();
  } else {
    app?.classList.add("hidden");
    gate?.classList.remove("hidden");
  }

  syncChatAuthUI();
}

function openForgotPasswordWA(identifierValue) {
  const target = (identifierValue || "").trim() || "<email atau usn>";
  const msg = `delokno pw akun ku sing usn/email e ${target}`;
  window.open(`https://wa.me/${APP_CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
}

function bindAuthForm(prefix) {
  const form = getElement(`${prefix}AuthForm`);
  if (!form) return;

  let mode = "login";
  const tabLogin = getElement(`${prefix}TabLogin`);
  const tabRegister = getElement(`${prefix}TabRegister`);
  const userWrap = getElement(`${prefix}UsernameWrap`);
  const userInput = getElement(`${prefix}Username`);
  const idLabel = getElement(`${prefix}IdentifierLabel`);
  const idInput = getElement(`${prefix}Identifier`);
  const passInput = getElement(`${prefix}Password`);
  const forgotRow = getElement(`${prefix}ForgotRow`);
  const forgotBtn = getElement(`${prefix}ForgotBtn`);
  const titleEl = getElement(`${prefix}Title`) || getElement(`${prefix}AuthTitle`);
  const subtitleEl = getElement(`${prefix}Subtitle`) || getElement(`${prefix}AuthSubtitle`);
  const submitBtn = getElement(`${prefix}SubmitBtn`) || getElement(`${prefix}AuthSubmit`);
  const feedback = getElement(`${prefix}Feedback`) || getElement(`${prefix}AuthFeedback`);

  function setMode(next) {
    mode = next;
    const isReg = mode === "register";
    tabLogin?.classList.toggle("active", !isReg);
    tabRegister?.classList.toggle("active", isReg);
    userWrap?.classList.toggle("hidden", !isReg);
    if (userInput) userInput.required = isReg;
    forgotRow?.classList.toggle("hidden", isReg);

    if (titleEl) titleEl.textContent = isReg ? "Buat Akun Baru" : "Masuk Akun";
    if (subtitleEl) {
      subtitleEl.textContent = isReg
        ? "Daftar akun baru agar tersimpan ke database."
        : "Buat akun baru atau masuk ke akun yang sudah terdaftar.";
    }
    if (idLabel) idLabel.textContent = isReg ? "EMAIL" : "USERNAME ATAU EMAIL";
    if (idInput) idInput.type = isReg ? "email" : "text";
    if (submitBtn) submitBtn.textContent = isReg ? "DAFTAR AKUN" : "MASUK";
    hideMessage(feedback);
  }

  tabLogin?.addEventListener("click", () => setMode("login"));
  tabRegister?.addEventListener("click", () => setMode("register"));
  forgotBtn?.addEventListener("click", () => openForgotPasswordWA(idInput?.value));

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const username = (userInput?.value || "").trim().toLowerCase();
    const identifier = (idInput?.value || "").trim().toLowerCase();
    const password = passInput?.value || "";

    if (mode === "register" && !identifier.includes("@")) {
      return showMessage(feedback, "Masukkan email yang valid.");
    }

    if (submitBtn) submitBtn.disabled = true;
    showMessage(feedback, mode === "register" ? "Menyimpan akun..." : "Memeriksa akun...");

    try {
      const passwordHash = await hashPassword(`${identifier}:${password}`);
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, username, identifier, passwordHash })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal autentikasi");

      setSessionUser(data.user);
      form.reset();
      hideMessage(feedback);
      showGateAfterLoader();
    } catch (err) {
      showMessage(feedback, err.message || "Gagal terhubung ke server auth.");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

function renderChatMessages() {
  const box = getElement("chatMessages");
  if (!box) return;

  const user = getSessionUser();
  const list = readStorage(STORAGE_KEYS.chatMessages, []);
  box.replaceChildren();

  if (!list.length) {
    box.appendChild(createEl("p", "empty-state", "Belum ada pesan. Mulai obrolan pertama."));
    return;
  }

  list.forEach(item => {
    const isMe = user && item.username === user.username;
    const wrap = createEl("div", `bot-message ${isMe ? "bot-message-user" : "bot-message-assistant"}`);
    const avatar = createEl("div", "bot-message-avatar", (item.username || "?").slice(0, 2).toUpperCase());
    const content = createEl("div", "bot-message-content");
    const header = createEl("strong", "", `@${item.username} · ${item.time || ""}`);
    const body = createEl("p", "", item.text);
    content.append(header, body);
    wrap.append(avatar, content);
    box.appendChild(wrap);
  });

  box.scrollTop = box.scrollHeight;
}

on("chatSendForm", "submit", e => {
  e.preventDefault();
  const user = getSessionUser();
  const input = getElement("chatInput");
  const text = (input?.value || "").trim();
  if (!user || !text) return;

  const list = readStorage(STORAGE_KEYS.chatMessages, []);
  list.push({
    username: user.username,
    text,
    time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
  });
  writeStorage(STORAGE_KEYS.chatMessages, list.slice(-100));
  if (input) input.value = "";
  renderChatMessages();
});

on("chatLogoutBtn", "click", async () => {
  const ok = await RonasUI.confirm("Keluar dari akun sekarang?", "Keluar Akun");
  if (!ok) return;
  setSessionUser(null);
  showGateAfterLoader();
});

/* ============================================================================
   17. BOOTSTRAP
============================================================================ */

applyInAppLogos();
applySettings(currentSettings);
RonasUI.upgradeAllSelects();
installButtonPressFx();
EdgeScrollFocus.init();
bindAuthForm("gate");
bindAuthForm("chat");
syncChatAuthUI();
document.title = APP_CONFIG.name;

