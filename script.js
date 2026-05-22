// ========================
// 1. Scroll Progress & Navbar
// ========================
window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const progressBar = document.getElementById('scrollProgress');
    if (progressBar) progressBar.style.width = scrolled + '%';

    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Active nav link highlight
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });

    // Back to top button
    const backBtn = document.getElementById('backToTop');
    if (backBtn) {
        if (window.scrollY > 500) backBtn.classList.add('show');
        else backBtn.classList.remove('show');
    }
});

// ========================
// 2. Mobile Menu Toggle
// ========================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

function toggleMenu() {
    if (hamburger && mobileMenu) {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
    }
}
if (hamburger) hamburger.addEventListener('click', toggleMenu);
document.querySelectorAll('.mobile-link').forEach(link => link.addEventListener('click', toggleMenu));

// ========================
// 3. Floating Particles
// ========================
const particlesContainer = document.getElementById('particles');
if (particlesContainer) {
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 6 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = Math.random() * 20 + 10 + 's';
        particlesContainer.appendChild(particle);
    }
}

// ========================
// 4. Feature Cards (Mouse tracking)
// ========================
function handleMouseMove(e, card) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
}

const featuresData = [
    { icon: 'fa-laptop-code', title: 'Real Projects', desc: 'Work on production-grade applications with modern tech stacks — not hypothetical exercises.' },
    { icon: 'fa-user-group', title: 'Expert Mentorship', desc: '1-on-1 weekly sessions with senior engineers who\'ve worked at top-tier tech companies.' },
    { icon: 'fa-certificate', title: 'Verified Certificate', desc: 'Earn an industry-recognized certificate that validates your skills to future employers.' },
    { icon: 'fa-earth-americas', title: 'Fully Remote', desc: 'Work from anywhere in the world. Our teams span 12+ countries and every timezone.' },
    { icon: 'fa-rocket', title: 'Career Launch', desc: 'Top-performing interns get fast-tracked for full-time roles and referrals to our partner network.' },
    { icon: 'fa-people-group', title: 'Community Access', desc: 'Join an exclusive alumni network of 500+ professionals for lifelong learning.' }
];

const featureGrid = document.getElementById('featureGrid');
if (featureGrid) {
    featureGrid.innerHTML = featuresData.map((f, idx) => `
        <div class="feature-card reveal" style="transition-delay: ${idx * 50}ms" onmousemove="handleMouseMove(event, this)">
            <div class="card-icon"><i class="fa-solid ${f.icon}"></i></div>
            <h3>${f.title}</h3>
            <p>${f.desc}</p>
        </div>
    `).join('');
}

// ========================
// 5. Testimonials
// ========================
const testimonials = [
    { name: 'Ananya Sharma', role: 'Frontend Developer @ Razorpay', text: '"WeIntern gave me the hands-on experience no classroom could. Within 3 months, I had a full-time offer from a Series B startup."' },
    { name: 'Rahul Mehta', role: 'Backend Engineer @ Google', text: '"The mentorship was world-class. My mentor helped me navigate system design concepts I\'d struggled with for years."' },
    { name: 'Sara Kim', role: 'UI/UX Designer @ Figma', text: '"I went from zero portfolio to three shipped products. The community alone is worth the experience."' }
];
const testimonialGrid = document.getElementById('testimonialGrid');
if (testimonialGrid) {
    testimonialGrid.innerHTML = testimonials.map(t => `
        <div class="testimonial-card reveal">
            <div class="stars">${'<i class="fa-solid fa-star"></i>'.repeat(5)}</div>
            <p>${t.text}</p>
            <div style="margin-top: 1rem;">
                <strong>${t.name}</strong><br><span style="color: #94A3B8;">${t.role}</span>
            </div>
        </div>
    `).join('');
}

// ========================
// 6. FAQ Accordion
// ========================
const faqData = [
    { q: 'Is the internship paid?', a: 'Our internships are project-based learning opportunities. Top performers receive stipends, certificates, and fast-track referrals to our hiring partners.' },
    { q: 'What is the duration?', a: 'Internships run for 4–12 weeks depending on the program. You\'ll work 15–20 hours per week.' },
    { q: 'Do I need prior experience?', a: 'No prior professional experience is required. We look for passion, curiosity, and willingness to learn.' },
    { q: 'Can I work remotely?', a: 'Absolutely! All our programs are 100% remote. We have interns from 15+ countries.' },
    { q: 'What technologies will I work with?', a: 'Depending on your track: React, Node.js, MongoDB, Figma, Python, and more.' }
];
const faqList = document.getElementById('faqList');
if (faqList) {
    faqList.innerHTML = faqData.map((item, i) => `
        <div class="faq-item reveal">
            <button class="faq-question">
                <span>${item.q}</span>
                <i class="fa-solid fa-plus faq-icon"></i>
            </button>
            <div class="faq-answer"><p>${item.a}</p></div>
        </div>
    `).join('');
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', function() {
            const parent = this.closest('.faq-item');
            parent.classList.toggle('active');
            const icon = this.querySelector('.faq-icon');
            if (parent.classList.contains('active')) {
                icon.className = 'fa-solid fa-minus faq-icon';
            } else {
                icon.className = 'fa-solid fa-plus faq-icon';
            }
        });
    });
}

