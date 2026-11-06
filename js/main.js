document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('show')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('show');
            const icon = mobileMenuBtn?.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Theme Toggle
    const themeToggle = document.querySelector('.theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Check local storage or system preference
    const currentTheme = localStorage.getItem('theme') || 
                         (prefersDarkScheme.matches ? 'dark' : 'light');
    
    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            let newTheme = theme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        if (!themeToggle) return;
        const icon = themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    };

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    
    revealElements.forEach(el => revealObserver.observe(el));

    // Typewriter Effect for Hero Subtitle
    const roles = ["Backend Developer", "DSA Enthusiast", "Linux Lover", "BCA Graduate"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    const typewriterElement = document.querySelector('.typewriter-text');
    
    function type() {
        if (!typewriterElement) return;
        
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster when deleting
        } else {
            typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150; // Normal typing speed
        }
        
        // Pause at the end of a word
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause before deleting
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before typing next word
        }
        
        setTimeout(type, typingSpeed);
    }
    
    // Start typewriter
    if (typewriterElement) {
        setTimeout(type, 1000);
    }

    // Terminal Animation
    const terminalBody = document.querySelector('.terminal-body');
    if (terminalBody) {
        const commands = [
            { cmd: "whoami", out: "Keshav Sharma" },
            { cmd: "cat education.txt", out: "BCA from IMS Noida (2022-2025)" },
            { cmd: "ls -l skills/", out: "drwxr-xr-x C++\ndrwxr-xr-x Python\ndrwxr-xr-x Django\ndrwxr-xr-x DSA" },
            { cmd: "echo $GOAL", out: "\"Software Engineering in a Product-Based Company\"" },
            { cmd: "./status --current", out: "[ACTIVE] Looking for opportunities!" }
        ];

        let cmdIndex = 0;
        let charIdx = 0;
        let isTypingCmd = true;

        terminalBody.innerHTML = ''; // Clear initial content

        function drawPrompt() {
            return `<span class="term-prompt">keshav@linux</span>:<span class="term-path">~/portfolio</span>$ `;
        }

        function typeTerminal() {
            if (cmdIndex >= commands.length) return; // Done

            const current = commands[cmdIndex];
            
            if (isTypingCmd) {
                // If starting a new line
                if (charIdx === 0) {
                    terminalBody.innerHTML += `<div>${drawPrompt()}<span class="term-command" id="cmd-${cmdIndex}"></span></div>`;
                }
                
                const cmdElement = document.getElementById(`cmd-${cmdIndex}`);
                if (cmdElement) {
                    cmdElement.textContent = current.cmd.substring(0, charIdx + 1);
                }
                
                charIdx++;
                
                if (charIdx === current.cmd.length) {
                    isTypingCmd = false;
                    setTimeout(typeTerminal, 500); // Pause before showing output
                } else {
                    setTimeout(typeTerminal, Math.random() * 50 + 50); // Random typing speed
                }
            } else {
                // Show output
                const outLines = current.out.split('\n');
                outLines.forEach(line => {
                    terminalBody.innerHTML += `<div style="color: #a6accd">${line}</div>`;
                });
                
                cmdIndex++;
                charIdx = 0;
                isTypingCmd = true;
                
                setTimeout(typeTerminal, 1000); // Pause before next command
            }
            
            // Auto scroll to bottom
            terminalBody.scrollTop = terminalBody.scrollHeight;
        }

        // Start terminal animation after a short delay
        setTimeout(typeTerminal, 1500);
    }

    // Active Nav Highlight on Scroll
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
});
