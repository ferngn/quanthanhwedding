const cover = document.getElementById("cover");
const openButton = document.getElementById("openButton");
const weddingMusic = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
function updateMusicButton(playing) {
  musicToggle.textContent = playing ? "Tắt nhạc" : "Phát nhạc";
  musicToggle.setAttribute("aria-pressed", String(playing));
}
musicToggle.addEventListener("click", () => {
  if (weddingMusic.paused) weddingMusic.play().then(() => updateMusicButton(true)).catch(() => updateMusicButton(false));
  else { weddingMusic.pause(); updateMusicButton(false); }
});
openButton.addEventListener("click", () => {
  weddingMusic.play().then(() => updateMusicButton(true)).catch(() => updateMusicButton(false));
  cover.classList.add("open");
  setTimeout(() => cover.remove(), 900);
});
if (new URLSearchParams(location.search).get("open") === "1") {
  cover.classList.add("open");
  setTimeout(() => cover.remove(), 900);
}

const photos = Array.from({ length: 10 }, (_, i) => `assets/photo${i + 1}.jpg`);
const albumTrack = document.getElementById("albumTrack");
photos.forEach(src => {
  const img = document.createElement("img");
  img.src = src;
  img.alt = "Ảnh cưới";
  albumTrack.appendChild(img);
});
let albumIndex = 0;
function updateAlbum() {
  const current = (albumIndex % photos.length + photos.length) % photos.length;
  Array.from(albumTrack.children).forEach((img, index) => {
    let offset = (index - current + photos.length) % photos.length;
    if (offset > photos.length / 2) offset -= photos.length;
    img.className = "";
    if (offset === 0) img.classList.add("is-current");
    else if (offset === 1) img.classList.add("is-next");
    else if (offset === -1) img.classList.add("is-prev");
    else if (offset === 2) img.classList.add("is-far-next");
    else if (offset === -2) img.classList.add("is-far-prev");
    else img.classList.add("is-hidden");
  });
  document.getElementById("albumCount").textContent = `${current + 1} / 10`;
}
updateAlbum();
let albumTimer;
function showAlbumPhoto(direction) {
  albumIndex += direction;
  albumTrack.classList.add("is-changing");
  updateAlbum();
  setTimeout(() => albumTrack.classList.remove("is-changing"), 350);
  clearInterval(albumTimer);
  albumTimer = setInterval(() => showAlbumPhoto(1), 3500);
}
document.getElementById("albumPrev").addEventListener("click", () => showAlbumPhoto(-1));
document.getElementById("albumNext").addEventListener("click", () => showAlbumPhoto(1));
albumTimer = setInterval(() => showAlbumPhoto(1), 3500);

const calendarDays = document.getElementById("calendarDays");
for (let i = 0; i < 4; i++) calendarDays.appendChild(Object.assign(document.createElement("span"), { className:"empty", textContent:"" }));
for (let day = 1; day <= 31; day++) {
  const span = document.createElement("span");
  if (day === 16) {
    span.className = "selected";
    span.innerHTML = "<strong>16</strong>";
  } else span.textContent = day;
  calendarDays.appendChild(span);
}

function updateCountdown() {
  const event = new Date("2027-01-16T16:30:00+07:00").getTime();
  let diff = Math.max(0, event - Date.now());
  const days = Math.floor(diff / 86400000); diff %= 86400000;
  const hours = Math.floor(diff / 3600000); diff %= 3600000;
  const minutes = Math.floor(diff / 60000); diff %= 60000;
  const seconds = Math.floor(diff / 1000);
  document.getElementById("countdown").textContent = `${days} ngày ${hours} giờ ${minutes} phút ${seconds} giây`;
}
updateCountdown();
setInterval(updateCountdown, 1000);

const modal = document.getElementById("modal");
document.getElementById("rsvpButton").addEventListener("click", () => { modal.classList.add("show"); modal.setAttribute("aria-hidden","false"); });
document.getElementById("modalClose").addEventListener("click", () => { modal.classList.remove("show"); modal.setAttribute("aria-hidden","true"); });
document.getElementById("confirmRsvp").addEventListener("click", () => modal.classList.remove("show"));
modal.addEventListener("click", e => { if (e.target === modal) modal.classList.remove("show"); });

document.getElementById("sendWish").addEventListener("click", () => {
  const name = document.getElementById("guestName").value.trim();
  const message = document.getElementById("guestMessage").value.trim();
  if (!name || !message) return;
  const item = document.createElement("div");
  item.innerHTML = `<strong>${name}</strong><p>${message}</p>`;
  const list = document.getElementById("wishList");
  if (list.textContent.includes("Chưa có")) list.innerHTML = "";
  list.prepend(item);
  document.getElementById("guestName").value = "";
  document.getElementById("guestMessage").value = "";
});

function downloadImage(src, filename) {
  const a = document.createElement("a");
  a.href = src;
  a.download = filename;
  a.click();
}
