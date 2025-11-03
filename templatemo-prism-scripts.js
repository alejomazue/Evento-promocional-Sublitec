// Prism Flux - Adaptado para "Personaliza tu estilo"
// Reemplazo seguro del portfolioData y ajustes

// Datos del carrusel (usar exactamente los archivos en /images/)
const portfolioData = [
    { id: 1, title: 'Termos', description: 'Termos personalizados.', image: 'images/Termos.jpg', tech: ['Sublimado'] },
    { id: 2, title: 'Cojin', description: 'Cojines con diseño propio.', image: 'images/Cojin.jpg', tech: ['Textil'] },
    { id: 3, title: 'Sacos', description: 'Sacos personalizados.', image: 'images/Sacos.jpg', tech: ['Algodón'] },
    { id: 4, title: 'Agenda', description: 'Agendas personalizables.', image: 'images/Agenda.jpg', tech: ['Papel Ecológico'] },
    { id: 5, title: 'Cuadro', description: 'Cuadros decorativos sublimados.', image: 'images/Cuadro.jpg', tech: ['Sublimado'] },
    { id: 6, title: 'Mug', description: 'Mugs para tu día a día.', image: 'images/Mug.jpg', tech: ['Cerámica'] },
    { id: 7, title: 'Camiseta', description: 'Camisetas personalizadas.', image: 'images/Camiseta.jpg', tech: ['Algodón 100%'] }
];

// Skills data (mantengo la estructura original pero no es crítico)
const skillsData = [
    { name: 'Sublimación', icon: '🖨️', level: 95, category: 'souvenirs' },
    { name: 'Impresión Textil', icon: '👕', level: 90, category: 'souvenirs' },
];

// función de scroll (ya en original, se conserva)
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    const header = document.getElementById('header');
    if (section) {
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = section.offsetTop - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
}

// Partículas del about (mantengo)
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    const particleCount = 18;
    particlesContainer.innerHTML = '';
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (18 + Math.random() * 8) + 's';
        particlesContainer.appendChild(particle);
    }
}

// CAROUSEL
(function() {
    let currentIndex = 0;
    const carousel = document.getElementById('carousel');
    const indicatorsContainer = document.getElementById('indicators');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (!carousel) return;

    // Limpio contenedores por si acaso
    carousel.innerHTML = '';
    if (indicatorsContainer) indicatorsContainer.innerHTML = '';

    // Creo items
    portfolioData.forEach((d, i) => {
        const item = document.createElement('div');
        item.className = 'carousel-item';
        item.dataset.index = i;
        item.innerHTML = `
            <div class="card">
                <div class="card-number">0${d.id}</div>
                <div class="card-image"><img src="${d.image}" alt="${d.title}"></div>
                <h3 class="card-title">${d.title}</h3>
                <p class="card-description">${d.description}</p>
                <div class="card-tech">${(d.tech||[]).map(t => `<span class="tech-badge">${t}</span>`).join('')}</div>
                <button class="card-cta" onclick="scrollToSection('contact')">Inscríbete</button>
            </div>
        `;
        carousel.appendChild(item);

        if (indicatorsContainer) {
            const dot = document.createElement('div');
            dot.className = 'indicator';
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => { currentIndex = i; updateCarousel(); resetAuto(); });
            indicatorsContainer.appendChild(dot);
        }
    });

    const items = () => document.querySelectorAll('.carousel-item');
    const indicators = () => document.querySelectorAll('.indicator');

    function updateCarousel() {
        const nodes = items();
        const total = nodes.length;
        const isMobile = window.innerWidth <= 768;
        const isTablet = window.innerWidth <= 1024;

        nodes.forEach((node, idx) => {
            let offset = idx - currentIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;
            const absOffset = Math.abs(offset);
            const sign = offset < 0 ? -1 : 1;

            node.style.transition = 'all 0.8s cubic-bezier(0.4,0,0.2,1)';
            node.style.opacity = '';
            node.style.zIndex = '';

            // spacing adaptativo (valores del template)
            let spacing1 = 400, spacing2 = 600, spacing3 = 750;
            if (isMobile) { spacing1 = 280; spacing2 = 420; spacing3 = 550; }
            else if (isTablet) { spacing1 = 340; spacing2 = 520; spacing3 = 650; }

            if (absOffset === 0) {
                node.style.transform = 'translate(-50%, -50%) translateZ(0) scale(1)';
                node.style.opacity = '1';
                node.style.zIndex = '10';
            } else if (absOffset === 1) {
                const translateX = sign * spacing1;
                const rotation = isMobile ? 25 : 30;
                const scale = isMobile ? 0.88 : 0.85;
                node.style.transform = `translate(-50%,-50%) translateX(${translateX}px) translateZ(-200px) rotateY(${-sign*rotation}deg) scale(${scale})`;
                node.style.opacity = '0.8';
                node.style.zIndex = '6';
            } else if (absOffset === 2) {
                const translateX = sign * spacing2;
                const rotation = isMobile ? 35 : 40;
                const scale = isMobile ? 0.75 : 0.7;
                node.style.transform = `translate(-50%,-50%) translateX(${translateX}px) translateZ(-350px) rotateY(${-sign*rotation}deg) scale(${scale})`;
                node.style.opacity = '0.5';
                node.style.zIndex = '4';
            } else if (absOffset === 3) {
                const translateX = sign * spacing3;
                const rotation = isMobile ? 40 : 45;
                const scale = isMobile ? 0.65 : 0.6;
                node.style.transform = `translate(-50%,-50%) translateX(${translateX}px) translateZ(-450px) rotateY(${-sign*rotation}deg) scale(${scale})`;
                node.style.opacity = '0.3';
                node.style.zIndex = '2';
            } else {
                node.style.transform = 'translate(-50%,-50%) translateZ(-500px) scale(0.5)';
                node.style.opacity = '0';
                node.style.zIndex = '1';
            }
        });

        // indicators
        const dots = indicators();
        dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
    }

    function nextSlide() { currentIndex = (currentIndex + 1) % portfolioData.length; updateCarousel(); }
    function prevSlide() { currentIndex = (currentIndex - 1 + portfolioData.length) % portfolioData.length; updateCarousel(); }
    function goTo(i) { currentIndex = i % portfolioData.length; updateCarousel(); }

    // botones
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAuto(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAuto(); });

    // teclado
    window.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { prevSlide(); resetAuto(); }
        if (e.key === 'ArrowRight') { nextSlide(); resetAuto(); }
    });

    // resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(updateCarousel, 220);
    });

    // inicial
    updateCarousel();

    // auto-rotate cada 4 segundos
    let autoId = setInterval(nextSlide, 4000);
    function resetAuto() { clearInterval(autoId); autoId = setInterval(nextSlide, 4000); }

    // expongo para debug
    window._prismCarousel = { nextSlide, prevSlide, goTo };
})();

