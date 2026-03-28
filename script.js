// ========================
// GLOBAL VARIABLES
// ========================
let currentPage = 0;
const totalPages = 15;
let musicPlaying = false;
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');

// Set audio volume to lower level
backgroundMusic.volume = 0.2;

// ========================
// PAGE NAVIGATION
// ========================
function navigateToPage(pageNum) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show new page
    currentPage = pageNum;
    const targetPage = document.getElementById(`page${pageNum}`);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // Update page indicator
        document.getElementById('currentPage').textContent = `Page ${pageNum}`;

        // Run page-specific functions
        runPageSpecificFunctions(pageNum);

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// ========================
// PAGE-SPECIFIC FUNCTIONS
// ========================
function runPageSpecificFunctions(pageNum) {
    switch(pageNum) {
        case 0:
            createBackgroundStars();
            break;
        case 1:
            typeText();
            break;
        case 3:
            // Memory cards hover effect already handled by CSS
            break;
        case 6:
            // Timeline already animated by CSS
            break;
        case 13:
            startCountdown();
            break;
        case 14:
            // Proposal page
            break;
    }
}

// ========================
// MUSIC TOGGLE
// ========================
musicToggle.addEventListener('click', function() {
    if (musicPlaying) {
        backgroundMusic.pause();
        musicToggle.style.opacity = '0.6';
        musicPlaying = false;
    } else {
        backgroundMusic.play().catch(err => {
            console.log('Audio playback failed:', err);
        });
        musicToggle.style.opacity = '1';
        musicPlaying = true;
    }
});

// Auto-play music on first interaction
document.addEventListener('click', function autoPlayMusic() {
    if (!musicPlaying) {
        backgroundMusic.play().catch(err => {
            console.log('Autoplay blocked by browser');
        });
        musicPlaying = true;
        musicToggle.style.opacity = '1';
    }
    document.removeEventListener('click', autoPlayMusic);
});

// ========================
// FLOATING HEARTS ANIMATION
// ========================
function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.className = 'heart';
        
        const randomLeft = Math.random() * window.innerWidth;
        const randomDelay = Math.random() * 0.5;
        const randomDuration = 5 + Math.random() * 3;
        
        heart.style.left = randomLeft + 'px';
        heart.style.bottom = '-50px';
        heart.style.animation = `float-heart ${randomDuration}s ease-in infinite`;
        heart.style.animationDelay = randomDelay + 's';
        
        container.appendChild(heart);
        
        // Remove heart after animation completes
        setTimeout(() => {
            heart.remove();
        }, (randomDuration + randomDelay) * 1000);
    }, 300);
}

// Start floating hearts
createFloatingHearts();

// ========================
// TYPING ANIMATION
// ========================
function typeText() {
    const typingContent = document.getElementById('typingContent');
    const fullText = `I still remember the moment I first saw you. 
Time seemed to stop, and suddenly nothing else mattered. 
You had this aura that drew me in – your smile, your energy, your presence.

I remember thinking, "Wow, is this really happening?" 
And then you spoke, and I was completely gone. 
Your voice, your laugh, the way you looked at me – 
everything felt like a beautiful dream I didn't want to wake up from.

That day changed my life forever. 
Every moment since has been better because you're in it.
You're my greatest adventure, my favorite person, my everything.`;
    
    typingContent.innerHTML = '';
    let index = 0;
    
    function type() {
        if (index < fullText.length) {
            typingContent.innerHTML += fullText.charAt(index);
            index++;
            setTimeout(type, 20);
        }
    }
    
    type();
}

// ========================
// STAR BACKGROUND ANIMATION
// ========================
function createBackgroundStars() {
    const starAnimation = document.querySelector('.star-animation');
    starAnimation.innerHTML = '';
    
    for (let i = 0; i < 30; i++) {
        const star = document.createElement('div');
        star.innerHTML = '✨';
        star.style.position = 'absolute';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.opacity = Math.random() * 0.5 + 0.3;
        star.style.fontSize = '1.5rem';
        star.style.animation = `twinkle ${2 + Math.random() * 2}s ease-in-out infinite`;
        star.style.animationDelay = Math.random() * 2 + 's';
        
        starAnimation.appendChild(star);
    }
}

