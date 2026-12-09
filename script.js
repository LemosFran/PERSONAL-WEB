const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#mobile-menu');
const siteHeader = document.querySelector('.site-header');
let activeLanguage = 'es';

let previousScrollY = window.scrollY;
let headerScrollFrame = false;
window.addEventListener('scroll', () => {
  if (headerScrollFrame) return;
  headerScrollFrame = true;
  requestAnimationFrame(() => {
    const currentScrollY = window.scrollY;
    const delta = currentScrollY - previousScrollY;
    if (currentScrollY < 100 || delta < -4) {
      siteHeader.classList.remove('is-hidden');
    } else if (delta > 4 && toggle.getAttribute('aria-expanded') !== 'true') {
      siteHeader.classList.add('is-hidden');
    }
    previousScrollY = currentScrollY;
    headerScrollFrame = false;
  });
}, { passive: true });

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'Abrir menú' : 'Cerrar menú');
  menu.hidden = open;
});

menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
  });
});

document.querySelector('#contact-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const status = form.querySelector('.form-note');
  const submitButton = form.querySelector('.form-submit');
  if (formData.get('_honey')) return;

  const isEnglish = activeLanguage === 'en';
  const firstName = formData.get('nombre');
  const lastName = formData.get('apellido');
  formData.append(
    '_subject',
    isEnglish
      ? `Portfolio inquiry from ${firstName} ${lastName}`
      : `Consulta desde el portfolio de ${firstName} ${lastName}`,
  );

  submitButton.disabled = true;
  submitButton.textContent = isEnglish ? 'Sending…' : 'Enviando…';
  status.textContent = isEnglish ? 'Sending your message…' : 'Enviando tu mensaje…';

  try {
    const response = await fetch('https://formsubmit.co/ajax/lemosf199@gmail.com', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: formData,
    });
    const result = await response.json();
    if (!response.ok || result.success === false || result.success === 'false') {
      throw new Error(result.message || 'Form submission failed');
    }
    form.reset();
    status.textContent = isEnglish
      ? 'Message sent. Thanks for reaching out — I’ll get back to you soon.'
      : 'Mensaje enviado. Gracias por escribirme; te responderé pronto.';
  } catch {
    status.textContent = isEnglish
      ? 'The message could not be sent. Please email me at lemosf199@gmail.com.'
      : 'No se pudo enviar el mensaje. Escribime a lemosf199@gmail.com.';
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = activeLanguage === 'en' ? 'Send message' : 'Enviar mensaje';
  }
});

document.querySelectorAll('.experience-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const wasExpanded = button.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.experience-toggle').forEach((otherButton) => {
      otherButton.setAttribute('aria-expanded', 'false');
      document.getElementById(otherButton.getAttribute('aria-controls')).hidden = true;
    });
    if (!wasExpanded) {
      button.setAttribute('aria-expanded', 'true');
      document.getElementById(button.getAttribute('aria-controls')).hidden = false;
    }
  });
});

const projectRail = document.querySelector('.project-rail');
if (projectRail) {
  const cards = [...projectRail.children];
  const track = document.createElement('div');
  track.className = 'project-track';
  cards.forEach((card) => track.append(card));
  cards.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('tabindex', '-1');
    clone.querySelectorAll('a, button, input, [tabindex]').forEach((item) => item.setAttribute('tabindex', '-1'));
    track.append(clone);
  });
  projectRail.append(track);

  document.querySelectorAll('[data-project-direction]').forEach((button) => {
    button.addEventListener('click', () => {
      const animation = track.getAnimations()[0];
      const firstCard = track.querySelector('.project-card');
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      const loopWidth = track.scrollWidth / 2;
      const step = firstCard.getBoundingClientRect().width + gap;
      if (animation && loopWidth) {
        const duration = animation.effect.getTiming().duration;
        const delta = (step / loopWidth) * duration;
        animation.currentTime = (Number(animation.currentTime) || 0) + Number(button.dataset.projectDirection) * delta;
      } else {
        const direction = Number(button.dataset.projectDirection);
        const offset = Number(track.dataset.offset || 0) + direction * step;
        track.dataset.offset = String(offset);
        track.style.transform = `translateX(${-offset}px)`;
        track.style.transition = 'transform 450ms ease';
      }
    });
  });


}

