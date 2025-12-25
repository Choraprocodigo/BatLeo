document.querySelectorAll('[data-carousel]').forEach(carousel => {
  const slides = carousel.querySelector('.slides');
  const images = slides.children;
  let index = 0;

  carousel.querySelector('.next').addEventListener('click', () => {
    index = (index + 1) % images.length;
    slides.style.transform = `translateX(${-index * 100}%)`;
  });

  carousel.querySelector('.prev').addEventListener('click', () => {
    index = (index - 1 + images.length) % images.length;
    slides.style.transform = `translateX(${-index * 100}%)`;
  });
});
