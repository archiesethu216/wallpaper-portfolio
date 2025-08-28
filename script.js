
document.querySelectorAll('a[href^="#"]').forEach(el=>{
  el.addEventListener('click', e=>{
    e.preventDefault();
    document.querySelector(el.getAttribute('href')).scrollIntoView({behavior:'smooth'});
  });
});

// Lightweight form handler: opens mailto prefilled (for static hosting)
const form = document.getElementById('apply-form');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const link = document.getElementById('link').value.trim();
    const message = document.getElementById('message').value.trim();
    const subject = encodeURIComponent(`Application — ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPortfolio/Product: ${link}\n\nMessage:\n${message}`);
    window.location.href = `mailto:contact@platsupply.com?subject=${subject}&body=${body}`;
  });
}

// Slideshow functionality - Create isolated instances for each slideshow
class Slideshow {
  constructor(container, options = {}) {
    this.container = container;
    this.currentSlide = 0;
    this.slides = [];
    this.dots = [];
    this.arrows = [];
    this.interval = null;
    this.autoPlayDelay = options.autoPlayDelay || 5000;
    
    this.init();
  }
  
  init() {
    // Find elements only within this specific container
    this.slides = this.container.querySelectorAll('.wallpaper-slide, .process-slide');
    this.dots = this.container.querySelectorAll('.dot');
    this.arrows = this.container.querySelectorAll('.slideshow-arrow');
    
    if (this.slides.length === 0) return;
    
    // Ensure first slide is visible by default
    this.currentSlide = 0;
    this.slides[0].classList.add('active');
    if (this.dots[0]) this.dots[0].classList.add('active');
    
    // Add click handlers to dots
    this.dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        this.goToSlide(index);
        this.resetAutoScroll();
      });
    });
    
    // Add click handlers to arrows
    this.arrows.forEach(arrow => {
      arrow.addEventListener('click', (e) => {
        if (arrow.classList.contains('slideshow-arrow-left')) {
          this.previousSlide();
        } else if (arrow.classList.contains('slideshow-arrow-right')) {
          this.nextSlide();
        }
        this.resetAutoScroll();
      });
    });
    
    // Start auto-scroll
    this.startAutoScroll();
  }
  
  goToSlide(index) {
    // Ensure the new slide is visible before hiding the current one
    // This prevents empty images during transitions
    this.slides[index].classList.add('active');
    this.dots[index].classList.add('active');
    
    // Remove active class from current slide and dot
    this.slides[this.currentSlide].classList.remove('active');
    this.dots[this.currentSlide].classList.remove('active');
    
    // Update current slide
    this.currentSlide = index;
  }
  
  nextSlide() {
    const nextIndex = (this.currentSlide + 1) % this.slides.length;
    this.goToSlide(nextIndex);
  }
  
  previousSlide() {
    const prevIndex = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
    this.goToSlide(prevIndex);
  }
  
  startAutoScroll() {
    this.interval = setInterval(() => {
      this.nextSlide();
    }, this.autoPlayDelay);
  }
  
  resetAutoScroll() {
    if (this.interval) {
      clearInterval(this.interval);
      this.startAutoScroll();
    }
  }
}

// Process section fly-in animations
const processItems = {
  items: [],
  observer: null,
  
  init() {
    this.items = document.querySelectorAll('.process-item');
    if (this.items.length === 0) return;
    
    // Create intersection observer to detect when items come into view
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Add fly-in animation class based on position
          if (entry.target === this.items[0]) {
            entry.target.classList.add('fly-in-left');
          } else if (entry.target === this.items[2]) {
            entry.target.classList.add('fly-in-right');
          } else {
            // Middle item gets a subtle fade-in
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
          }
          
          // Unobserve after animation to prevent re-triggering
          this.observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.3, // Trigger when 30% of the item is visible
      rootMargin: '0px 0px -50px 0px' // Trigger slightly before item is fully in view
    });
    
    // Observe all process items
    this.items.forEach(item => {
      this.observer.observe(item);
    });
  }
};

// Range section card bounce animations
const rangeCards = {
  cards: [],
  observer: null,
  
  init() {
    this.cards = document.querySelectorAll('.range-card');
    if (this.cards.length === 0) return;
    
    // Create intersection observer to detect when cards come into view
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Add bounce class to trigger animation
          entry.target.classList.add('bounce');
          
          // Remove the class after animation completes to allow re-triggering
          setTimeout(() => {
            entry.target.classList.remove('bounce');
          }, 1000);
          
          // Unobserve after first animation to prevent repeated animations
          this.observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.3, // Trigger when 30% of the card is visible
      rootMargin: '0px 0px -50px 0px' // Trigger slightly before card is fully in view
    });
    
    // Observe all range cards
    this.cards.forEach(card => {
      this.observer.observe(card);
    });
  }
};



// Typewriter effect functionality
const typewriterEffect = {
  elements: [],
  observer: null,
  
  init() {
    this.elements = document.querySelectorAll('.typewriter-text');
    if (this.elements.length === 0) return;
    
    // Create intersection observer to detect when elements come into view
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateTypewriter(entry.target);
          // Unobserve after animation to prevent re-triggering
          this.observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.5, // Trigger when 50% of the element is visible
      rootMargin: '0px 0px -50px 0px' // Trigger slightly before element is fully in view
    });
    
    // Observe all typewriter elements
    this.elements.forEach(element => {
      this.observer.observe(element);
    });
  },
  
  animateTypewriter(element) {
    const text = element.textContent;
    element.classList.add('typing');
    
    // Store the original text
    const originalText = text;
    
    // Create a temporary span for the typing effect
    element.innerHTML = '<span class="typed-text"></span><span class="cursor">|</span>';
    const typedTextSpan = element.querySelector('.typed-text');
    
    let i = 0;
    const typeInterval = setInterval(() => {
      if (i < text.length) {
        typedTextSpan.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(typeInterval);
        element.classList.remove('typing');
        element.classList.add('typed');
        // Ensure the full text is always visible after animation
        element.textContent = originalText;
      }
    }, 100); // Type speed - adjust this value to make it faster or slower
  }
};

// Initialize all slideshows when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Find all slideshow containers and create isolated instances
  const slideshowContainers = document.querySelectorAll('.wallpaper-slideshow, .process-slideshow');
  
  slideshowContainers.forEach(container => {
    // Determine if it's a process slideshow (shorter delay) or wallpaper slideshow (longer delay)
    const isProcessSlideshow = container.classList.contains('process-slideshow');
    const autoPlayDelay = isProcessSlideshow ? 4000 : 5000;
    
    new Slideshow(container, { autoPlayDelay });
  });
  
  // Initialize other functionality
  rangeCards.init();
  processItems.init();
  typewriterEffect.init();
});
