document.addEventListener("DOMContentLoaded", function () {
  initNavHeight();
  initMobileMenu();
  initScrollReveal();
  initNavbarScroll();
  initSmoothScroll();
  initBackToTop();
  initContactForm();
  initProductSlider();
  initHeroSlider();
  initAboutSlider();
  initProcessTimeline();
  initFooterYear();
});

function initNavHeight() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  function setNavHeight() {
    document.documentElement.style.setProperty(
      "--nav-h",
      navbar.offsetHeight + "px",
    );
  }

  setNavHeight();
  window.addEventListener("resize", setNavHeight);
  window.addEventListener("scroll", setNavHeight, { passive: true });

  navbar.addEventListener("transitionend", setNavHeight);
}

/* ========== Header ========== */
function initMobileMenu() {
  const toggle = document.getElementById("mobile-menu");
  const menu = document.querySelector(".nav-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", function () {
    toggle.classList.toggle("active");
    menu.classList.toggle("active");
  });

  // Link click par menu band
  document.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      toggle.classList.remove("active");
      menu.classList.remove("active");
    });
  });
}

function initNavbarScroll() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;
  window.addEventListener(
    "scroll",
    function () {
      navbar.classList.toggle("navbar-scrolled", window.scrollY > 100);
    },
    { passive: true },
  );
}

