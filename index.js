const phrases = [
  "Julian Robinson",
  "Robotics",
  "Computer Science Student",
  "Content Creator"
];

const el = document.querySelector(".flashingtext");
let i = 0;
let j = 0;
let isDeleting = false;

function typeLoop() {
  const text = phrases[i];

  el.textContent = text.slice(0, j);

  if (!isDeleting && j <= text.length) {
    j++;
  } else if (isDeleting && j > 0) {
    j--;
  }

  if (j > text.length) {
    isDeleting = true;
    setTimeout(typeLoop, 1200);
    return;
  }

  if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % phrases.length;
  }

  const speed = isDeleting ? 40 : 80;
  setTimeout(typeLoop, speed);
}

typeLoop();

