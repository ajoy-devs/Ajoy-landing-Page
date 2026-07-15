/* ============================================
   Social Media Agency — Main JavaScript
   ============================================ */

// =====================================
//  DATA (with localStorage overrides)
// =====================================

const DEFAULT_SERVICES = [
  { title: 'Social Media Growth', description: 'Organic growth strategies for Instagram, Facebook, TikTok & YouTube — real followers, real engagement.', icon: '🚀' },
  { title: 'Business Page Setup', description: 'Professional Facebook & Instagram business profiles with optimized bios, categories, and contact info.', icon: '📋' },
  { title: 'Meta Ads Management', description: 'Facebook & Instagram ad campaigns designed for conversions, retargeting, and maximum ROAS.', icon: '📊' },
  { title: 'Meta Pixel & Tracking', description: 'Pixel installation, conversion tracking setup, and custom audience building for precise targeting.', icon: '🔍' },
  { title: 'Content Planning & Calendar', description: 'Strategic content calendars aligned with your campaigns, seasons, and business goals.', icon: '📅' },
  { title: 'Content Design', description: 'Scroll-stopping posts, reels, carousels, and banners designed to convert viewers into customers.', icon: '🎨' },
  { title: 'GMB Setup & Optimization', description: 'Google Business Profile creation, verification, optimization, and reputation management.', icon: '📍' },
  { title: 'Local SEO Services', description: 'Dominate local search results with citation building, review management, and local content.', icon: '🏠' },
  { title: 'SEO & Website Optimization', description: 'On-page SEO, technical audits, speed optimization, and keyword strategy for higher rankings.', icon: '🌐' }
];

const DEFAULT_PRICING = [
  {
    name: 'Startup',
    price: '$999',
    period: '/month',
    description: 'Perfect for small businesses and startups.',
    featured: false,
    features: [
      '5 Social Posts / Month',
      '2 Platform Management',
      'Basic Bio Optimization',
      'Monthly Performance Report',
      'Email Support',
      '1 Ad Campaign (Meta)'
    ],
    included: [true, true, true, true, true, true]
  },
  {
    name: 'Growth',
    price: '$2,499',
    period: '/month',
    description: 'Our most popular plan for scaling businesses.',
    featured: true,
    features: [
      '15 Social Posts / Month',
      '4 Platform Management',
      'Full Profile Optimization',
      'Weekly Performance Reports',
      'Meta Ads Management',
      'Content Calendar & Strategy',
      'Pixel Setup & Tracking',
      'Slack / WhatsApp Support'
    ],
    included: [true, true, true, true, true, true, true, true]
  },
  {
    name: 'Enterprise',
    price: '$4,999',
    period: '/month',
    description: 'Full-service partnership for serious growth.',
    featured: false,
    features: [
      'Unlimited Posts & Stories',
      'All Platforms Management',
      'Dedicated Account Manager',
      'Real-Time Dashboard',
      'Advanced Meta Ads + Retargeting',
      'Full Content Design Team',
      'SEO & GMB Optimization',
      'Local SEO Package',
      '24/7 Priority Support',
      'Monthly Strategy Call'
    ],
    included: [true, true, true, true, true, true, true, true, true, true]
  }
];

const DEFAULT_TESTIMONIALS = [
  { name: 'Sarah Johnson', role: 'CEO, BloomStudio', avatar: 'SJ', rating: 5, text: 'NovaSocial transformed our Instagram presence. We went from 2K to 25K followers in 3 months, and our sales have tripled. Their team is incredibly responsive and strategic.' },
  { name: 'Marcus Chen', role: 'Founder, TechFlow', avatar: 'MC', rating: 5, text: 'The Meta Ads ROI has been incredible. We\'re seeing 6x returns on ad spend, and the team constantly optimizes our campaigns. Best decision we made for our business.' },
  { name: 'Emily Rodriguez', role: 'Owner, GreenLeaf Cafe', avatar: 'ER', rating: 5, text: 'Our Google Business Profile now ranks #1 in the area thanks to their local SEO work. Foot traffic has increased 40%. Highly recommend their GMB services.' },
  { name: 'David Park', role: 'CMO, PulseFit', avatar: 'DP', rating: 5, text: 'From content design to ad management, NovaSocial handles everything. Our brand looks professional and consistent across all platforms. The growth has been phenomenal.' }
];

const DEFAULT_CASE_STUDIES = [
  { title: 'BloomStudio — 10x Instagram Growth', description: 'Took BloomStudio from 2K to 25K followers in 3 months with organic content strategy and targeted reels.', tags: ['Instagram Growth', 'Content Strategy'], before: '2K Followers', after: '25K Followers' },
  { title: 'TechFlow — 6x ROAS on Meta Ads', description: 'Scaled Meta ad campaigns for a SaaS startup, achieving 6x ROAS with precise audience targeting and retargeting funnels.', tags: ['Meta Ads', 'SaaS'], before: '2.5x ROAS', after: '6x ROAS' },
  { title: 'GreenLeaf Cafe — #1 Local Ranking', description: 'Full GMB optimization + local SEO strategy resulted in #1 Google ranking and 40% increase in foot traffic.', tags: ['Local SEO', 'GMB'], before: 'Page 3 Ranking', after: '#1 Ranking' }
];

