document.addEventListener('DOMContentLoaded', function () {

    /* =========================
       Smooth Scrolling for Nav Links
    ========================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* =========================
       Active Navigation Highlight
    ========================== */
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightNavigation() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', highlightNavigation);

    /* =========================
       Navbar Background on Scroll
    ========================== */
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar-custom');
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            navbar.style.transform = 'translateY(0)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
        }
    });

    // Scroll Reveal Animations
        const scrollRevealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right');
        const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
        if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Add section animation class
        if (entry.target.classList.contains('section')) {
        entry.target.classList.add('animate');
        }
        }
        });
        }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
        });

        scrollRevealElements.forEach(element => {
        revealObserver.observe(element);
        });

    /* =========================
       Counter Animation
    ========================== */
    // Counter Animation
function animateCounters() {
const counters = document.querySelectorAll('.stat-number[data-target]');
counters.forEach(counter => {
if (counter.classList.contains('animated')) return;

const target = parseFloat(counter.getAttribute('data-target'));
const increment = target / 100;
let current = 0;

counter.classList.add('animated');

const updateCounter = () => {
if (current < target) {
current += increment;
if (target === 8.57) {
counter.textContent = Math.min(current, target).toFixed(2);
} else {
counter.textContent = Math.min(Math.ceil(current), target);
}
setTimeout(updateCounter, 20);
} else {
if (target === 8.57) {
counter.textContent = target.toFixed(2);
} else {
counter.textContent = target;
}
}
};
updateCounter();
});
}
// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
setTimeout(animateCounters, 300);
statsObserver.unobserve(entry.target);
}
});
}, {
threshold: 0.5
});

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
statsObserver.observe(statsSection);
}

    /* =========================
       Intersection Observer for Animations & Counters
    ========================== */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');

                // Trigger skill item animations
                const skillItems = entry.target.querySelectorAll('.skill-item');
                skillItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.animationPlayState = 'running';
                    }, index * 50);
                });

                // Stagger timeline animations
                const timelineItems = entry.target.querySelectorAll('.timeline-item');
                timelineItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.animationPlayState = 'running';
                        item.style.opacity = '1';
                    }, index * 200);
                });

                // Stagger project cards
                const projectCards = entry.target.querySelectorAll('.project-card');
                projectCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.animationPlayState = 'running';
                        card.style.opacity = '1';
                    }, index * 150);
                });

                // Stagger profile cards
                const profileCards = entry.target.querySelectorAll('.profile-card');
                profileCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.animationPlayState = 'running';
                        card.style.opacity = '1';
                    }, index * 100);
                });

                // Stagger contact cards
                const contactCards = entry.target.querySelectorAll('.contact-card');
                contactCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.animationPlayState = 'running';
                        card.style.opacity = '1';
                    }, index * 100);
                });

                // Trigger counter animation if applicable
                if (entry.target.querySelector('.stat-number')) {
                    setTimeout(animateCounters, 500);
                }
            }
        });
    }, observerOptions);

    // Observe fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // Initialize animations as paused
    document.querySelectorAll('.timeline-item, .project-card, .profile-card, .contact-card').forEach(el => {
        el.style.animationPlayState = 'paused';
        el.style.opacity = '0';
    });

    /* =========================
       Ripple Effect on Skill Items
    ========================== */
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function () {
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(139, 124, 246, 0.3);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
                z-index: 0;
                width: 20px;
                height: 20px;
                left: 50%;
                top: 50%;
                margin-left: -10px;
                margin-top: -10px;
            `;
            this.appendChild(ripple);
            setTimeout(() => {
                if (ripple.parentNode) ripple.remove();
            }, 600);
        });
    });

    /* =========================
       Parallax effect for section backgrounds
    ========================== */
    window.addEventListener('scroll', function () {
        const scrolled = window.pageYOffset;
        document.querySelectorAll('section').forEach(section => {
            const rate = scrolled * -0.3; // adjust speed
            section.style.backgroundPositionY = rate + 'px';
        });
    });

    /* =========================
       Hover effects on timeline markers
    ========================== */
    document.querySelectorAll('.timeline-marker').forEach(marker => {
        marker.addEventListener('mouseenter', function () {
            this.style.transform = 'translateX(-50%) scale(1.3)';
            this.style.boxShadow = '0 6px 20px rgba(139, 124, 246, 0.5)';
        });
        marker.addEventListener('mouseleave', function () {
            this.style.transform = 'translateX(-50%) scale(1)';
            this.style.boxShadow = '0 4px 12px rgba(139, 124, 246, 0.3)';
        });
    });

    /* =========================
       Button Ripple Effect
    ========================== */
    document.querySelectorAll('.cert-btn, .profile-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            let ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);

            let x = e.clientX - e.target.offsetLeft;
            let y = e.clientY - e.target.offsetTop;

            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    /* =========================
       CSS for ripple effects
    ========================== */
    const style = document.createElement('style');
    style.textContent = `
        .cert-btn, .profile-btn {
            position: relative;
            overflow: hidden;
        }
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        }
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

});

