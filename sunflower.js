const petals = document.querySelectorAll('.petal');

// Random glowing effect on petals
setInterval(() => {
  petals.forEach(petal => {
    petal.style.filter = `drop-shadow(0 0 ${Math.random() * 25 + 10}px #fff176)`;
  });
}, 300);

// Gentle glowing background shift
const body = document.body;
let hue = 45;
setInterval(() => {
  hue += 1;
  body.style.background = `radial-gradient(circle at bottom, hsl(${hue}, 70%, 8%), #000)`;
}, 100);
