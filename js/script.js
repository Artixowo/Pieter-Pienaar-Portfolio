        document.addEventListener('DOMContentLoaded', function() {
            initTimelineAnimation();
            animateSkills();
            // Set current year in footer
            document.getElementById('year').textContent = new Date().getFullYear();
            document.body.classList.add('dark-mode');

            // Dark/Light mode toggle
            const themeToggle = document.getElementById('theme-toggle');
            themeToggle.addEventListener('click', () => {
                document.body.classList.toggle('dark-mode');
                const icon = themeToggle.querySelector('i');
                if (document.body.classList.contains('dark-mode')) {
                    icon.classList.remove('fa-moon');
                    icon.classList.add('fa-sun');
                    localStorage.setItem('theme', 'dark');
                } else {
                    icon.classList.remove('fa-sun');
                    icon.classList.add('fa-moon');
                    localStorage.setItem('theme', 'light');
                }
            });

            // Check for saved theme preference
            if (localStorage.getItem('theme') === 'dark') {
                document.body.classList.add('dark-mode');
                themeToggle.querySelector('i').classList.remove('fa-moon');
                themeToggle.querySelector('i').classList.add('fa-sun');
            }

            // Mobile menu toggle
            const hamburger = document.querySelector('.hamburger');
            const navLinks = document.querySelector('.nav-links');
            
            function toggleMobileMenu() {
                const isActive = navLinks.classList.contains('active');
                navLinks.classList.toggle('active');
                hamburger.querySelector('i').classList.toggle('fa-times');
                hamburger.querySelector('i').classList.toggle('fa-bars');
                
                // Prevent body scroll when menu is open
                if (!isActive) {
                    document.body.style.overflow = 'hidden';
                } else {
                    document.body.style.overflow = '';
                }
            }

            function closeMobileMenu() {
                navLinks.classList.remove('active');
                hamburger.querySelector('i').classList.remove('fa-times');
                hamburger.querySelector('i').classList.add('fa-bars');
                document.body.style.overflow = '';
            }
            
            hamburger.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleMobileMenu();
            });

            // Close mobile menu when clicking a link
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', () => {
                    closeMobileMenu();
                });
            });

            // Close mobile menu when clicking outside
            document.addEventListener('click', (e) => {
                if (navLinks.classList.contains('active') && 
                    !navLinks.contains(e.target) && 
                    !hamburger.contains(e.target)) {
                    closeMobileMenu();
                }
            });

            // Close mobile menu on window resize (if resizing to desktop)
            window.addEventListener('resize', () => {
                if (window.innerWidth > 768 && navLinks.classList.contains('active')) {
                    closeMobileMenu();
                }
            });

            // Sticky header on scroll
            const header = document.getElementById('header');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });

            // Back to top button
            const backToTop = document.querySelector('.back-to-top');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 300) {
                    backToTop.classList.add('active');
                } else {
                    backToTop.classList.remove('active');
                }
            });

            backToTop.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });

            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 70,
                            behavior: 'smooth'
                        });
                    }
                });
            });

            // Animate skill bars on scroll
            const skillBars = document.querySelectorAll('.skill-progress');
            
            function animateSkillBars() {
                skillBars.forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    if (isElementInViewport(bar)) {
                        bar.style.width = width;
                    }
                });
            }
            
            function isElementInViewport(el) {
                const rect = el.getBoundingClientRect();
                return (
                    rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
                    rect.bottom >= 0
                );
            }
            
            window.addEventListener('scroll', animateSkillBars);
            window.addEventListener('load', animateSkillBars);

            // Project filtering
            const filterBtns = document.querySelectorAll('.filter-btn');
            const projectCards = document.querySelectorAll('.project-card');
            
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    // Remove active class from all buttons
                    filterBtns.forEach(btn => btn.classList.remove('active'));
                    // Add active class to clicked button
                    btn.classList.add('active');
                    
                    const filter = btn.getAttribute('data-filter');
                    
                    projectCards.forEach(card => {
                        if (filter === 'all' || card.getAttribute('data-category') === filter) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            }); 
        });


        function animateSkills() {
    gsap.registerPlugin(ScrollTrigger);
    
    // Animate category titles
    gsap.utils.toArray(".skill-category h3").forEach((title, i) => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: "#skills",
                start: "top 70%",
                toggleActions: "play none none none"
            },
            opacity: 0,
            y: 20,
            duration: 0.4,
            delay: i * 0.2,
            ease: "power2.out"
        });
    });
    
    // Animate skills with staggered delay
    gsap.utils.toArray(".skill-tag").forEach((skill, i) => {
        gsap.from(skill, {
            scrollTrigger: {
                trigger: "#skills",
                start: "top 60%",
                toggleActions: "play none none none"
            },
            opacity: 0,
            scale: 0.8,
            duration: 0.3,
            delay: Math.floor(i / 5) * 0.1 + (i % 5) * 0.05,
            ease: "back.out"
        });
    });
}

        function initTimelineAnimation() {
            gsap.registerPlugin(ScrollTrigger);
            
            gsap.utils.toArray(".timeline-item").forEach((item, i) => {
                gsap.from(item, {
                    scrollTrigger: {
                        trigger: item,
                        start: "top 80%",
                        toggleActions: "play none none none"
                    },
                    opacity: 0,
                    y: 50,
                    duration: 0.8,
                    delay: i * 0.2,
                    ease: "power2.out"
                });
            });
        }

        