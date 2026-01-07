// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hide');
    }, 1000);
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }        // Keep Home active when at top
        if (window.pageYOffset < 100 && link.textContent === 'Home') {
            link.classList.add('active');
        }    });
});

// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('sliderDots');

// Create dots
slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function changeSlide(n) {
    showSlide(currentSlide + n);
}

function goToSlide(n) {
    showSlide(n);
}

// Auto slide
setInterval(() => {
    changeSlide(1);
}, 3000);

// About Section Background Slider
let currentAboutSlide = 0;
const aboutSlides = document.querySelectorAll('.about-bg-slide');

function changeAboutSlide() {
    aboutSlides.forEach(slide => slide.classList.remove('active'));
    currentAboutSlide = (currentAboutSlide + 1) % aboutSlides.length;
    aboutSlides[currentAboutSlide].classList.add('active');
}

// Auto change about background every 3 seconds
setInterval(changeAboutSlide, 3000);

// Smooth scroll function
function scrollToSection(id) {
    const element = document.getElementById(id);
    const navbarHeight = document.getElementById('navbar').offsetHeight;
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - navbarHeight - 20;
    
    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

// Counter Animation
const counters = document.querySelectorAll('.stat-number');
const speed = 200;

const animateCounter = () => {
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(() => animateCounter(), 1);
        } else {
            counter.innerText = target + '+';
        }
    });
};

// Intersection Observer for counter animation
const statsSection = document.querySelector('.stats');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (statsSection) {
    statsObserver.observe(statsSection);
}

