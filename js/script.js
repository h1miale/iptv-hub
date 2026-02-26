// JavaScript for Multi-Instance Slideshow

class Slideshow {
    constructor(elementId) {
        this.container = document.getElementById(elementId);
        if (!this.container) return; // Guard clause if element doesn't exist

        this.slides = this.container.querySelectorAll('.slide');
        this.indicatorsContainer = this.container.querySelector('.slide-indicators');
        this.prevBtn = this.container.querySelector('.prev-btn');
        this.nextBtn = this.container.querySelector('.next-btn');
        this.currentSlide = 0;
        this.slideInterval = null;
        this.intervalTime = 3000; // 3 Seconds Auto-play

        this.init();
    }

    init() {
        // Create Indicators
        this.slides.forEach((_, index) => {
            const indicator = document.createElement('span');
            indicator.classList.add('indicator');
            if (index === 0) indicator.classList.add('active');
            indicator.addEventListener('click', () => {
                this.goToSlide(index);
                this.resetInterval();
            });
            this.indicatorsContainer.appendChild(indicator);
        });

        this.indicators = this.indicatorsContainer.querySelectorAll('.indicator');

        // Event Listeners
        this.nextBtn.addEventListener('click', () => {
            this.nextSlide();
            this.resetInterval();
        });

        this.prevBtn.addEventListener('click', () => {
            this.prevSlide();
            this.resetInterval();
        });

        // Start Auto-play
        this.startInterval();
    }

    goToSlide(n) {
        this.slides[this.currentSlide].classList.remove('active');
        this.indicators[this.currentSlide].classList.remove('active');

        this.currentSlide = (n + this.slides.length) % this.slides.length;

        this.slides[this.currentSlide].classList.add('active');
        this.indicators[this.currentSlide].classList.add('active');
    }

    nextSlide() {
        this.goToSlide(this.currentSlide + 1);
    }

    prevSlide() {
        this.goToSlide(this.currentSlide - 1);
    }

    startInterval() {
        this.slideInterval = setInterval(() => {
            this.nextSlide();
        }, this.intervalTime);
    }

    resetInterval() {
        clearInterval(this.slideInterval);
        this.startInterval();
    }
}

// Initialize Slideshows on Page Load
document.addEventListener('DOMContentLoaded', () => {
    const moviesSlider = new Slideshow('movies-slider');
    const tvShowsSlider = new Slideshow('tv-shows-slider');

    // Inject WhatsApp Button
    injectWhatsAppButton();
});

function injectWhatsAppButton() {
    const whatsappBtn = document.createElement('a');
    whatsappBtn.href = "https://wa.me/yournumber"; // Replace with actual number
    whatsappBtn.className = "whatsapp-float";
    whatsappBtn.target = "_blank";
    whatsappBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';
    document.body.appendChild(whatsappBtn);
}
