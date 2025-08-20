document.addEventListener("DOMContentLoaded", function () {
    const lazyElements = document.querySelectorAll('.lazy-load');
    const lazyElementsRight = document.querySelectorAll('.lazy-load-right');
    const lazyElementsLeft = document.querySelectorAll('.lazy-load-left');

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    lazyElements.forEach(el => observer.observe(el));
    lazyElementsRight.forEach(el => observer.observe(el));
    lazyElementsLeft.forEach(el => observer.observe(el));
  });