// Products Data
const products = [
    {
        name: 'Sodium Formaldehyde Bisulphite',
        category: 'sodium',
        description: 'High purity chemical for industrial applications',
        icon: 'fa-flask',
        formula: '(CH3NaO4S), M.W: 134.09 g/mol, CAS. No.: 870-72-4',
        subtitle: 'FORMALDEHYDE SODIUM BISULPHITE, (Hydroxy Methane Sulphonic acid Mono Sodium Salt)',
        specifications: [
            ['Physical Appearance', 'White Crystalline Powder'],
            ['Appearance of Solution', '25% solution in distilled water should be clear & colourless & free from External Impurities'],
            ['Assay as NaHSO3-HCHO', '97.0% Min'],
            ['Free Bisulphate as NaHSO3', '0.20% Max'],
            ['Thiosulphate as Na2S2O3', '0.05% Max'],
            ['Iron as Fe', '0.002% Max'],
            ['Heavy Metal as Pb', '0.002% Max'],
            ['Volatile Matter at 70° Centigrade', '0.5 % Max'],
            ['Moisture By Karl Fischer', '2.0 % Max'],
            ['Packing', '25Kg / 50 Kg /50 L']
        ]
    },
    {
        name: 'Sodium Carbonate Anhydrous',
        category: 'sodium',
        description: 'Essential chemical compound for various industries',
        icon: 'fa-vial',
        formula: '(Na2CO3), M.W.: 105.99 g/mol. CAS. No. 497-19-8',
        subtitle: '',
        specifications: [
            ['Physical Appearance', 'White free flowing granular powder'],
            ['Appearance of Solution', 'A 20% solution in distilled water should be clear and colourless'],
            ['Assay as Na2CO3', '98.5% Min'],
            ['Bicarbonate as NaH CO3', '0.4% Max'],
            ['Free Alkali as NaOH', '0.03% Max'],
            ['Halides as C1', '0.06% Max'],
            ['Heavy Metals as Pb', '0.001% Max'],
            ['Iron as Fe', '0.001% Max'],
            ['Packing', '25Kg / 50 Kg /50 Lb']
        ]
    },
    {
        name: 'Sodium Sulphite',
        category: 'sodium',
        description: 'Quality chemical for preservation and photography',
        icon: 'fa-atom',
        formula: '(Na2So3), M.W.: 126.04 g/mol., CAS. No: 7757-83-7',
        subtitle: '',
        specifications: [
            ['Physical Appearance', 'A free flowing, white granular powder free from lumps.'],
            ['Appearance of Solution', 'A 20 % Solution shall be colorless and free from sediment'],
            ['PH of solution', '8.5 TO 9.5'],
            ['Assay as [Na2SO3]', '96.0 % Min.'],
            ['Moisture', '0.06 % Max.'],
            ['Thiosulphate as Na2S2O3', '0.03 % Max.'],
            ['Alkalinity as Na2CO3', '0.15 % Max'],
            ['Alkaline Earths Ba, Ca and Sr', '0.04 % Max'],
            ['Heavy Metals as Pb', '0.002 % Max.'],
            ['Packing', '25Kg / 50Kg / 50Lb.']
        ]
    },
    {

        name: 'Sodium Thiosulphate Crystals',
        category: 'sodium',
        description: 'Crystalline form for photography applications',
        icon: 'fa-flask',
        formula: '(Na2S2O3.5H2O), M.W.: 248.19 g/mol. CAS No. 10102-17-7',
        subtitle: 'SODIUM HYPOSULPHATE PENTAHYDRATE, HYPO',
        specifications: [
            ['Physical Appearance', 'White Crystals.'],
            ['Appearance of Solution', 'A 20% solution in distilled water should be clear and colourless'],
            ['Assay as Na2S2O3.5H2O', '97.0% Min. W/W.'],
            ['pH of 10% Solution', '6.5 to 8.5 at Room Temp.'],
            ['Sulphide as Na2S', '0.002% Max.'],
            ['Sulphate as So4', '0.1 % Max'],
            ['Insolubles matter as Ca, Mg and NH4OH', '0.4 % Max.'],
            ['Iron as Fe', '0.005 % Max.'],
            ['Heavy Metals as Pb', '0.005% Max.'],
            ['Packing', '25 Kg / 50Kg / 50Lb']
        ]
    },
    {
        name: 'Sodium Thiosulphate Anhydrous',
        category: 'sodium',
        description: 'Anhydrous form for specialized applications',
        icon: 'fa-flask',
        formula: '(Na2S2O3), M.W.: 158.11 g/mol. CAS No. 7772-98-7',
        subtitle: '',
        specifications: [
            ['Physical Appearance', 'White free flowing powder'],
            ['Appearance of Solution', 'A 20% solution in distilled water should be clear and colourless'],
            ['Assay as Na2S2O3', '98.0% Min. W/W.'],
            ['pH of 10% Solution', '6.5 to 8.5 at Room Temp.'],
            ['Sulphide as Na2S', '0.002% Max.'],
            ['Sulphate as So4', '0.1 % Max'],
            ['Insolubles matter', '0.05 % Max.'],
            ['Iron as Fe', '0.005 % Max.'],
            ['Heavy Metals as Pb', '0.005% Max.'],
            ['Packing', '25 Kg / 50Kg / 50Lb']
        ]
    },
    {
        name: 'Sodium Acetate Trihydrate',
        category: 'sodium',
        description: 'Trihydrate form for laboratory use',
        icon: 'fa-atom',
        formula: '(C2H3NaO2.3H2O), M.W: 136.08 g/mol. CAS No. 6131-90-4',
        subtitle: '',
        specifications: [
            ['Physical Appearance', 'White Crystals'],
            ['Appearance of Solution', '5 % solution in D.M. water should be clear & colourless'],
            ['Assay NaC2H3O2.3H2O', '99 % Min'],
            ['pH of Solution', '6.5 to 7.5 Max.'],
            ['Alkalinity as NaOH', '0.5 % Max.'],
            ['Iron as Fe', '0.005 % Max.'],
            ['Heavy Metal as Pb', '0.005 % Max.'],
            ['Halides as NaCl', '0.5 % Max.'],
            ['Acidity as HC2H3O2', '1.0 % Max.'],
            ['Sulphate as So4', '0.005 % Max.'],
            ['Packing', '25 Kg / 50Kg / 50 Lb']
        ]
    },
    {
        name: 'Sodium Bromide',
        category: 'sodium',
        description: 'High purity sodium bromide for industrial applications',
        icon: 'fa-vial',
        formula: '(NaBr), M.W: 102.89 g/mol. CAS No. 7647-15-6',
        subtitle: '',
        specifications: [
            ['Physical Appearance', 'White Crystalline free flowing Powder'],
            ['Appearance of Solution', '10 % solution in distilled water should be clear & colourless'],
            ['Assay of dried material as NaBr', '98.5% Min'],
            ['pH of Solution', '6.0 to 8.0'],
            ['Bromates As BrO3', '0.001 % Max.'],
            ['Iron as Fe', '0.001 % Max.'],
            ['Heavy Metal as Pb', '0.001 % Max.'],
            ['Sulphate as SO4', '0.1 % Max.'],
            ['Moisture by mass', '0.50 % Max.'],
            ['Chloride as Cl', '0.20 % Max'],
            ['Packing', '25Kg / 50Kg / 50Lb']
        ]
    },
    {
        name: 'Sodium Acetate Anhydrous',
        category: 'sodium',
        description: 'Anhydrous acetate for industrial purposes',
        icon: 'fa-flask-vial',
        formula: '(C2H3 NaO2), MW: 82.03 g/mol. CAS No. 127-09-3',
        subtitle: '',
        specifications: [
            ['Physical Appearance', 'White free flowing Crystalline material'],
            ['Appearance of Solution', '5 % solution in D.M. water should be clear & colourless'],
            ['Assay NaC2H3O2', '98.5% Min'],
            ['pH of Solution', '6.5 to 8.5 Max.'],
            ['Alkalinity as NaOH', '0.5 % Max.'],
            ['Iron as Fe', '0.005 % Max.'],
            ['Heavy Metal as Pb', '0.005 % Max.'],
            ['Halides as NaCl', '0.05 % Max.'],
            ['Acidity as HC2H3O2', '1.0 % Max.'],
            ['Loss on Drying at 120 Temp.', '1.0 % Max.'],
            ['Sulphate as So4', '0.005 % Max.'],
            ['Standard Packing', '25Kg / 50Lb']
        ]
    },
    {
        name: 'Potassium Bromide',
        category: 'potassium',
        description: 'High-quality potassium bromide for industrial use',
        icon: 'fa-mortar-pestle',
        formula: '(KBr), M.W: 119.00 g/mol. CAS No. 7758-02-3',
        subtitle: '',
        specifications: [
            ['Physical Appearance', 'White Crystalline free flowing Powder'],
            ['Appearance of Solution', '10 % solution in distilled water should be clear & colourless'],
            ['Assay of dried material as KBr', '98.5% Min'],
            ['pH of Solution', '6.0 to 8.0'],
            ['Bromates As BrO3', '0.001 % Max.'],
            ['Iron as Fe', '0.001 % Max.'],
            ['Heavy Metal as Pb', '0.001 % Max.'],
            ['Sulphate as SO4', '0.1 % Max.'],
            ['Moisture by mass', '0.50 % Max.'],
            ['Sodium as Na', '0.1 %'],
            ['Chloride as Cl', '0.20 % Max'],
            ['Packing', '25Kg / 50Kg / 50Lb']
        ]
    },
    {
        name: 'Ammonium Alum',
        category: 'other',
        description: 'Versatile chemical for multiple applications',
        icon: 'fa-prescription-bottle',
        formula: '(AlNH4(So4)2 -12 H2O), M.W: 453.33 g/mol. CAS. No. 7784-26-1',
        subtitle: 'ALUMINIUM AMMONIUM SULPHATE',
        specifications: [
            ['Physical Appearance', 'White crystalline material'],
            ['Appearance of Solution', 'Clear solution in D.M. water'],
            ['Assay', '98.0% Min.'],
            ['Heavy Metal', '0.001 % Max.'],
            ['Insoluble Matters', '0.005 % Max.'],
            ['Chloride', '0.001 % Max.'],
            ['Iron', '0.001 % Max.'],
            ['Melting point', '93.5 degree Centigrade'],
            ['Packing', '25Kg/ 50Kg / 50 Lb']
        ]
    },
    {
        name: 'Potassh Alum',
        category: 'potassium',
        description: 'Double sulfate for water treatment and more',
        icon: 'fa-mortar-pestle',
        formula: '(KAI(SO4)2.12H2O), M.W.: 474.38 g/mol. CAS. No. 7784-24-9',
        subtitle: 'ALUMINIUM POTASSIUM SULPHATE',
        specifications: [
            ['Physical Appearance', 'White crystalline material'],
            ['Appearance of Solution', 'Clear solution in D.M. water'],
            ['Assay', '98.0% Min.'],
            ['Heavy Metal as Pb', '0.001 % Max.'],
            ['Insoluble Matters', '0.005 % Max.'],
            ['Chloride as Cl', '0.001 % Max.'],
            ['Iron', '0.001 % Max.'],
            ['Melting point', '93.5 degree Centigrade'],
            ['Packing', '25Kg/ 50Kg / 50 Lb']
        ]
    },
    {
        name: 'Sodium Meta Bisulphite',
        category: 'sodium',
        description: 'Preservative and antioxidant compound',
        icon: 'fa-flask',
        formula: '(Na2S2O5), M.W.: 190.10 g / mol. CAS No. 7681-57-4',
        subtitle: '',
        specifications: [
            ['Physical Appearance', 'White free flowing powder Free from lumps and externals visible impurities.'],
            ['Appearance of Solution', 'A 20% solution in distilled water should be clear and colourless'],
            ['Assay as Na2S2O5', '96.0 % Min. W/W.'],
            ['PH of 10% Solution', '3.5 to 5.5 at room temp.'],
            ['Thiosulphate content', '0.1 % Max.'],
            ['Insolubles matter as Ca, Mg and NH4OH', '0.4 % Max.'],
            ['Iron as Fe', '0.005 % Max.'],
            ['Heavy Metals as Pb', '0.005 % Max.'],
            ['Packing', '25kg / 50kg / 50Lb']
        ]
    }
];