// ========================
// 7. Stat Counters Animation
// ========================
const statNumbers = document.querySelectorAll('.stat-number');
const animateNumbers = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target'), 10);
            let current = 0;
            const increment = target / 40;
            const updateCounter = () => {
                if (current < target) {
                    current = Math.min(current + increment, target);
                    el.innerText = Math.floor(current);
                    setTimeout(updateCounter, 20);
                } else {
                    el.innerText = target;
                }
            };
            updateCounter();
            observer.unobserve(el);
        }
    });
};
const statsObserver = new IntersectionObserver(animateNumbers, { threshold: 0.5 });
statNumbers.forEach(stat => statsObserver.observe(stat));

// ========================
// 8. Scroll Reveal
// ========================
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -20px 0px' });
revealElements.forEach(el => revealObserver.observe(el));

// ============================================
// 9. Roles Database, Explorer & Drawer
// ============================================

const rolesData = [
    {
        id: 'frontend',
        title: 'Frontend Developer Intern',
        category: 'engineering',
        tags: ['Remote', '12 Weeks', 'Stipend', 'React'],
        icon: 'fa-laptop-code',
        shortDesc: 'Build pixel-perfect interfaces with React, modern CSS, and JavaScript. Collaborate with design teams.',
        overview: 'We are looking for a passionate Frontend Developer Intern to join our engineering team. You will work closely with designers and backend engineers to build responsive, performant, and premium web applications.',
        responsibilities: [
            'Convert Figma designs into semantic, high-quality, and interactive HTML/CSS/JS components.',
            'Develop reusable UI components using React and modern state management.',
            'Optimize applications for maximum speed, accessibility, and responsiveness across devices.',
            'Participate in code reviews, daily standups, and write clean, documented code.'
        ],
        skills: ['React / JavaScript (ES6+)', 'HTML5 & CSS3 (Flexbox/Grid)', 'Git / GitHub version control', 'UI design sensitivity & pixel-perfection']
    },
    {
        id: 'backend',
        title: 'Backend Developer Intern',
        category: 'engineering',
        tags: ['Remote', '12 Weeks', 'Stipend', 'Node.js'],
        icon: 'fa-server',
        shortDesc: 'Design robust APIs, databases, and microservices with Node.js and Express. Manage system structures.',
        overview: 'We are seeking a Backend Developer Intern to help design, build, and maintain our server-side applications. You will be responsible for creating efficient RESTful APIs, optimizing database queries, and securing client routes.',
        responsibilities: [
            'Design and implement RESTful APIs using Node.js, Express, and databases.',
            'Write secure, clean, and scalable backend code with unit tests.',
            'Integrate third-party APIs and manage asynchronous background jobs.',
            'Perform schema design and database optimization for relational and non-relational storage.'
        ],
        skills: ['Node.js & Express', 'Databases (MongoDB / PostgreSQL)', 'RESTful API Design & security principles', 'JSON Web Tokens (JWT) & Authentication']
    },
    {
        id: 'design',
        title: 'UI/UX Designer Intern',
        category: 'design',
        tags: ['Remote', '10 Weeks', 'Stipend', 'Figma'],
        icon: 'fa-palette',
        shortDesc: 'Create stunning user journeys, wireframes, high-fidelity prototypes, and component libraries in Figma.',
        overview: 'Join our design team to craft premium user experiences. You will conduct user research, design intuitive flows, and collaborate directly with engineers to ensure design integrity during handoff.',
        responsibilities: [
            'Conduct user research, translate insights into wireframes, and design high-fidelity mockups.',
            'Create custom icons, vector graphics, and visual design assets for the website.',
            'Build and maintain a consistent design system in Figma.',
            'Work closely with developers to inspect layouts and ensure precise visual implementation.'
        ],
        skills: ['Figma expertise', 'User research, wireframing & prototyping', 'Visual hierarchy, typography & color theory', 'Understanding of responsive grid layouts']
    },
    {
        id: 'data',
        title: 'Data Science & AI Intern',
        category: 'data',
        tags: ['Remote', '12 Weeks', 'Stipend', 'Python'],
        icon: 'fa-brain',
        shortDesc: 'Perform exploratory analysis, build machine learning models, clean datasets, and extract insights.',
        overview: 'We are looking for a Data Science & AI Intern to translate raw datasets into actionable insights. You will work with machine learning pipelines, build analytical models, and create data visualisations.',
        responsibilities: [
            'Clean, pre-process, and analyze structured and unstructured datasets.',
            'Develop and fine-tune machine learning and deep learning models.',
            'Create interactive dashboards and present statistics to stakeholders.',
            'Research and implement natural language processing or generative AI features.'
        ],
        skills: ['Python (Pandas, NumPy, Scikit-learn)', 'SQL and database querying', 'Data Visualization (Matplotlib, Seaborn, Tableau)', 'Basic machine learning concepts']
    },
    {
        id: 'marketing',
        title: 'Growth Marketer Intern',
        category: 'business',
        tags: ['Remote', '8 Weeks', 'Stipend', 'Analytics'],
        icon: 'fa-chart-line',
        shortDesc: 'Drive customer acquisition, run social campaigns, optimize SEO, and track growth analytics.',
        overview: 'We are looking for a creative and analytical Growth Marketer Intern to boost our platform engagement. You will run marketing campaigns, manage social media profiles, and track analytics.',
        responsibilities: [
            'Create and schedule engaging organic content across LinkedIn, Twitter, and Instagram.',
            'Perform keyword research and implement SEO optimizations to drive traffic.',
            'Set up A/B tests for landing pages and run newsletter email campaigns.',
            'Track key performance indicators (KPIs) using Google Analytics and report results.'
        ],
        skills: ['Content creation & copywriting', 'SEO & keyword tools', 'Google Analytics / email tools', 'A/B testing & analytical mind']
    }
];