const languageCopy = {
  '.announcement p': ['Open for 2027 projects · Product design, UX/UI, and web development. <a href="#contacto">Let’s talk</a>'],
  '.desktop-nav a': ['Profile', 'Projects', 'Experience', 'Clients', 'What I do'],
  '.mobile-menu a': ['Profile ', 'Projects ', 'Experience ', 'Clients ', 'What I do ', 'Let’s talk '],
  '.contact-pill': ['Let’s talk'],
  '.hero__title span': ['SHAPING IDEAS', 'IN THE MOST', 'CREATIVE WAY', 'POSSIBLE'],
  '.hero__intro p': ['I’m a UX/UI Product Designer and web developer. I research, design, and build accessible, scalable experiences focused on people and business goals.'],
  '.hero__intro .primary-button': ['View projects'],
  '.hero__side-note': ['From idea<br>to product.'],
  '.marquee-track span': ['Product design <i>•</i> UX research <i class="dot-green">•</i> E-commerce & Shopify <i>•</i> Web development <i class="dot-lilac">•</i> Analytics & SEO <i>•</i>'],
  '#brands-title': ['Brands that trusted my work'],
  '.work-heading h2': ['From problem<br><em>to real product.</em>'],
  '.work-heading__copy': ['UX/UI design, e-commerce, and digital products. From discovery and strategy to prototyping and implementation.'],
  '.project-card__index': [
    'PROJECT 01 / 07', 'PROJECT 02 / 07', 'PROJECT 03 / 07',
    'PROJECT 04 / 07', 'PROJECT 05 / 07', 'PROJECT 06 / 07', 'PROJECT 07 / 07',
  ],
  '.project-card__title': [
    'UX THAT CONVERTS', 'POWERING DIGITAL', 'SHOPPING, WITHOUT FRICTION',
    'CONNECTING PEOPLE AND TALENT', 'GROW WITH CONFIDENCE',
    'A TASTE OF THE EXPERIENCE', 'MATE, CULTURE, AND BRAND',
  ],
  '.project-card__description': [
    'DTC e-commerce architecture, UI, and product optimization for a direct-to-consumer brand.',
    'Website design, brand identity, and communication for an industrial company.',
    'UX/UI for a simple supermarket and delivery experience.',
    'End-to-end UX/UI design connecting people with services.',
    'A mobile experience to discover, buy, and sell children’s products.',
    'Branding, landing page, and front-end development for Moscato Pizza.',
    'Brand identity and digital experience for Argüii Mate Bar.',
  ],
  '.project-card__signature': [
    'PRODUCT DESIGN · E-COMMERCE', 'WEB DESIGN · BRAND IDENTITY', 'MOBILE APP · UX/UI',
    'UX RESEARCH · PRODUCT DESIGN', 'MOBILE MARKETPLACE · UX/UI',
    'BRANDING · WEB DEVELOPMENT', 'BRANDING · WEB EXPERIENCE',
  ],
  '.work-footer > span': ['Have a digital challenge in mind?'],
  '.work-footer > a': ['Let’s talk about your project <span>↗</span>'],
  '.experience-eyebrow': ['MY EXPERIENCE'],
  '#experience-title': ['UX that connects<br>people, products,<br>and business.'],
  '.experience-intro > p:last-child': ['With a background in industrial design, I’ve been designing digital products since 2021. Now back to freelancing, I connect UX research, strategy, UI, frontend, and analytics to take each challenge from discovery through implementation.'],
  '.experience-projects p': [
    'Shopify redesign and development. Improved the checkout and increased its completion rate by 32% in three months.',
    'DTC e-commerce architecture, homepage, and cart drawer; cross-selling, upselling, reusable components, and edge cases.',
    'Furniture e-commerce homepage and interactive prototype with animations and microinteractions.',
    'Landing page, visual identity, and social media assets.',
    'Landing page design and development, along with branding and social content.',
    'Web presence, visual identity, and communication for an industrial brand.',
    'Led end-to-end UX/UI: research, information architecture, design system, user flows, and prototypes.',
    'Designed the experience and identity for a marketplace, including flows, design system, wireframes, and iterative prototypes.',
    'Led UX/UI for a delivery app: research, checkout optimization, and a design system built from scratch.',
  ],
  '#certifications-title': ['Certifications'],
  '.certifications-heading p': ['Digital products, programming, analytics, and English.'],
  '.booking-cta__eyebrow': ["LET’S TALK"],
  '#booking-title': ['WHAT CAN WE<br>MAKE REAL?'],
  '.booking-cta__copy': ['Let’s talk through your idea<br>and make it a digital product.'],
  '.booking-cta__button': ['Schedule a meeting'],
  '.booking-cta__note': ['100% FREE'],
  '.cert-card__title': [
    'Google Analytics Certification', 'Google Ads Search', 'User Experience (UX) Design',
    'English for Interactions in the Workplace', 'Full Stack Web Development',
    'English for Career Development', 'Verb Tenses and Passives', 'Programming from Scratch',
    'Argentina Programa 4.0 · SeProgramar',
  ],
  '.cert-card__meta': [
    'Google · Oct 30, 2025', 'Google · Jan 12, 2025', 'Google · Coursera · Aug 4, 2024',
    'Pontifical Catholic University of Chile · Nov 20, 2023', 'Egg · 480 hours · Oct 3, 2023',
    'University of Pennsylvania · May 10, 2023', 'University of California, Irvine · May 10, 2023',
    'Egg · 81 hours · Jul 25, 2022', 'INTI · Oct 13, 2022',
  ],
  '.contact-kicker': ['AVAILABLE FOR PROJECTS · 2027'],
  '#contact-title': ['LET’S MAKE<br>YOUR IDEA<br><em>WORK.</em>'],
  '.contact-lead': ['Need to launch a store, improve an experience, or take an app from concept to prototype? I can help turn the challenge into a clear, useful product built to grow.'],
  '.contact-methods__list a span': ['LinkedIn', 'WhatsApp', 'Email Franco', 'Behance', '@_lemosfran'],
  '.form-submit': ['Send message'],
  '.form-note': ['Messages are sent to my inbox through FormSubmit.'],
  '.footer-brand p': ['I design and build digital products that connect people, ideas, and businesses.'],
  '.footer-nav a': ['Profile', 'Projects', 'Experience', 'Clients', 'What I do'],
  '.footer-contact > span': ['Have a project in mind?'],
  '.footer-contact > a:not(.footer-email)': ['Let’s talk'],
  '.footer-bottom > span': ['© 2027 Franco Lemos · Argentina'],
};

