// --- TASK 3: Navigation Styling & Mobile Menu ---
const navbar = document.getElementById('navbar');
const hamburger = document.querySelector('.hamburger');
const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
const mobileLinks = document.querySelectorAll('.mobile-link');

// Scroll Effect for Navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hamburger Toggle
const toggleMenu = () => {
    hamburger.classList.toggle('active');
    mobileMenuOverlay.classList.toggle('active');
    document.body.style.overflow = mobileMenuOverlay.classList.contains('active') ? 'hidden' : 'auto';
};

hamburger.addEventListener('click', toggleMenu);

// Close menu on link click
mobileLinks.forEach(link => {
    link.addEventListener('click', toggleMenu);
});

// Active Link Highlight
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// --- TASK 4: Linear-style Card Hover Pattern ---
const cards = document.querySelectorAll('.feature-card');
cards.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// --- TASK 3: Scroll Reveal Animations ---
const reveals = document.querySelectorAll('.reveal');
const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, revealOptions);

reveals.forEach(reveal => revealObserver.observe(reveal));

// --- TASK 2: Form Validation & Submission ---
const form = document.getElementById('contactForm');
const messageInput = document.getElementById('message');
const charCountSpan = document.querySelector('.char-count span');

// Character Counter
messageInput.addEventListener('input', () => {
    const currentLength = messageInput.value.length;
    charCountSpan.textContent = currentLength;
    if (currentLength >= 500) {
        charCountSpan.style.color = '#EF4444';
    } else {
        charCountSpan.style.color = 'inherit';
    }
});

// Helper for showing errors
const showError = (inputElement, message) => {
    const formGroup = inputElement.closest('.form-group');
    formGroup.classList.add('error');
    const errorMsg = formGroup.querySelector('.error-msg span');
    errorMsg.textContent = message;
};

// Helper for clearing errors
const clearErrors = () => {
    const errorGroups = document.querySelectorAll('.form-group.error');
    errorGroups.forEach(group => group.classList.remove('error'));
};

// Validation Function
const validateForm = () => {
    let isValid = true;
    clearErrors();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const domain = document.getElementById('domain');

    // Name Validation
    if (name.value.trim().length < 2) {
        showError(name, 'Please enter a valid full name.');
        isValid = false;
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        showError(email, 'Please enter a valid email address.');
        isValid = false;
    }

    // Domain Validation
    if (domain.value === "") {
        showError(domain, 'Please select an area of interest.');
        isValid = false;
    }

    // Message Validation
    if (messageInput.value.trim().length < 10) {
        showError(messageInput, 'Message must be at least 10 characters.');
        isValid = false;
    }

    return isValid;
};

// Form Submit Handler
form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateForm()) {
        const submitBtn = form.querySelector('.btn-submit');
        const btnText = submitBtn.querySelector('.btn-text');
        const spinner = submitBtn.querySelector('.spinner');
        const icon = submitBtn.querySelector('.fa-paper-plane');

        // Simulate API Request Loading State
        submitBtn.disabled = true;
        btnText.textContent = 'Sending...';
        icon.classList.add('hidden');
        spinner.classList.remove('hidden');

        setTimeout(() => {
            // Success state
            form.classList.add('hidden');
            document.getElementById('successMessage').classList.remove('hidden');
            
            // Reset button state
            submitBtn.disabled = false;
            btnText.textContent = 'Submit Application';
            icon.classList.remove('hidden');
            spinner.classList.add('hidden');
        }, 1500);
    }
});

// Reset Form Function (Global scope for onclick)
window.resetForm = () => {
    form.reset();
    charCountSpan.textContent = '0';
    clearErrors();
    document.getElementById('successMessage').classList.add('hidden');
    form.classList.remove('hidden');
};