/* ========================================
   YOUR STYLE - Premium Shoe Brand
   JavaScript - Animations & Interactions
   ======================================== */

// --------- Product Data ---------
const products = [
  {
    name: 'Shadow King',
    category: 'High-Top Streetwear',
    price: '$249',
    image: 'images/shoe1.png',
    desc: 'Dominate the streets with the Shadow King. Premium black leather upper with hand-stitched gold accents. Aggressive silhouette designed for those who refuse to blend in. Limited edition — once they\'re gone, they\'re gone.'
  },
  {
    name: 'Night Runner',
    category: 'Performance Elite',
    price: '$199',
    image: 'images/shoe2.png',
    desc: 'Engineered for speed. Built for style. The Night Runner features reactive cushioning and a sleek all-black chassis with gold sole detailing. From the track to the streets — unstoppable.'
  },
  {
    name: 'Gold Rush',
    category: 'Luxury Edition',
    price: '$329',
    image: 'images/shoe3.png',
    desc: 'Pure luxury meets raw street energy. The Gold Rush drops with a white-and-gold premium finish, hand-crafted with Italian leather and 24K gold-plated eyelets. For the truly elite.'
  },
  {
    name: 'Royal Stride',
    category: 'Premium Signature',
    price: '$289',
    image: 'images/shoe4.png',
    desc: 'Walk like royalty. The Royal Stride combines deep navy suede with metallic gold detailing for a shoe that commands attention with every step. Our signature piece — unapologetically bold.'
  }
];

// --------- DOM Elements ---------
const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');
const darkToggle = document.getElementById('darkToggle');
const heroParticles = document.getElementById('heroParticles');
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');

// --------- Loader ---------
window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 2200);
});

// --------- Custom Cursor ---------
let mouseX = 0, mouseY = 0;
let dotX = 0, dotY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  // Dot follows immediately
  dotX += (mouseX - dotX) * 0.9;
  dotY += (mouseY - dotY) * 0.9;
  cursorDot.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`;

  // Ring follows with lag
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;
  cursorRing.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;

  requestAnimationFrame(animateCursor);
}

if (window.innerWidth > 768) {
  animateCursor();

  // Hover effect on interactive elements
  const hoverTargets = document.querySelectorAll('a, button, .shoe-card');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
  });
}

// --------- Sticky Navbar ---------
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// --------- Mobile Menu ---------
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// --------- Dark Mode Toggle ---------
let isDark = false;
darkToggle.addEventListener('click', () => {
  isDark = !isDark;
  document.body.classList.toggle('dark-mode', isDark);
  darkToggle.textContent = isDark ? '☀' : '☾';
});

// --------- Hero Particles ---------
function createParticles() {
  const particleCount = window.innerWidth > 768 ? 50 : 25;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    const size = Math.random() * 3 + 1;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${Math.random() * 8 + 6}s`;
    particle.style.animationDelay = `${Math.random() * 8}s`;
    particle.style.opacity = Math.random() * 0.6 + 0.2;
    heroParticles.appendChild(particle);
  }
}
createParticles();

// --------- Scroll Reveal (Intersection Observer) ---------
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger animations for siblings
      const parent = entry.target.parentElement;
      const siblings = Array.from(parent.children).filter(child =>
        child.classList.contains('reveal') ||
        child.classList.contains('reveal-left') ||
        child.classList.contains('reveal-right')
      );
      const siblingIndex = siblings.indexOf(entry.target);
      const delay = siblingIndex * 150;

      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// --------- Product Quick-View Modal ---------
const shoeCards = document.querySelectorAll('.shoe-card');
const buyButtons = document.querySelectorAll('.shoe-buy');

function openModal(index) {
  const product = products[index];
  document.getElementById('modalImage').src = product.image;
  document.getElementById('modalImage').alt = product.name;
  document.getElementById('modalName').textContent = product.name;
  document.getElementById('modalCat').textContent = product.category;
  document.getElementById('modalPrice').textContent = product.price;
  document.getElementById('modalDesc').textContent = product.desc;
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

shoeCards.forEach(card => {
  card.addEventListener('click', (e) => {
    // Don't open modal if clicking the buy button
    if (e.target.classList.contains('shoe-buy')) return;
    const index = card.getAttribute('data-shoe');
    openModal(parseInt(index));
  });
});

buyButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const index = btn.getAttribute('data-shoe');
    openModal(parseInt(index));
  });
});

modalClose.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// --------- Parallax on Hero ---------
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-content');
  if (!hero) return;
  const scrolled = window.scrollY;
  const heroSection = document.querySelector('.hero');
  const heroHeight = heroSection.offsetHeight;

  if (scrolled < heroHeight) {
    hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    hero.style.opacity = 1 - scrolled / heroHeight;
  }
});

// --------- Smooth Scroll for Anchor Links ---------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// --------- Button Ripple Effect ---------
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      width: 0;
      height: 0;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.4);
      transform: translate(-50%, -50%);
      left: ${x}px;
      top: ${y}px;
      animation: rippleEffect 0.6s ease-out forwards;
    `;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Ripple keyframe injection
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleEffect {
    to {
      width: 300px;
      height: 300px;
      opacity: 0;
    }
  }
`;
document.head.appendChild(rippleStyle);