// Render Products
const productsGrid = document.getElementById('productsGrid');

function renderProducts(filter = 'all') {
    productsGrid.innerHTML = '';
    
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(product => product.category === filter);
    
    filteredProducts.forEach((product, index) => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.cursor = 'pointer';
        card.onclick = () => openProductModal(product);
        card.innerHTML = `
            <div class="product-icon">
                <i class="fas ${product.icon}"></i>
            </div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <span class="product-category">${product.category}</span>
        `;
        productsGrid.appendChild(card);
    });
}

// Product Modal Functions
function openProductModal(product) {
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    let specsHTML = '';
    if (product.specifications && product.specifications.length > 0) {
        specsHTML = `
            <h3 style="margin-top: 30px; margin-bottom: 15px; color: var(--text-dark); font-size: 24px;">SPECIFICATION</h3>
            <table class="spec-table">
                <thead>
                    <tr>
                        <th>Parameter</th>
                        <th>Value</th>
                    </tr>
                </thead>
                <tbody>
                    ${product.specifications.map(spec => `
                        <tr>
                            <td>${spec[0]}</td>
                            <td>${spec[1]}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }
    
    modalBody.innerHTML = `
        <h2>${product.name}</h2>
        ${product.formula ? `<div class="product-formula">${product.formula}</div>` : ''}
        ${product.subtitle ? `<div class="product-subtitle">${product.subtitle}</div>` : ''}
        ${specsHTML}
    `;
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Initial render
renderProducts();

// Product Filter
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        renderProducts(filter);
    });
});