const domainMap = {
    'frontend': 'Frontend Development',
    'backend': 'Backend Development',
    'design': 'UI/UX Design',
    'data': 'Data Science & AI',
    'marketing': 'Digital Marketing'
};

let activeCategory = 'all';
let searchQuery = '';

function renderRoleCards(filteredRoles) {
    const grid = document.getElementById('rolesGrid');
    if (!grid) return;
    
    if (filteredRoles.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 2rem; color: var(--text-muted);">
                <i class="fa-solid fa-folder-open" style="font-size: 3.5rem; margin-bottom: 1.2rem; color: var(--primary-blue); opacity: 0.7;"></i>
                <h3 style="color: white; margin-bottom: 0.5rem;">No roles found</h3>
                <p>Try searching for a different keyword or check other departments.</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = filteredRoles.map((role, idx) => `
        <div class="role-card reveal show" style="transition-delay: ${idx * 50}ms" onmousemove="handleMouseMove(event, this)">
            <div class="role-card-header">
                <div class="role-icon"><i class="fa-solid ${role.icon}"></i></div>
                <span class="role-tag">${role.tags[0]}</span>
            </div>
            <h3>${role.title}</h3>
            <p>${role.shortDesc}</p>
            <ul class="role-meta-list">
                ${role.tags.slice(1).map(tag => `<li class="role-meta-item"><i class="fa-regular fa-clock"></i> ${tag}</li>`).join('')}
            </ul>
            <div class="role-actions-row">
                <button class="role-btn-detail" onclick="openRoleDetails('${role.id}')">View Details</button>
                <button class="role-btn-apply" onclick="applyForRoleDirect('${role.id}')">Apply Now</button>
            </div>
        </div>
    `).join('');
}

window.openRoleDetails = function(roleId) {
    const role = rolesData.find(r => r.id === roleId);
    if (!role) return;
    
    const drawer = document.getElementById('roleDrawer');
    const drawerBody = document.getElementById('drawerBody');
    if (!drawer || !drawerBody) return;
    
    drawerBody.innerHTML = `
        <div class="drawer-header">
            <span class="role-tag">${role.tags[0]}</span>
            <h2>${role.title}</h2>
        </div>
        
        <div class="drawer-meta-grid">
            <div class="drawer-meta-col">
                <span class="meta-lbl">Duration</span>
                <span class="meta-val">${role.tags[1]}</span>
            </div>
            <div class="drawer-meta-col">
                <span class="meta-lbl">Compensation</span>
                <span class="meta-val">${role.tags[2]}</span>
            </div>
        </div>
        
        <div class="drawer-section">
            <h3>Role Overview</h3>
            <p>${role.overview}</p>
        </div>
        
        <div class="drawer-section">
            <h3>Expected Responsibilities</h3>
            <ul class="drawer-list">
                ${role.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
            </ul>
        </div>
        
        <div class="drawer-section">
            <h3>Required Tech Stack & Skills</h3>
            <ul class="drawer-list">
                ${role.skills.map(skill => `<li>${skill}</li>`).join('')}
            </ul>
        </div>
    `;
    
    // Bind click to drawer apply button
    const drawerApplyBtn = document.getElementById('drawerApplyBtn');
    if (drawerApplyBtn) {
        drawerApplyBtn.onclick = function() {
            applyForRoleDirect(role.id);
        };
    }
    
    drawer.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeRoleDrawer = function() {
    const drawer = document.getElementById('roleDrawer');
    if (drawer) {
        drawer.classList.remove('active');
        document.body.style.overflow = '';
    }
};

window.applyForRoleDirect = function(roleId) {
    window.closeRoleDrawer();
    
    const domainSelect = document.getElementById('domain');
    if (domainSelect) {
        domainSelect.value = roleId;
        clearError(domainSelect);
    }
    
    // Scroll smoothly to contact
    const contactSec = document.getElementById('contact');
    if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Jump straight to Step 1 and reset wizard to clear errors
    goToStep(1);
};

function filterAndRenderRoles() {
    const filtered = rolesData.filter(role => {
        const matchesCategory = activeCategory === 'all' || role.category === activeCategory;
        const matchesSearch = !searchQuery || 
            role.title.toLowerCase().includes(searchQuery) ||
            role.shortDesc.toLowerCase().includes(searchQuery) ||
            role.skills.some(skill => skill.toLowerCase().includes(searchQuery)) ||
            role.tags.some(tag => tag.toLowerCase().includes(searchQuery));
        return matchesCategory && matchesSearch;
    });
    renderRoleCards(filtered);
}

// Initialise Role Grid
renderRoleCards(rolesData);

// Bind search and filter events
const roleSearch = document.getElementById('roleSearch');
const clearSearch = document.getElementById('clearSearch');
if (roleSearch) {
    roleSearch.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        if (searchQuery) {
            clearSearch.classList.remove('hidden');
        } else {
            clearSearch.classList.add('hidden');
        }
        filterAndRenderRoles();
    });
}
if (clearSearch) {
    clearSearch.addEventListener('click', () => {
        roleSearch.value = '';
        searchQuery = '';
        clearSearch.classList.add('hidden');
        filterAndRenderRoles();
    });
}

