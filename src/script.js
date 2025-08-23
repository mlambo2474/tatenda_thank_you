// Image carousel and text presentation system
class BeautifulPresentation {
    constructor() {
        this.currentSlide = 0;
        this.currentPart = 0;
        this.slides = [];
        this.textParts = [];
        this.isPlaying = false;
        this.slideInterval = null;
        this.textInterval = null;
        this.audio = document.getElementById('backgroundMusic');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.progressFill = document.querySelector('.progress-fill');
        this.currentPartSpan = document.getElementById('currentPart');
        
        this.init();
    }

    init() {
        this.setupImages();
        this.setupTextParts();
        this.setupEventListeners();
        this.startPresentation();
        
        // Enhanced music initialization with delay for better autoplay success
        setTimeout(() => {
            this.startMusic();
        }, 1000);


    }

    setupImages() {
        // Get all carousel slides
        this.slides = Array.from(document.querySelectorAll('.carousel-slide'));
        
        // Select 10 random images from the images folder
        const imageFiles = [
            '1755880134364.jpg',
            '1755880134380.jpg',
            '1755880134395.jpg',
            '1755880134410.jpg',
            '1755880134425.jpg',
            '1755880134441.jpg',
            '1755880134456.jpg',
            '1755880134470.jpg',
            '1755880134484.jpg',
            '1755880134497.jpg',
            '1755880134513.jpg',
            '1755880134528.jpg',
            '1755880134542.jpg',
            '1755880134557.jpg',
            '1755880134576.jpg',
            '1755880134591.jpg',
            '1755880134607.jpg',
            '1755880134623.jpg',
            '1755880134642.jpg',
            '1755880134658.jpg',
            '1755880134675.jpg',
            '1755880134694.jpg',
            '1755880134714.jpg',
            '1755880134745.jpg',
            '1755880134763.jpg',
            'IMG-20250527-WA0017.jpg',
            'tatenda.jpg'
        ];

        // Shuffle and select 10 random images
        const shuffledImages = this.shuffleArray(imageFiles).slice(0, 10);
        
        // Apply images to slides
        this.slides.forEach((slide, index) => {
            if (index < shuffledImages.length) {
                slide.style.backgroundImage = `url('public/images/${shuffledImages[index]}')`;
            }
        });
    }

    setupTextParts() {
        // Get all text parts
        this.textParts = Array.from(document.querySelectorAll('.text-part:not(.final-display)'));
    }

