"use strict";
(() => {
  // ===== ISI 2 BARIS INI (Supabase > tombol Connect) =====
  const SUPABASE_URL = "https://utrqxmmfisjbqvazmcjw.supabase.co";
  const SUPABASE_KEY = "sb_publishable_VvIAvOg0tjDnZRTPiJWOgw_OQCA5dYl";
  // =======================================================

  const siap = SUPABASE_URL.startsWith("https://") && window.supabase;
  const sb = siap ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
  const el = id => document.getElementById(id);
  let user = null;
  let mode = "login";

  // Lepas event lama dari script.js
  ["chatAuthGate", "chatRoomWrap"].forEach(id => el(id).replaceWith(el(id).cloneNode(true)));

  async function muatPesan() {
    if (!sb || !user) return;
    const { data, error } = await sb.from("room_chat")
      .select("id,pengirim,isi,dibuat,profiles(nama)")
      .order("id", { ascending: false }).limit(100);
    const box = el("chatMessages");
    box.replaceChildren();
    if (error) return box.append(createEl("p", "empty-state", "Gagal memuat: " + error.message));
    if (!data.length) return box.append(createEl("p", "empty-state", "Belum ada pesan."));
    data.reverse().forEach(m => {
      const nama = m.profiles?.nama || "anggota";
      const jam = new Date(m.dibuat).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
      const wrap = createEl("div", "bot-message " + (m.pengirim === user.id ? "bot-message-user" : "bot-message-assistant"));
      const isi = createEl("div", "bot-message-content");
      isi.append(createEl("strong", "", `@${nama} · ${jam}`), createEl("p", "", m.isi));
      wrap.append(createEl("div", "bot-message-avatar", nama.slice(0, 2).toUpperCase()), isi);
      box.append(wrap);
    });
    box.scrollTop = box.scrollHeight;
  }

  function tampilan() {
    el("chatAuthGate").classList.toggle("hidden", !!user);
    el("chatRoomWrap").classList.toggle("hidden", !user);
    if (!user) return;
    el("chatActiveUser").textContent = "@" + (user.user_metadata.username || "anggota");
    muatPesan();
  }

  // Perbaiki script.js: aplikasi harus tetap tampil walau belum login
  window.syncChatAuthUI = tampilan;
  window.showGateAfterLoader = () => { el("app").classList.remove("hidden"); tampilan(); };

  const pesan = teks => showMessage(el("chatAuthFeedback"), teks);

  function setMode(baru) {
    mode = baru;
    const daftar = mode === "register";
    el("chatTabLogin").classList.toggle("active", !daftar);
    el("chatTabRegister").classList.toggle("active", daftar);
    el("chatUsernameWrap").classList.toggle("hidden", !daftar);
    el("chatForgotRow").classList.toggle("hidden", daftar);
    el("chatAuthTitle").textContent = daftar ? "Buat Akun Baru" : "Masuk Akun";
    el("chatAuthSubmit").textContent = daftar ? "DAFTAR AKUN" : "MASUK";
    el("chatIdentifierLabel").textContent = "EMAIL";
    hideMessage(el("chatAuthFeedback"));
  }
  el("chatIdentifier").type = "email";
  el("chatIdentifier").placeholder = "nama@domain.com";
  setMode("login");
  el("chatTabLogin").addEventListener("click", () => setMode("login"));
  el("chatTabRegister").addEventListener("click", () => setMode("register"));

  el("chatForgotBtn").addEventListener("click", () => {
    const teks = "Min, aku lupa password akun " + el("chatIdentifier").value.trim();
    window.open(`https://wa.me/${APP_CONFIG.whatsapp}?text=${encodeURIComponent(teks)}`, "_blank", "noopener");
  });

  el("chatAuthForm").addEventListener("submit", async e => {
    e.preventDefault();
    if (!sb) return pesan("Supabase belum diisi di chat.js.");
    const email = el("chatIdentifier").value.trim().toLowerCase();
    const password = el("chatPassword").value;
    const username = el("chatUsername").value.trim().toLowerCase();
    if (mode === "register" && !/^[a-z0-9_]{3,20}$/.test(username))
      return pesan("Username 3-20 karakter: huruf, angka, atau _");

    el("chatAuthSubmit").disabled = true;
    pesan("Memproses...");
    const { data, error } = mode === "register"
      ? await sb.auth.signUp({ email, password, options: { data: { username } } })
      : await sb.auth.signInWithPassword({ email, password });
    el("chatAuthSubmit").disabled = false;

    if (error) return pesan(mode === "register"
      ? "Gagal daftar. Username atau email mungkin sudah dipakai. (" + error.message + ")"
      : "Gagal masuk: " + error.message);
    if (!data.session) return pesan("Cek email untuk konfirmasi, lalu login.");
    el("chatAuthForm").reset();
    hideMessage(el("chatAuthFeedback"));
  });

  el("chatSendForm").addEventListener("submit", async e => {
    e.preventDefault();
    const input = el("chatInput");
    const isi = input.value.trim();
    if (!sb || !user || !isi) return;
    const { error } = await sb.from("room_chat").insert({ isi });
    if (error) return RonasUI.alert("Pesan gagal terkirim: " + error.message);
    input.value = "";
    muatPesan();
  });
  el("chatInput").maxLength = 500;

  el("chatLogoutBtn").addEventListener("click", async () => {
    if (await RonasUI.confirm("Keluar dari akun sekarang?", "Keluar Akun")) await sb?.auth.signOut();
  });

  if (sb) {
    sb.auth.onAuthStateChange((_, sesi) => {
      user = sesi?.user || null;
      setTimeout(tampilan, 0);
    });
    sb.channel("room")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "room_chat" }, muatPesan)
      .subscribe();
  }
  tampilan();

  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
