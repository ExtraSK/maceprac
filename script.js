(function() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function(e) {
      e.stopPropagation();
      const isExpanded = navLinks.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', isExpanded);
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', function(event) {
      if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const copyBtn = document.getElementById('copyIpBtn');
  const ipElement = document.getElementById('serverIp');
  const feedback = document.getElementById('copyFeedback');

  if (copyBtn && ipElement && feedback) {
    copyBtn.addEventListener('click', async function() {
      const ipText = ipElement.textContent.trim();

      try {
        await navigator.clipboard.writeText(ipText);
        feedback.textContent = 'Copied!';
        feedback.style.opacity = '1';
        setTimeout(() => {
          feedback.textContent = '';
        }, 1800);
      } catch (err) {
        const textarea = document.createElement('textarea');
        textarea.value = ipText;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
          document.execCommand('copy');
          feedback.textContent = 'Copied!';
          feedback.style.opacity = '1';
          setTimeout(() => {
            feedback.textContent = '';
          }, 1800);
        } catch (fallbackErr) {
          feedback.textContent = 'Press Ctrl+C to copy';
        } finally {
          document.body.removeChild(textarea);
        }
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        history.pushState(null, null, href);
      }
    });
  });

  if ('IntersectionObserver' in window) {
    const sections = document.querySelectorAll('section:not(.hero)');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    sections.forEach(section => observer.observe(section));
  }
})();