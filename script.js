const heroImageCurrent = document.getElementById('heroImageCurrent');
const heroImageNext = document.getElementById('heroImageNext');

const heroImages = [
  './image/kit.png',
  './image/eco-hamper.png',
  './image/bottle.png',
  './image/perfume.png',
  './image/eatable-hamper.png',
  './image/bag.png',
  './image/trolley.png'
];

let currentIndex = 0;

setInterval(() => {
  const nextIndex = (currentIndex + 1) % heroImages.length;

  heroImageNext.src = heroImages[nextIndex];
  heroImageNext.classList.remove('slide-center');
  heroImageNext.classList.add('slide-right-start');

  void heroImageNext.offsetWidth;

  heroImageCurrent.classList.add('slide-left-out');
  heroImageNext.classList.remove('slide-right-start');
  heroImageNext.classList.add('slide-center');

  setTimeout(() => {
    heroImageCurrent.src = heroImages[nextIndex];
    heroImageCurrent.classList.remove('slide-left-out');
    heroImageCurrent.classList.add('slide-center');
    heroImageNext.classList.remove('slide-center');

    currentIndex = nextIndex;
  }, 600);
}, 2000);
