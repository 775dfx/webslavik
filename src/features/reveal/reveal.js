export function setupRevealOnScroll() {
  const options = { threshold: 0.2 };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, options);
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}