function setLeadingText(element, value) {
  const textNode = [...element.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
  if (textNode) textNode.nodeValue = value;
}

const originalLanguageMarkup = new Map();
Object.keys(languageCopy).forEach((selector) => {
  originalLanguageMarkup.set(selector, [...document.querySelectorAll(selector)].map((element) => element.innerHTML));
});
const originalProjectAlts = [...document.querySelectorAll('.project-card .project-art img')].map((img) => img.alt);
const originalCertificateAlts = [...document.querySelectorAll('.cert-card img')].map((img) => img.alt);
const portraitAlt = document.querySelector('.portrait').alt;

function setLanguage(language) {
  activeLanguage = language;
  const isEnglish = language === 'en';
  document.documentElement.lang = language;
  document.title = isEnglish ? 'Franco Lemos® — UX/UI Product Designer & Web Developer' : 'Franco Lemos® — Product Designer UX/UI & Web Developer';
  document.querySelector('meta[name="description"]').content = isEnglish
    ? 'Franco Lemos, UX/UI Product Designer and web developer in Argentina. Digital products, e-commerce, and web experiences focused on people and business.'
    : 'Franco Lemos, Product Designer UX/UI y desarrollador web en Argentina. Diseño productos digitales, e-commerce y experiencias web con foco en usuarios y negocio.';

  Object.entries(languageCopy).forEach(([selector, englishValues]) => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((element, index) => {
      const value = englishValues[index % englishValues.length];
      if (isEnglish) {
        if (selector === '.mobile-menu a') setLeadingText(element, value);
        else element.innerHTML = value;
      } else element.innerHTML = originalLanguageMarkup.get(selector)[index];
    });
  });

  const labels = document.querySelectorAll('.contact-form label');
  if (isEnglish) {
    ['First name', 'Last name', 'Email', 'How did you find me?', 'Message'].forEach((value, index) => setLeadingText(labels[index], value));
    document.querySelector('[name="nombre"]').placeholder = 'Your first name';
    document.querySelector('[name="apellido"]').placeholder = 'Your last name';
    document.querySelector('[name="email"]').placeholder = 'you@email.com';
    document.querySelector('[name="origen"]').placeholder = 'Referral, LinkedIn, Instagram…';
    document.querySelector('[name="mensaje"]').placeholder = 'Tell me about your project';
    document.querySelector('.menu-toggle').setAttribute('aria-label', 'Open menu');
    document.querySelector('.site-header .wordmark').setAttribute('aria-label', 'Franco Lemos, home');
    document.querySelector('.footer-brand .wordmark').setAttribute('aria-label', 'Franco Lemos, home');
    document.querySelector('.announcement').setAttribute('aria-label', 'Availability');
    document.querySelector('.desktop-nav').setAttribute('aria-label', 'Main navigation');
    document.querySelector('.mobile-menu').setAttribute('aria-label', 'Mobile navigation');
    document.querySelector('.portrait').alt = 'Franco Lemos, UX/UI designer, in a studio portrait';
    document.querySelectorAll('.project-card .project-art img').forEach((img, index) => {
      img.alt = ['BugMD e-commerce experience banner', 'Rosso Maquinarias website banner', 'GetIt delivery app banner', 'ServiMatch marketplace banner', 'EcoBaby marketplace app banner', 'Moscato Pizza digital project banner', 'Argüii Mate Bar website banner'][index % 7];
    });
    document.querySelectorAll('.cert-card img').forEach((img, index) => {
      img.alt = ['Google Analytics certificate', 'Google Ads Search certificate', 'Google UX Design Professional Certificate', 'English for Interactions in the Workplace certificate', 'Full Stack Web Development certificate', 'English for Career Development certificate', 'Verb Tenses and Passives certificate', 'Programming from Scratch certificate', 'Argentina Programa 4.0 certificate'][index];
    });
  } else {
    document.querySelectorAll('.project-card .project-art img').forEach((img, index) => { img.alt = originalProjectAlts[index]; });
    document.querySelectorAll('.cert-card img').forEach((img, index) => { img.alt = originalCertificateAlts[index]; });
    ['Nombre', 'Apellido', 'Email', '¿Cómo llegaste a mí?', 'Mensaje'].forEach((value, index) => setLeadingText(labels[index], value));
    document.querySelector('[name="nombre"]').placeholder = 'Tu nombre';
    document.querySelector('[name="apellido"]').placeholder = 'Tu apellido';
    document.querySelector('[name="email"]').placeholder = 'tu@email.com';
    document.querySelector('[name="origen"]').placeholder = 'Recomendación, LinkedIn, Instagram…';
    document.querySelector('[name="mensaje"]').placeholder = 'Contame sobre tu proyecto';
    document.querySelector('.menu-toggle').setAttribute('aria-label', 'Abrir menú');
    document.querySelector('.site-header .wordmark').setAttribute('aria-label', 'Franco Lemos, inicio');
    document.querySelector('.footer-brand .wordmark').setAttribute('aria-label', 'Franco Lemos, inicio');
    document.querySelector('.announcement').setAttribute('aria-label', 'Disponibilidad');
    document.querySelector('.desktop-nav').setAttribute('aria-label', 'Navegación principal');
    document.querySelector('.mobile-menu').setAttribute('aria-label', 'Navegación móvil');
    document.querySelector('.portrait').alt = portraitAlt;
  }

  document.querySelector('.brands-grid').setAttribute('aria-label', isEnglish ? 'Brands' : 'Marcas');
  document.querySelector('.project-controls').setAttribute('aria-label', isEnglish ? 'Project carousel controls' : 'Controles del carrusel de proyectos');
  document.querySelector('.project-rail').setAttribute('aria-label', isEnglish ? 'Selected projects' : 'Proyectos seleccionados');
  document.querySelectorAll('[data-project-direction="-1"]')[0].setAttribute('aria-label', isEnglish ? 'Previous project' : 'Proyecto anterior');
  document.querySelectorAll('[data-project-direction="1"]')[0].setAttribute('aria-label', isEnglish ? 'Next project' : 'Proyecto siguiente');

  document.querySelectorAll('[data-language-toggle]').forEach((button) => {
    button.textContent = isEnglish ? 'ES' : 'EN';
    button.setAttribute('aria-label', isEnglish ? 'Cambiar a español' : 'Switch to English');
  });
  localStorage.setItem('portfolio-language', language);
}

