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
        this.autoScrollInterval = null;
        this.audio = document.getElementById('backgroundMusic');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.progressFill = document.querySelector('.progress-fill');
        this.currentPartSpan = document.getElementById('currentPart');
        this.finalText = null;

        this.init();

          this.audio.addEventListener('loadedmetadata', () => {
            if (this.audio.currentTime < 30) {
                this.audio.currentTime = 30;
            }
        });
    }

    init() {
        this.setupImages();
        this.setupTextParts();
        this.setupEventListeners();
        this.startPresentation();
        this.showSoundPopup();

        setTimeout(() => {
            this.startMusic();
        }, 1000);
    }

     showSoundPopup() {
    const popup = document.getElementById('sound-popup');
    if (popup) {
        popup.classList.add('show');
        setTimeout(() => {
            popup.classList.remove('show');
        }, 1800); // Show for 1.8 seconds
    }
} 

    setupImages() {
        this.slides = Array.from(document.querySelectorAll('.carousel-slide'));

        const imageFiles = [
            '1755880134364.jpg','1755880134380.jpg','1755880134395.jpg','1755880134410.jpg',
            '1755880134425.jpg','1755880134441.jpg','1755880134456.jpg','1755880134470.jpg',
            '1755880134484.jpg','1755880134497.jpg','1755880134513.jpg','1755880134528.jpg',
            '1755880134542.jpg','1755880134557.jpg','1755880134576.jpg','1755880134591.jpg',
            '1755880134607.jpg','1755880134623.jpg','1755880134642.jpg','1755880134658.jpg',
            '1755880134675.jpg','1755880134694.jpg','1755880134714.jpg','1755880134745.jpg',
            '1755880134763.jpg','IMG-20250527-WA0017.jpg','tatenda.jpg'
        ];

        const shuffledImages = this.shuffleArray(imageFiles).slice(0, 10);

        this.slides.forEach((slide, index) => {
            if (index < shuffledImages.length) {
                slide.style.backgroundImage = `url('public/images/${shuffledImages[index]}')`;
            }
        });
    }

    setupTextParts() {
        this.textParts = Array.from(document.querySelectorAll('.text-part:not(.final-display)'));
        this.finalText = document.querySelector('.final-display .final-text');
    }

    setupEventListeners() {
        // Music controls
        this.playPauseBtn.addEventListener('click', () => this.toggleMusic());
        this.playPauseBtn.addEventListener('touchstart', (e) => { e.preventDefault(); this.toggleMusic(); });

        this.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value));

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') { e.preventDefault(); this.toggleMusic(); }
            else if (e.code === 'ArrowRight') { this.nextTextPart(); }
            else if (e.code === 'ArrowLeft') { this.previousTextPart(); }
        });

        this.setupTouchControls();
        this.setupAudioEventListeners();
    }

    startPresentation() {
        this.startImageCarousel();
        this.startTextPresentation();
    }

    startImageCarousel() {
        this.slideInterval = setInterval(() => { this.nextSlide(); }, 4000);
    }

    startTextPresentation() {
        this.textInterval = setInterval(() => { this.nextTextPart(); }, 12000);
    }

    nextSlide() {
        this.slides[this.currentSlide].classList.remove('active');
        this.currentSlide = (this.currentSlide + 1) % this.slides.length;
        this.slides[this.currentSlide].classList.add('active');
    }

    nextTextPart() {
        if (this.currentPart < this.textParts.length) {
            this.textParts[this.currentPart].classList.remove('active');
        }
        this.currentPart++;
        if (this.currentPart >= this.textParts.length) {
            this.showFinalDisplay();
            return;
        }
        this.textParts[this.currentPart].classList.add('active');
        this.updateProgress();
        this.addAnimationClass(this.textParts[this.currentPart]);
    }

    previousTextPart() {
        if (this.currentPart > 0) {
            this.textParts[this.currentPart].classList.remove('active');
            this.currentPart--;
            this.textParts[this.currentPart].classList.add('active');
            this.updateProgress();
        }
    }

    showFinalDisplay() {
        clearInterval(this.slideInterval);
        clearInterval(this.textInterval);

        this.textParts.forEach(part => part.classList.remove('active'));
        const finalDisplay = document.getElementById('final');
        finalDisplay.classList.add('active');

        const randomSlide = this.slides[Math.floor(Math.random() * this.slides.length)];
        randomSlide.classList.add('active');

        this.updateProgress(100);

        // Initialize scroll for final text
        this.initFinalTextScroll();
    }

    initFinalTextScroll() {
        const isMobile = window.matchMedia("(hover: none) and (pointer: coarse)").matches;

        if (!isMobile) {
            let scrollHeight = this.finalText.scrollHeight - this.finalText.clientHeight;
            if (scrollHeight > 0) {
                let duration = 60 * 2000; // 60 seconds scroll
                let start = null;

                const step = (timestamp) => {
                    if (!start) start = timestamp;
                    const progress = timestamp - start;
                    const fraction = Math.min(progress / duration, 1);
                    this.finalText.scrollTop = scrollHeight * fraction;
                    if (fraction < 1) requestAnimationFrame(step);
                };
                requestAnimationFrame(step);
            }
        } else {
            // Mobile: allow manual scrolling
            this.finalText.style.overflowY = 'auto';
        }
    }

    addAnimationClass(element) {
        element.style.animation = 'none';
        element.offsetHeight;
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
        this.audio.volume = this.volumeSlider.value / 100;
        this.attemptAutoplay();
           if (this.audio.currentTime < 30) {
            this.audio.currentTime = 30; // Start from 30 seconds
        }
        this.audio.play();
        this.isPlaying = true;
        this.updateMusicButton();
        
    }

    async attemptAutoplay() {
        try { await this.audio.play(); this.isPlaying = true; this.updateMusicButton(); }
        catch { this.setupInteractionAutoplay(); this.showAutoplayPrompt(); }
    }

    setupInteractionAutoplay() {
        const startMusicOnInteraction = async () => {
            try { if (this.audio.readyState >= 2) { await this.audio.play(); this.isPlaying = true; this.updateMusicButton(); removeListeners(); } }
            catch { }
        };
        const removeListeners = () => {
            document.removeEventListener('click', startMusicOnInteraction);
            document.removeEventListener('touchstart', startMusicOnInteraction);
            document.removeEventListener('keydown', startMusicOnInteraction);
            document.removeEventListener('mousedown', startMusicOnInteraction);
        };
        document.addEventListener('click', startMusicOnInteraction, { once: true });
        document.addEventListener('touchstart', startMusicOnInteraction, { once: true });
        document.addEventListener('keydown', startMusicOnInteraction, { once: true });
        document.addEventListener('mousedown', startMusicOnInteraction, { once: true });
    }

    showAutoplayPrompt() {
        const prompt = document.createElement('div');
        prompt.id = 'autoplayPrompt';
        prompt.className = 'autoplay-prompt';
        prompt.innerHTML = `
            <div class="prompt-content">
                <h3>🎵 Start Music</h3>
                <p>Click the play button to start background music</p>
                <button class="prompt-btn" onclick="this.parentElement.parentElement.remove()">Got it!</button>
            </div>
        `;
        document.body.appendChild(prompt);
        setTimeout(() => { if (prompt.parentElement) prompt.remove(); }, 5000);
    }

    setupAudioEventListeners() {
        this.audio.addEventListener('loadeddata', () => { console.log('Audio loaded successfully'); });
        this.audio.addEventListener('error', (e) => { console.error('Audio error:', e); });
        this.audio.addEventListener('ended', () => { if (this.audio.loop) this.audio.play().catch(console.error); });
    }

    toggleMusic() {
        if (this.isPlaying) { this.audio.pause(); this.isPlaying = false; }
        else { this.startMusicManually(); }
        this.updateMusicButton();
    }

    startMusicManually() {
        this.audio.play().then(() => { this.isPlaying = true; this.updateMusicButton(); }).catch(console.error);
    }

    setVolume(value) { this.audio.volume = value / 100; }
    updateMusicButton() { this.playPauseBtn.classList.toggle('playing', this.isPlaying); }
    shuffleArray(array) { const shuffled = [...array]; for (let i = shuffled.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; } return shuffled; }

    setupTouchControls() {
        let touchStartY = 0, touchEndY = 0;

        document.addEventListener('touchstart', e => {
            if (e.touches.length === 1) touchStartY = e.touches[0].clientY;
        });

        document.addEventListener('touchmove', e => {
            if (e.touches.length === 1) {
                touchEndY = e.touches[0].clientY;
                const delta = touchStartY - touchEndY;
                if (this.finalText && this.finalText.style.overflowY === 'auto') {
                    this.finalText.scrollTop += delta;
                    touchStartY = touchEndY;
                }
            }
        });
    }
}

// Initialize presentation
document.addEventListener('DOMContentLoaded', () => {
    new BeautifulPresentation();
});
