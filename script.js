
document.addEventListener('DOMContentLoaded', function() {

    // Your name typing
    const typedName = document.querySelector('.typed-name');
    if (typedName) {
        const name = 'Fritzie Faura';
        let charIndex = 0;

        function typeName() {
            if (charIndex < name.length) {
                typedName.textContent += name.charAt(charIndex);
                charIndex++;
                setTimeout(typeName, 100); // Speed: 100ms per letter
            }
        }
        typeName();
    } else {
        console.error('❌ .typed-name not found!');
    }

    // Your role typing (cycles)
    const typedText = document.querySelector('.multiple-text');
    if (typedText) {
        const words = ['Web Developer', 'UI/UX Designer', 'App Developer', 'Student'];
        let wordIndex = 0, charIndex = 0, isDeleting = false;

        function typeEffect() {
            const currentWord = words[wordIndex];
            if (isDeleting) {
                typedText.textContent = currentWord.substring(0, --charIndex);
            } else {
                typedText.textContent = currentWord.substring(0, ++charIndex);
            }

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                setTimeout(typeEffect, 2000);
                return;
            }
            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                setTimeout(typeEffect, 500);
                return;
            }
            setTimeout(typeEffect, isDeleting ? 50 : 100);
        }
        typeEffect();
    } else {
        console.error('❌ .multiple-text not found!');
    }

    // ---------- MOBILE MENU ----------
    const menuIcon = document.getElementById('menu-icon');
    const navbar = document.querySelector('.navbar');

    if (menuIcon && navbar) {
        menuIcon.addEventListener('click', () => {
            navbar.classList.toggle('active');
            menuIcon.classList.toggle('bx-x');
        });

        document.querySelectorAll('.navbar a').forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
                menuIcon.classList.remove('bx-x');
            });
        });
    }

    // ---------- ACTIVE NAV LINK ----------
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) current = section.id;
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
        });
    });

    // ---------- PROGRESS BARS ANIMATION ----------
    const progressBars = document.querySelectorAll('.progress-bar span');
    const skillsSection = document.querySelector('.skills');

    if (skillsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progressBars.forEach(bar => {
                        const width = bar.style.width;
                        bar.style.width = '0%';
                        setTimeout(() => { bar.style.width = width; }, 200);
                    });
                }
            });
        }, { threshold: 0.3 });
        observer.observe(skillsSection);
    }

    // ---------- CONTACT FORM ----------
    const contactForm = document.querySelector('.contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('.btn');
            const originalText = btn.value;
            btn.value = '✅ Message Sent!';
            btn.style.background = 'linear-gradient(135deg, #40e0d0, #20b2aa)';
            setTimeout(() => {
                btn.value = originalText;
                btn.style.background = '';
                this.reset();
            }, 3000);
        });
    }

    // ---------- SCROLL REVEAL ----------
    const revealElements = document.querySelectorAll('.services-box, .skills-box, .education-box, .about-content');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });

    console.log('🚀 Portfolio loaded successfully!');
});