(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var scrollBtn = document.getElementById('scroll-to-top');
  var mobileMenu = document.getElementById('mobile-menu');
  var mobileToggle = document.getElementById('mobile-toggle');
  var scrollTicking = false;

  function setHeaderState() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) {
      if (y > 50) {
        header.classList.add('header-solid');
        header.classList.remove('header-transparent');
      } else {
        header.classList.remove('header-solid');
        header.classList.add('header-transparent');
      }
    }
    if (scrollBtn) {
      if (y > 350) {
        scrollBtn.classList.remove('is-hidden');
      } else {
        scrollBtn.classList.add('is-hidden');
      }
    }
  }

  function onScroll() {
    if (!scrollTicking) {
      window.requestAnimationFrame(function () {
        setHeaderState();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  setHeaderState();

  if (mobileToggle && mobileMenu) {
    function setMenuOpen(open) {
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (open) {
        mobileMenu.removeAttribute('inert');
      } else {
        mobileMenu.setAttribute('inert', '');
      }
      mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileToggle.classList.toggle('is-active', open);
    }

    mobileToggle.addEventListener('click', function () {
      setMenuOpen(!mobileMenu.classList.contains('is-open'));
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });
  }

  if (scrollBtn) {
    scrollBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Scroll reveal
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Parallax fallback for touch devices
  var parallax = document.querySelector('[data-parallax]');
  var isTouch = window.matchMedia('(hover: none), (max-width: 1024px)').matches;
  if (parallax && isTouch) {
    parallax.style.backgroundAttachment = 'scroll';
  }
})();