// Clients Data
const clients = [
    { name: 'AERROVILLE INTER CONTINENTAL', icon: 'fa-building' },
    { name: 'BROMIDE CHEMICAL INDUSTRIES', icon: 'fa-industry' },
    { name: 'CIBA SPECIALITY CHEMICAL (INDIA) LTD.', icon: 'fa-flask' },
    { name: 'ELLFORD PHOTO CHEMICAL', icon: 'fa-camera' },
    { name: 'GRAUVER & WELL INDIA LTD.', icon: 'fa-building' },
    { name: 'HINDUSTAN PHOTO FILMS MANUFACTURING COMPANY', icon: 'fa-film' },
    { name: 'KING CHEMICALS', icon: 'fa-crown' },
    { name: 'KIRTI (BANGLORE) PVT. LTD.', icon: 'fa-industry' },
    { name: 'KODAK INDIA LTD', icon: 'fa-camera-retro' },
    { name: 'M/S KHUSHBOO CHEMICALS', icon: 'fa-vial' },
    { name: 'MAHAVIR EXPO CHEM', icon: 'fa-truck' },
    { name: 'MEGHMANI INDUSTRIES LTD.', icon: 'fa-industry' },
    { name: 'MICROCHEM PRODUCTS (INDIA) LTD.', icon: 'fa-microscope' },
    { name: 'NASIK METAL DUST PVT. LTD', icon: 'fa-cog' },
    { name: 'NASIK PHOTOTECH LTD', icon: 'fa-camera' },
    { name: 'PHOTO CHEM LABORATORY PVT. LTD.', icon: 'fa-flask-vial' },
    { name: 'RAJENDRA CHEMICALS PVT.LTD.', icon: 'fa-atom' },
    { name: 'S.P. CHEMICALS', icon: 'fa-vial' },
    { name: 'SHREE SHAKTI INDUSTRIES', icon: 'fa-industry' },
    { name: 'SHREEJI CHEMICALS', icon: 'fa-flask' },
    { name: 'VENSONS INDIA PHOTOGRAPHIC COMPANY', icon: 'fa-camera' },
    { name: 'KIRI INDUSTRIES LTD.', icon: 'fa-industry' },
    { name: 'CHEMONE LTD.', icon: 'fa-atom' },
    { name: 'DELTA LOGISTICS', icon: 'fa-shipping-fast' },
    { name: 'DYSTAR LTD.', icon: 'fa-star' }
];

