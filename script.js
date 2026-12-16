// 1. Mobile Menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn) {
    menuBtn.addEventListener('click', () => { navLinks.classList.toggle('show');

    });
}

// 2. Smooth Scroll for all links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// 3. Show year automatically
const tear = document.getElementById('year');
if (year) {
    year.textContent = new Date().getFullYear();
}

// 4. Small pop-up when form is sent
const form = document.querySector('form');
if (form) {
    form.addEventListener('submit', () =>{
        alert('Thank you! Your Message Is On Way.');
    });
}

// Rolling Heading
const words= ["Web Developer", "Web Designer", "Freelance", "Frontend Developer"];
let i = 0;
const rollingText = document.getElementById('rolling-tex');

if (rollingText) {
    setInterval(() => {
        i = (i + 1) % words.length;
        rollingText.textContent = words[i];
    }, 2000); // e go change every 2 seconds
}