document.querySelectorAll('[data-language-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    const selectedLanguage = activeLanguage === 'es' ? 'en' : 'es';
    localStorage.setItem('portfolio-language', selectedLanguage);
    window.location.reload();
  });
});

const savedLanguage = localStorage.getItem('portfolio-language');
if (savedLanguage === 'en') setLanguage('en');

const revealTargets = document.querySelectorAll(
  '.brands-wrap, .work-heading, .project-card, .experience-intro, .experience-list, .booking-cta__content, .certifications-heading, .cert-card, .contact-copy, .contact-form, .site-footer > *',
);
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16, rootMargin: '0px 0px -48px 0px' });

  const staggerCounts = new Map();
  revealTargets.forEach((element) => {
    const direction = element.matches('.contact-copy, .experience-intro')
      ? 'left'
      : element.matches('.contact-form, .experience-list')
        ? 'right'
        : 'up';
    const staggerGroup = element.matches('.project-card, .cert-card')
      ? `${element.parentElement.className}:${element.matches('.project-card') ? 'project' : 'certificate'}`
      : null;
    const staggerIndex = staggerGroup ? staggerCounts.get(staggerGroup) || 0 : 0;
    if (staggerGroup) staggerCounts.set(staggerGroup, staggerIndex + 1);

    element.classList.add('scroll-reveal');
    element.dataset.reveal = direction;
    element.style.setProperty('--reveal-delay', `${Math.min(staggerIndex * 75, 450)}ms`);
    revealObserver.observe(element);
  });
}

