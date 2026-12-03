const DEPOIMENTOS_CLIENTES = [
    {
        nome: "Humberto",
        profissao: "Contador / Autônomo",
        texto: "Profissional capacitado que oferece resultado além das expectativas! Super recomendo."
    },
    {
        nome: "Dra. Stephanie",
        profissao: "Advocacia e Consultoria Jurídica",
        texto: "O trabalho foi realizado com muito profissionalismo, atenção aos detalhes e dedicação. Recomendo o serviço a quem busca qualidade, profissionalismo e comprometimento."
    },
     {
        nome: "Midian",
        profissao: "Lojista / Autônoma ",
        texto: "Fiquei muito satisfeita com o resultado, especialmente pela qualidade do trabalho, pela atenção às minhas solicitações e pela disponibilidade durante todo o processo."
    },
    {
        nome: "Mayara",
        profissao: "Psicóloga",
        texto: "Desde que fechei contigo tenho gostado muito do serviço, me ajuda muito em minha rotina corrida que nem sempre consigo dar a devida atenção as redes sociais, ter alguém que cuide disso com atenção, dedicação e competência me ajuda muito."
    },
    {
        nome: "Walkiria",
        profissao: "Fisioterapeuta/Clínica de Fisio, Estética e Pilates",
        texto: "O Guilherme chegou por indicação da minha psicóloga, e posso dizer que foi uma excelente indicação!Estou muito satisfeita com o trabalho que vem desenvolvendo na criação da minha página digital. É um profissional atencioso, dedicado, cuidadoso e que demonstra muito comprometimento em cada detalhe do projeto. Estou gostando demais do resultado e recomendo seu trabalho com muita satisfação!"
    },
];

const navSlide = () => {
    const burger = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    if (burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
            const icon = burger.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav) nav.classList.remove('nav-active');
            const icon = burger ? burger.querySelector('i') : null;
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        });
    });
};
navSlide();

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const headerOffset = 75;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

const initTestimonialsCarousel = () => {
    const track = document.getElementById('testimonialTrack');
    const dotsContainer = document.getElementById('testimonialDots');
    const prevBtn = document.getElementById('tPrevBtn');
    const nextBtn = document.getElementById('tNextBtn');
    const wrapper = document.getElementById('testimonialWrapper');
    const progressBar = document.getElementById('testimonialProgressBar');

    if (!track || !dotsContainer || DEPOIMENTOS_CLIENTES.length === 0) return;

    let currentIndex = 0;
    const intervalDuration = 4500; 
    let autoSlideTimer = null;
    let progressTimer = null;
    let isPaused = false;

    track.innerHTML = '';
    dotsContainer.innerHTML = '';

    DEPOIMENTOS_CLIENTES.forEach((item, index) => {
        const slide = document.createElement('div');
        slide.className = 'testimonial-slide';
        slide.innerHTML = `
            <div class="testimonial-stars">
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
            </div>
            <p class="testimonial-quote">"${item.texto}"</p>
            <div class="testimonial-author">
                <h4>${item.nome}</h4>
                <span>${item.profissao}</span>
            </div>
        `;
        track.appendChild(slide);

        const dot = document.createElement('button');
        dot.className = index === 0 ? 't-dot active' : 't-dot';
        dot.setAttribute('aria-label', `Ver avaliação ${index + 1}`);
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetAutoPlay();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.t-dot');

    function updateUI() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    function goToSlide(index) {
        if (index < 0) {
            currentIndex = DEPOIMENTOS_CLIENTES.length - 1;
        } else if (index >= DEPOIMENTOS_CLIENTES.length) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }
        updateUI();
    }

    function animateProgress() {
        if (!progressBar) return;
        progressBar.style.transition = 'none';
        progressBar.style.width = '0%';
        void progressBar.offsetWidth; 
        if (!isPaused) {
            progressBar.style.transition = `width ${intervalDuration}ms linear`;
            progressBar.style.width = '100%';
        }
    }

    function startAutoPlay() {
        stopAutoPlay();
        animateProgress();
        autoSlideTimer = setInterval(() => {
            if (!isPaused) {
                goToSlide(currentIndex + 1);
                animateProgress();
            }
        }, intervalDuration);
    }

    function stopAutoPlay() {
        if (autoSlideTimer) clearInterval(autoSlideTimer);
        if (progressTimer) clearTimeout(progressTimer);
    }

    function resetAutoPlay() {
        startAutoPlay();
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            goToSlide(currentIndex - 1);
            resetAutoPlay();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            goToSlide(currentIndex + 1);
            resetAutoPlay();
        });
    }

    if (wrapper) {
        wrapper.addEventListener('mouseenter', () => {
            isPaused = true;
            if (progressBar) {
                progressBar.style.transition = 'none';
                progressBar.style.width = '0%';
            }
        });

        wrapper.addEventListener('mouseleave', () => {
            isPaused = false;
            resetAutoPlay();
        });

        let touchStartX = 0;
        wrapper.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        wrapper.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 45) {
                if (diff > 0) {
                    goToSlide(currentIndex + 1);
                } else {
                    goToSlide(currentIndex - 1);
                }
                resetAutoPlay();
            }
        }, { passive: true });
    }

    startAutoPlay();
};

initTestimonialsCarousel();