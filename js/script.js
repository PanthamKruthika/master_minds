/**
 * MASTER MINDS SOLUTIONS - COMPUTER EDUCATION
 * Main JavaScript
 * --------------------------------------------
 * Handles:
 * 1. Sticky header behavior
 * 2. Mobile hamburger navigation
 * 3. Smooth scrolling
 * 4. Active nav link highlighting on scroll
 * 5. Scroll reveal animations
 * 6. Course details modal
 * 7. Contact form validation + WhatsApp enquiry
 * 8. Back-to-top button
 * 9. Footer year
 */

document.addEventListener('DOMContentLoaded', () => {
  /* -------------------- DOM ELEMENTS -------------------- */
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const backToTopBtn = document.getElementById('back-to-top');

  /* Modal elements */
  const modal = document.getElementById('course-modal');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalCloseBtnSecondary = document.getElementById('modal-close-btn');
  const modalEnquireBtn = document.getElementById('modal-enquire-btn');
  const modalIcon = document.getElementById('modal-icon');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalPoints = document.getElementById('modal-points');

  /* Form elements */
  const enquiryForm = document.getElementById('enquiry-form');
  const nameInput = document.getElementById('enquiry-name');
  const phoneInput = document.getElementById('enquiry-phone');
  const courseSelect = document.getElementById('enquiry-course');
  const nameError = document.getElementById('error-name');
  const phoneError = document.getElementById('error-phone');
  const courseError = document.getElementById('error-course');
  const formFeedback = document.getElementById('form-feedback');

  /* -------------------- CONFIG -------------------- */
  const WHATSAPP_NUMBER = '916300314023';

  /**
   * Course details used by the modal.
   * Keys match the data-course attributes on course buttons.
   */
  const courseDetails = {
    'ms-office': {
      title: 'MS Office',
      tag: 'Office Skills',
      icon: 'fa-file-word',
      description:
        'Our MS Office course helps you build essential computer skills for school, office, and day-to-day professional work. Learn to create documents, manage data, and prepare presentations with confidence through practical, hands-on sessions.',
      points: [
        'Microsoft Word: document creation, formatting, and editing',
        'Microsoft Excel: spreadsheets, formulas, and basic data handling',
        'Microsoft PowerPoint: professional presentations and slide design',
        'Practical tips for faster and smarter office work'
      ]
    },
    'typing': {
      title: 'Typing',
      tag: 'Skill Building',
      icon: 'fa-keyboard',
      description:
        'Develop fast and accurate typing skills with guided practice. This course is ideal for students and job seekers who want to improve speed, reduce errors, and work more efficiently on computers.',
      points: [
        'Proper finger placement and keyboard techniques',
        'Speed-building exercises with regular practice',
        'Accuracy improvement and error reduction methods',
        'Confidence for office, data entry, and exam needs'
      ]
    },
    'photoshop': {
      title: 'Photoshop',
      tag: 'Design',
      icon: 'fa-image',
      description:
        'Learn the fundamentals of Adobe Photoshop and start creating eye-catching designs. This course covers essential editing and design tools to help you produce professional-looking graphics and images.',
      points: [
        'Photo editing, retouching, and color correction basics',
        'Working with layers, text, and design elements',
        'Creating posters, banners, and social media graphics',
        'Practical projects to build creative confidence'
      ]
    },
    'advanced-excel': {
      title: 'Advanced Excel',
      tag: 'Advanced',
      icon: 'fa-table-cells',
      description:
        'Take your Excel skills to the next level with advanced tools used in offices and businesses. Learn how to organize, analyze, and present data effectively for smarter decision-making.',
      points: [
        'Advanced formulas and functions for real tasks',
        'Data sorting, filtering, and validation techniques',
        'Charts, reports, and data visualization',
        'Productivity tips for professional spreadsheet work'
      ]
    },
    'dca-adca': {
      title: 'DCA / ADCA',
      tag: 'Diploma',
      icon: 'fa-desktop',
      description:
        'DCA (Diploma in Computer Applications) and ADCA (Advanced Diploma in Computer Applications) provide a strong foundation in computer fundamentals and applications. Perfect for beginners who want complete practical computer knowledge.',
      points: [
        'Computer fundamentals and operating system basics',
        'MS Office applications and practical usage',
        'Internet, email, and essential digital skills',
        'A structured diploma path for academic and job readiness'
      ]
    },
    'pgdca': {
      title: 'PGDCA',
      tag: 'PG Diploma',
      icon: 'fa-graduation-cap',
      description:
        'The PGDCA (Post Graduate Diploma in Computer Applications) course is designed for learners who want deeper knowledge of computer applications and concepts. It builds a solid base for career growth in the IT and office environment.',
      points: [
        'Comprehensive computer application concepts',
        'Productivity tools and practical software training',
        'Fundamentals useful for office and technical roles',
        'Guided learning with a career-oriented approach'
      ]
    },
    'ai': {
      title: 'Artificial Intelligence (AI)',
      tag: 'Trending',
      icon: 'fa-robot',
      description:
        'Get introduced to the exciting world of Artificial Intelligence. This course helps you understand core AI concepts and how modern AI tools are transforming work, creativity, and everyday life.',
      points: [
        'Understanding AI basics and real-world applications',
        'Introduction to popular AI tools and workflows',
        'How AI is used in business, education, and content creation',
        'Future-ready skills for the evolving digital world'
      ]
    },
    'digital-content-creator': {
      title: 'Digital Content Creator',
      tag: 'Creative',
      icon: 'fa-pen-nib',
      description:
        'Learn how to plan and create engaging digital content for online platforms. This course is ideal for anyone who wants to build creative skills for social media, branding, and digital communication.',
      points: [
        'Basics of content planning and creative storytelling',
        'Designing posts and visuals for social media',
        'Understanding audience engagement and content formats',
        'Practical skills to grow as a digital creator'
      ]
    },
    'digital-marketing': {
      title: 'Digital Marketing',
      tag: 'Marketing',
      icon: 'fa-bullseye',
      description:
        'Discover how businesses grow online with digital marketing. This course introduces key marketing channels and practical strategies to promote products, services, and brands effectively.',
      points: [
        'Digital marketing fundamentals and online presence',
        'Social media marketing and promotion strategies',
        'Introduction to SEO, content, and campaign basics',
        'Practical knowledge for business and career opportunities'
      ]
    },
    'full-stack': {
      title: 'Full Stack Java & Python',
      tag: 'Programming',
      icon: 'fa-code',
      description:
        'Build strong programming and web development skills with our Full Stack Java & Python course. Learn both front-end and back-end concepts through practical training designed for real-world development.',
      points: [
        'Programming fundamentals with Java and Python',
        'Web development basics: HTML, CSS, and JavaScript concepts',
        'Back-end logic, databases, and application flow',
        'Hands-on practice to build complete, real-world projects'
      ]
    }
  };

  /* -------------------- 1. STICKY HEADER -------------------- */
  const handleHeaderScroll = () => {
    if (!header) return;
    const scrollY = window.scrollY || window.pageYOffset;
    if (scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* -------------------- 2. MOBILE NAVIGATION -------------------- */
  const openMobileNav = () => {
    navMenu.classList.add('open');
    navToggle.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('nav-open');
  };

  const closeMobileNav = () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('open');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
      const isOpen = navMenu.classList.contains('open');
      if (!isOpen) return;

      const clickedInsideMenu = navMenu.contains(event.target);
      const clickedToggle = navToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        closeMobileNav();
      }
    });

    // Close menu on Escape
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMobileNav();
        navToggle.focus();
      }
    });

    // Reset nav state when resizing to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth > 768) {
          closeMobileNav();
        }
      }, 100);
    });
  }

  /* -------------------- 3. SMOOTH SCROLLING -------------------- */
  /**
   * Smoothly scrolls to a target element, accounting for the fixed header.
   * @param {string} targetSelector - A CSS selector (e.g. "#about")
   */
  const smoothScrollTo = (targetSelector) => {
    if (!targetSelector || !targetSelector.startsWith('#')) return;
    const target = document.querySelector(targetSelector);
    if (!target) return;

    const headerHeight = header ? header.offsetHeight : 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY;
    const offsetTop = targetTop - headerHeight - 10;

    window.scrollTo({
      top: Math.max(offsetTop, 0),
      behavior: 'smooth'
    });
  };

  // Handle in-page anchor links
  document.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;

    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;

    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    closeMobileNav();
    smoothScrollTo(href);

    // Update hash without jump (for accessibility / history)
    history.pushState(null, '', href);
  });

  /* -------------------- 4. ACTIVE NAV LINK ON SCROLL -------------------- */
  const sections = Array.from(document.querySelectorAll('section[id]'));

  const updateActiveNavLink = () => {
    if (sections.length === 0) return;

    const headerHeight = header ? header.offsetHeight : 0;
    const scrollPosition = window.scrollY + headerHeight + 120;

    let currentSectionId = 'home';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.id;
      }
    });

    // If near the bottom of the page, mark contact as active
    const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 60;
    if (nearBottom) {
      currentSectionId = 'contact';
    }

    navLinks.forEach((link) => {
      const linkHref = link.getAttribute('href');
      const isMatch = linkHref === `#${currentSectionId}`;
      link.classList.toggle('active', isMatch);
    });
  };

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  /* -------------------- 5. SCROLL REVEAL ANIMATIONS -------------------- */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));

  const showRevealElement = (el) => {
    el.classList.add('visible');
  };

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            showRevealElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback: show everything if IntersectionObserver is not supported
    revealElements.forEach(showRevealElement);
  }

  /* -------------------- 6. COURSE DETAILS MODAL -------------------- */
  let lastFocusedElement = null;

  const getFocusableElements = (container) => {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null);
  };

  const openCourseModal = (courseKey) => {
    const course = courseDetails[courseKey];
    if (!course || !modal) return;

    lastFocusedElement = document.activeElement;

    // Populate modal content
    modalIcon.innerHTML = `<i class="fa-solid ${course.icon}" aria-hidden="true"></i>`;
    modalTag.textContent = course.tag;
    modalTitle.textContent = course.title;
    modalDescription.textContent = course.description;

    // Build points list
    modalPoints.innerHTML = '';
    course.points.forEach((point) => {
      const li = document.createElement('li');
      li.innerHTML = `<i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>${escapeHTML(point)}</span>`;
      modalPoints.appendChild(li);
    });

    // Update enquire button to preselect the course in the form
    modalEnquireBtn.setAttribute('data-selected-course', course.title);

    // Show modal
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    // Focus the close button for accessibility
    window.requestAnimationFrame(() => {
      modalCloseBtn.focus();
    });
  };

  const closeCourseModal = () => {
    if (!modal) return;

    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    // Restore focus to the element that opened the modal
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  };

  // Open modal from course "Learn More" buttons
  document.addEventListener('click', (event) => {
    const courseBtn = event.target.closest('.course-btn[data-course]');
    if (!courseBtn) return;

    const courseKey = courseBtn.getAttribute('data-course');
    openCourseModal(courseKey);
  });

  // Close modal actions
  if (modalOverlay) {
    modalOverlay.addEventListener('click', closeCourseModal);
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeCourseModal);
  }

  if (modalCloseBtnSecondary) {
    modalCloseBtnSecondary.addEventListener('click', closeCourseModal);
  }

  // When clicking "Enquire About This Course", close modal and preselect the course
  if (modalEnquireBtn) {
    modalEnquireBtn.addEventListener('click', (event) => {
      event.preventDefault();
      const selectedCourse = modalEnquireBtn.getAttribute('data-selected-course') || '';
      closeCourseModal();
      preselectCourse(selectedCourse);
      smoothScrollTo('#contact');
      history.pushState(null, '', '#contact');

      // Focus the name field after scrolling
      window.setTimeout(() => {
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 400);
    });
  }

  // Close modal on Escape and trap focus within modal
  document.addEventListener('keydown', (event) => {
    if (!modal || !modal.classList.contains('open')) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeCourseModal();
      return;
    }

    if (event.key === 'Tab') {
      const focusable = getFocusableElements(modal);
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /**
   * Preselects a course in the enquiry form dropdown.
   * @param {string} courseName
   */
  function preselectCourse(courseName) {
    if (!courseSelect || !courseName) return;

    const options = Array.from(courseSelect.options);
    const match = options.find((opt) => opt.value.toLowerCase() === courseName.toLowerCase());

    if (match) {
      courseSelect.value = match.value;
      clearFieldError(courseSelect, courseError);
    }
  }

  /**
   * Escape HTML to safely inject text into the modal.
   * @param {string} str
   * @returns {string}
   */
  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // Also allow footer course links to open modal for a specific course
  document.addEventListener('click', (event) => {
    const courseLink = event.target.closest('[data-course-link]');
    if (!courseLink) return;

    const key = courseLink.getAttribute('data-course-link');
    if (key && courseDetails[key]) {
      event.preventDefault();
      closeMobileNav();
      // Scroll to courses section first, then open modal
      smoothScrollTo('#courses');
      history.pushState(null, '', '#courses');
      window.setTimeout(() => {
        openCourseModal(key);
      }, 350);
    }
  });

  /* -------------------- 7. CONTACT FORM VALIDATION + WHATSAPP -------------------- */

  /**
   * Sets an error message for a form field.
   * @param {HTMLElement} input
   * @param {HTMLElement} errorEl
   * @param {string} message
   */
  function setFieldError(input, errorEl, message) {
    if (errorEl) errorEl.textContent = message;
    if (input) input.classList.add('has-error');
  }

  /**
   * Clears an error message for a form field.
   * @param {HTMLElement} input
   * @param {HTMLElement} errorEl
   */
  function clearFieldError(input, errorEl) {
    if (errorEl) errorEl.textContent = '';
    if (input) input.classList.remove('has-error');
  }

  /**
   * Validates the name field.
   * @returns {boolean}
   */
  function validateName() {
    const value = nameInput.value.trim();

    if (!value) {
      setFieldError(nameInput, nameError, 'Please enter your full name.');
      return false;
    }

    if (value.length < 2) {
      setFieldError(nameInput, nameError, 'Name must be at least 2 characters.');
      return false;
    }

    // Allow letters, spaces, dots, apostrophes, and hyphens
    const namePattern = /^[A-Za-z\s.'-]+$/;
    if (!namePattern.test(value)) {
      setFieldError(nameInput, nameError, 'Please enter a valid name (letters only).');
      return false;
    }

    clearFieldError(nameInput, nameError);
    return true;
  }

  /**
   * Validates the phone field.
   * @returns {boolean}
   */
  function validatePhone() {
    const rawValue = phoneInput.value.trim();
    const digitsOnly = rawValue.replace(/\D/g, '');

    if (!rawValue) {
      setFieldError(phoneInput, phoneError, 'Please enter your phone number.');
      return false;
    }

    // Accept common formats: 10 digits, or with country code 91 (12 digits) or +91
    let normalizedDigits = digitsOnly;

    // Handle +91 / 91 prefix
    if (normalizedDigits.length === 12 && normalizedDigits.startsWith('91')) {
      normalizedDigits = normalizedDigits.slice(2);
    }

    if (normalizedDigits.length !== 10) {
      setFieldError(phoneInput, phoneError, 'Please enter a valid 10-digit phone number.');
      return false;
    }

    // Indian mobile numbers typically start with 6-9
    if (!/^[6-9]\d{9}$/.test(normalizedDigits)) {
      setFieldError(phoneInput, phoneError, 'Please enter a valid mobile number.');
      return false;
    }

    clearFieldError(phoneInput, phoneError);
    return true;
  }

  /**
   * Validates the course selection.
   * @returns {boolean}
   */
  function validateCourse() {
    const value = courseSelect.value.trim();

    if (!value) {
      setFieldError(courseSelect, courseError, 'Please select a course.');
      return false;
    }

    clearFieldError(courseSelect, courseError);
    return true;
  }

  // Real-time validation
  if (nameInput) {
    nameInput.addEventListener('input', () => {
      if (nameInput.value.trim().length > 0) {
        validateName();
      } else {
        clearFieldError(nameInput, nameError);
      }
    });
    nameInput.addEventListener('blur', () => {
      if (nameInput.value.trim().length > 0) validateName();
    });
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      // Allow only digits, spaces, +, and - while typing
      const cleaned = phoneInput.value.replace(/[^\d+\-\s]/g, '');
      if (phoneInput.value !== cleaned) {
        phoneInput.value = cleaned;
      }
      if (phoneInput.value.trim().length > 0) {
        validatePhone();
      } else {
        clearFieldError(phoneInput, phoneError);
      }
    });
    phoneInput.addEventListener('blur', () => {
      if (phoneInput.value.trim().length > 0) validatePhone();
    });
  }

  if (courseSelect) {
    courseSelect.addEventListener('change', () => {
      validateCourse();
    });
  }

  /**
   * Builds the WhatsApp URL with a prefilled enquiry message.
   * @param {string} name
   * @param {string} phone
   * @param {string} course
   * @returns {string}
   */
  function buildWhatsAppURL(name, phone, course) {
    const message =
      `Hello Master Minds Solutions, I would like to enquire about your courses.\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Course Interested In: ${course}\n\n` +
      `Please share more details. Thank you!`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  // Form submission
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();

      // Clear previous feedback
      formFeedback.textContent = '';
      formFeedback.classList.remove('error');

      const isNameValid = validateName();
      const isPhoneValid = validatePhone();
      const isCourseValid = validateCourse();

      if (!isNameValid || !isPhoneValid || !isCourseValid) {
        formFeedback.textContent = 'Please fix the highlighted fields and try again.';
        formFeedback.classList.add('error');

        // Focus the first invalid field
        if (!isNameValid) {
          nameInput.focus();
        } else if (!isPhoneValid) {
          phoneInput.focus();
        } else {
          courseSelect.focus();
        }
        return;
      }

      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const course = courseSelect.value.trim();

      const whatsappURL = buildWhatsAppURL(name, phone, course);

      // Show a small confirmation message
      formFeedback.textContent = 'Opening WhatsApp with your enquiry details...';
      formFeedback.classList.remove('error');

      // Open WhatsApp in a new tab
      window.open(whatsappURL, '_blank', 'noopener,noreferrer');

      // Optionally reset the form after a short delay
      window.setTimeout(() => {
        enquiryForm.reset();
        clearFieldError(nameInput, nameError);
        clearFieldError(phoneInput, phoneError);
        clearFieldError(courseSelect, courseError);
        formFeedback.textContent = 'Thank you! Your enquiry message is ready in WhatsApp.';
      }, 600);
    });
  }

  /* -------------------- 8. BACK TO TOP BUTTON -------------------- */
  const toggleBackToTop = () => {
    if (!backToTopBtn) return;
    const scrollY = window.scrollY || window.pageYOffset;

    if (scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* -------------------- 9. FOOTER CURRENT YEAR -------------------- */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* -------------------- 10. CLOSE MOBILE NAV ON LINK CLICK (EXTRA SAFETY) -------------------- */
  // Already handled in smooth scroll handler, but this covers any edge cases.
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileNav();
    });
  });
});
