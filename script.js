/**
 * Spiderman: Brand New Day - Interactive Scripts
 * Bringing the web-slinging action to life!
 */

// Spider Web Background Generator
document.addEventListener('DOMContentLoaded', function() {
    createWebBackground();
    startQuoteRotation();
});

function createWebBackground() {
    const container = document.getElementById('webContainer');
    const webCount = 15;
    
    for (let i = 0; i < webCount; i++) {
        const web = document.createElement('div');
        web.className = 'web-line';
        
        // Random positioning and sizing
        const top = Math.random() * 100;
        const width = 20 + Math.random() * 60;
        const left = Math.random() * 100;
        const rotation = Math.random() * 360;
        const delay = Math.random() * 5;
        const duration = 10 + Math.random() * 10;
        
        web.style.top = `${top}%`;
        web.style.left = `${left}%`;
        web.style.width = `${width}%`;
        web.style.transform = `rotate(${rotation}deg)`;
        web.style.animationDelay = `${delay}s`;
        web.style.animationDuration = `${duration}s`;
        
        container.appendChild(web);
    }
}

// Smooth Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        // Add a highlight effect
        section.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            section.style.animation = '';
        }, 500);
    }
}

// Card Flip Animation
function flipCard(card) {
    card.classList.toggle('flipped');
    
    // Play a subtle sound effect (visual feedback instead)
    card.style.transform = card.classList.contains('flipped') 
        ? 'rotateY(180deg) scale(1.05)' 
        : 'rotateY(0deg) scale(1)';
    
    setTimeout(() => {
        card.style.transform = card.classList.contains('flipped') 
            ? 'rotateY(180deg)' 
            : 'rotateY(0deg)';
    }, 200);
}

// Character Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.character-card');

function changeSlide(direction) {
    // Remove active class from current slide
    slides[currentSlide].classList.remove('active');
    
    // Calculate new slide index
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    
    // Add active class to new slide
    slides[currentSlide].classList.add('active');
    
    // Reset animation
    slides[currentSlide].style.animation = 'none';
    setTimeout(() => {
        slides[currentSlide].style.animation = '';
    }, 10);
}

// Auto-advance slider every 5 seconds
setInterval(() => {
    changeSlide(1);
}, 5000);

// Quotes Collection
const quotes = [
    { text: "With great power comes great responsibility.", author: "Uncle Ben" },
    { text: "Whatever life holds in store for me, I will never forget these words: With great power comes great responsibility.", author: "Peter Parker" },
    { text: "I'm your friendly neighborhood Spider-Man!", author: "Spider-Man" },
    { text: "Brand New Day, Brand New Way!", author: "The Amazing Spider-Man" },
    { text: "The web of life never stops spinning.", author: "Spider-Man" },
    { text: "Face front, true believers!", author: "Stan Lee" }
];

let currentQuote = 0;

function newQuote() {
    const quoteText = document.getElementById('quoteText');
    const quoteCite = document.querySelector('.comic-quote cite');
    
    // Fade out
    quoteText.style.opacity = '0';
    quoteCite.style.opacity = '0';
    
    setTimeout(() => {
        // Update quote
        currentQuote = (currentQuote + 1) % quotes.length;
        quoteText.textContent = quotes[currentQuote].text;
        quoteCite.textContent = `— ${quotes[currentQuote].author}`;
        
        // Fade in
        quoteText.style.opacity = '1';
        quoteCite.style.opacity = '1';
    }, 300);
}

// Auto-rotate quotes every 8 seconds
function startQuoteRotation() {
    setInterval(() => {
        newQuote();
    }, 8000);
}

// Villain Hover Effects
function showVillainInfo(element) {
    const mask = element.querySelector('.villain-mask');
    mask.style.transform = 'scale(1.2) rotate(10deg)';
    mask.style.boxShadow = '0 0 30px rgba(226, 54, 54, 0.8)';
}

function hideVillainInfo(element) {
    const mask = element.querySelector('.villain-mask');
    mask.style.transform = 'scale(1) rotate(0deg)';
    mask.style.boxShadow = 'none';
}

// Spider-Sense Tingling Effect (on mouse move near hero)
document.addEventListener('mousemove', function(e) {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const rect = hero.getBoundingClientRect();
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    // Check if mouse is near hero section
    if (mouseY < rect.bottom && mouseY > rect.top) {
        const distanceFromCenter = Math.abs(mouseX - window.innerWidth / 2);
        const maxDistance = window.innerWidth / 2;
        const intensity = 1 - (distanceFromCenter / maxDistance);
        
        // Subtle parallax effect on spider symbol
        const spiderSymbol = document.querySelector('.spider-symbol');
        if (spiderSymbol) {
            const moveX = (mouseX - window.innerWidth / 2) * 0.02;
            const moveY = (mouseY - rect.top - rect.height / 2) * 0.02;
            spiderSymbol.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${moveX}deg)`;
        }
    }
});

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') {
        changeSlide(-1);
    } else if (e.key === 'ArrowRight') {
        changeSlide(1);
    } else if (e.key === ' ') {
        e.preventDefault();
        newQuote();
    }
});

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.6s ease-out';
    observer.observe(section);
});

// Easter Egg: Konami Code
let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', function(e) {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateSpiderPowers();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateSpiderPowers() {
    // Add spider-web overlay
    const web = document.createElement('div');
    web.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle, transparent 0%, rgba(226, 54, 54, 0.3) 100%);
        pointer-events: none;
        z-index: 9999;
        animation: spiderSense 2s ease-out forwards;
    `;
    document.body.appendChild(web);
    
    // Add animation style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spiderSense {
            0% { opacity: 0; }
            50% { opacity: 1; }
            100% { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Show secret message
    setTimeout(() => {
        alert('🕷️ Spider-Sense activated! You are a true believer! 🕷️');
        web.remove();
    }, 100);
}

// Console Easter Egg
console.log('%c🕷️ Spider-Man: Brand New Day 🕷️', 'font-size: 24px; color: #e23636; font-weight: bold;');
console.log('%cWith great power comes great responsibility.', 'font-size: 14px; color: #0b3d91;');
console.log('%cTry the Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A', 'font-size: 12px; color: #ffc107;');