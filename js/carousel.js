document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".carousel .slide");
  const prev = document.querySelector(".arrow.prev");
  const next = document.querySelector(".arrow.next");

  let current = 0;
  let timer;

  function showSlide(index) {
    slides.forEach(s => s.classList.remove("active"));
    slides[index].classList.add("active");
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
  }

  function prevSlide() {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
  }

  function start() {
    timer = setInterval(nextSlide, 4000);
  }

  function stop() {
    clearInterval(timer);
  }

  next.onclick = () => { stop(); nextSlide(); start(); };
  prev.onclick = () => { stop(); prevSlide(); start(); };

  showSlide(current);
  start();
});
