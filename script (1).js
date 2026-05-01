/* 
   CHATBASE CHATBOT ATTACHED:
   <iframe src='https://www.chatbase.co/chatbot-iframe/pfdmivmp2nd6uQWG8FNld' width='100%' style='height: 100%; min-height: 700px' frameborder='0' allow='microphone'></iframe>
*/

/* =============================================
   YOUR STYLE — Vanilla JavaScript
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Product Data ---------- */
  const products = {
    executive: {
      category: 'Executive Collection',
      title: 'Executive Formal Oxford',
      tagline: 'Commanding presence in every step.',
      description: 'Crafted from full-grain Italian calfskin, the Executive Oxford embodies the pinnacle of formal footwear. Hand-burnished finish with blake-stitched construction ensures unmatched comfort for the distinguished professional.',
      price: '$485',
      image: 'images/executive-formal.png',
      features: [
        'Full-grain Italian calfskin leather',
        'Hand-burnished patina finish',
        'Blake-stitched construction',
        'Memory foam insole',
        'Natural leather sole'
      ]
    },
    loafer: {
      category: 'Loafer Collection',
      title: 'Luxury Penny Loafer',
      tagline: 'Effortless sophistication, Italian crafted.',
      description: 'The Luxury Loafer redefines relaxed elegance. Made from butter-soft Nappa leather with a hand-sewn moccasin construction, it transitions seamlessly from boardroom to evening soirée.',
      price: '$395',
      image: 'images/luxury-loafers.png',
      features: [
        'Nappa leather upper',
        'Hand-sewn moccasin stitch',
        'Cushioned leather footbed',
        'Flexible rubber outsole',
        'Unlined for breathability'
      ]
    },
    sneaker: {
      category: 'Sneaker Collection',
      title: 'Premium Leather Sneaker',
      tagline: 'Where luxury meets modern performance.',
      description: 'The Premium Sneaker bridges the gap between athletic performance and luxury aesthetics. Full-grain leather upper with a precision-engineered EVA sole delivers all-day comfort without compromising on style.',
      price: '$345',
      image: 'images/premium-sneakers.png',
      features: [
        'Full-grain leather upper',
        'Precision EVA midsole',
        'Removable OrthoLite insole',
        'Reinforced heel counter',
        'Margom rubber outsole'
      ]
    },
    wedding: {
      category: 'Wedding Collection',
      title: 'Patent Leather Cap-Toe',
      tagline: 'Perfection for your finest day.',
      description: 'The Wedding Cap-Toe is the definitive formal shoe. Mirror-polished patent leather on a sleek last, with a single leather sole and hand-applied fiddle back waist — pure ceremonial elegance.',
      price: '$525',
      image: 'images/wedding-shoes.png',
      features: [
        'Mirror-polished patent leather',
        'Goodyear welted construction',
        'Single leather sole',
        'Fiddle back waist',
        'Silk-lined interior'
      ]
    }
  };

  /* ---------- Navbar Scroll ---------- */
  const navbar = document.getElementById('navbar');
  const heroBg = document.getElementById('heroBg');

  function onScroll() {
    const scrollY = window.scrollY;
    // Navbar transparency
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    // Parallax hero
    if (heroBg) {
      heroBg.style.transform = `scale(1.1) translateY(${scrollY * 0.15}px)`;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile Menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* ---------- Scroll Reveal ---------- */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ---------- Testimonial Slider ---------- */
  const track = document.getElementById('testimonialTrack');
  const dots = document.querySelectorAll('#testimonialDots .dot');
  let currentSlide = 0;
  const totalSlides = dots.length;

  function goToSlide(index) {
    if (!track) return;
    currentSlide = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  }

  if (dots.length) {
    dots.forEach(dot => {
      dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.slide)));
    });
    // Auto-advance every 5s
    setInterval(() => goToSlide((currentSlide + 1) % totalSlides), 5000);
  }

  /* ---------- Countdown Timer ---------- */
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');

  if (cdDays) {
    // Drop date: 30 days from now
    const dropDate = new Date();
    dropDate.setDate(dropDate.getDate() + 30);

    function updateCountdown() {
      const now = Date.now();
      const diff = dropDate - now;
      if (diff <= 0) {
        cdDays.textContent = '00';
        cdHours.textContent = '00';
        cdMins.textContent = '00';
        cdSecs.textContent = '00';
        return;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      cdDays.textContent = String(d).padStart(2, '0');
      cdHours.textContent = String(h).padStart(2, '0');
      cdMins.textContent = String(m).padStart(2, '0');
      cdSecs.textContent = String(s).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  /* ---------- Quick View Modal ---------- */
  const modalOverlay = document.getElementById('quickViewModal');

  window.openModal = function(productKey) {
    const product = products[productKey];
    if (!product || !modalOverlay) return;

    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').alt = product.title;
    document.getElementById('modalCategory').textContent = product.category;
    document.getElementById('modalTitle').textContent = product.title;
    document.getElementById('modalTagline').textContent = product.tagline;
    document.getElementById('modalDesc').textContent = product.description;
    document.getElementById('modalPrice').textContent = product.price;

    const featuresList = document.getElementById('modalFeatures');
    featuresList.innerHTML = product.features.map(f => `<li>${f}</li>`).join('');

    modalOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  };

  window.closeModal = function() {
    if (modalOverlay) {
      modalOverlay.classList.remove('show');
      document.body.style.overflow = '';
    }
  };

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* ---------- Button Ripple Effect ---------- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  /* ---------- Product Page: Gallery ---------- */
  const galleryMain = document.querySelector('.gallery-main img');
  const thumbs = document.querySelectorAll('.gallery-thumb');

  if (galleryMain && thumbs.length) {
    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        galleryMain.src = thumb.querySelector('img').src;
      });
    });

    // Zoom on hover (follow mouse)
    const galleryContainer = document.querySelector('.gallery-main');
    if (galleryContainer) {
      galleryContainer.addEventListener('mousemove', (e) => {
        const rect = galleryContainer.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        galleryMain.style.transformOrigin = `${x}% ${y}%`;
      });

      galleryContainer.addEventListener('mouseleave', () => {
        galleryMain.style.transformOrigin = 'center center';
      });
    }
  }

  /* ---------- Chatbot Toggle ---------- */
  const chatbotToggle = document.getElementById('chatbotToggle');
  const chatbotClose = document.getElementById('chatbotClose');
  const chatbotContainer = document.getElementById('chatbotContainer');

  if (chatbotToggle && chatbotContainer) {
    chatbotToggle.addEventListener('click', () => {
      chatbotContainer.classList.toggle('active');
    });
  }

  if (chatbotClose && chatbotContainer) {
    chatbotClose.addEventListener('click', () => {
      chatbotContainer.classList.remove('active');
    });
  }

});