    setupEventListeners() {
        // Music controls
        this.playPauseBtn.addEventListener('click', () => this.toggleMusic());
        this.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value));
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.toggleMusic();
            } else if (e.code === 'ArrowRight') {
                this.nextTextPart();
            } else if (e.code === 'ArrowLeft') {
                this.previousTextPart();
            }
        });

        // Touch and hold to pause functionality for mobile
        this.setupTouchControls();
        
        // Audio event listeners for better autoplay handling
        this.setupAudioEventListeners();
    }

    startPresentation() {
        // Start the image carousel
        this.startImageCarousel();
        
        // Start the text presentation
        this.startTextPresentation();
    }

    startImageCarousel() {
        this.slideInterval = setInterval(() => {
            this.nextSlide();
        }, 4000); // Change image every 4 seconds
    }

    startTextPresentation() {
        this.textInterval = setInterval(() => {
            this.nextTextPart();
        }, 12000); // Show each text part for 8 seconds
    }

    nextSlide() {
        // Remove active class from current slide
        this.slides[this.currentSlide].classList.remove('active');
        
        // Move to next slide
        this.currentSlide = (this.currentSlide + 1) % this.slides.length;
        
        // Add active class to new slide
        this.slides[this.currentSlide].classList.add('active');
    }

    nextTextPart() {
        // Hide current text part
        if (this.currentPart < this.textParts.length) {
            this.textParts[this.currentPart].classList.remove('active');
        }
        
        // Move to next part
        this.currentPart++;
        
        // Check if we've shown all parts
        if (this.currentPart >= this.textParts.length) {
            this.showFinalDisplay();
            return;
        }
        
        // Show new text part
        this.textParts[this.currentPart].classList.add('active');
        
        // Update progress
        this.updateProgress();
        
        // Add animation class
        this.addAnimationClass(this.textParts[this.currentPart]);
    }

    previousTextPart() {
        if (this.currentPart > 0) {
            // Hide current text part
            this.textParts[this.currentPart].classList.remove('active');
            
            // Move to previous part
            this.currentPart--;
            
            // Show previous text part
            this.textParts[this.currentPart].classList.add('active');
            
            // Update progress
            this.updateProgress();
        }
    }

    showFinalDisplay() {
        // Stop the intervals
        clearInterval(this.slideInterval);
        clearInterval(this.textInterval);
        
        // Hide all text parts
        this.textParts.forEach(part => part.classList.remove('active'));
        
        // Show final display
        const finalDisplay = document.getElementById('final');
        finalDisplay.classList.add('active');
        
        // Select one random image for the final display
        const randomSlide = this.slides[Math.floor(Math.random() * this.slides.length)];
        randomSlide.classList.add('active');
        
        // Update progress to show completion
        this.updateProgress(100);
        
        // Add special animation to final display
        finalDisplay.style.animation = 'fadeInUp 2s ease-out';
    }

    addAnimationClass(element) {
        // Remove any existing animation classes
        element.style.animation = 'none';
        
        // Trigger reflow
        element.offsetHeight;
        
        // Add animation based on direction
        const animations = ['slideInLeft', 'slideInRight', 'fadeInUp'];
        const randomAnimation = animations[Math.floor(Math.random() * animations.length)];
        element.style.animation = `${randomAnimation} 1.5s ease-out`;
    }

    updateProgress(percentage = null) {
        if (percentage === null) {
            percentage = ((this.currentPart + 1) / this.textParts.length) * 100;
        }
        
        this.progressFill.style.width = `${percentage}%`;
        this.currentPartSpan.textContent = this.currentPart + 1;
    }

    startMusic() {
        // Set initial volume
        this.audio.volume = this.volumeSlider.value / 100;
        
        // Enhanced autoplay with multiple strategies
        this.attemptAutoplay();
    }

    async attemptAutoplay() {
        try {
            // Strategy 1: Try direct autoplay
            await this.audio.play();
            this.isPlaying = true;
            this.updateMusicButton();
            console.log('Music autoplay successful!');
        } catch (error) {
            console.log('Direct autoplay failed, trying alternative methods...');
            
            // Strategy 2: Try autoplay after user interaction
            this.setupInteractionAutoplay();
            
            // Strategy 3: Show autoplay prompt
            this.showAutoplayPrompt();
        }
    }

    setupInteractionAutoplay() {
        // Try to start music on first user interaction
        const startMusicOnInteraction = async () => {
            try {
                // Ensure audio is ready
                if (this.audio.readyState >= 2) {
                    await this.audio.play();
                    this.isPlaying = true;
                    this.updateMusicButton();
                    console.log('Music started on user interaction!');
                    
                    // Remove event listeners after successful start
                    document.removeEventListener('click', startMusicOnInteraction);
                    document.removeEventListener('touchstart', startMusicOnInteraction);
                    document.removeEventListener('keydown', startMusicOnInteraction);
                    document.removeEventListener('mousedown', startMusicOnInteraction);
                }
            } catch (error) {
                console.log('Interaction autoplay failed:', error);
            }
        };

        // Listen for various user interactions
        document.addEventListener('click', startMusicOnInteraction, { once: true });
        document.addEventListener('touchstart', startMusicOnInteraction, { once: true });
        document.addEventListener('keydown', startMusicOnInteraction, { once: true });
        document.addEventListener('mousedown', startMusicOnInteraction, { once: true });
    }

    showAutoplayPrompt() {
        // Create autoplay prompt
        const prompt = document.createElement('div');
        prompt.id = 'autoplayPrompt';
        prompt.className = 'autoplay-prompt';
        prompt.innerHTML = `
            <div class="prompt-content">
                <h3>🎵 Start Music</h3>
                <p>Click the play button to start background music</p>
                <button class="prompt-btn" onclick="this.parentElement.parentElement.remove()">
                    Got it!
                </button>
            </div>
        `;
        
        document.body.appendChild(prompt);
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            if (prompt.parentElement) {
                prompt.remove();
            }
        }, 5000);
    }

    setupAudioEventListeners() {
        // Handle audio loading
        this.audio.addEventListener('loadeddata', () => {
            console.log('Audio loaded successfully');
            this.checkAudioAccessibility();
        });

        // Handle audio errors
        this.audio.addEventListener('error', (e) => {
            console.error('Audio error:', e);
            this.showAudioError();
        });

        // Handle audio canplay event
        this.audio.addEventListener('canplay', () => {
            console.log('Audio can start playing');
        });

        // Handle audio ended event
        this.audio.addEventListener('ended', () => {
            // Restart music when it ends (for non-looping audio)
            if (this.audio.loop) {
                this.audio.play().catch(console.error);
            }
        });

        // Handle audio load start
        this.audio.addEventListener('loadstart', () => {
            console.log('Audio loading started');
        });

        // Handle audio progress
        this.audio.addEventListener('progress', () => {
            console.log('Audio loading progress');
        });
    }

    checkAudioAccessibility() {
        // Check if audio file is accessible
        if (this.audio.readyState >= 2) {
            console.log('Audio is ready to play');
        } else {
            console.log('Audio is still loading...');
        }
    }

    showAudioError() {
        const errorMsg = document.createElement('div');
        errorMsg.className = 'audio-error';
        errorMsg.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <h3 style="color: #ff6b9d; margin-bottom: 15px;">🎵 Audio Issue</h3>
                <p style="margin-bottom: 20px;">The audio file couldn't be loaded. Please check:</p>
                <ul style="text-align: left; margin-bottom: 20px;">
                    <li>File exists: public/videoplayback.m4a</li>
                    <li>File is not corrupted</li>
                    <li>Browser supports M4A format</li>
                </ul>
                <button onclick="this.parentElement.parentElement.remove()" style="
                    background: #ff6b9d; 
                    color: white; 
                    border: none; 
                    padding: 10px 20px; 
                    border-radius: 10px; 
                    cursor: pointer;
                ">Close</button>
            </div>
        `;
        errorMsg.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.95);
            color: white;
            border-radius: 15px;
            z-index: 3000;
            max-width: 400px;
            width: 90%;
            border: 2px solid #ff6b9d;
        `;
        
        document.body.appendChild(errorMsg);
    }



    toggleMusic() {
        if (this.isPlaying) {
            this.audio.pause();
            this.isPlaying = false;
        } else {
            this.startMusicManually();
        }
        this.updateMusicButton();
    }

    startMusicManually() {
        this.audio.play().then(() => {
            this.isPlaying = true;
            this.updateMusicButton();
            console.log('Music started manually!');
        }).catch(error => {
            console.error('Failed to start music manually:', error);
            // Show error message to user
            this.showMusicError();
        });
    }

    showMusicError() {
        const errorMsg = document.createElement('div');
        errorMsg.className = 'music-error';
        errorMsg.innerHTML = '❌ Music failed to start. Please try again.';
        errorMsg.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(255, 0, 0, 0.9);
            color: white;
            padding: 10px 20px;
            border-radius: 10px;
            z-index: 3000;
            font-size: 14px;
        `;
        
        document.body.appendChild(errorMsg);
        
        setTimeout(() => {
            if (errorMsg.parentElement) {
                errorMsg.remove();
            }
        }, 3000);
    }

    setVolume(value) {
        this.audio.volume = value / 100;
    }

    updateMusicButton() {
        if (this.isPlaying) {
            this.playPauseBtn.classList.add('playing');
        } else {
            this.playPauseBtn.classList.remove('playing');
        }
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    setupTouchControls() {
        let touchTimer = null;
        let isPaused = false;
        let originalIntervals = {};

        // Touch start - start timer for hold detection
        document.addEventListener('touchstart', (e) => {
            // Prevent default to avoid text selection
            e.preventDefault();
            
            touchTimer = setTimeout(() => {
                this.pausePresentation();
                isPaused = true;
                
                // Show pause indicator
                this.showPauseIndicator();
            }, 500); // 500ms hold to pause
        }, { passive: false });

        // Touch end - resume if was paused
        document.addEventListener('touchend', (e) => {
            if (touchTimer) {
                clearTimeout(touchTimer);
                touchTimer = null;
            }
            
            if (isPaused) {
                this.resumePresentation();
                isPaused = false;
                
                // Hide pause indicator
                this.hidePauseIndicator();
            }
        });

        // Touch move - cancel pause if finger moves
        document.addEventListener('touchmove', (e) => {
            if (touchTimer) {
                clearTimeout(touchTimer);
                touchTimer = null;
            }
        });
    }

    pausePresentation() {
        // Store current intervals
        this.originalIntervals = {
            slideInterval: this.slideInterval,
            textInterval: this.textInterval
        };
        
        // Clear intervals to pause
        if (this.slideInterval) {
            clearInterval(this.slideInterval);
            this.slideInterval = null;
        }
        if (this.textInterval) {
            clearInterval(this.textInterval);
            this.textInterval = null;
        }
        
        // Add paused class to container for visual feedback
        document.querySelector('.container').classList.add('paused');
    }

    resumePresentation() {
        // Restart intervals
        if (this.originalIntervals.slideInterval) {
            this.startImageCarousel();
        }
        if (this.originalIntervals.textInterval) {
            this.startTextPresentation();
        }
        
        // Remove paused class
        document.querySelector('.container').classList.remove('paused');
    }

    showPauseIndicator() {
        // Create or show pause indicator
        let pauseIndicator = document.getElementById('pauseIndicator');
        if (!pauseIndicator) {
            pauseIndicator = document.createElement('div');
            pauseIndicator.id = 'pauseIndicator';
            pauseIndicator.className = 'pause-indicator';
            pauseIndicator.innerHTML = '⏸️ Paused - Release to Resume';
            document.body.appendChild(pauseIndicator);
        }
        pauseIndicator.style.display = 'block';
    }

    hidePauseIndicator() {
        // Hide pause indicator
        const pauseIndicator = document.getElementById('pauseIndicator');
        if (pauseIndicator) {
            pauseIndicator.style.display = 'none';
        }
    }
}

// Utility functions
function addFadeEffect(element, duration = 1000) {
    element.style.transition = `opacity ${duration}ms ease-in-out`;
    element.style.opacity = '0';
    
    setTimeout(() => {
        element.style.opacity = '1';
    }, 100);
}

function addSlideEffect(element, direction = 'left', duration = 1000) {
    const startPosition = direction === 'left' ? '-100px' : '100px';
    const endPosition = '0px';
    
    element.style.transition = `transform ${duration}ms ease-in-out`;
    element.style.transform = `translateX(${startPosition})`;
    
    setTimeout(() => {
        element.style.transform = `translateX(${endPosition})`;
    }, 100);
}

// Initialize the presentation when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        container.style.transition = 'all 1s ease-out';
        container.style.opacity = '1';
        container.style.transform = 'scale(1)';
        
        // Start the presentation after loading animation
        setTimeout(() => {
            new BeautifulPresentation();
        }, 1000);
    }, 500);
});

// Add some interactive effects
document.addEventListener('mousemove', (e) => {
    const overlay = document.querySelector('.overlay');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    // Subtle parallax effect on overlay
    overlay.style.background = `linear-gradient(
        ${135 + x * 30}deg,
        rgba(0, 0, 0, ${0.7 + y * 0.1}) 0%,
        rgba(0, 0, 0, ${0.5 + x * 0.1}) 50%,
        rgba(0, 0, 0, ${0.8 - y * 0.1}) 100%
    )`;
});

// Add click effect on text parts
document.addEventListener('click', (e) => {
    if (e.target.closest('.text-part')) {
        const textPart = e.target.closest('.text-part');
        textPart.style.transform = 'scale(1.02)';
        
        setTimeout(() => {
            textPart.style.transform = 'scale(1)';
        }, 200);
    }
});

// Add smooth scrolling for final display
document.addEventListener('wheel', (e) => {
    const finalDisplay = document.querySelector('.final-display');
    if (finalDisplay && finalDisplay.classList.contains('active')) {
        e.preventDefault();
        finalDisplay.scrollTop += e.deltaY * 0.5;
    }
}, { passive: false });