// Add twinkle animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 1; }
    }
`;
document.head.appendChild(style);

// ========================
// COUNTDOWN TIMER
// ========================
function startCountdown() {
    // Set target date to 2 minutes from now
    const targetDate = new Date().getTime() + (2 * 60 * 1000);
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        if (distance < 0) {
            document.getElementById('days').textContent = '0';
            document.getElementById('hours').textContent = '0';
            document.getElementById('minutes').textContent = '0';
            document.getElementById('seconds').textContent = '0';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ========================
// PROPOSAL PAGE - NO BUTTON EFFECT
// ========================
function moveButton(event) {
    const noBtn = document.getElementById('noBtn');
    
    const randomX = (Math.random() - 0.5) * 300;
    const randomY = (Math.random() - 0.5) * 300;
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

function handleNo() {
    // The button runs away, so handleNo won't normally be called
    // But if it is, we can add a message
}

// ========================
// PROPOSAL PAGE - YES BUTTON
// ========================
function handleYes() {
    // Show celebration message
    const celebrationOverlay = document.getElementById('celebrationOverlay');
    const celebrationMsg = document.createElement('div');
    celebrationMsg.className = 'celebration-message';
    celebrationMsg.innerHTML = `
        <h1>YES!!! ❤️</h1>
        <p>I'm the happiest person alive right now!</p>
        <p>You've made me the luckiest person in the world.</p>
        <p style="font-size: 2rem; margin-top: 20px;">I LOVE YOU!</p>
    `;
    
    celebrationOverlay.innerHTML = '';
    celebrationOverlay.appendChild(celebrationMsg);
    celebrationOverlay.classList.add('active');
    
    // Start confetti
    startConfetti();
    
    // Play celebration sound (using a beep)
    playSound();
}

// ========================
// SURPRISE TRIGGER
// ========================
function triggerSurprise() {
    const surpriseMessage = document.getElementById('surpriseMessage');
    surpriseMessage.classList.remove('hidden');
    
    // Create some confetti for fun
    createSmallConfetti();
}

// ========================
// CONFETTI ANIMATION
// ========================
function startConfetti() {
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confetti = [];
    const confettiCount = 100;
    
    class Confetti {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = -10;
            this.width = Math.random() * 10 + 5;
            this.height = Math.random() * 10 + 5;
            this.velocityX = (Math.random() - 0.5) * 8;
            this.velocityY = Math.random() * 5 + 5;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationVelocity = (Math.random() - 0.5) * 0.2;
            this.color = ['#FF69B4', '#FF1493', '#FFB6D9', '#FF69B4', '#FFE5E5', '#FF1493'][
                Math.floor(Math.random() * 6)
            ];
        }
        
        update() {
            this.x += this.velocityX;
            this.y += this.velocityY;
            this.rotation += this.rotationVelocity;
            this.velocityY += 0.1; // gravity
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
            ctx.restore();
        }
    }
    
    // Create confetti pieces
    for (let i = 0; i < confettiCount; i++) {
        confetti.push(new Confetti());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = confetti.length - 1; i >= 0; i--) {
            confetti[i].update();
            confetti[i].draw();
            
            if (confetti[i].y > canvas.height) {
                confetti.splice(i, 1);
            }
        }
        
        if (confetti.length > 0) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    
    animate();
}

// Small confetti for surprise
function createSmallConfetti() {
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confetti = [];
    
    for (let i = 0; i < 30; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height * 0.5,
            width: Math.random() * 8 + 4,
            height: Math.random() * 8 + 4,
            velocityX: (Math.random() - 0.5) * 6,
            velocityY: Math.random() * 4 + 2,
            rotation: Math.random() * Math.PI * 2,
            rotationVelocity: (Math.random() - 0.5) * 0.1,
            color: ['#FF69B4', '#FF1493', '#FFB6D9'][Math.floor(Math.random() * 3)]
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = confetti.length - 1; i >= 0; i--) {
            const c = confetti[i];
            c.x += c.velocityX;
            c.y += c.velocityY;
            c.rotation += c.rotationVelocity;
            c.velocityY += 0.1;
            
            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.rotate(c.rotation);
            ctx.fillStyle = c.color;
            ctx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height);
            ctx.restore();
            
            if (c.y > canvas.height) {
                confetti.splice(i, 1);
            }
        }
        
        if (confetti.length > 0) {
            requestAnimationFrame(animate);
        }
    }
    
    animate();
}

// ========================
// SOUND EFFECTS
// ========================
function playSound() {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

// ========================
// WINDOW RESIZE HANDLING
// ========================
window.addEventListener('resize', function() {
    const canvas = document.getElementById('confetti');
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});

// ========================
// KEYBOARD NAVIGATION
// ========================
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowRight') {
        if (currentPage < totalPages - 1) {
            navigateToPage(currentPage + 1);
        }
    } else if (event.key === 'ArrowLeft') {
        if (currentPage > 0) {
            navigateToPage(currentPage - 1);
        }
    }
});

// ========================
// INITIALIZATION
// ========================
document.addEventListener('DOMContentLoaded', function() {
    // Start on page 0
    navigateToPage(0);
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Message animations for chat
    const messages = document.querySelectorAll('.message');
    messages.forEach((msg, index) => {
        msg.style.animationDelay = (index * 0.2) + 's';
    });
});

// ========================
// LAZY LOAD CHAT MESSAGES
// ========================
function animateMessages() {
    const messages = document.querySelectorAll('.message');
    messages.forEach((msg, index) => {
        msg.style.opacity = '0';
        msg.style.animation = 'slideIn 0.5s ease forwards';
        msg.style.animationDelay = (index * 0.2) + 's';
    });
}

// ========================
// UTILITY FUNCTIONS
// ========================
function getRandomColor() {
    const colors = ['#FF69B4', '#FF1493', '#FFB6D9', '#FF69B4'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Add animations to memory cards on page navigation
const style2 = document.createElement('style');
style2.textContent = `
    .memory-card {
        animation: fadeInScale 0.5s ease forwards;
    }
    
    .memory-card:nth-child(1) { animation-delay: 0s; }
    .memory-card:nth-child(2) { animation-delay: 0.1s; }
    .memory-card:nth-child(3) { animation-delay: 0.2s; }
    .memory-card:nth-child(4) { animation-delay: 0.3s; }
    .memory-card:nth-child(5) { animation-delay: 0.4s; }
    .memory-card:nth-child(6) { animation-delay: 0.5s; }
    
    @keyframes fadeInScale {
        from {
            opacity: 0;
            transform: scale(0.9);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style2);

// ========================
// CHAT MESSAGE ANIMATION
// ========================
function initChatAnimation() {
    const messages = document.querySelectorAll('#page2 .message');
    messages.forEach((msg, index) => {
        msg.style.animation = `slideIn 0.5s ease forwards`;
        msg.style.animationDelay = (index * 0.2) + 's';
    });
}

// Reinitialize chat animation when navigating to page 2
const originalNavigate = window.navigateToPage;
window.navigateToPage = function(pageNum) {
    originalNavigate(pageNum);
    if (pageNum === 2) {
        setTimeout(initChatAnimation, 100);
    }
};

// ========================
// LOVE ITEMS ANIMATION ON PAGE 4
// ========================
function animateLoveItems() {
    const items = document.querySelectorAll('.love-item');
    items.forEach((item, index) => {
        item.style.animation = `popIn 0.6s ease forwards`;
        item.style.animationDelay = (index * 0.2) + 's';
    });
}

// ========================
// DREAMS CARD ANIMATION ON PAGE 11
// ========================
function animateDreamCards() {
    const cards = document.querySelectorAll('.dream-card');
    cards.forEach((card, index) => {
        card.style.animation = `fadeInScale 0.5s ease forwards`;
        card.style.animationDelay = (index * 0.1) + 's';
    });
}

// Mobile touch support for page navigation
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    
    if (touchStartX - touchEndX > 50) {
        // Swiped left - next page
        if (currentPage < totalPages - 1) {
            navigateToPage(currentPage + 1);
        }
    } else if (touchEndX - touchStartX > 50) {
        // Swiped right - previous page
        if (currentPage > 0) {
            navigateToPage(currentPage - 1);
        }
    }
});
