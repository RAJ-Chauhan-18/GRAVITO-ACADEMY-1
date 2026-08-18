/* =====================================================
   GRAVITO ACADEMY
   MAIN JAVASCRIPT
   Connects index.html + style.css together
===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* =====================================================
     1. PRELOADER
  ===================================================== */
  const preloader = document.getElementById('preloader');

  window.addEventListener('load', () => {
    setTimeout(() => {
      if (preloader) preloader.classList.add('hide');
      document.body.classList.add('loaded');
    }, 600); // lets the .loader-progress animation (1.5s) feel intentional
  });

  // Fallback: force-hide preloader after 3s in case 'load' is delayed
  setTimeout(() => {
    if (preloader && !preloader.classList.contains('hide')) {
      preloader.classList.add('hide');
    }
  }, 3000);


  /* =====================================================
     2. NAVBAR SCROLL STATE
  ===================================================== */
  const navbar = document.getElementById('navbar');

  const handleNavbarScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });


  /* =====================================================
     3. MOBILE MENU TOGGLE
  ===================================================== */
  const menuButton = document.getElementById('menuButton');
  const mobileMenu = document.getElementById('mobileMenu');

  const closeMobileMenu = () => {
    mobileMenu?.classList.remove('active');
    menuButton?.classList.remove('active');
    document.body.classList.remove('menu-open');
  };

  const toggleMobileMenu = () => {
    mobileMenu?.classList.toggle('active');
    menuButton?.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  };

  menuButton?.addEventListener('click', toggleMobileMenu);

  // Close mobile menu whenever a link inside it is clicked
  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close mobile menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });


  /* =====================================================
     4. ACTIVE NAV LINK ON SCROLL
  ===================================================== */
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.desktop-nav a');

  const setActiveLink = () => {
    let currentId = '';
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    desktopNavLinks.forEach((link) => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === `#${currentId}`
      );
    });
  };

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();


  /* =====================================================
     5. SCROLL REVEAL ANIMATIONS
  ===================================================== */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback for old browsers: just show everything
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }


  /* =====================================================
     6. STATS COUNTER ANIMATION
  ===================================================== */
  const counters = document.querySelectorAll('.counter');

  const animateCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-target')) || 0;
    const isDecimal = !Number.isInteger(target);
    const duration = 1500;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;

      el.textContent = isDecimal ? value.toFixed(1) : Math.round(value);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = isDecimal ? target.toFixed(1) : target;
      }
    };

    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && counters.length) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  }


  /* =====================================================
     7. REVIEW SLIDER
  ===================================================== */
  const reviewTrack = document.getElementById('reviewTrack');
  const prevReviewBtn = document.getElementById('prevReview');
  const nextReviewBtn = document.getElementById('nextReview');

  if (reviewTrack) {
    const reviewCards = reviewTrack.querySelectorAll('.review-card');
    let currentReview = 0;

    const updateSlider = () => {
      const offset = -(currentReview * 100);
      reviewTrack.style.transform = `translateX(${offset}%)`;
    };

    const goToNext = () => {
      currentReview = (currentReview + 1) % reviewCards.length;
      updateSlider();
    };

    const goToPrev = () => {
      currentReview =
        (currentReview - 1 + reviewCards.length) % reviewCards.length;
      updateSlider();
    };

    nextReviewBtn?.addEventListener('click', goToNext);
    prevReviewBtn?.addEventListener('click', goToPrev);

    // Auto-advance every 5s, pause on hover
    let autoSlide = setInterval(goToNext, 5000);

    const sliderWrapper = reviewTrack.closest('.review-slider');
    sliderWrapper?.addEventListener('mouseenter', () =>
      clearInterval(autoSlide)
    );
    sliderWrapper?.addEventListener('mouseleave', () => {
      autoSlide = setInterval(goToNext, 5000);
    });

    updateSlider();
  }


  /* =====================================================
     8. CONTACT FORM HANDLING
  ===================================================== */
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name')?.value.trim();
    const phone = document.getElementById('phone')?.value.trim();
    const course = document.getElementById('course')?.value;
    const message = document.getElementById('message')?.value.trim();

    if (!name || !phone) {
      if (formMessage) {
        formMessage.textContent = 'Please fill in your name and phone number.';
        formMessage.style.color = '#ff6b6b';
      }
      return;
    }

    const phonePattern = /^[0-9+\-\s()]{7,15}$/;
    if (!phonePattern.test(phone)) {
      if (formMessage) {
        formMessage.textContent = 'Please enter a valid phone number.';
        formMessage.style.color = '#ff6b6b';
      }
      return;
    }

    // Build a WhatsApp/Call-friendly summary (no backend attached yet)
    const summary = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      course ? `Interested in: ${course}` : null,
      message ? `Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    console.log('New enquiry submitted:\n' + summary);

    if (formMessage) {
      formMessage.textContent =
        "Thank you! Your enquiry has been received — we'll contact you shortly.";
      formMessage.style.color = '#55d6ff';
    }

    contactForm.reset();
  });


  /* =====================================================
     9. SMOOTH SCROLL FOR ANCHOR LINKS (with navbar offset)
  ===================================================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId.length <= 1) return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const navHeight = navbar ? navbar.offsetHeight : 0;
      const targetPosition =
        targetEl.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    });
  });

});