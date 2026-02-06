// Portfolio Interactivity

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
  console.log("Arii's Portfolio loaded");
  
  // Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle.querySelector('i');
  
  // Check for saved theme or prefer-color-scheme
  const savedTheme = localStorage.getItem('theme') || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
  
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });
  
  function updateThemeIcon(theme) {
    themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
  
  // Mobile Menu Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.navbar nav');
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('active');
      menuToggle.innerHTML = navMenu.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.navbar') && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });
  }
  
  // Smooth Scrolling for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    if (anchor.getAttribute('href') !== '#') {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          // Close mobile menu if open
          if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
          }
          
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      });
    }
  });
  
  // WhatsApp Pre-filled Message
  const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
  whatsappLinks.forEach(link => {
    if (link.href.includes('?text=')) {
      // Already has pre-filled message
    } else if (!link.href.includes('?text=') && !link.classList.contains('whatsapp-float')) {
      // Add pre-filled message to main WhatsApp buttons (not float button)
      link.href = 'https://wa.me/2349064765332?text=Hi%20Arii!%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss...';
    }
  });
  
  // Image Lightbox
  const portfolioImages = document.querySelectorAll('.portfolio-image');
  
  // Create lightbox elements
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Close lightbox">
      <i class="fas fa-times"></i>
    </button>
    <div class="lightbox-content">
      <img src="" alt="">
    </div>
  `;
  document.body.appendChild(lightbox);
  
  const lightboxImg = lightbox.querySelector('img');
  const lightboxClose = lightbox.querySelector('.lightbox-close');
  
  // Add click events to images
  portfolioImages.forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', function() {
      lightboxImg.src = this.src;
      lightboxImg.alt = this.alt;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
  
  // Close lightbox
  lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  });
  
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
  
  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
  
  // Animate skill bars on scroll
  const skillBars = document.querySelectorAll('.skill-level');
  
  const animateSkillBars = () => {
    skillBars.forEach(bar => {
      const level = bar.getAttribute('data-level');
      const rect = bar.parentElement.parentElement.getBoundingClientRect();
      
      if (rect.top < window.innerHeight - 100 && rect.bottom > 0) {
        setTimeout(() => {
          bar.style.width = `${level}%`;
        }, 300);
      }
    });
  };
  
  // Initial check and on scroll
  animateSkillBars();
  window.addEventListener('scroll', animateSkillBars);
  
  // Scroll to top button
  const scrollTopBtn = document.createElement('button');
  scrollTopBtn.className = 'scroll-top';
  scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
  scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
  document.body.appendChild(scrollTopBtn);
  
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });
  
  // Update year in footer
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
  
  // Add active class to nav links on scroll
  const sections = document.querySelectorAll('section[id]');
  
  const highlightNavLink = () => {
    const scrollY = window.pageYOffset + 100;
    let current = '';
    
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop;
      const sectionId = section.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        current = sectionId;
      }
    });
    
    // Update nav links
    document.querySelectorAll('.navbar nav a').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
    
    // Handle home section
    if (scrollY < 100) {
      document.querySelectorAll('.navbar nav a').forEach(link => {
        link.classList.remove('active');
      });
      document.querySelector('.navbar nav a[href="#home"]').classList.add('active');
    }
  };
  
  window.addEventListener('scroll', highlightNavLink);
  
  // Add loading state for images
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('load', function() {
      this.style.opacity = '1';
    });
    
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
    
    // If image is already loaded
    if (img.complete) {
      img.style.opacity = '1';
    }
  });
  
  // Console greeting
  console.log('%c👋 Hello! Welcome to Arii\'s Portfolio', 
    'color: #25D366; font-size: 18px; font-weight: bold;');
  console.log('%cFrontend Developer & Photographer', 
    'color: #e94560; font-size: 14px; font-style: italic;');
  console.log('%cContact: WhatsApp +234 906 476 5332', 
    'color: #38bdf8; font-size: 12px;');
  console.log('%cProject: https://warnify-19.web.app', 
    'color: #94a3b8; font-size: 12px;');
});

// Add scroll-top button styles
const scrollTopStyles = `
.scroll-top {
  position: fixed;
  bottom: 100px;
  right: 30px;
  background: var(--accent);
  color: var(--bg-primary);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  cursor: pointer;
  z-index: 999;
  opacity: 0;
  visibility: hidden;
  transform: translateY(20px);
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(56, 189, 248, 0.3);
  border: none;
}

.scroll-top.visible {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.scroll-top:hover {
  transform: translateY(-5px) scale(1.1);
  box-shadow: 0 6px 25px rgba(56, 189, 248, 0.4);
}
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = scrollTopStyles;
document.head.appendChild(styleSheet);