const tabs = document.querySelectorAll('.filter-tab');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeCategory = tab.getAttribute('data-category');
        filterAndRenderRoles();
    });
});

// Bind Programs Mega Menu items to Role Filter
document.querySelectorAll('.mega-menu-item').forEach(item => {
    item.addEventListener('click', () => {
        const filter = item.getAttribute('data-filter');
        if (filter) {
            const matchingTab = document.querySelector(`.filter-tab[data-category="${filter}"]`);
            if (matchingTab) {
                matchingTab.click();
            }
            if (mobileMenu && mobileMenu.classList.contains('active')) {
                toggleMenu();
            }
        }
    });
});

// Bind Drawer Close
const drawerClose = document.getElementById('drawerClose');
const drawerOverlay = document.getElementById('drawerOverlay');
if (drawerClose) drawerClose.addEventListener('click', () => window.closeRoleDrawer());
if (drawerOverlay) drawerOverlay.addEventListener('click', () => window.closeRoleDrawer());

// ============================================
// 10. Multi-Step Form Wizard & Validation
// ============================================

let currentStep = 1;

function updateProgressStepper() {
    const indicators = document.querySelectorAll('.step-indicator');
    indicators.forEach((indicator, index) => {
        const stepNum = index + 1;
        indicator.classList.remove('active', 'completed');
        if (stepNum === currentStep) {
            indicator.classList.add('active');
        } else if (stepNum < currentStep) {
            indicator.classList.add('completed');
        }
    });
    
    const progressBar = document.getElementById('progressBarFill');
    if (progressBar) {
        // Percentage ranges from 0% (step 1) to 100% (step 4)
        const percentage = ((currentStep - 1) / 3) * 100;
        progressBar.style.width = percentage + '%';
    }
}

function showStep(stepNum) {
    const steps = document.querySelectorAll('.form-step');
    steps.forEach(step => {
        step.classList.remove('active');
        if (parseInt(step.getAttribute('data-step'), 10) === stepNum) {
            step.classList.add('active');
        }
    });
    currentStep = stepNum;
    updateProgressStepper();
}

window.goToStep = function(stepNum) {
    showStep(stepNum);
};

function showError(input, message) {
    const group = input.closest('.form-group');
    if (!group) return;
    group.classList.add('error');
    const errorSpan = group.querySelector('.error-msg span');
    if (errorSpan) errorSpan.textContent = message;
}

function clearError(input) {
    const group = input.closest('.form-group');
    if (!group) return;
    group.classList.remove('error');
}

function clearAllErrors() {
    document.querySelectorAll('.form-group.error').forEach(g => g.classList.remove('error'));
}

