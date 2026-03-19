// Scroll Progress Bar
window.addEventListener('scroll', () => {
    const progressBar = document.getElementById('progressBar');
    const windowHeight = document.documentElement.scrollHeight - window.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// Reveal Animations
const revealElements = document.querySelectorAll('[data-reveal]');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

// Smooth Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Dynamic Greeting based on time
const heroSub = document.querySelector('.hero h2');
const hour = new Date().getHours();
let greeting = "Frontend Developer";

if (hour < 12) greeting = "Good Morning | Frontend Developer";
else if (hour < 18) greeting = "Good Afternoon | Frontend Developer";
else greeting = "Good Evening | Frontend Developer";

// Uncomment if you want the greeting to appear in the hero
// heroSub.innerText = greeting;
