/* ============================================================================
   OLA ALUKO — CINEMATIC PORTFOLIO
   Main JavaScript — Animation & Interaction Controller
   ============================================================================ */

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Wait for fonts to load
    document.fonts.ready.then(() => {
        initBootSequence();
        initCustomCursor();
        initAtmosphericParticles();
    });
});

// ============================================================================
// BOOT SEQUENCE
// ============================================================================

function initBootSequence() {
    const bootSequence = document.querySelector('.boot-sequence');
    const bootText = document.querySelector('.boot-text');
    const bootName = document.querySelector('.boot-name');
    const bootLine = document.querySelector('.boot-line');

    // If no boot sequence, show everything immediately
    if (!bootSequence) {
        document.body.style.overflow = '';
        const hero = document.querySelector('.hero');
        if (hero) hero.style.opacity = '1';
        initMainExperience();
        return;
    }

    // Lock scroll during boot sequence
    document.body.style.overflow = 'hidden';

    const timeline = gsap.timeline({
        onComplete: () => {
            // Unfold into main experience
            unfoldInterface(bootSequence);
        }
    });

    // Phase 1: System text appears
    timeline.to(bootText, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out'
    });

    // Flicker effect on system text
    timeline.to(bootText, {
        opacity: 0.3,
        duration: 0.1,
        repeat: 3,
        yoyo: true,
        ease: 'none'
    }, '+=0.3');

    // Phase 2: System text fades, name appears
    timeline.to(bootText, {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.in'
    }, '+=0.5');

    timeline.to(bootName, {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: 'power3.out'
    }, '-=0.2');

    // Line expands
    timeline.to(bootLine, {
        opacity: 1,
        scaleX: 1,
        duration: 0.8,
        ease: 'power2.out'
    }, '-=0.6');

    // Pause for gravitas
    timeline.to({}, { duration: 0.6 });
}

function unfoldInterface(bootSequence) {
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero__content');
    const nameLines = document.querySelectorAll('.hero__name-text');
    const role = document.querySelector('.hero__role');
    const location = document.querySelector('.hero__location');
    const scrollHint = document.querySelector('.hero__scroll-hint');

    // Prepare hero for unfold
    gsap.set(hero, { opacity: 1 });

    const unfoldTimeline = gsap.timeline();

    // Boot sequence folds away (3D transform) — THE UNFORGETTABLE MOMENT
    unfoldTimeline.to(bootSequence, {
        rotateX: -90,
        opacity: 0,
        transformOrigin: 'center top',
        duration: 1.2,
        ease: 'power3.inOut',
        onComplete: () => {
            bootSequence.classList.add('hidden');
            document.body.style.overflow = '';
        }
    });

    // Hero content unfolds in with 3D perspective
    unfoldTimeline.fromTo(heroContent,
        {
            rotateX: 45,
            opacity: 0,
            y: 100,
            transformOrigin: 'center bottom'
        },
        {
            rotateX: 0,
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out'
        },
        '-=0.6'
    );

    // Name lines reveal (staggered)
    unfoldTimeline.to(nameLines, {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
    }, '-=0.5');

    // Role appears
    unfoldTimeline.to(role, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out'
    }, '-=0.4');

    // Location appears
    unfoldTimeline.to(location, {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out'
    }, '-=0.3');

    // Scroll hint fades in
    unfoldTimeline.to(scrollHint, {
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out'
    }, '-=0.2');

    unfoldTimeline.call(initMainExperience, null, '+=0.2');
}

// ============================================================================
// MAIN EXPERIENCE — SCROLL DRIVEN TRANSFORMS
// ============================================================================

function initMainExperience() {
    initScrollTrigger();
    initNavReveal();
    initSmoothHovers();
    initProjectReveals();
    initSectionFolds();
}

function initScrollTrigger() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero__content');
    const scrollHint = document.querySelector('.hero__scroll-hint');

    if (!heroContent) return;

    // Hero shrinks and recedes as you scroll — like looking down at a table
    gsap.to(heroContent, {
        scale: 0.75,
        y: -80,
        rotateX: 15,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5
        }
    });

    // Scroll hint fades out quickly
    if (scrollHint) {
        gsap.to(scrollHint, {
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
                trigger: hero,
                start: 'top top',
                end: '15% top',
                scrub: true
            }
        });
    }
}

function initNavReveal() {
    const nav = document.querySelector('.nav');
    if (!nav) return;

    ScrollTrigger.create({
        trigger: '#about',
        start: 'top 80%',
        onEnter: () => nav.classList.add('visible'),
        onLeaveBack: () => nav.classList.remove('visible')
    });
}

function initSectionFolds() {
    const sections = document.querySelectorAll('.section--fold');

    sections.forEach((section, index) => {
        // Each section unfolds from a compressed state
        gsap.fromTo(section,
            {
                rotateX: 15,
                opacity: 0,
                y: 60,
                transformOrigin: 'center top',
                transformPerspective: 1200
            },
            {
                rotateX: 0,
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 95%',  // Trigger earlier
                    once: true  // Play once, don't reverse - more reliable on mobile
                }
            }
        );
    });
}

