// Custom Cursor Glow Effect
const updateCursor = (e) => {
    const x = e.clientX;
    const y = e.clientY;
    
    // We can update a CSS variable on the body to position a radial gradient
    document.documentElement.style.setProperty('--cursor-x', `${x}px`);
    document.documentElement.style.setProperty('--cursor-y', `${y}px`);
}

document.addEventListener('mousemove', updateCursor);

// Add dynamic style for the cursor glow
const style = document.createElement('style');
style.innerHTML = `
    :root {
        --cursor-x: 50vw;
        --cursor-y: 50vh;
    }
    
    body::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(600px circle at var(--cursor-x) var(--cursor-y), rgba(100, 255, 218, 0.15), transparent 40%);
        pointer-events: none;
        z-index: 100;
        transition: opacity 0.3s;
    }
`;
document.head.appendChild(style);


// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-scroll').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});
