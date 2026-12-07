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
  ["Doll: Infierno", "16/12/2026", "doll-infierno.png"],
  ["Clementine", "17/12/2026", "clementine.png"],
  ["Corposant", "18/12/2026", "corposant.webp"],
  ["Castor", "19/12/2026", "castor.webp"],
  ["Doresain", "20/12/2026", "doresain.png"],
  ["Kathigu-Ra", "21/12/2026", "kathigu-ra.png"],
  ["Pickman", "22/12/2026", "pickman.webp"],
  ["Pollux", "23/12/2026", "pollux.webp"],
  ["Murphy: Falso nacido", "24/12/2026", "murphy-fauxborn.png"],
  ["Mouchette", "25/12/2026", "mouchette.png"],
  ["Xu", "26/12/2026", "xu.webp"],
  ["Vórtice", "27/12/2026", "vortice.png"],
  ["Arachne", "28/12/2026", "arachne.png"],
  ["Saya", "29/12/2026", "saya.webp"],
  ["Pontos", "30/12/2026", "pontos.png"],
  ["Lotan: Cetarchon", "31/12/2026", "lotan-cetarchon.png"],
  ["Caraboo", "01/01/2027", "caraboo.webp"],
  ["Ogier: Juramentado", "02/01/2027", "ogier-oathbound.png"],
  ["Vivian", "03/01/2027", "vivian.webp"],
  ["Tulu", "04/01/2027", "tulu.png"],
];

const carousel = document.querySelector('#fechas-reruns');
const image = carousel.querySelector('#rerun-image');
const date = carousel.querySelector('#rerun-date');
const name = carousel.querySelector('#rerun-name');
const position = carousel.querySelector('#rerun-position');
let current = 0;
function show(index) {
  current = (index + reruns.length) % reruns.length;
  const [character, rerunDate, art] = reruns[current];
  image.src = 'assets/reruns/' + art;
  image.alt = 'Imagen de ' + character;
  date.textContent = rerunDate;
  name.textContent = character;
  position.textContent = (current + 1) + ' de ' + reruns.length;
}
carousel.querySelector('#rerun-previous').addEventListener('click', () => show(current - 1));
carousel.querySelector('#rerun-next').addEventListener('click', () => show(current + 1));
show(current);
