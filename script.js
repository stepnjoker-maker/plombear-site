/* ============================================
   PLO'm'Bear — Landing Page Scripts
   ============================================ */

// --- Beta Modal Functions (global scope) ---
function openBetaModal() {
    const modal = document.getElementById('betaModal');
    const form = document.getElementById('betaForm');
    const success = document.getElementById('betaSuccess');
    
    // Reset to form state
    form.style.display = '';
    success.style.display = 'none';
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Focus email field after animation
    setTimeout(() => {
        document.getElementById('beta-email').focus();
    }, 300);
}

function closeBetaModal() {
    const modal = document.getElementById('betaModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function submitBetaForm(e) {
    e.preventDefault();

    const form = document.getElementById('betaForm');
    const success = document.getElementById('betaSuccess');
    const submitBtn = form.querySelector('[type="submit"]');
    const originalText = submitBtn.textContent.trim();

    // Loading state
    submitBtn.disabled = true;
    submitBtn.textContent = '⏳ Sending...';

    const formData = new FormData();
    formData.append('email',    document.getElementById('beta-email').value);
    formData.append('telegram', document.getElementById('beta-telegram').value);
    formData.append('stakes',   document.getElementById('beta-stakes').value);
    formData.append('_subject', 'Plombear Beta Request');

    fetch('https://formspree.io/f/mojgqqpv', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
    })
    .then(function(res) {
        if (res.ok) {
            form.style.display = 'none';
            success.style.display = 'block';
        } else {
            throw new Error('Server error');
        }
    })
    .catch(function() {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        var err = form.querySelector('.form-error');
        if (!err) {
            err = document.createElement('p');
            err.className = 'form-error';
            err.style.cssText = 'color:#f87171;font-size:.88rem;margin-top:8px;text-align:center;';
            form.appendChild(err);
        }
        err.textContent = 'Something went wrong. Please try again.';
    });
}

// --- SmartScreen Modal Functions ---
function openSmartScreenModal() {
    const modal = document.getElementById('smartScreenModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSmartScreenModal() {
    const modal = document.getElementById('smartScreenModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// --- Trust Details Toggle ---
function toggleTrustDetails() {
    const details = document.getElementById('trust-details');
    details.classList.toggle('open');
}

document.addEventListener('DOMContentLoaded', () => {

    // --- Navbar scroll effect ---
    const navbar = document.getElementById('navbar');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });

    // --- Mobile menu toggle ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });

        // Close mobile menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
    }

    // --- Scroll reveal animations ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animated elements
    const animatedElements = document.querySelectorAll(
        '.feature-card, .screenshot-card, .pricing-card, .download-card, .beta-card, .trust-card, .trust-vt-banner, .trust-details'
    );
    
    animatedElements.forEach(el => observer.observe(el));

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return; // Skip modal triggers
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- Active nav link highlight ---
    const sections = document.querySelectorAll('section[id]');
    
    const highlightNav = () => {
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.style.color = '';
                });
                const activeLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
                if (activeLink && !activeLink.classList.contains('btn')) {
                    activeLink.style.color = 'var(--blue-400)';
                }
            }
        });
    };
    
    window.addEventListener('scroll', highlightNav, { passive: true });

    // --- Parallax effect on hero glow ---
    const heroGlow = document.querySelector('.hero-glow');
    
    if (heroGlow) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 30;
            const y = (e.clientY / window.innerHeight - 0.5) * 30;
            heroGlow.style.transform = `translate(${x}px, ${y}px) scale(1)`;
        }, { passive: true });
    }

    // --- Modal: close on overlay click ---
    const modalOverlay = document.getElementById('betaModal');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeBetaModal();
            }
        });
    }

    // --- Modal: close on Escape ---
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeBetaModal();
            closeSmartScreenModal();
        }
    });

    // --- SmartScreen modal: close on overlay click ---
    const smartScreenOverlay = document.getElementById('smartScreenModal');
    if (smartScreenOverlay) {
        smartScreenOverlay.addEventListener('click', (e) => {
            if (e.target === smartScreenOverlay) {
                closeSmartScreenModal();
            }
        });
    }
});
