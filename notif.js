"use strict";
(() => {
  const box = document.getElementById("chatMessages");
  const header = document.querySelector("#chatRoomWrap .bot-chat-header");
  if (!box || !header || !("Notification" in window) || !("serviceWorker" in navigator)) return;

  navigator.serviceWorker.register("sw.js").catch(() => {});

  async function tampilkan(judul, isi) {
    const batas = new Promise((_, gagal) => setTimeout(() => gagal(new Error("sw.js tidak aktif, cek sudah diupload")), 5000));
    const reg = await Promise.race([navigator.serviceWorker.ready, batas]);
    await reg.showNotification(judul, { body: isi, icon: "icon-192.png", tag: "chat-92", renotify: true });
  }

  const tombol = document.createElement("button");
  tombol.type = "button";
  tombol.className = "secondary-button";
  tombol.style.cssText = "padding:6px 12px;font-size:12px;margin-top:0;";
  const label = () => {
    tombol.textContent = Notification.permission === "granted" ? "TES NOTIF" : "AKTIFKAN NOTIF";
  };
  tombol.addEventListener("click", async () => {
    const izin = await Notification.requestPermission();
    label();
    if (izin !== "granted") return alert("Izin notifikasi: " + izin + ". Izinkan lewat pengaturan situs di Chrome.");
    try {
      await tampilkan("Tes Notif RONAS 92", "Notifikasi berhasil");
      alert("Notif tes sudah dikirim. Kalau tidak muncul, cek pengaturan notifikasi Chrome di HP.");
    } catch (e) {
      alert("Gagal: " + e.message);
    }
  });
  label();
  header.append(tombol);

  let terakhir = null;
  new MutationObserver(() => {
    const semua = box.querySelectorAll(".bot-message");
    if (!semua.length) return;
    const pesan = semua[semua.length - 1];
    const tanda = pesan.textContent;
    const baru = terakhir !== null && tanda !== terakhir;
    terakhir = tanda;
    if (!baru || pesan.classList.contains("bot-message-user")) return;
    if (Notification.permission !== "granted") return;
    tampilkan(pesan.querySelector("strong").textContent, pesan.querySelector("p").textContent).catch(() => {});
  }).observe(box, { childList: true });
})();
