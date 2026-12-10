const reruns = [
  ["Tulu", "30/11/2026", "tulu.png"],
  ["Daffodil", "01/12/2026", "daffodil.png"],
  ["Sorel", "02/12/2026", "sorel.jpg"],
  ["Lily", "03/12/2026", "lily.png"],
  ["Murphy", "04/12/2026", "murphy.png"],
  ["Wanda", "05/12/2026", "wanda.png"],
  ["Salvador", "06/12/2026", "salvador.png"],
  ["24", "07/12/2026", "24.png"],
  ["Thais", "08/12/2026", "thais.webp"],
  ["Miryam", "09/12/2026", "miryam.png"],
  ["Horla", "10/12/2026", "horla.png"],
  ["Ryker", "11/12/2026", "ryker.png"],
  ["Hameln", "13/12/2026", "hameln.png"],
  ["Helot: Catena", "14/12/2026", "helot-catena.png"],
  ["Tawil", "15/12/2026", "tawil.png"],
  ["Doll: Inferno", "16/12/2026", "doll-infierno.png"],
  ["Clementine", "17/12/2026", "clementine.png"],
  ["Corposant", "18/12/2026", "corposant.webp"],
  ["Castor", "19/12/2026", "castor.webp"],
  ["Doresain", "20/12/2026", "doresain.png"],
  ["Kathigu-Ra", "21/12/2026", "kathigu-ra.png"],
  ["Pickman", "22/12/2026", "pickman.webp"],
  ["Pollux", "23/12/2026", "pollux.webp"],
  ["Murphy: Fauxborn", "24/12/2026", "murphy-fauxborn.png"],
  ["Mouchette", "25/12/2026", "mouchette.png"],
  ["Xu", "26/12/2026", "xu.webp"],
  ["Vortice", "27/12/2026", "vortice.png"],
  ["Arachne", "28/12/2026", "arachne.png"],
  ["Saya", "29/12/2026", "saya.webp"],
  ["Pontos", "30/12/2026", "pontos.png"],
  ["Lotan: Cetarchon", "31/12/2026", "lotan-cetarchon.png"],
  ["Caraboo", "01/01/2027", "caraboo.webp"],
  ["Ogier: Oathbound", "02/01/2027", "ogier-oathbound.png"],
  ["Vivian", "03/01/2027", "vivian.webp"],
  ["Tulu", "04/01/2027", "tulu.png"],
];

const carousel = document.querySelector('#fechas-reruns');
const image = carousel.querySelector('#rerun-image');
const artPanel = image.parentElement;
const date = carousel.querySelector('#rerun-date');
const name = carousel.querySelector('#rerun-name');
const position = carousel.querySelector('#rerun-position');
const optimized = {"24.png":"previews/24.webp","arachne.png":"previews/arachne.webp","clementine.png":"previews/clementine.webp","daffodil.png":"previews/daffodil.webp","doll-infierno.png":"previews/doll-infierno.webp","doresain.png":"previews/doresain.webp","hameln.png":"previews/hameln.webp","helot-catena.png":"previews/helot-catena.webp","horla.png":"previews/horla.webp","kathigu-ra.png":"previews/kathigu-ra.webp","lily.png":"previews/lily.webp","lotan-cetarchon.png":"previews/lotan-cetarchon.webp","miryam.png":"previews/miryam.webp","mouchette.png":"previews/mouchette.webp","murphy-fauxborn.png":"previews/murphy-fauxborn.webp","murphy.png":"previews/murphy.webp","ogier-oathbound.png":"previews/ogier-oathbound.webp","pontos.png":"previews/pontos.webp","ryker.png":"previews/ryker.webp","salvador.png":"previews/salvador.webp","tawil.png":"previews/tawil.webp","tulu.png":"previews/tulu.webp","vortice.png":"previews/vortice.webp","wanda.png":"previews/wanda.webp"};
const colombiaDateTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'America/Bogota',
  year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
});
const dateNumber = value => {
  const [day, month, year] = value.split('/').map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
};
function scheduledIndex(now = new Date()) {
  const parts = Object.fromEntries(colombiaDateTime.formatToParts(now).map(part => [part.type, part.value]));
  const today = Math.floor(Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day)) / 86400000);
  const displayDate = today + (Number(parts.hour) >= 20 ? 1 : 0);
  let index = 0;
  for (let i = 0; i < reruns.length; i++) {
    if (dateNumber(reruns[i][1]) > displayDate) break;
    index = i;
  }
  return index;
}
let current = scheduledIndex();
let activated = false;
let cutoffTimer;

function loadActiveImage() {
  if (!activated) return;
  const original = reruns[current][2];
  const base = 'assets/reruns/';
  const source = base + (optimized[original] || original);
  if (image.getAttribute('src') === source || image.getAttribute('src') === base + original) return;
  artPanel.setAttribute('aria-busy', 'true');
  image.dataset.original = base + original;
  image.src = source;
}

image.addEventListener('load', () => artPanel.removeAttribute('aria-busy'));
image.addEventListener('error', () => {
  if (image.dataset.original && image.getAttribute('src') !== image.dataset.original) {
    image.src = image.dataset.original;
  } else {
    artPanel.removeAttribute('aria-busy');
  }
});
function show(index) {
  current = (index + reruns.length) % reruns.length;
  const [character, rerunDate] = reruns[current];
  image.alt = 'Imagen de ' + character;
  date.textContent = rerunDate;
  name.textContent = character;
  position.textContent = (current + 1) + ' de ' + reruns.length;
  loadActiveImage();
}
function scheduleCutoff() {
  window.clearTimeout(cutoffTimer);
  const now = new Date();
  const parts = Object.fromEntries(colombiaDateTime.formatToParts(now).map(part => [part.type, part.value]));
  const seconds = Number(parts.hour) * 3600 + Number(parts.minute) * 60 + Number(parts.second);
  const cutoff = 20 * 3600;
  const remaining = seconds < cutoff ? cutoff - seconds : 86400 - seconds + cutoff;
  cutoffTimer = window.setTimeout(() => {
    show(scheduledIndex());
    scheduleCutoff();
  }, Math.max(1000, remaining * 1000 - now.getMilliseconds() + 50));
}
carousel.querySelector('#rerun-previous').addEventListener('click', () => show(current - 1));
carousel.querySelector('#rerun-next').addEventListener('click', () => show(current + 1));
show(current);
scheduleCutoff();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  show(scheduledIndex());
  scheduleCutoff();
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      activated = true;
      observer.disconnect();
      loadActiveImage();
    }
  }, {rootMargin: '80px 0px'});
  observer.observe(artPanel);
} else {
  activated = true;
  loadActiveImage();
}
