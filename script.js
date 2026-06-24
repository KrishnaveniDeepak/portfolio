/* ==========================================================================
   KIDS OF LITERARY METRICS & ANTIGRAVITY ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // Elements
    const introOverlay = document.getElementById('intro-overlay');
    const skipBtn = document.getElementById('skip-intro');
    const typewriterElement = document.getElementById('typewriter-text');
    const floatingElements = document.querySelectorAll('.floating-section');
    const signatureElement = document.getElementById('signature-prose');

    // Intro Transition State
    let introEnded = false;
    let autoIntroTimeout;

    // Typewriter Text Configuration
    const subtitleText = "AI and ML Enthusiast.";
    let typewriterIndex = 0;
    
    /* ==========================================================================
       INTRO SCREEN CONTROLLER & SIGNATURE TYPING
       ========================================================================== */
    function endIntro() {
        if (introEnded) return;
        introEnded = true;
        
        clearTimeout(autoIntroTimeout);
        
        introOverlay.classList.add('fade-out');
        document.body.classList.remove('intro-active');
        
        // Start typewriter subtitle typing after parchment screen transition
        setTimeout(startTypewriter, 800);
    }

    skipBtn.addEventListener('click', endIntro);
    
    // Auto-skip fallback after signature is fully typed/scratched
    autoIntroTimeout = setTimeout(endIntro, 8000);

    function playSignatureAnimation() {
        if (!signatureElement) return;

        const namePart1 = "Krishnav";
        const typoChar = "a";
        const namePart2 = "eni Deepak";
        
        let i = 0;
        let typedText = "";

        // Type "Krishnav"
        function typePart1() {
            if (i < namePart1.length) {
                typedText += namePart1.charAt(i);
                signatureElement.innerHTML = typedText;
                i++;
                setTimeout(typePart1, 100 + Math.random() * 80); // Natural human typing speed variance
            } else {
                // Type typo "a"
                setTimeout(typeTypo, 150);
            }
        }

        // Type typo "a"
        function typeTypo() {
            signatureElement.innerHTML = typedText + `<span id="signature-typo" class="typo-char">${typoChar}</span>`;
            // Pause for 400ms
            setTimeout(scratchTypo, 400);
        }

        // Scratch the typo
        function scratchTypo() {
            const typoSpan = document.getElementById('signature-typo');
            if (typoSpan) {
                typoSpan.classList.add('scratched');
            }
            // Pause briefly before continuing
            setTimeout(typePart2, 500);
        }

        // Type "eni Deepak"
        let j = 0;
        let baseHTML = "";
        function typePart2() {
            baseHTML = namePart1 + `<span id="signature-typo" class="typo-char scratched">${typoChar}</span>`;
            
            function typeNextChar() {
                if (j < namePart2.length) {
                    baseHTML += namePart2.charAt(j);
                    signatureElement.innerHTML = baseHTML;
                    j++;
                    setTimeout(typeNextChar, 100 + Math.random() * 80);
                } else {
                    // Completed! Wait 1.2 seconds, then trigger endIntro()
                    setTimeout(endIntro, 1200);
                }
            }
            typeNextChar();
        }

        // Start typing
        setTimeout(typePart1, 300);
    }

    // Play signature animation on load
    playSignatureAnimation();

    /* ==========================================================================
       SUBTITLE TYPEWRITER EFFECT
       ========================================================================== */
    function startTypewriter() {
        if (typewriterIndex < subtitleText.length) {
            typewriterElement.textContent += subtitleText.charAt(typewriterIndex);
            typewriterIndex++;
            setTimeout(startTypewriter, 70); // Typing speed
        }
    }

    /* ==========================================================================
       LIGHTWEIGHT ANTIGRAVITY PHYSICS ENGINE
       ========================================================================== */
    
    // Physics variables
    let scrollY = window.pageYOffset;
    let lastScrollY = window.pageYOffset;
    let scrollVelocity = 0;
    let targetVelocity = 0;
    
    // Track scroll velocity
    window.addEventListener('scroll', () => {
        scrollY = window.pageYOffset;
        const delta = scrollY - lastScrollY;
        targetVelocity = delta * 0.12; // Velocity scaling
        lastScrollY = scrollY;
    });

    // Initialize physics state for each element
    floatingElements.forEach((el, index) => {
        el.physics = {
            currentX: 0,
            currentY: 0,
            currentRot: 0,
            targetX: 0,
            targetY: 0,
            targetRot: 0,
            dragX: 0,
            dragY: 0,
            weight: parseFloat(el.getAttribute('data-gravity-weight')) || 1.0,
            phase: index * 1.6, // Unique phase shift
            freqX: 0.6 + (index * 0.1) % 0.5,
            freqY: 0.4 + (index * 0.15) % 0.6,
            freqRot: 0.3 + (index * 0.08) % 0.4
        };
        
        // Touch Drag Listeners (Mobile Physics Interactions)
        let isDragging = false;
        let startX = 0;
        let startY = 0;
        
        el.addEventListener('touchstart', (e) => {
            isDragging = true;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });
        
        el.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            const currentTouchX = e.touches[0].clientX;
            const currentTouchY = e.touches[0].clientY;
            
            // Calculate delta offset and dampen it
            const dx = (currentTouchX - startX) * 0.45;
            const dy = (currentTouchY - startY) * 0.45;
            
            // Limit maximum drag to prevent section misalignment
            el.physics.dragX = Math.max(-50, Math.min(50, dx));
            el.physics.dragY = Math.max(-50, Math.min(50, dy));
        }, { passive: true });
        
        el.addEventListener('touchend', () => {
            isDragging = false;
            el.physics.dragX = 0;
            el.physics.dragY = 0;
        });
    });

    // Main animation loop
    function updatePhysics() {
        // Slow decay of scroll velocity back to zero
        scrollVelocity += (targetVelocity - scrollVelocity) * 0.08;
        targetVelocity *= 0.88; // Friction
        
        const time = Date.now() * 0.001;

        floatingElements.forEach((el) => {
            const state = el.physics;
            if (!state) return;

            // 1. Calculate Base Zero-Gravity Sway (continuous floating)
            const swayX = Math.sin(time * state.freqX + state.phase) * 6 * state.weight;
            const swayY = Math.cos(time * state.freqY + state.phase) * 9 * state.weight;
            const swayRot = Math.sin(time * state.freqRot + state.phase) * 0.6 * state.weight;

            // 2. Add Scroll Velocity Displacement
            // The scroll movement causes a trailing Y drift and slight rotation
            const velY = -scrollVelocity * 2.8 * state.weight;
            const velRot = scrollVelocity * 0.3 * state.weight;

            // 3. Combine sways, velocity drifts, and touch drag offsets
            state.targetX = swayX + state.dragX;
            state.targetY = swayY + velY + state.dragY;
            state.targetRot = swayRot + velRot;

            // 4. Interpolate current positions toward target coordinates (spring damping)
            state.currentX += (state.targetX - state.currentX) * 0.08;
            state.currentY += (state.targetY - state.currentY) * 0.08;
            state.currentRot += (state.targetRot - state.currentRot) * 0.08;

            // Apply style transforms
            el.style.transform = `translate3d(${state.currentX}px, ${state.currentY}px, 0) rotate(${state.currentRot}deg)`;
        });

        requestAnimationFrame(updatePhysics);
    }

    // Start physics simulation loop
    requestAnimationFrame(updatePhysics);

    /* ==========================================================================
       PAGE ROUTING & STATE CONTROLLER
       ========================================================================== */
    const sections = document.querySelectorAll('.chapter-section');
    const navLinks = document.querySelectorAll('.main-nav .nav-link');
    const viewport = document.querySelector('.chapters-viewport');
    const validHashes = ['#welcome', '#narrative', '#chronicles', '#manuscripts', '#responsibility'];

    function syncViewportHeight() {
        if (!viewport) return;
        const activeSection = document.querySelector('.chapter-section.active-page');
        if (activeSection) {
            const card = activeSection.querySelector('.section-card');
            if (card) {
                viewport.style.height = card.offsetHeight + 'px';
            }
        }
    }

    function handleRouting() {
        let hash = window.location.hash;
        
        if (!hash || !validHashes.includes(hash)) {
            // Default to #welcome if no hash or invalid hash is provided
            hash = '#welcome';
            window.location.hash = hash;
            return;
        }

        const activeIndex = validHashes.indexOf(hash);

        // Turn pages systematically by assigning flipped, active-page, or upcoming
        sections.forEach(section => {
            const secIndex = validHashes.indexOf('#' + section.id);
            section.classList.remove('flipped', 'active-page', 'upcoming');
            
            if (secIndex < activeIndex) {
                section.classList.add('flipped');
            } else if (secIndex === activeIndex) {
                section.classList.add('active-page');
            } else {
                section.classList.add('upcoming');
            }
        });

        // Toggle active class on header nav links
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref === hash) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Sync viewport height after DOM updates and layout transitions settle
        setTimeout(syncViewportHeight, 50);

        // Scroll back to top smoothly
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Listen to routing events
    window.addEventListener('hashchange', handleRouting);
    
    // Resize & load events to keep height synchronized
    window.addEventListener('resize', syncViewportHeight);
    window.addEventListener('load', syncViewportHeight);
    
    // Initial routing load
    handleRouting();

    /* ==========================================================================
       RESUME & CV PRINT OPTIMIZATION
       ========================================================================== */
    const resumeBtn = document.getElementById('resume-download');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Opening browser print manager
            // A printing layout media query is defined in CSS for professional output
            window.print();
        });
    }
});
