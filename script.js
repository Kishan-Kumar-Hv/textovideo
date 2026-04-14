document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Live Videos Generated Counter
    const counterElement = document.getElementById('live-counter');
    let currentNumber = 243901; 

    function updateCounter() {
        const increment = Math.floor(Math.random() * 3) + 1;
        currentNumber += increment;
        
        counterElement.textContent = currentNumber.toLocaleString('en-US');
        
        counterElement.style.textShadow = '0 0 10px rgba(139, 92, 246, 0.8)';
        setTimeout(() => {
            counterElement.style.textShadow = 'none';
        }, 300);

        const nextUpdate = Math.floor(Math.random() * 2000) + 800;
        setTimeout(updateCounter, nextUpdate);
    }
    setTimeout(updateCounter, 1000);

    // 2. Intersection Observer for Smooth Scrolling Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-up');
    revealElements.forEach(el => observer.observe(el));

    // 3. Navbar scroll blur effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 10, 0.8)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(5, 5, 10, 0.5)';
            navbar.style.boxShadow = 'none';
        }
    });

    // 4. Simulate Video Generation
    const generateBtn = document.querySelector('.btn-generate');
    const progressBar = document.querySelector('.progress-fill');
    const videoPlaceholder = document.querySelector('.video-placeholder');
    const typingText = document.querySelector('.typing-text');
    let isGenerating = false;

    // Array of sample prompts
    const prompts = [
        "A cinematic shot of a futuristic neon city at night, rain pouring, 8k...",
        "A hyperrealistic tiger walking through dense amazon rainforest, 4k...",
        "Macro shot of coffee brewing, steam rising, highly detailed...",
        "Drone shot over a snowy mountain peak at golden hour, epic scale..."
    ];
    let promptIndex = 0;

    // Simulate typing effect
    function typePrompt(text) {
        typingText.textContent = '';
        typingText.style.borderRight = '2px solid var(--primary)';
        let i = 0;
        const interval = setInterval(() => {
            typingText.textContent += text.charAt(i);
            i++;
            if(i === text.length) {
                clearInterval(interval);
                setTimeout(() => {
                    typingText.style.borderRight = 'none';
                }, 1000);
            }
        }, 50);
    }

    generateBtn.addEventListener('click', () => {
        if (isGenerating) return;
        isGenerating = true;

        generateBtn.textContent = 'Generating...';
        generateBtn.style.opacity = '0.7';
        
        // Reset progress
        progressBar.style.transition = 'none';
        progressBar.style.width = '0%';
        
        setTimeout(() => {
            progressBar.style.transition = 'width 3s ease-in-out';
            progressBar.style.width = '100%';
        }, 50);

        // Change the background simulated video
        videoPlaceholder.style.filter = 'brightness(2) blur(10px) hue-rotate(90deg)';
        
        setTimeout(() => {
            isGenerating = false;
            generateBtn.textContent = 'Generate Video';
            generateBtn.style.opacity = '1';
            
            // Revert filter and change prompt for next time
            videoPlaceholder.style.filter = 'brightness(1) blur(0) hue-rotate(180deg)';
            
            promptIndex = (promptIndex + 1) % prompts.length;
            typePrompt(prompts[promptIndex]);
            
            setTimeout(() => {
                progressBar.style.transition = 'width 1s';
                progressBar.style.width = '0%';
            }, 1000);

        }, 3000);
    });
});