function validateFieldOnBlur(input) {
    const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/i;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (input.id === 'fullname') {
        if (!input.value.trim() || input.value.trim().length < 2) {
            showError(input, 'Please enter a valid full name (min 2 characters).');
        } else {
            clearError(input);
        }
    } else if (input.id === 'email') {
        if (!input.value.trim() || !emailRegex.test(input.value.trim())) {
            showError(input, 'Please enter a valid email address.');
        } else {
            clearError(input);
        }
    } else if (input.id === 'phone') {
        const phoneDigits = input.value.replace(/\D/g, '');
        if (!input.value.trim() || phoneDigits.length < 8) {
            showError(input, 'Please enter a valid phone number (min 8 digits).');
        } else {
            clearError(input);
        }
    } else if (input.id === 'location') {
        if (!input.value.trim()) {
            showError(input, 'Please enter your location.');
        } else {
            clearError(input);
        }
    } else if (input.id === 'university') {
        if (!input.value.trim()) {
            showError(input, 'Please enter your school or university.');
        } else {
            clearError(input);
        }
    } else if (input.id === 'portfolio') {
        if (input.value.trim() && !urlRegex.test(input.value.trim())) {
            showError(input, 'Please enter a valid portfolio URL.');
        } else {
            clearError(input);
        }
    } else if (input.id === 'github') {
        if (!input.value.trim() || !urlRegex.test(input.value.trim())) {
            showError(input, 'Please enter a valid GitHub profile URL.');
        } else {
            clearError(input);
        }
    } else if (input.id === 'linkedin') {
        if (!input.value.trim() || !urlRegex.test(input.value.trim())) {
            showError(input, 'Please enter a valid LinkedIn profile URL.');
        } else {
            clearError(input);
        }
    } else if (input.id === 'domain') {
        if (!input.value) {
            showError(input, 'Please select an area of interest.');
        } else {
            clearError(input);
        }
    } else if (input.id === 'availability') {
        if (!input.value) {
            showError(input, 'Please select your weekly availability.');
        } else {
            clearError(input);
        }
    } else if (input.id === 'message') {
        if (!input.value.trim() || input.value.trim().length < 10) {
            showError(input, 'Statement must be at least 10 characters.');
        } else {
            clearError(input);
        }
    }
}

function validateStep(stepNum) {
    let isValid = true;
    
    if (stepNum === 1) {
        const fullname = document.getElementById('fullname');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const location = document.getElementById('location');
        
        validateFieldOnBlur(fullname);
        validateFieldOnBlur(email);
        validateFieldOnBlur(phone);
        validateFieldOnBlur(location);
        
        if (fullname.closest('.form-group').classList.contains('error') ||
            email.closest('.form-group').classList.contains('error') ||
            phone.closest('.form-group').classList.contains('error') ||
            location.closest('.form-group').classList.contains('error')) {
            isValid = false;
        }
    }
    
    if (stepNum === 2) {
        const university = document.getElementById('university');
        const portfolio = document.getElementById('portfolio');
        const github = document.getElementById('github');
        const linkedin = document.getElementById('linkedin');
        
        validateFieldOnBlur(university);
        validateFieldOnBlur(portfolio);
        validateFieldOnBlur(github);
        validateFieldOnBlur(linkedin);
        
        if (university.closest('.form-group').classList.contains('error') ||
            portfolio.closest('.form-group').classList.contains('error') ||
            github.closest('.form-group').classList.contains('error') ||
            linkedin.closest('.form-group').classList.contains('error')) {
            isValid = false;
        }
    }
    
    if (stepNum === 3) {
        const domain = document.getElementById('domain');
        const availability = document.getElementById('availability');
        const message = document.getElementById('message');
        
        validateFieldOnBlur(domain);
        validateFieldOnBlur(availability);
        validateFieldOnBlur(message);
        
        if (domain.closest('.form-group').classList.contains('error') ||
            availability.closest('.form-group').classList.contains('error') ||
            message.closest('.form-group').classList.contains('error')) {
            isValid = false;
        }
    }
    
    return isValid;
}

function bindBlurValidation() {
    const inputs = document.querySelectorAll('#contactForm input, #contactForm select, #contactForm textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            const stepEl = input.closest('.form-step');
            if (!stepEl) return;
            const stepNum = parseInt(stepEl.getAttribute('data-step'), 10);
            
            if (stepNum === currentStep) {
                validateFieldOnBlur(input);
            }
        });
        
        input.addEventListener('input', () => clearError(input));
        input.addEventListener('change', () => clearError(input));
    });
}

bindBlurValidation();

// Step navigation buttons
const nextBtns = document.querySelectorAll('.next-step-btn');
const prevBtns = document.querySelectorAll('.prev-step-btn');

nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (validateStep(currentStep)) {
            if (currentStep === 3) {
                populateReviewCard();
            }
            goToStep(currentStep + 1);
            
            // Scroll to form header
            const contactHeader = document.querySelector('#contact .section-tag');
            if (contactHeader) {
                contactHeader.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
    });
});

prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        goToStep(currentStep - 1);
        
        // Scroll to form header
        const contactHeader = document.querySelector('#contact .section-tag');
        if (contactHeader) {
            contactHeader.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });
});

// Live character counter for message
const messageField = document.getElementById('message');
const charSpan = document.querySelector('.char-count span');
if (messageField && charSpan) {
    messageField.addEventListener('input', () => {
        const len = messageField.value.length;
        charSpan.textContent = len;
        if (len >= 500) charSpan.style.color = '#EF4444';
        else charSpan.style.color = 'inherit';
    });
}

