const slides = Array.from(document.querySelectorAll(".slide"));
const currentEl = document.getElementById("current");
const totalEl = document.getElementById("total");
const progressBar = document.getElementById("progressBar");
const deck = document.getElementById("deck");

let current = 0;
let touchStartX = 0;

totalEl.textContent = String(slides.length);

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === current);
  });
  currentEl.textContent = String(current + 1);
  progressBar.style.width = `${((current + 1) / slides.length) * 100}%`;
}

function nextSlide() {
  showSlide(current + 1);
}

function prevSlide() {
  showSlide(current - 1);
}

document.getElementById("nextBtn").addEventListener("click", nextSlide);
document.getElementById("prevBtn").addEventListener("click", prevSlide);

document.getElementById("fullBtn").addEventListener("click", async () => {
  if (!document.fullscreenElement) {
    await deck.requestFullscreen();
  } else {
    await document.exitFullscreen();
  }
});

document.addEventListener("keydown", (event) => {
  if (["ArrowRight", "PageDown", " "].includes(event.key)) {
    event.preventDefault();
    nextSlide();
  }
  if (["ArrowLeft", "PageUp"].includes(event.key)) {
    event.preventDefault();
    prevSlide();
  }
  if (event.key === "Home") {
    event.preventDefault();
    showSlide(0);
  }
  if (event.key === "End") {
    event.preventDefault();
    showSlide(slides.length - 1);
  }
});

deck.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

deck.addEventListener("touchend", (event) => {
  const delta = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(delta) < 60) return;
  if (delta < 0) {
    nextSlide();
  } else {
    prevSlide();
  }
}, { passive: true });

showSlide(0);
