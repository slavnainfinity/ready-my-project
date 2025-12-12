 const burger = document.getElementById('burger');
    const navMenu = document.getElementById('nav-menu');

    burger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const lines = burger.querySelectorAll('div');
      lines.forEach((line, index) => {
        if (navMenu.classList.contains('active')) {
          if (index === 0) line.style.transform = 'rotate(-45deg) translate(-5px, 6px)';
          if (index === 1) line.style.opacity = '0';
          if (index === 2) line.style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
          line.style.transform = 'none';
          line.style.opacity = '1';
        }
      });
    });

    // Animation on scroll
    const animateElements = document.querySelectorAll('.animate');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.classList.add('animated');
        }
      });
    }, { threshold: 0.1 });

    animateElements.forEach(el => observer.observe(el));