/* ========== Scroll fade-in ========== */
function initScrollReveal() {
  const items = document.querySelectorAll(".card, .process-step, .tech-item");
  if (!items.length) return;

  items.forEach(function (item) {
    item.classList.add("fade-in");
  });

  if (!("IntersectionObserver" in window)) {
    items.forEach(function (item) {
      item.classList.add("visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -100px 0px" },
  );

  items.forEach(function (item) {
    observer.observe(item);
  });
}

/* ========== Smooth scroll (navbar offset ke saath) ========== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      const navbar = document.querySelector(".navbar");
      const offset = navbar ? navbar.offsetHeight : 0;
      const top =
        target.getBoundingClientRect().top + window.pageYOffset - offset;

      window.scrollTo({ top: top, behavior: "smooth" });
    });
  });
}

/* ========== Hero slideshow (dots) ========== */
function initHeroSlider() {
  const slider = document.getElementById("hsSlider");
  const dotsWrap = document.getElementById("hsDots");
  if (!slider || !dotsWrap) return;

  const slides = slider.querySelectorAll(".hs-slider__slide");
  if (slides.length < 2) return;

  const INTERVAL = 4000; // 4 second
  let current = 0;
  let timer = null;
  const dots = [];

  slides.forEach(function (_, i) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className =
      "hs-slider__dot" + (i === 0 ? " hs-slider__dot--active" : "");
    dot.setAttribute("aria-label", "Slide " + (i + 1));
    dot.addEventListener("click", function () {
      goTo(i);
      start();
    });
    dotsWrap.appendChild(dot);
    dots.push(dot);
  });

  function goTo(index) {
    slides[current].classList.remove("hs-slider__slide--active");
    dots[current].classList.remove("hs-slider__dot--active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("hs-slider__slide--active");
    dots[current].classList.add("hs-slider__dot--active");
  }

  function start() {
    stop();
    timer = setInterval(function () {
      goTo(current + 1);
    }, INTERVAL);
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  document.addEventListener("visibilitychange", function () {
    document.hidden ? stop() : start();
  });

  start();
}

/* ========== About slideshow (arrows) ========== */
function initAboutSlider() {
  const slider = document.getElementById("asSlider");
  const prevBtn = document.getElementById("asPrev");
  const nextBtn = document.getElementById("asNext");
  if (!slider || !prevBtn || !nextBtn) return;

  const slides = slider.querySelectorAll(".as-slider__slide");
  if (slides.length < 2) return;

  const INTERVAL = 4000; // 4 second
  let current = 0;
  let timer = null;

  function goTo(index) {
    slides[current].classList.remove("as-slider__slide--active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("as-slider__slide--active");
  }

  function start() {
    stop();
    timer = setInterval(function () {
      goTo(current + 1);
    }, INTERVAL);
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  prevBtn.addEventListener("click", function () {
    goTo(current - 1);
    start();
  });
  nextBtn.addEventListener("click", function () {
    goTo(current + 1);
    start();
  });

  document.addEventListener("visibilitychange", function () {
    document.hidden ? stop() : start();
  });

  start();
}

/* ========== Products slider ========== */
function initProductSlider() {
  const track = document.querySelector(".product-slider-track");
  const nextButton = document.querySelector(".next-btn");
  const prevButton = document.querySelector(".prev-btn");
  if (!track || !nextButton || !prevButton) return;

  const slides = Array.from(track.children);
  if (!slides.length) return;

  let currentIndex = 0;
  let slidesPerView = getSlidesPerView();

  function getSlidesPerView() {
    if (window.innerWidth <= 480) return 1;
    if (window.innerWidth <= 768) return 2;
    if (window.innerWidth <= 1024) return 3;
    return 4;
  }

  function maxIndex() {
    return Math.max(0, slides.length - slidesPerView);
  }

  function setSlideWidth() {
    slidesPerView = getSlidesPerView();
    const width = 100 / slidesPerView;
    slides.forEach(function (slide) {
      slide.style.flex = "0 0 calc(" + width + "% - 20px)";
    });
    if (currentIndex > maxIndex()) currentIndex = maxIndex();
  }

  function updateSliderPosition() {
    const slideWidth = slides[0].getBoundingClientRect().width + 20;
    track.style.transform = "translateX(-" + currentIndex * slideWidth + "px)";
  }

  function moveNext() {
    currentIndex = currentIndex >= maxIndex() ? 0 : currentIndex + 1;
    updateSliderPosition();
  }

  function movePrev() {
    currentIndex = currentIndex <= 0 ? maxIndex() : currentIndex - 1;
    updateSliderPosition();
  }

  nextButton.addEventListener("click", moveNext);
  prevButton.addEventListener("click", movePrev);

  document.addEventListener("keydown", function (e) {
    const t = e.target;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)
      return;
    if (e.key === "ArrowRight") moveNext();
    if (e.key === "ArrowLeft") movePrev();
  });

  // Touch swipe
  let touchStartX = 0;
  track.addEventListener(
    "touchstart",
    function (e) {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true },
  );
  track.addEventListener(
    "touchend",
    function (e) {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (diff < -50) moveNext();
      if (diff > 50) movePrev();
    },
    { passive: true },
  );

  window.addEventListener("resize", function () {
    setSlideWidth();
    updateSliderPosition();
  });

  setSlideWidth();
  updateSliderPosition();
}

/* ========== Contact form ========== */
/* ========== Contact form ========== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    if (!name || !email || !message) {
      showAlert("Form fields not found", "danger");
      return;
    }

    const nameValue = name.value.trim();
    const emailValue = email.value.trim();
    const messageValue = message.value.trim();

    if (!nameValue || !emailValue || !messageValue) {
      showAlert("Please fill in all required fields", "danger");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
      showAlert("Please enter a valid email address", "danger");
      return;
    }

    // Validation pass: form abhi active nahi hai
    showAlert(
      "Online form is not active yet. Please contact us by phone, email or WhatsApp.",
      "info",
    );
  });

  function showAlert(message, type) {
    const existing = document.querySelector(".alert");
    if (existing) existing.remove();

    const alertBox = document.createElement("div");
    alertBox.className = "alert alert-" + type;
    alertBox.innerHTML =
      '<div class="alert-message">' +
      message +
      "</div>" +
      '<button class="alert-close" type="button">&times;</button>';

    form.parentNode.insertBefore(alertBox, form);

    alertBox
      .querySelector(".alert-close")
      .addEventListener("click", function () {
        alertBox.remove();
      });

    setTimeout(function () {
      alertBox.remove();
    }, 5000);
  }
}
/* =========Process timeline: ======== */
function initProcessTimeline() {
  const timeline = document.querySelector(".pf-timeline");
  if (!timeline) return;

  if (!("IntersectionObserver" in window)) {
    timeline.classList.add("is-animating");
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          timeline.classList.add("is-animating");
          observer.unobserve(timeline); // sirf ek baar
        }
      });
    },
    { threshold: 0.35 },
  );
  observer.observe(timeline);
}

/* ========== Footer ========== */
function initBackToTop() {
  const button = document.querySelector(".back-to-top");
  if (!button) return;

  window.addEventListener(
    "scroll",
    function () {
      button.classList.toggle("visible", window.pageYOffset > 500);
    },
    { passive: true },
  );

  button.addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initFooterYear() {
  const el = document.getElementById("currentYear");
  if (el) el.textContent = new Date().getFullYear();
}
