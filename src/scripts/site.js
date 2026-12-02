// Mobile menu, reveal-on-scroll and the contact form. No content lives here.
const root = document.documentElement;
root.classList.add('js');

// ----- Mobile menu -----
const menu = document.getElementById('mobile-menu');
const toggle = document.querySelector('.nav-toggle');
const closeBtn = menu?.querySelector('.mobile-menu-close');

function setMenu(open) {
  if (!menu) return;
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', String(!open));
  toggle?.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
  if (open) closeBtn?.focus();
  else toggle?.focus({ preventScroll: true });
}
toggle?.addEventListener('click', () => setMenu(true));
closeBtn?.addEventListener('click', () => setMenu(false));
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu?.classList.contains('open')) setMenu(false);
});

// ----- Reveal on scroll -----
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-in');
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  reveals.forEach((el) => io.observe(el));
  // Safety net: settle everything shortly after load, even if the page is never scrolled.
  setTimeout(() => reveals.forEach((el) => el.classList.add('reveal-in')), 1000);
} else {
  reveals.forEach((el) => el.classList.add('reveal-in'));
}

// ----- Contact form -----
// The site is static and stores nothing: a valid enquiry opens the visitor's email app with the message ready to send.
const form = document.querySelector('.contact-form');
if (form) {
  const status = form.querySelector('.form-status');
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const company = String(data.get('company') || '').trim();
    const message = String(data.get('message') || '').trim();
    const bad = [];
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    if (!name) bad.push('name');
    if (!emailOk(email)) bad.push('email');
    if (!message) bad.push('message');
    if (bad.length) {
      bad.forEach((id) => form.querySelector(`#${id}`)?.setAttribute('aria-invalid', 'true'));
      status.className = 'form-status err';
      status.textContent = 'Please add your name, a valid email address and a short message.';
      form.querySelector(`#${bad[0]}`)?.focus();
      return;
    }
    const to = form.dataset.email;
    const subject = `Consultation request from ${name}${company ? ` (${company})` : ''}`;
    const body = `${message}\n\n${name}\n${email}${company ? `\n${company}` : ''}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.className = 'form-status ok';
    status.textContent = `Thank you, ${name}. Your email app should open with your message ready to send. If it does not, email us at ${to}.`;
    form.reset();
  });
}

// ----- Hero questions: highlight one at a time -----
const questions = document.querySelectorAll('.question');
if (questions.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let current = 0;
  setInterval(() => {
    questions[current].classList.remove('is-active');
    current = (current + 1) % questions.length;
    questions[current].classList.add('is-active');
  }, 2800);
}