// Form handling with EmailJS
document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  // Combine first + last name into hidden "name" field
  document.getElementById("name").value =
    document.getElementById("firstName").value.trim() +
    " " +
    document.getElementById("lastName").value.trim();

  const form = this;

  // === 1. Send recruiter’s message to YOU ===
  emailjs
    .sendForm(
      "service_6he8c75", // Your Service ID
      "template_5m5zj5k", // Contact template ID
      form,
      "L_ZqxgeptTh3C2kjf" // Your EmailJS Public Key
    )
    .then(() => {
      console.log("Message sent to me ✅");

      // === 2. Auto-reply back to recruiter ===
      return emailjs.send(
        "service_6he8c75", // Your Service ID
        "template_3iwlqce", // Auto-reply template ID
        {
          name:
            document.getElementById("firstName").value.trim() +
            " " +
            document.getElementById("lastName").value.trim(),
          email: document.getElementById("email").value.trim(),
          message: document.getElementById("message").value.trim(),
        },
        "L_ZqxgeptTh3C2kjf"
      );
    })
    .then(() => {
      // Show success box
      document.getElementById("successMessage").style.display = "block";
      form.reset();

      // Hide success message after 5s
      setTimeout(() => {
        document.getElementById("successMessage").style.display = "none";
      }, 5000);
    })
    .catch((error) => {
      console.error("❌ Error:", error);
      alert("Something went wrong. Please try again later.");
    });
});


        // Smooth scrolling and animations
        document.addEventListener('DOMContentLoaded', function() {
            // Intersection Observer for animations
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, observerOptions);

            // Observe fade-in elements
            document.querySelectorAll('.fade-in').forEach(el => {
                observer.observe(el);
            });
        });

        // Real-time form validation feedback
        const inputs = document.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.hasAttribute('required') && !this.value.trim()) {
                    this.style.borderColor = '#ef4444';
                } else {
                    this.style.borderColor = 'var(--border-light)';
                }
            });
            
            input.addEventListener('input', function() {
                if (this.style.borderColor === 'rgb(239, 68, 68)') {
                    this.style.borderColor = 'var(--border-light)';
                }
            });
        });
        // Scroll reveal
        const reveals = document.querySelectorAll('.reveal');
        window.addEventListener('scroll', () => {
        reveals.forEach(el => {
            const rect = el.getBoundingClientRect().top;
            if (rect < window.innerHeight - 100) {
            el.classList.add('active');
            }
        });
        });
// Add typing effect to hero title
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    heroTitle.style.borderRight = '2px solid var(--primary-color)';

    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        } else {
            setTimeout(() => {
                heroTitle.style.borderRight = 'none';
            }, 1000);
        }
    };
    setTimeout(typeWriter, 1000);
}