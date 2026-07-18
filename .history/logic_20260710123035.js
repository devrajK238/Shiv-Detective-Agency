// ═══════════════════════════════════════════════════════════════
// Shiv Detective Agency — Vanilla JavaScript
// ═══════════════════════════════════════════════════════════════

// ── Data ───────────────────────────────────────────────────────

const services = [
    { icon: 'pin', title: 'Address Report', desc: 'Locate current and past addresses of individuals with verified, accurate reports compiled through legal means.' },
    { icon: 'alert', title: 'Anti-Stalking', desc: 'Protect yourself or loved ones with surveillance monitoring, evidence collection, and legal support documentation.' },
    { icon: 'search', title: 'Background Investigations', desc: 'Thorough background checks on individuals or businesses covering criminal history, employment, and civil records.' },
    { icon: 'filesearch', title: 'Comprehensive Background Report', desc: 'In-depth, multi-layered background reports ideal for pre-employment screening, partnerships, and due diligence.' },
    { icon: 'userx', title: 'Deceased Search', desc: 'Locate death records, trace estates, and find beneficiary information with sensitivity and discretion.' },
    { icon: 'crosshair', title: 'Eavesdropping Detection', desc: 'Professional TSCM sweeps to detect hidden cameras, listening devices, and electronic surveillance equipment.' },
    { icon: 'microscope', title: 'Forensics', desc: 'Advanced forensic services including digital forensics, document analysis, and evidence collection for legal proceedings.' },
    { icon: 'eye', title: 'Infidelity Investigations', desc: 'Discreet, professional surveillance to confirm or dispel suspicions with admissible photographic and video evidence.' },
    { icon: 'scale', title: 'Insurance Investigations', desc: 'Expose fraudulent insurance claims with comprehensive surveillance, witness interviews, and documented evidence.' },
    { icon: 'building', title: 'Corporate Investigations', desc: 'Protect your business from internal theft, intellectual property theft, and employee misconduct.' },
    { icon: 'camera', title: 'Surveillance Services', desc: 'State-of-the-art mobile and static surveillance with GPS tracking and real-time reporting capabilities.' },
    { icon: 'fingerprint', title: 'Missing Persons', desc: 'Locate missing individuals — loved ones, debtors, or witnesses — using cutting-edge tracing techniques.' },
];

const testimonials = [
    { name: 'Rajesh Sharma', role: 'Business Owner, Mumbai', rating: 5, initials: 'RS', text: 'Shiv Detective Agency uncovered a major internal fraud case within weeks. Their professionalism and discretion saved my company lakhs of rupees. Truly the best in the business.' },
    { name: 'Priya Mehta', role: 'Legal Advocate, Delhi', rating: 5, initials: 'PM', text: 'I have referred dozens of clients to Shiv Detective Agency. Their evidence is always court-admissible, their reports are impeccable, and they operate with absolute integrity.' },
    { name: 'Anil Kapoor', role: 'HR Director, Pune', rating: 5, initials: 'AK', text: 'Their background verification service is thorough and fast. We caught two candidates with falsified credentials. An invaluable partner for our hiring process.' },
    { name: 'Sunita Rao', role: 'Private Client, Bangalore', rating: 5, initials: 'SR', text: 'During a very difficult time in my life, they handled everything with empathy and complete confidentiality. The results gave me the clarity I desperately needed. Highly recommend.' },
];

const faqs = [
    { q: 'Is hiring a private investigator legal in India?', a: 'Yes, hiring a licensed private investigator is completely legal in India. All our investigations are conducted strictly within the bounds of Indian law. We never use illegal surveillance methods, trespassing, or unauthorized data access. Every piece of evidence we collect is obtained legally and is admissible in court.' },
    { q: 'How do you ensure confidentiality of my case?', a: 'Confidentiality is the cornerstone of our agency. All client communications are encrypted, case files are stored securely, and only the assigned investigator and case manager have access to your information. We sign a strict non-disclosure agreement at the start of every engagement.' },
    { q: 'How long does an investigation typically take?', a: 'The duration varies depending on the complexity and nature of the investigation. A background check may be completed in 3–5 business days, while a surveillance or infidelity investigation may take 1–3 weeks. We provide regular progress updates so you are never left in the dark.' },
    { q: 'Will the evidence be admissible in court?', a: 'Absolutely. All evidence collected by our investigators is gathered using legally sound methods and documented with a proper chain of custody. We work closely with legal teams to ensure our reports, photographs, and video recordings meet the standards required by Indian courts.' },
    { q: 'Do you operate outside of your local city?', a: 'Yes. Shiv Detective Agency operates nationwide across India, with a network of verified field investigators in every major city and state. We also handle international investigations through our trusted global partner network.' },
    { q: 'What is the cost of your services?', a: 'Our fees vary based on the scope, complexity, and duration of the investigation. We offer a free confidential consultation to understand your needs and provide a transparent quote with no hidden charges. Contact us today to discuss your specific requirements.' },
];

// ── SVG Icons ──────────────────────────────────────────────────

const icons = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    filesearch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><circle cx="11.5" cy="14.5" r="2.5"/><path d="m13.3 16.3 1.7 1.7"/></svg>',
    userx: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="17" y1="8" x2="23" y2="14"/><line x1="23" y1="8" x2="17" y2="14"/></svg>',
    crosshair: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>',
    microscope: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
    scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16l3-8 3 8c-2 1.5-4 1.5-6 0"/><path d="M2 16l3-8 3 8c-2 1.5-4 1.5-6 0"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    fingerprint: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19c-.167.4-1 1.8-1 3"/><path d="M8 14a6 6 0 0 1 6-6c2 0 4 2 4 4"/></svg>',
};