// SKILLS GRID (simplificado, sin romper original)
function initSkillsGrid() {
    const skillsGrid = document.getElementById('skillsGrid');
    if (!skillsGrid) return;
    skillsGrid.innerHTML = '';
    skillsData.forEach((skill, i) => {
        const hex = document.createElement('div');
        hex.className = 'skill-hexagon';
        hex.innerHTML = `<div class="hexagon-inner"><div class="hexagon-content"><div class="skill-icon-hex">${skill.icon}</div><div class="skill-name-hex">${skill.name}</div><div class="skill-level"><div class="skill-level-fill" style="width:${skill.level}%"></div></div><div class="skill-percentage-hex">${skill.level}%</div></div></div>`;
        skillsGrid.appendChild(hex);
    });
}

// Eventos, inicialización segura
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSkillsGrid();

    // menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // header scroll class
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) header.classList.add('scrolled'); else header.classList.remove('scrolled');
        });
    }

    // smooth nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            if (navMenu) { navMenu.classList.remove('active'); menuToggle.classList.remove('active'); }
        });
    });

    // stats observer (si existe)
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const observerOptions = { threshold: 0.5, rootMargin: '0px 0px -100px 0px' };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statNumbers = entry.target.querySelectorAll('.stat-number');
                    statNumbers.forEach(number => {
                        if (!number.classList.contains('animated')) {
                            number.classList.add('animated');
                            const target = parseInt(number.dataset.target || '0');
                            let current = 0;
                            const duration = 1600;
                            const step = Math.max(1, Math.floor(target / (duration / 16)));
                            const interval = setInterval(() => {
                                current += step;
                                if (current >= target) { number.textContent = target; clearInterval(interval); }
                                else number.textContent = Math.floor(current);
                            }, 16);
                        }
                    });
                }
            });
        }, observerOptions);
        observer.observe(statsSection);
    }

    // Contact form simulated submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            console.log('Simulación - formulario:', data);

            // Mensaje de confirmación en lugar del form
            const confirmBox = document.createElement('div');
            confirmBox.className = 'confirmacion';
            confirmBox.textContent = `✅ ¡Gracias, ${data.name || 'participante'}! Tu inscripción fue recibida (simulada).`;
            contactForm.innerHTML = '';
            contactForm.appendChild(confirmBox);

            // opcional: restaurar / redirigir después de unos segundos
            setTimeout(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, 6000);
        });
    }

    // Loading screen hide
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add('hidden');
    });
});