function initProjectReveals() {
    const projects = document.querySelectorAll('.project-artifact');

    projects.forEach((project, index) => {
        const visual = project.querySelector('.project-artifact__visual');
        const content = project.querySelector('.project-artifact__content');

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: project,
                start: 'top 95%',  // Trigger earlier for mobile
                once: true  // Play once, more reliable on fast scroll
            }
        });

        // Project card slides up with subtle 3D
        tl.fromTo(project,
            {
                opacity: 0,
                y: 50,
                rotateX: 5,
                transformPerspective: 1200
            },
            {
                opacity: 1,
                y: 0,
                rotateX: 0,
                duration: 0.7,
                ease: 'power3.out'
            }
        );

        // Visual reveals with clip-path
        if (visual) {
            tl.fromTo(visual,
                {
                    clipPath: 'inset(100% 0 0 0)'
                },
                {
                    clipPath: 'inset(0% 0 0 0)',
                    duration: 0.6,
                    ease: 'power3.inOut'
                },
                '-=0.5'
            );
        }

        // Content slides in
        if (content) {
            tl.fromTo(content.children,
                {
                    opacity: 0,
                    y: 20
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.5,
                    stagger: 0.05,
                    ease: 'power2.out'
                },
                '-=0.4'
            );
        }
    });
}

// ============================================================================
// CUSTOM CURSOR
// ============================================================================

function initCustomCursor() {
    // Don't init on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    // Create cursor elements
    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursorDot);

    const cursorRing = document.createElement('div');
    cursorRing.className = 'cursor-ring';
    document.body.appendChild(cursorRing);

    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;

    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animate cursor with lag
    function animateCursor() {
        // Dot follows closely
        dotX += (mouseX - dotX) * 0.2;
        dotY += (mouseY - dotY) * 0.2;
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top = dotY + 'px';

        // Ring follows with more lag
        ringX += (mouseX - ringX) * 0.1;
        ringY += (mouseY - ringY) * 0.1;
        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top = ringY + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover states
    const hoverTargets = document.querySelectorAll('a, button, .project-artifact, .experience-item');

    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            cursorDot.classList.add('hovering');
            cursorRing.classList.add('hovering');
        });

        target.addEventListener('mouseleave', () => {
            cursorDot.classList.remove('hovering');
            cursorRing.classList.remove('hovering');
        });
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursorDot.style.opacity = '0';
        cursorRing.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
    });
}

// ============================================================================
// ATMOSPHERIC PARTICLES
// ============================================================================

function initAtmosphericParticles() {
    const atmosphere = document.querySelector('.atmosphere');
    if (!atmosphere) return;

    const particleCount = 15;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'atmosphere__particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 15) + 's';
        atmosphere.appendChild(particle);
    }
}

// ============================================================================
// MICRO-INTERACTIONS
// ============================================================================

function initSmoothHovers() {
    // Experience items — subtle left border animation
    const experienceItems = document.querySelectorAll('.experience-item');

    experienceItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(item, {
                x: 12,
                duration: 0.4,
                ease: 'power2.out'
            });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to(item, {
                x: 0,
                duration: 0.4,
                ease: 'power2.out'
            });
        });
    });

    // Footer links — magnetic effect
    const footerLinks = document.querySelectorAll('.footer__link');

    footerLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(link, {
                y: -3,
                duration: 0.25,
                ease: 'power2.out'
            });
        });

        link.addEventListener('mouseleave', () => {
            gsap.to(link, {
                y: 0,
                duration: 0.25,
                ease: 'power2.out'
            });
        });
    });

    // Project artifacts — subtle lift
    const projects = document.querySelectorAll('.project-artifact');

    projects.forEach(project => {
        project.addEventListener('mouseenter', () => {
            gsap.to(project, {
                y: -8,
                duration: 0.4,
                ease: 'power2.out'
            });
        });

        project.addEventListener('mouseleave', () => {
            gsap.to(project, {
                y: 0,
                duration: 0.4,
                ease: 'power2.out'
            });
        });
    });
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

// Smooth scroll to anchor
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                duration: 1.2,
                scrollTo: {
                    y: target,
                    offsetY: 80
                },
                ease: 'power3.inOut'
            });
        }
    });
});

// Respect reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    // Disable complex animations
    gsap.globalTimeline.timeScale(100);

    // Show everything immediately
    const bootSequence = document.querySelector('.boot-sequence');
    if (bootSequence) {
        bootSequence.classList.add('hidden');
        document.body.style.overflow = '';
    }

    gsap.set('.hero', { opacity: 1 });
    gsap.set('.hero__name-text, .hero__role, .hero__location, .hero__scroll-hint', {
        opacity: 1,
        y: 0
    });
    gsap.set('.nav', { opacity: 1, transform: 'translateY(0)' });
}
