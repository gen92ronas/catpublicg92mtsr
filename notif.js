"use strict";
(() => {
  const box = document.getElementById("chatMessages");
  const header = document.querySelector("#chatRoomWrap .bot-chat-header");
  if (!box || !header || !("Notification" in window) || !("serviceWorker" in navigator)) return;

  navigator.serviceWorker.register("sw.js").catch(() => {});

  const tombol = document.createElement("button");
  tombol.type = "button";
  tombol.className = "secondary-button";
  tombol.style.cssText = "padding:6px 12px;font-size:12px;margin-top:0;";
  const label = () => {
    tombol.textContent = Notification.permission === "granted" ? "NOTIF AKTIF" : "AKTIFKAN NOTIF";
  };
  tombol.addEventListener("click", async () => {
    const izin = await Notification.requestPermission();
    label();
    if (izin === "denied") alert("Notifikasi diblokir. Izinkan lewat pengaturan situs di Chrome.");
  });
  label();
  header.append(tombol);

  let terakhir = null;
  new MutationObserver(async () => {
    const semua = box.querySelectorAll(".bot-message");
    if (!semua.length) return;
    const pesan = semua[semua.length - 1];
    const tanda = pesan.textContent;
    const baru = terakhir !== null && tanda !== terakhir;
    terakhir = tanda;
    if (!baru || pesan.classList.contains("bot-message-user")) return;
    const sedangDibaca = !document.hidden && box.offsetParent !== null;
    if (sedangDibaca || Notification.permission !== "granted") return;
    const reg = await navigator.serviceWorker.ready;
    reg.showNotification(pesan.querySelector("strong").textContent, {
      body: pesan.querySelector("p").textContent,
      icon: "icon-192.png",
      tag: "chat-92",
      renotify: true
    });
  }).observe(box, { childList: true });
})();