// ── Render Services ────────────────────────────────────────────

function renderServices() {
    const grid = document.getElementById('servicesGrid');
    grid.innerHTML = services.map(s => `
    <div class="service-card fade-up">
      <div class="service-icon">${icons[s.icon]}</div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </div>
  `).join('');
}

// ── Render Testimonials ────────────────────────────────────────

function renderTestimonials() {
    const grid = document.getElementById('testimonialsGrid');
    grid.innerHTML = testimonials.map(t => `
    <div class="testimonial-card fade-up">
      <div class="rating-stars">${renderStars(t.rating)}</div>
      <p class="testimonial-text">"${t.text}"</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar">${t.initials}</div>
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderStars(rating) {
    return Array.from({ length: 5 }, (_, i) =>
        `<svg viewBox="0 0 24 24" fill="${i < rating ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" class="${i < rating ? 'star-filled' : 'star-empty'}"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
    ).join('');
}

// ── Render FAQ ─────────────────────────────────────────────────

function renderFAQ() {
    const list = document.getElementById('faqList');
    list.innerHTML = faqs.map((f, i) => `
    <div class="faq-item ${i === 0 ? 'open' : ''}" data-index="${i}">
      <button class="faq-question">
        <span class="faq-question-text">${f.q}</span>
        <span class="faq-toggle">
          <svg class="icon-chevron-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          <svg class="icon-chevron-up" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none"><polyline points="18 15 12 9 6 15"/></svg>
        </span>
      </button>
      <div class="faq-answer ${i === 0 ? 'open' : ''}">
        <p>${f.a}</p>
      </div>
    </div>
  `).join('');

    list.querySelectorAll('.faq-item').forEach(item => {
        item.querySelector('.faq-question').addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            list.querySelectorAll('.faq-item').forEach(other => {
                other.classList.remove('open');
                other.querySelector('.faq-answer').classList.remove('open');
                other.querySelector('.icon-chevron-down').style.display = '';
                other.querySelector('.icon-chevron-up').style.display = 'none';
            });
            if (!isOpen) {
                item.classList.add('open');
                item.querySelector('.faq-answer').classList.add('open');
                item.querySelector('.icon-chevron-down').style.display = 'none';
                item.querySelector('.icon-chevron-up').style.display = '';
            }
        });
    });
}

// ── Render Service Select Options ──────────────────────────────

function renderServiceOptions() {
    const select = document.getElementById('serviceSelect');
    services.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.title;
        opt.textContent = s.title;
        select.appendChild(opt);
    });
    const other = document.createElement('option');
    other.value = 'Other';
    other.textContent = 'Other / Not Listed';
    select.appendChild(other);
}

// ── Render Footer Services ─────────────────────────────────────

function renderFooterServices() {
    const col = document.getElementById('footerServices').querySelector('ul');
    col.innerHTML = services.slice(0, 6).map(s =>
        `<li><a href="#services">${s.title}</a></li>`
    ).join('');
}

// ── Render Rating Badge ────────────────────────────────────────

function renderRatingBadge() {
    document.getElementById('ratingStars').innerHTML = renderStars(5);
}

// ── Navbar Scroll ──────────────────────────────────────────────

function initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
}

// ── Mobile Menu ────────────────────────────────────────────────

function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const menu = document.getElementById('mobileMenu');
    const iconMenu = toggle.querySelector('.icon-menu');
    const iconClose = toggle.querySelector('.icon-close');

    toggle.addEventListener('click', () => {
        const open = menu.classList.toggle('open');
        iconMenu.style.display = open ? 'none' : '';
        iconClose.style.display = open ? '' : 'none';
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('open');
            iconMenu.style.display = '';
            iconClose.style.display = 'none';
        });
    });
}

// ── Scroll Animations ──────────────────────────────────────────

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// ── Contact Form ───────────────────────────────────────────────

function initContactForm() {
    const form = document.getElementById('contactForm');
    const success = document.getElementById('formSuccess');
    const submitBtn = document.getElementById('formSubmit');
    const resetBtn = document.getElementById('formReset');

    form.addEventListener('submit', async(e) => {
        e.preventDefault();
        submitBtn.classList.add('submitting');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner"></span> Submitting...';

        await new Promise(r => setTimeout(r, 1500));

        form.style.display = 'none';
        success.style.display = 'block';
        form.reset();
        submitBtn.classList.remove('submitting');
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Confidential Message';
    });

    resetBtn.addEventListener('click', () => {
        success.style.display = 'none';
        form.style.display = 'block';
    });
}

// ── Smooth Scroll for anchor links ─────────────────────────────

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ── Logo click → scroll to top ─────────────────────────────────

function initLogo() {
    document.getElementById('logo').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ── Footer Year ────────────────────────────────────────────────

function initYear() {
    document.getElementById('year').textContent = new Date().getFullYear();
}

// ── Init ────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    renderServices();
    renderTestimonials();
    renderFAQ();
    renderServiceOptions();
    renderFooterServices();
    renderRatingBadge();
    initNavbar();
    initMobileMenu();
    initScrollAnimations();
    initContactForm();
    initSmoothScroll();
    initLogo();
    initYear();
});