const loadingScreen = document.querySelector('#loading-screen');
if (loadingScreen) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    loadingScreen.remove();
  } else {
    document.body.classList.add('loading-active');
    const loadingLines = loadingScreen.querySelectorAll('.loading-screen__word span');
    const progressBar = loadingScreen.querySelector('.loading-screen__progress span');
    const lines = activeLanguage === 'en'
      ? ['BE EVERYBODY', 'WELCOME...']
      : ['SEAN TODOS', 'BIENVENIDOS...'];
    const typeSpeed = 72;
    const linePause = 260;
    const finalPause = 350;
    const totalDuration = lines.reduce((duration, line) => duration + line.length * typeSpeed, 0)
      + linePause + finalPause + 550;
    progressBar.style.setProperty('--loading-duration', `${totalDuration}ms`);

    const wait = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));

    (async () => {
      for (const [lineIndex, line] of lines.entries()) {
        for (const letter of line) {
          loadingLines[lineIndex].textContent += letter;
          await wait(typeSpeed);
        }
        if (lineIndex < lines.length - 1) await wait(linePause);
      }
      await wait(finalPause);
      loadingScreen.classList.add('is-dismissed');
      await wait(600);
      loadingScreen.remove();
      document.body.classList.remove('loading-active');
    })();
  }
}