const DEFAULT_FAQ = [
  { question: 'How long does it take to see results?', answer: 'Most clients see measurable improvements within 30-60 days. Organic growth typically shows momentum by month 2-3, while paid ads can deliver results from day one with proper setup.' },
  { question: 'Do you work with all types of businesses?', answer: 'Yes! We work with e-commerce brands, local businesses, SaaS companies, restaurants, professional services, and more. We tailor our strategy to your specific industry and goals.' },
  { question: 'What platforms do you manage?', answer: 'We specialize in Instagram, Facebook, TikTok, LinkedIn, YouTube, and Google Business Profile. We select the best platforms based on your target audience and business type.' },
  { question: 'Can I cancel anytime?', answer: 'Absolutely. All our plans are month-to-month with no long-term contracts. We\'re confident you\'ll love the results, but you\'re never locked in.' },
  { question: 'Do you create the content or do I provide it?', answer: 'We handle everything — content creation, copywriting, design, and scheduling. You simply review and approve before we post. Our Enterprise plan also includes unlimited revisions.' }
];

function getData(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
  } catch (_) { /* ignore */ }
  return fallback;
}

// =====================================
//  RENDER FUNCTIONS
// =====================================

function renderServices() {
  const grid = document.getElementById('servicesGrid');
  const services = getData('ns_services', DEFAULT_SERVICES);
  grid.innerHTML = services.map(s => `
    <div class="service-card fade-in">
      <div class="service-icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <p>${s.description}</p>
    </div>
  `).join('');
}

function renderPricing() {
  const grid = document.getElementById('pricingGrid');
  const packages = getData('ns_pricing', DEFAULT_PRICING);
  grid.innerHTML = packages.map(p => {
    const featureList = p.features.map((f, i) => {
      const ok = p.included && p.included[i] !== false;
      return `<li><span class="${ok ? 'check' : 'cross'}">${ok ? '✓' : '✗'}</span> ${f}</li>`;
    }).join('');
    return `
      <div class="pricing-card fade-in ${p.featured ? 'featured' : ''}">
        ${p.featured ? '<div class="pricing-badge">Most Popular</div>' : ''}
        <div class="pricing-header">
          <h3>${p.name}</h3>
          <div class="pricing-price">${p.price} <span>${p.period}</span></div>
          <p>${p.description}</p>
        </div>
        <ul class="pricing-features">${featureList}</ul>
        <a href="#contact" class="btn btn-${p.featured ? 'primary' : 'secondary'}">Get Started</a>
      </div>
    `;
  }).join('');
}

function renderCaseStudies() {
  const grid = document.getElementById('caseStudiesGrid');
  const studies = getData('ns_casestudies', DEFAULT_CASE_STUDIES);
  grid.innerHTML = studies.map(s => `
    <div class="case-study fade-in">
      <div class="case-study-image">
        <div class="before-after">
          <span>Before: ${s.before}</span>
          <span class="arrow">→</span>
          <span>After: ${s.after}</span>
        </div>
      </div>
      <div class="case-study-body">
        <h3>${s.title}</h3>
        <p>${s.description}</p>
        <div class="case-study-tags">${s.tags.map(t => `<span>${t}</span>`).join('')}</div>
      </div>
    </div>
  `).join('');
}

