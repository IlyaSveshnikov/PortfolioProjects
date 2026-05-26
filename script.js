// ===== Кастомный курсор =====
const cursorDot = document.getElementById('cursor_dot');
const cursorRing = document.getElementById('cursor_ring');

if (cursorDot && cursorRing && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  (function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  })();

  document.addEventListener('mouseleave', () => {
    cursorDot.style.opacity = '0';
    cursorRing.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursorDot.style.opacity = '1';
    cursorRing.style.opacity = '0.65';
  });

  document.querySelectorAll('a, button, .project_card, .contact, .pricing_card, .process_step').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursorDot.classList.add('hovered');
      cursorRing.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => {
      cursorDot.classList.remove('hovered');
      cursorRing.classList.remove('hovered');
    });
  });
}


// ===== Переключение темы =====
const html = document.documentElement;
const toggleBtn = document.getElementById('theme_toggle');

function updateToggleIcon() {
  toggleBtn.textContent = html.dataset.theme === 'dark' ? '☀️' : '🌙';
}

updateToggleIcon();

toggleBtn.addEventListener('click', () => {
  const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
  html.dataset.theme = next;
  localStorage.setItem('theme', next);
  updateToggleIcon();
});


// ===== Spotlight-курсор =====
let rafPending = false;
document.addEventListener('mousemove', (e) => {
  if (!rafPending) {
    rafPending = true;
    requestAnimationFrame(() => {
      html.style.setProperty('--cursor-x', e.clientX + 'px');
      html.style.setProperty('--cursor-y', e.clientY + 'px');
      rafPending = false;
    });
  }
});


// ===== Бургер-меню =====
const burger = document.getElementById('burger');
const navEl = document.querySelector('nav');

if (burger) {
  burger.addEventListener('click', () => {
    const isOpen = burger.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
    navEl.classList.toggle('open');
  });

  document.querySelectorAll('.nav_links a').forEach((link) => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      navEl.classList.remove('open');
    });
  });
}


// ===== About content fade-in =====
const aboutContent = document.querySelector('.about_content');
if (aboutContent) {
  const aboutObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          aboutObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  aboutObserver.observe(aboutContent);
}


// ===== Прогресс скролла + кнопка "Наверх" =====
const progressBar = document.getElementById('scroll_progress');
const backToTopBtn = document.getElementById('back_to_top');

window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight - document.documentElement.clientHeight;
  progressBar.style.width = (scrollTop / scrollHeight) * 100 + '%';

  backToTopBtn.classList.toggle('visible', scrollTop > 400);
}, { passive: true });

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ===== Активный пункт меню при скролле =====
const navLinks = document.querySelectorAll('.nav_links a');
const navSections = document.querySelectorAll('#about, #process, #pricing, #projects, #contacts');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove('active'));
        const active = document.querySelector(
          `.nav_links a[href="#${entry.target.id}"]`
        );
        if (active) active.classList.add('active');
      }
    });
  },
  { rootMargin: '-80px 0px -55% 0px', threshold: 0 }
);

navSections.forEach((s) => navObserver.observe(s));


// ===== Typewriter =====
const typeTarget = document.getElementById('typewriter');
if (typeTarget) {
  const phrases = [
    'Быстро. Красиво. Под ключ.',
    'Вёрстка. Разработка. Запуск.',
    'HTML. CSS. JavaScript. React.',
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }
    typeTarget.textContent = current.substring(0, charIndex);

    if (!isDeleting && charIndex === current.length) {
      setTimeout(() => { isDeleting = true; type(); }, 2200);
      return;
    }
    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    setTimeout(type, isDeleting ? 35 : 65);
  }

  // Небольшая задержка перед стартом, чтобы анимация hero завершилась
  setTimeout(type, 800);
}


// ===== Появление карточек и шагов при скролле =====
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.project_card, .process_step, .contact, .pricing_card').forEach((el) =>
  fadeObserver.observe(el)
);


// ===== 3D Card Tilt =====
document.querySelectorAll('.project_card').forEach((card) => {
  let rafId;

  card.addEventListener('mousemove', (e) => {
    if (!card.classList.contains('visible')) return;
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      const rotX = ((e.clientY - rect.top - rect.height / 2) / rect.height) * -10;
      const rotY = ((e.clientX - rect.left - rect.width / 2) / rect.width) * 10;
      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
      card.style.transition = 'box-shadow 0.3s ease';
    });
  });

  card.addEventListener('mouseleave', () => {
    cancelAnimationFrame(rafId);
    card.style.transition = '';
    card.style.transform = '';
  });
});


// ===== Magnetic Buttons =====
document.querySelectorAll('.btn').forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.28;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});
