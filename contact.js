document.querySelector('#contact-year').textContent = new Date().getFullYear();

document.addEventListener('mousemove', event => {
  const glow = document.querySelector('.cursor-glow');
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

window.addEventListener('scroll', () => {
  document.querySelector('.site-header').classList.toggle('scrolled', scrollY > 24);
}, { passive: true });

document.querySelector('#newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  const email = new FormData(event.currentTarget).get('email');
  document.querySelector('#newsletter-note').textContent = 'Opening your email app …';
  window.location.href = `mailto:mgmt@twosides.de?subject=${encodeURIComponent('Newsletter signup')}&body=${encodeURIComponent(`Please add ${email} to the Two Sides newsletter.`)}`;
});