function populateReviewCard() {
    const reviewCard = document.getElementById('reviewCard');
    if (!reviewCard) return;
    
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const location = document.getElementById('location').value;
    
    const university = document.getElementById('university').value;
    const portfolio = document.getElementById('portfolio').value || 'Not provided';
    const github = document.getElementById('github').value;
    const linkedin = document.getElementById('linkedin').value;
    
    const domainVal = document.getElementById('domain').value;
    const domainText = domainMap[domainVal] || domainVal;
    
    const availabilityVal = document.getElementById('availability').value;
    let availabilityText = '';
    if (availabilityVal === '10-15') availabilityText = '10 - 15 Hours / Week';
    else if (availabilityVal === '15-20') availabilityText = '15 - 20 Hours / Week';
    else if (availabilityVal === '20-30') availabilityText = '20 - 30 Hours / Week';
    else if (availabilityVal === '30+') availabilityText = 'Full-time (30+ Hours / Week)';
    else availabilityText = availabilityVal;
    
    const message = document.getElementById('message').value;
    
    reviewCard.innerHTML = `
        <div class="review-section">
            <h4>Personal Information</h4>
            <div class="review-grid">
                <div>Full Name: <strong>${escapeHTML(fullname)}</strong></div>
                <div>Email: <strong>${escapeHTML(email)}</strong></div>
                <div>Phone: <strong>${escapeHTML(phone)}</strong></div>
                <div>Location: <strong>${escapeHTML(location)}</strong></div>
            </div>
        </div>
        
        <div class="review-section">
            <h4>Experience & Profiles</h4>
            <div class="review-grid">
                <div>University: <strong>${escapeHTML(university)}</strong></div>
                <div>Portfolio: <strong>${escapeHTML(portfolio)}</strong></div>
                <div>GitHub: <strong>${escapeHTML(github)}</strong></div>
                <div>LinkedIn: <strong>${escapeHTML(linkedin)}</strong></div>
            </div>
        </div>
        
        <div class="review-section">
            <h4>Track & Interest</h4>
            <div class="review-grid">
                <div>Selected Track: <strong>${escapeHTML(domainText)}</strong></div>
                <div>Availability: <strong>${escapeHTML(availabilityText)}</strong></div>
            </div>
            <div style="margin-top: 0.8rem; font-size: 0.85rem; color: var(--text-muted);">Why WeIntern?</div>
            <div class="review-text-block">${escapeHTML(message)}</div>
        </div>
    `;
}

function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

// Generate unique mock ID
function generateRefId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 5; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `WI-2026-${result}`;
}

// Local mock database
function getMockDatabase() {
    let db = localStorage.getItem('weintern_applications');
    if (!db) {
        db = {
            'WI-2026-REVIEW': {
                fullname: 'Jane Doe',
                email: 'jane@example.com',
                phone: '+1 (555) 123-4567',
                location: 'San Francisco, CA',
                university: 'UC Berkeley',
                portfolio: 'https://janedoe.dev',
                github: 'https://github.com/janedoe',
                linkedin: 'https://linkedin.com/in/janedoe',
                domain: 'frontend',
                availability: '15-20',
                message: 'I am excited to build premium interfaces with WeIntern and gain real-world developer experience!',
                statusStep: 2, // Under Review
                refId: 'WI-2026-REVIEW'
            },
            'WI-2026-TEST': {
                fullname: 'John Smith',
                email: 'john@example.com',
                phone: '+1 (555) 987-6543',
                location: 'Chicago, IL',
                university: 'Northwestern University',
                portfolio: '',
                github: 'https://github.com/johnsmith',
                linkedin: 'https://linkedin.com/in/johnsmith',
                domain: 'backend',
                availability: '20-30',
                message: 'Backend systems are my passion. I want to work with Express and Postgres at scale.',
                statusStep: 3, // Technical Assessment
                refId: 'WI-2026-TEST'
            },
            'WI-2026-INTERVIEW': {
                fullname: 'Sarah Connor',
                email: 'sarah@example.com',
                phone: '+1 (555) 111-2222',
                location: 'Los Angeles, CA',
                university: 'UCLA',
                portfolio: 'https://sarahdesign.co',
                github: 'https://github.com/sarahconnor',
                linkedin: 'https://linkedin.com/in/sarahconnor',
                domain: 'design',
                availability: '15-20',
                message: 'I want to craft sleek, responsive components and design systems.',
                statusStep: 4, // Panel Interview
                refId: 'WI-2026-INTERVIEW'
            },
            'WI-2026-OFFER': {
                fullname: 'Bruce Wayne',
                email: 'bruce@gotham.co',
                phone: '+1 (555) 999-8888',
                location: 'Gotham City',
                university: 'Gotham University',
                portfolio: 'https://wayneenterprises.com',
                github: 'https://github.com/batman',
                linkedin: 'https://linkedin.com/in/brucewayne',
                domain: 'marketing',
                availability: '30+',
                message: 'Marketing and customer metrics are the lifeblood of products.',
                statusStep: 5, // Final Decision
                refId: 'WI-2026-OFFER'
            }
        };
        localStorage.setItem('weintern_applications', JSON.stringify(db));
    } else {
        db = JSON.parse(db);
    }
    return db;
}

// Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!validateStep(3)) return; // Ensure domain section is valid (last input step)
        
        const submitBtn = document.getElementById('submitBtn');
        const btnText = submitBtn.querySelector('.btn-text');
        const icon = submitBtn.querySelector('.fa-paper-plane');
        const spinner = submitBtn.querySelector('.spinner');
        
        submitBtn.disabled = true;
        btnText.textContent = 'Submitting...';
        icon.classList.add('hidden');
        spinner.classList.remove('hidden');
        
        const refId = generateRefId();
        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const location = document.getElementById('location').value;
        const university = document.getElementById('university').value;
        const portfolio = document.getElementById('portfolio').value;
        const github = document.getElementById('github').value;
        const linkedin = document.getElementById('linkedin').value;
        const domain = document.getElementById('domain').value;
        const availability = document.getElementById('availability').value;
        const message = document.getElementById('message').value;
        
        const db = getMockDatabase();
        db[refId] = {
            fullname,
            email,
            phone,
            location,
            university,
            portfolio,
            github,
            linkedin,
            domain,
            availability,
            message,
            statusStep: 1, // Applied
            refId
        };
        localStorage.setItem('weintern_applications', JSON.stringify(db));
        
        setTimeout(() => {
            contactForm.classList.add('hidden');
            const successMsg = document.getElementById('successMessage');
            successMsg.classList.remove('hidden');
            
            const displayRefId = document.getElementById('displayRefId');
            if (displayRefId) displayRefId.textContent = refId;
            
            submitBtn.disabled = false;
            btnText.textContent = 'Submit Application';
            icon.classList.remove('hidden');
            spinner.classList.add('hidden');
            
            // Clear inputs
            contactForm.reset();
            const charSpan = document.querySelector('.char-count span');
            if (charSpan) charSpan.textContent = '0';
        }, 1500);
    });
}

// Copy Reference ID
const copyRefBtn = document.getElementById('copyRefBtn');
if (copyRefBtn) {
    copyRefBtn.addEventListener('click', () => {
        const refIdText = document.getElementById('displayRefId').textContent;
        navigator.clipboard.writeText(refIdText).then(() => {
            const btnSpan = copyRefBtn.querySelector('span');
            const btnIcon = copyRefBtn.querySelector('i');
            if (btnSpan && btnIcon) {
                btnSpan.textContent = 'Copied!';
                btnIcon.className = 'fa-solid fa-check';
                setTimeout(() => {
                    btnSpan.textContent = 'Copy ID';
                    btnIcon.className = 'fa-regular fa-copy';
                }, 2000);
            }
        });
    });
}

// Reset Form function
window.resetForm = function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.reset();
        clearAllErrors();
        contactForm.classList.remove('hidden');
    }
    
    const successMessage = document.getElementById('successMessage');
    if (successMessage) {
        successMessage.classList.add('hidden');
    }
    
    const charSpan = document.querySelector('.char-count span');
    if (charSpan) charSpan.textContent = '0';
    
    goToStep(1);
};
const resetBtn = document.getElementById('resetFormBtn');
if (resetBtn) resetBtn.addEventListener('click', () => window.resetForm());

// ============================================
// 11. Application Status Tracker Logic
// ============================================

