const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
    });
});

const roles = [
    'Python applications',
    'backend solutions',
    'AI-powered tools',
    'useful software'
];

let roleIndex = 0;
const roleEl = document.getElementById('typed-role');

setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;

    roleEl.animate(
        [
            { opacity: 0, transform: 'translateY(5px)' },
            { opacity: 1, transform: 'translateY(0)' }
        ],
        { duration: 350 }
    );

    roleEl.textContent = roles[roleIndex];
}, 2400);

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

document.getElementById('year').textContent =
    new Date().getFullYear();


// CONTACT FORM - FORMSPREE
const contactForm = document.getElementById('contact-form');

const formStatus = document.createElement('p');
formStatus.id = 'form-status';
formStatus.setAttribute('role', 'status');
formStatus.setAttribute('aria-live', 'polite');

contactForm.appendChild(formStatus);

contactForm.addEventListener('submit', async (e) => {

    e.preventDefault();

    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    formStatus.textContent = 'Sending your message...';
    formStatus.style.color = '#aab6d1';

    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';

    try {

        const response = await fetch(
            'https://formspree.io/f/xwlbavrk',
            {
                method: 'POST',
                body: new FormData(contactForm),
                headers: {
                    'Accept': 'application/json'
                }
            }
        );

        if (response.ok) {

            formStatus.textContent =
                'Thank you! Your message has been sent successfully.';

            formStatus.style.color = '#69dfb9';

            contactForm.reset();

        } else {

            formStatus.textContent =
                'Unable to send your message. Please try again.';

            formStatus.style.color = '#ff929b';

        }

    } catch (error) {

        formStatus.textContent =
            'Network error. Please try again later.';

        formStatus.style.color = '#ff929b';

    }

    submitButton.disabled = false;
    submitButton.textContent = 'Send a message ↗';

});
