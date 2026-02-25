/* ===================================================
   SKINTEL AI — Shared JavaScript
   =================================================== */

// ── Navbar scroll effect ──────────────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ── Hamburger / Mobile nav ────────────────────────
(function () {
  const btn = document.getElementById('hamburger');
  if (!btn) return;
  let menu = document.querySelector('.mobile-nav');
  if (!menu) {
    menu = document.createElement('nav');
    menu.className = 'mobile-nav';
    menu.innerHTML = `
      <a href="index.html">Home</a>
      <a href="quiz.html">Skin &amp; Hair Quiz</a>
      <a href="products.html">Products</a>
      <a href="chatbot.html">AI Advisor</a>
      <div class="nav-auth" style="display:flex;gap:10px;margin-top:8px;">
        <a href="login.html" class="btn-outline">Login</a>
        <a href="signup.html" class="btn-gold">Sign Up</a>
      </div>`;
    document.body.appendChild(menu);
  }
  btn.addEventListener('click', () => menu.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && !btn.contains(e.target)) menu.classList.remove('open');
  });
})();

// ── Active nav link ───────────────────────────────
(function () {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === page);
  });
})();

// ── Toast notifications ───────────────────────────
let _toast;
function showToast(msg, type = 'success') {
  if (!_toast) {
    _toast = document.createElement('div');
    _toast.className = 'toast';
    document.body.appendChild(_toast);
  }
  _toast.textContent = msg;
  _toast.className = `toast ${type}`;
  clearTimeout(_toast._t);
  setTimeout(() => _toast.classList.add('show'), 10);
  _toast._t = setTimeout(() => _toast.classList.remove('show'), 3600);
}

// ── Smooth scroll-reveal ─────────────────────────
function revealOnScroll() {
  const els = document.querySelectorAll('.feat-card, .step-item, .prod-card');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ${i * 0.07}s ease, transform 0.5s ${i * 0.07}s ease`;
    io.observe(el);
  });
}
document.addEventListener('DOMContentLoaded', revealOnScroll);