function renderTrackerResults(app) {
    const results = document.getElementById('trackerResults');
    if (!results) return;
    
    document.getElementById('resRefId').textContent = app.refId;
    document.getElementById('resName').textContent = app.fullname;
    document.getElementById('resProgram').textContent = domainMap[app.domain] || app.domain;
    
    const step = app.statusStep; // 1 to 5
    const statusBadge = document.getElementById('resStatusBadge');
    
    let badgeText = 'Applied';
    let progressPercent = 0;
    let titleText = '';
    let descText = '';
    let nextSteps = [];
    
    if (step === 1) {
        badgeText = 'Applied';
        progressPercent = 0;
        titleText = 'Application Received';
        descText = "We've received your application. Our recruitment team will review your links and profile details within 48 hours.";
        nextSteps = [
            'Review your GitHub profile and ensure public repositories are documented.',
            'Look out for a confirmation email from careers@weintern.com.'
        ];
    } else if (step === 2) {
        badgeText = 'Under Review';
        progressPercent = 25;
        titleText = 'Profile Under Review';
        descText = "Your application is currently being evaluated by our hiring managers. We are checking your alignment with our active track tracks.";
        nextSteps = [
            'Check your portfolio link to ensure all project assets load correctly.',
            'We may reach out to request transcript files or minor edits.'
        ];
    } else if (step === 3) {
        badgeText = 'Technical Assessment';
        progressPercent = 50;
        titleText = 'Technical Assessment Pending';
        descText = "Congratulations! Your profile passed initial screening. A take-home project or coding assessment has been dispatched to your email.";
        nextSteps = [
            'Check your inbox for the HackerRank link or repository fork instructions.',
            'The assessment has a 7-day completion window. Let us know if you need an extension.'
        ];
    } else if (step === 4) {
        badgeText = 'Panel Interview';
        progressPercent = 75;
        titleText = 'Panel Interview Scheduled';
        descText = "Your technical submission was approved! A 45-minute video interview has been scheduled with our senior engineering panel.";
        nextSteps = [
            'Find the Google Meet invitation sent to your email.',
            'Prepare to explain your technical decisions and architecture choices in your take-home project.'
        ];
    } else if (step === 5) {
        badgeText = 'Offer Extended';
        progressPercent = 100;
        titleText = 'Offer Extended!';
        descText = "Welcome to WeIntern! Our panel was highly impressed by your interview. An internship offer letter with stipend details has been sent to your email.";
        nextSteps = [
            'Review the offer letter terms, sign and return it within 5 business days.',
            'Check the onboarding document link enclosed in the offer email.'
        ];
    }
    
    if (statusBadge) statusBadge.textContent = badgeText;
    const statusTitle = document.getElementById('statusTitle');
    const statusDesc = document.getElementById('statusDesc');
    if (statusTitle) statusTitle.textContent = titleText;
    if (statusDesc) statusDesc.textContent = descText;
    
    // Update next steps list
    const nextStepsList = document.getElementById('statusNextStepsList');
    if (nextStepsList) {
        nextStepsList.innerHTML = nextSteps.map(s => `<li>${s}</li>`).join('');
    }
    
    // Update progress bar fill
    const fill = document.getElementById('statusProgressFill');
    if (fill) {
        if (window.innerWidth < 768) {
            fill.style.width = '100%';
            fill.style.height = progressPercent + '%';
        } else {
            fill.style.width = progressPercent + '%';
            fill.style.height = '100%';
        }
    }
    
    // Update stepper circles
    const stepperSteps = document.querySelectorAll('.status-stepper .stepper-step');
    stepperSteps.forEach(stepEl => {
        const stepIdx = parseInt(stepEl.getAttribute('data-step-index'), 10);
        const circle = stepEl.querySelector('.stepper-circle');
        
        stepEl.classList.remove('completed', 'active');
        
        if (stepIdx < step) {
            stepEl.classList.add('completed');
            if (circle) circle.innerHTML = '<i class="fa-solid fa-check"></i>';
        } else if (stepIdx === step) {
            stepEl.classList.add('active');
            if (circle) circle.innerHTML = stepIdx;
        } else {
            if (circle) circle.innerHTML = stepIdx;
        }
    });
    
    results.classList.remove('hidden');
    
    // Scroll results into view
    setTimeout(() => {
        results.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

// Adjust fill progress on window resizing
window.addEventListener('resize', () => {
    const fill = document.getElementById('statusProgressFill');
    const results = document.getElementById('trackerResults');
    if (fill && results && !results.classList.contains('hidden')) {
        const badge = document.getElementById('resStatusBadge').textContent;
        let progressPercent = 0;
        if (badge === 'Applied') progressPercent = 0;
        else if (badge === 'Under Review') progressPercent = 25;
        else if (badge === 'Technical Assessment') progressPercent = 50;
        else if (badge === 'Panel Interview') progressPercent = 75;
        else if (badge === 'Offer Extended') progressPercent = 100;
        
        if (window.innerWidth < 768) {
            fill.style.width = '100%';
            fill.style.height = progressPercent + '%';
        } else {
            fill.style.width = progressPercent + '%';
            fill.style.height = '100%';
        }
    }
});

// Tracker form submit
const trackerForm = document.getElementById('trackerForm');
if (trackerForm) {
    trackerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const trackEmail = document.getElementById('trackEmail');
        const trackRefId = document.getElementById('trackRefId');
        if (!trackEmail || !trackRefId) return;
        
        let isValid = true;
        
        if (!trackEmail.value.trim()) {
            showError(trackEmail, 'Email address is required.');
            isValid = false;
        } else {
            clearError(trackEmail);
        }
        
        if (!trackRefId.value.trim()) {
            showError(trackRefId, 'Reference ID is required.');
            isValid = false;
        } else {
            clearError(trackRefId);
        }
        
        if (!isValid) return;
        
        const db = getMockDatabase();
        const app = db[trackRefId.value.trim().toUpperCase()];
        
        if (app && app.email.toLowerCase() === trackEmail.value.trim().toLowerCase()) {
            renderTrackerResults(app);
            clearError(trackEmail);
            clearError(trackRefId);
        } else {
            showError(trackRefId, 'Reference ID or Email does not match our records.');
            const trackerResults = document.getElementById('trackerResults');
            if (trackerResults) trackerResults.classList.add('hidden');
        }
    });
}

// Initialise Database values
getMockDatabase();

// ========================
// 12. Back to Top
// ========================
const backBtn = document.getElementById('backToTop');
if (backBtn) {
    backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Expose functions globally
window.handleMouseMove = handleMouseMove;