// Render Client Logos
const clientsTrack = document.getElementById('clientsTrack');

clients.forEach(client => {
    const logo = document.createElement('div');
    logo.classList.add('client-logo');
    logo.innerHTML = `
        <div class="client-icon">
            <i class="fas ${client.icon}"></i>
        </div>
        <div class="client-name">${client.name}</div>
    `;
    clientsTrack.appendChild(logo);
});

// Client Slider Interactive Scrolling
const clientsSlider = document.querySelector('.clients-slider');
let isDown = false;
let startX;
let scrollLeft;

// Mouse drag scrolling
clientsSlider.addEventListener('mousedown', (e) => {
    isDown = true;
    clientsSlider.style.cursor = 'grabbing';
    clientsTrack.style.animationPlayState = 'paused';
    startX = e.pageX - clientsSlider.offsetLeft;
    scrollLeft = clientsSlider.scrollLeft;
});

clientsSlider.addEventListener('mouseleave', () => {
    isDown = false;
    clientsSlider.style.cursor = 'grab';
    clientsTrack.style.animationPlayState = 'running';
});

clientsSlider.addEventListener('mouseup', () => {
    isDown = false;
    clientsSlider.style.cursor = 'grab';
    clientsTrack.style.animationPlayState = 'running';
});

clientsSlider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - clientsSlider.offsetLeft;
    const walk = (x - startX) * 2;
    clientsSlider.scrollLeft = scrollLeft - walk;
});

// Mouse wheel scrolling
clientsSlider.addEventListener('wheel', (e) => {
    e.preventDefault();
    // Use horizontal scroll (deltaX) if available, otherwise use vertical (deltaY)
    const scrollAmount = e.deltaX !== 0 ? e.deltaX : e.deltaY;
    clientsSlider.scrollLeft += scrollAmount;
    clientsTrack.style.animationPlayState = 'paused';
    
    clearTimeout(clientsSlider.wheelTimeout);
    clientsSlider.wheelTimeout = setTimeout(() => {
        clientsTrack.style.animationPlayState = 'running';
    }, 1000);
});

// Pause animation on hover
clientsSlider.addEventListener('mouseenter', () => {
    clientsTrack.style.animationPlayState = 'paused';
});

clientsSlider.addEventListener('mouseleave', () => {
    if (!isDown) {
        clientsTrack.style.animationPlayState = 'running';
    }
});

// Contact Form
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Simulate form submission
    alert(`Thank you, ${name}! Your message has been sent successfully.\n\nWe will get back to you at ${email} soon.`);
    
    contactForm.reset();
});

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Intersection Observer for Animations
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

// Observe elements for animation
document.querySelectorAll('.product-card, .info-card, .stat-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Newsletter Form
const newsletterBtn = document.getElementById('newsletterBtn');
const newsletterEmail = document.getElementById('newsletterEmail');

if (newsletterBtn) {
    newsletterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const email = newsletterEmail.value.trim();
        
        if (!email) {
            alert('Please enter a valid email address');
            return;
        }
        
        if (!newsletterEmail.checkValidity()) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Create mailto link
        const subject = encodeURIComponent('Newsletter Subscription Request');
        const body = encodeURIComponent('New newsletter subscription request from: ' + email + '\n\nPlease add this email to the newsletter mailing list.');
        
        // Open email client
        window.location.href = 'mailto:info@karnchem.com?subject=' + subject + '&body=' + body;
        
        // Reset form
        newsletterEmail.value = '';
    });
}

// Toggle More Content in About Section
function toggleMoreContent() {
    const moreContent = document.getElementById('moreContent');
    const moreBtn = document.getElementById('moreBtn');
    const moreBtnText = document.getElementById('moreBtnText');
    const moreBtnIcon = document.getElementById('moreBtnIcon');
    
    if (moreContent.classList.contains('show')) {
        moreContent.classList.remove('show');
        moreBtn.classList.remove('active');
        moreBtnText.textContent = 'Read More';
        moreBtnIcon.classList.remove('fa-chevron-up');
        moreBtnIcon.classList.add('fa-chevron-down');
    } else {
        moreContent.classList.add('show');
        moreBtn.classList.add('active');
        moreBtnText.textContent = 'Read Less';
        moreBtnIcon.classList.remove('fa-chevron-down');
        moreBtnIcon.classList.add('fa-chevron-up');
    }
}

// Toggle Position Card Details
function togglePosition(card) {
    card.classList.toggle('expanded');
}

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});