function renderTestimonials() {
  const track = document.getElementById('testimonialTrack');
  const dots = document.getElementById('sliderDots');
  const testimonials = getData('ns_testimonials', DEFAULT_TESTIMONIALS);

  track.innerHTML = testimonials.map(t => {
    const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
    return `
      <div class="testimonial-slide">
        <div class="testimonial-card">
          <div class="testimonial-stars">${stars}</div>
          <blockquote>"${t.text}"</blockquote>
          <div class="testimonial-author">
            <div class="testimonial-avatar">${t.avatar}</div>
            <div class="testimonial-author-info">
              <h4>${t.name}</h4>
              <p>${t.role}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  dots.innerHTML = testimonials.map((_, i) =>
    `<button class="slider-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Go to slide ${i + 1}"></button>`
  ).join('');
}

function renderFAQ() {
  const list = document.getElementById('faqList');
  const faq = getData('ns_faq', DEFAULT_FAQ);
  list.innerHTML = faq.map((item, i) => `
    <div class="faq-item fade-in">
      <button class="faq-question" data-index="${i}">
        ${item.question}
        <span class="icon">+</span>
      </button>
      <div class="faq-answer">
        <p>${item.answer}</p>
      </div>
    </div>
  `).join('');
}

function renderAll() {
  renderServices();
  renderPricing();
  renderCaseStudies();
  renderTestimonials();
  renderFAQ();
  observeElements();
}

// =====================================
//  MOBILE NAV
// =====================================

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// =====================================
//  HEADER SCROLL EFFECT
// =====================================

const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY > 80) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  lastScroll = scrollY;
});

// =====================================
//  SCROLL ANIMATIONS (Intersection Observer)
// =====================================

function observeElements() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-scale').forEach(el => {
    observer.observe(el);
  });
}

// =====================================
//  COUNTER ANIMATION
// =====================================

function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          el.textContent = current;
          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// =====================================
//  TESTIMONIAL SLIDER
// =====================================

let slideIndex = 0;

function initSlider() {
  const track = document.getElementById('testimonialTrack');
  const slides = track.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.slider-dot');
  if (!slides.length) return;

  function goTo(index) {
    slideIndex = index;
    if (slideIndex < 0) slideIndex = slides.length - 1;
    if (slideIndex >= slides.length) slideIndex = 0;
    track.style.transform = `translateX(-${slideIndex * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === slideIndex));
  }

  document.getElementById('prevSlide').addEventListener('click', () => goTo(slideIndex - 1));
  document.getElementById('nextSlide').addEventListener('click', () => goTo(slideIndex + 1));
  dots.forEach(d => d.addEventListener('click', () => goTo(parseInt(d.dataset.index, 10))));

  // Auto-play
  setInterval(() => goTo(slideIndex + 1), 5000);
}

// =====================================
//  FAQ ACCORDION
// =====================================

function initFAQ() {
  document.getElementById('faqList').addEventListener('click', (e) => {
    const btn = e.target.closest('.faq-question');
    if (!btn) return;
    const item = btn.parentElement;
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item.active').forEach(el => el.classList.remove('active'));
    if (!isActive) item.classList.add('active');
  });
}

// =====================================
//  CONTACT FORM
// =====================================

const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const fields = [
    { id: 'name', validator: v => v.trim().length >= 2 },
    { id: 'email', validator: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { id: 'message', validator: v => v.trim().length >= 10 }
  ];

  fields.forEach(f => {
    const input = document.getElementById(f.id);
    const group = input.closest('.form-group');
    if (!f.validator(input.value)) {
      group.classList.add('error');
      valid = false;
    } else {
      group.classList.remove('error');
    }
  });

  if (!valid) return;

  // Save lead
  const lead = {
    id: Date.now(),
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    package: document.getElementById('package').value,
    business: document.getElementById('business').value.trim(),
    message: document.getElementById('message').value.trim(),
    date: new Date().toISOString()
  };

  const leads = JSON.parse(localStorage.getItem('ns_leads') || '[]');
  leads.push(lead);
  localStorage.setItem('ns_leads', JSON.stringify(leads));

  // Show success
  contactForm.querySelector('.form-success').classList.add('visible');
  contactForm.querySelector('button[type="submit"]').style.display = 'none';
  contactForm.querySelectorAll('input, select, textarea').forEach(el => el.disabled = true);
});

// =====================================
//  NEWSLETTER FORM
// =====================================

document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = e.target.querySelector('input');
  const subscribers = JSON.parse(localStorage.getItem('ns_subscribers') || '[]');
  subscribers.push({ email: input.value.trim(), date: new Date().toISOString() });
  localStorage.setItem('ns_subscribers', JSON.stringify(subscribers));
  input.value = '';
  alert('Thanks for subscribing!');
});

// =====================================
//  STICKY CTA & BACK TO TOP
// =====================================

const stickyCta = document.getElementById('stickyCta');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroHeight = document.getElementById('hero').offsetHeight;
  stickyCta.classList.toggle('visible', scrollY > heroHeight * 0.8);
  backToTop.classList.toggle('visible', scrollY > 500);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =====================================
//  SMOOTH SCROLL FOR ANCHOR LINKS
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      const offset = header.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// =====================================
//  HERO SETTINGS FROM ADMIN
// =====================================

function loadHeroSettings() {
  const hero = getData('ns_hero', {});
  if (hero.headline) {
    const h1 = document.querySelector('.hero-content h1');
    if (h1) h1.innerHTML = hero.headline;
  }
  if (hero.subheadline) {
    const p = document.querySelector('.hero-content > p:not(.section-label)');
    if (p) p.textContent = hero.subheadline;
  }
}

// =====================================
//  INIT
// =====================================

document.addEventListener('DOMContentLoaded', () => {
  renderAll();
  loadHeroSettings();
  animateCounters();
  initSlider();
  initFAQ();
});
