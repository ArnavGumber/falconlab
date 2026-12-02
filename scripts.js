const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const revealItems = document.querySelectorAll('.reveal');

  if (revealItems.length > 0) {
    revealItems.forEach((item) => {
      const siblings = Array.from(item.parentElement.children).filter((sibling) =>
        sibling.classList.contains('reveal')
      );
      const delay = Math.min(siblings.indexOf(item) * 70, 280);
      item.style.setProperty('--reveal-delay', `${delay}ms`);
    });

    document.documentElement.classList.add('motion-ready');

    const observer = new IntersectionObserver(
      (entries, activeObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          activeObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    revealItems.forEach((item) => observer.observe(item));
  }
}
