    const hamburgerBtn = document.querySelector('button.hamburger');
    const mobileNav = document.getElementById('mobile-menu');
    const mobileCloseBtn = mobileNav.querySelector('.mobile-nav-close');

    function openMenu() {
      hamburgerBtn.setAttribute('aria-expanded', 'true');
      mobileNav.classList.add('show');
      mobileNav.setAttribute('aria-hidden', 'false');
      // Focus first link for accessibility
      const firstLink = mobileNav.querySelector('a');
      if (firstLink) firstLink.focus();
    }

    function closeMenu() {
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('show');
      mobileNav.setAttribute('aria-hidden', 'true');
      hamburgerBtn.focus();
    }

    hamburgerBtn.addEventListener('click', () => {
      const expanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mobileCloseBtn.addEventListener('click', closeMenu);

    // Close menu when clicking the overlay backdrop
    mobileNav.addEventListener('click', (e) => {
      if (e.target === mobileNav) closeMenu();
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && hamburgerBtn.getAttribute('aria-expanded') === 'true') {
        closeMenu();
      }
    });

    // Back to top button
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
          backToTop.classList.add('visible');
        } else {
          backToTop.classList.remove('visible');
        }
      });
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }