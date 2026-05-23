document.addEventListener('DOMContentLoaded', () => {

  const cursorGlow = document.getElementById('cursorGlow');
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section, .hero, .faq-section, .footer');
  const scrollTopBtn = document.getElementById('scrollToTop');
  const progressBar = document.getElementById('progressBar');
  const loader = document.getElementById('loader');
  const typingText = document.getElementById('typingText');
  const heroCards = document.getElementById('heroCards');
  const testimonialTrack = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const carouselDots = document.getElementById('carouselDots');
  const contactForm = document.getElementById('contactForm');
  const faqItems = document.querySelectorAll('.faq-item');

  const typingStrings = [
    'Web Experiences',
    '3D Animations',
    'Responsive Design',
    'UI/UX Interfaces',
    'Interactive Apps'
  ];
  let stringIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const current = typingStrings[stringIndex];
    if (isDeleting) {
      typingText.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingText.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === current.length) {
      setTimeout(() => { isDeleting = true; }, 2000);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      stringIndex = (stringIndex + 1) % typingStrings.length;
    }

    const speed = isDeleting ? 40 : 80;
    setTimeout(typeEffect, speed);
  }

  setTimeout(typeEffect, 1500);

  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2000);

  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollY / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';

    if (scrollY > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (scrollY > 400) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }

    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 70,
          behavior: 'smooth'
        });
      }
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .service-card, .feature-box, .gallery-item, .about-image-wrapper, .about-text, .contact-card, .faq-item').forEach(el => {
    if (!el.classList.contains('reveal') && !el.classList.contains('reveal-left') && !el.classList.contains('reveal-right')) {
      el.classList.add('reveal');
    }
    revealObserver.observe(el);
  });

  const heroContent = document.querySelector('.hero-content');
  if (heroContent) revealObserver.observe(heroContent);

  const heroCards3D = document.querySelectorAll('.float-card');
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    heroCards3D.forEach((card, index) => {
      const speed = 10 + index * 5;
      const moveX = x * speed;
      const moveY = y * speed;
      card.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  });

  const skillBars = document.querySelectorAll('.skill-progress');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.dataset.width;
      }
    });
  }, { threshold: 0.5 });

  skillBars.forEach(bar => skillObserver.observe(bar));

  const counters = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.target);
        animateCounter(counter, target);
        counterObserver.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  function animateCounter(element, target) {
    let current = 0;
    const increment = target / 40;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current);
      }
    }, 30);
  }

  const featureCounters = document.querySelectorAll('.feature-counter');

  const featureCounterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.count);
        animateCounter(counter, target);
        featureCounterObserver.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  featureCounters.forEach(counter => featureCounterObserver.observe(counter));

  if (testimonialTrack && carouselDots) {
    let currentSlide = 0;
    const totalSlides = document.querySelectorAll('.testimonial-card').length;

    function updateCarousel() {
      testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
      });
    }

    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        currentSlide = i;
        updateCarousel();
      });
      carouselDots.appendChild(dot);
    }

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
      });

      nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
      });
    }

    let autoSlide = setInterval(() => {
      if (totalSlides > 0) {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
      }
    }, 4000);

    const carousel = document.querySelector('.testimonials-carousel');
    if (carousel) {
      carousel.addEventListener('mouseenter', () => clearInterval(autoSlide));
      carousel.addEventListener('mouseleave', () => {
        autoSlide = setInterval(() => {
          if (totalSlides > 0) {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateCarousel();
          }
        }, 4000);
      });
    }
  }

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      item.classList.toggle('active');
    });
  });

  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 15;
      const rotateY = (centerX - x) / 15;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('.submit-btn');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        setTimeout(() => {
          btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message<span class="btn-glow"></span>';
          btn.style.background = '';
          contactForm.reset();
        }, 2000);
      }, 1500);
    });
  }

  const particlesContainer = document.getElementById('particles');
  const particleCount = 60;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = (Math.random() * 3 + 2) + 'px';
    particle.style.height = particle.style.width;
    particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
    particle.style.animationDelay = Math.random() * 15 + 's';
    const colors = ['#06b6d4', '#8b5cf6', '#f59e0b'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particlesContainer.appendChild(particle);
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 70,
          behavior: 'smooth'
        });
      }
    });
  });

  document.querySelectorAll('.gallery-item, .btn, .social-icon, .footer-social-icon, .carousel-btn, .dot').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorGlow.style.transform = 'translate(-50%, -50%) scale(2)';
      cursorGlow.style.background = 'radial-gradient(circle, rgba(6, 182, 212, 0.15), transparent 70%)';
    });
    el.addEventListener('mouseleave', () => {
      cursorGlow.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorGlow.style.background = 'radial-gradient(circle, rgba(6, 182, 212, 0.08), transparent 70%)';
    });
  });

  document.querySelectorAll('.footer-links a, .nav-link').forEach(link => {
    link.addEventListener('mouseenter', () => {
      cursorGlow.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });
    link.addEventListener('mouseleave', () => {
      cursorGlow.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });
});
