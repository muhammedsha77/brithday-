// Background Slideshow
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

// Change slide every 5 seconds
setInterval(nextSlide, 5000);

// Gallery item click effect
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        // Add a subtle animation on click
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// Beautiful click effects - lots of hearts, sparkles, and confetti
document.addEventListener('click', function(e) {
    // Don't trigger on gift button clicks (handled separately)
    if (e.target.closest('.gift-button') || e.target.closest('.gift-modal')) {
        return;
    }
    
    const x = e.clientX;
    const y = e.clientY;
    
    // Create multiple hearts
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createFloatingHeart(x + (Math.random() - 0.5) * 100, y + (Math.random() - 0.5) * 100);
        }, i * 50);
    }
    
    // Create sparkles with "I love you" text
    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            createSparkleWithText(x, y, i);
        }, i * 30);
    }
    
    // Create confetti hearts
    createConfettiHearts(x, y);
    
    // Create love text
    createLoveText(x, y);
    
    // Create "I love you" sparkle text
    createILoveYouSparkle(x, y);
});

function createFloatingHeart(x, y) {
    const heart = document.createElement('span');
    const hearts = ['💖', '💕', '💗', '💓', '💝', '💞', '💟', '❣️', '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    const size = 20 + Math.random() * 30;
    const angle = Math.random() * 360;
    const distance = 50 + Math.random() * 150;
    
    heart.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: ${size}px;
        pointer-events: none;
        z-index: 9999;
        animation: floatHeart${Math.floor(Math.random() * 3)} 2s ease-out forwards;
        filter: drop-shadow(0 0 10px rgba(255, 23, 68, 0.8));
    `;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 2000);
}

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'click-sparkle';
    const angle = Math.random() * 360;
    const distance = 30 + Math.random() * 80;
    const finalX = x + Math.cos(angle * Math.PI / 180) * distance;
    const finalY = y + Math.sin(angle * Math.PI / 180) * distance;
    
    sparkle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 6px;
        height: 6px;
        background: #fff;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        box-shadow: 0 0 10px rgba(255, 255, 255, 1), 0 0 20px rgba(255, 23, 68, 0.8);
        animation: sparkleBurst 1s ease-out forwards;
    `;
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.style.transform = `translate(${finalX - x}px, ${finalY - y}px)`;
    }, 10);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

function createSparkleWithText(x, y, index) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle-with-text';
    const angle = (360 / 25) * index;
    const distance = 50 + Math.random() * 100;
    const finalX = Math.cos(angle * Math.PI / 180) * distance;
    const finalY = Math.sin(angle * Math.PI / 180) * distance;
    
    const loveWords = ['I', '💖', 'Love', '💕', 'You', '💗', 'I', '💓', 'Love', '💝', 'You', '💞', 'I', '❤️', 'You'];
    const word = loveWords[index % loveWords.length];
    
    sparkle.textContent = word;
    sparkle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: ${14 + Math.random() * 10}px;
        color: #fff;
        font-weight: bold;
        pointer-events: none;
        z-index: 9999;
        text-shadow: 0 0 10px rgba(255, 23, 68, 1), 0 0 20px rgba(255, 107, 157, 0.8), 2px 2px 5px rgba(0, 0, 0, 0.8);
        font-family: 'Dancing Script', cursive;
    `;
    
    sparkle.style.setProperty('--final-x', finalX + 'px');
    sparkle.style.setProperty('--final-y', finalY + 'px');
    
    document.body.appendChild(sparkle);
    
    // Animate using Web Animations API for better control
    sparkle.animate([
        { 
            opacity: 1, 
            transform: `translate(0, 0) scale(0.5) rotate(0deg)`,
            offset: 0
        },
        { 
            opacity: 1, 
            transform: `translate(${finalX}px, ${finalY}px) scale(1.2) rotate(180deg)`,
            offset: 0.5
        },
        { 
            opacity: 0, 
            transform: `translate(${finalX}px, ${finalY}px) scale(0.8) rotate(360deg)`,
            offset: 1
        }
    ], {
        duration: 1500,
        easing: 'ease-out',
        fill: 'forwards'
    });
    
    setTimeout(() => {
        sparkle.remove();
    }, 1500);
}

function createILoveYouSparkle(x, y) {
    const texts = ['I Love You', '💖 I Love You 💖', 'I 💕 You', 'Love You 💗', 'I ❤️ You'];
    const text = texts[Math.floor(Math.random() * texts.length)];
    
    const loveText = document.createElement('div');
    loveText.textContent = text;
    loveText.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y - 40}px;
        font-size: 28px;
        font-weight: bold;
        color: #fff;
        pointer-events: none;
        z-index: 9999;
        text-shadow: 0 0 15px rgba(255, 23, 68, 1), 0 0 30px rgba(255, 107, 157, 0.8), 3px 3px 10px rgba(0, 0, 0, 0.8);
        font-family: 'Dancing Script', cursive;
        animation: iLoveYouPop 2s ease-out forwards;
        white-space: nowrap;
        transform: translateX(-50%);
    `;
    
    document.body.appendChild(loveText);
    
    setTimeout(() => {
        loveText.remove();
    }, 2000);
}

function createConfettiHearts(x, y) {
    const colors = ['#ff1744', '#ff6b9d', '#ffc1cc', '#ffebee', '#fff'];
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        const tx = (Math.random() - 0.5) * 400;
        const ty = (Math.random() - 0.5) * 400;
        const rotation = Math.random() * 720;
        
        confetti.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: ${5 + Math.random() * 10}px;
            height: ${5 + Math.random() * 10}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            pointer-events: none;
            z-index: 9999;
            border-radius: 50%;
            box-shadow: 0 0 10px rgba(255, 23, 68, 0.6);
        `;
        
        document.body.appendChild(confetti);
        
        // Animate using transform
        confetti.animate([
            { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0) rotate(${rotation}deg)`, opacity: 0 }
        ], {
            duration: 2000,
            easing: 'ease-out',
            fill: 'forwards'
        });
        
        setTimeout(() => {
            confetti.remove();
        }, 2000);
    }
}

function createLoveText(x, y) {
    const texts = ['💖 Love', '💕 You', '💗 Forever', '💓 Always', '💝 Mine', '💞 Sweet', '❤️ Beautiful'];
    const text = document.createElement('div');
    text.textContent = texts[Math.floor(Math.random() * texts.length)];
    text.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y - 30}px;
        font-size: 24px;
        font-weight: bold;
        color: #fff;
        pointer-events: none;
        z-index: 9999;
        text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.8), 0 0 20px rgba(255, 23, 68, 0.8);
        font-family: 'Dancing Script', cursive;
        animation: loveTextPop 1.5s ease-out forwards;
    `;
    
    document.body.appendChild(text);
    
    setTimeout(() => {
        text.remove();
    }, 1500);
}

// Add CSS for all beautiful animations
const heartStyle = document.createElement('style');
heartStyle.textContent += `
    @keyframes floatHeart0 {
        0% {
            transform: translate(0, 0) scale(1) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 200 - 100}px, -200px) scale(1.5) rotate(360deg);
            opacity: 0;
        }
    }
    @keyframes floatHeart1 {
        0% {
            transform: translate(0, 0) scale(1) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 200 - 100}px, -180px) scale(1.3) rotate(-360deg);
            opacity: 0;
        }
    }
    @keyframes floatHeart2 {
        0% {
            transform: translate(0, 0) scale(1) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 200 - 100}px, -220px) scale(1.6) rotate(180deg);
            opacity: 0;
        }
    }
    @keyframes sparkleBurst {
        0% {
            transform: translate(0, 0) scale(0);
            opacity: 1;
        }
        50% {
            transform: translate(var(--final-x, 0), var(--final-y, 0)) scale(1.5);
            opacity: 1;
        }
        100% {
            transform: translate(var(--final-x, 0), var(--final-y, 0)) scale(0);
            opacity: 0;
        }
    }
    @keyframes confettiBurst {
        0% {
            transform: translate(0, 0) scale(1) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 400 - 200}px, ${Math.random() * 400 - 200}px) scale(0) rotate(720deg);
            opacity: 0;
        }
    }
    @keyframes loveTextPop {
        0% {
            transform: translateY(0) scale(0.5);
            opacity: 0;
        }
        50% {
            transform: translateY(-20px) scale(1.2);
            opacity: 1;
        }
        100% {
            transform: translateY(-40px) scale(1);
            opacity: 0;
        }
    }
`;
document.head.appendChild(heartStyle);

// Create Sparkle Effects
function createSparkles() {
    const sparkleContainer = document.querySelector('.sparkle-container');
    if (!sparkleContainer) return;
    
    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        sparkle.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
        sparkleContainer.appendChild(sparkle);
    }
}

// Cursor Trail with Hearts
let cursorHeartsContainer = document.querySelector('.cursor-hearts');
if (!cursorHeartsContainer) {
    cursorHeartsContainer = document.createElement('div');
    cursorHeartsContainer.className = 'cursor-hearts';
    document.body.appendChild(cursorHeartsContainer);
}

let lastHeartTime = 0;
document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastHeartTime > 100) { // Create heart every 100ms
        const heart = document.createElement('span');
        const hearts = ['💖', '💕', '💗', '💓', '💝', '💞'];
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.className = 'cursor-heart';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        cursorHeartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 1000);
        
        lastHeartTime = now;
    }
});

// Gift Opening Animation
const giftButton = document.getElementById('giftButton');
const giftModal = document.getElementById('giftModal');
const giftBox = document.getElementById('giftBox');
const giftQuestion = document.getElementById('giftQuestion');
const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');

giftButton.addEventListener('click', () => {
    giftModal.classList.add('active');
    giftBox.classList.add('opening');
    
    // Create sparkles when gift opens
    setTimeout(() => {
        createGiftSparkles();
    }, 500);
    
    // Show question after gift opens
    setTimeout(() => {
        giftQuestion.classList.add('show');
    }, 1500);
});

function handleYesClick() {
    // Create celebration effects
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createFloatingHeart(
                window.innerWidth / 2 + (Math.random() - 0.5) * 200,
                window.innerHeight / 2 + (Math.random() - 0.5) * 200
            );
        }, i * 50);
    }
    
    giftQuestion.innerHTML = `
        <h2 class="question-text" style="font-size: 2.5rem; margin-bottom: 1rem;">Yay! Can't Wait! 💖</h2>
        <p style="color: #fff; font-size: 1.5rem; text-shadow: 2px 2px 10px rgba(0,0,0,0.8);">See you soon, my love! 🥙💕</p>
    `;
    
    setTimeout(() => {
        giftModal.classList.remove('active');
        giftBox.classList.remove('opening');
        giftQuestion.classList.remove('show');
        giftQuestion.innerHTML = `
            <h2 class="question-text">Can we have shawarma together? 🥙</h2>
            <div class="question-buttons">
                <button class="yes-button" id="yesButton">Yes! 💖</button>
                <button class="no-button" id="noButton">Maybe Later</button>
            </div>
        `;
        // Re-attach event listeners
        document.getElementById('yesButton').addEventListener('click', handleYesClick);
        document.getElementById('noButton').addEventListener('click', handleNoClick);
    }, 3000);
}

function handleNoClick() {
    giftModal.classList.remove('active');
    giftBox.classList.remove('opening');
    giftQuestion.classList.remove('show');
    
    setTimeout(() => {
        giftQuestion.innerHTML = `
            <h2 class="question-text">Can we have shawarma together? 🥙</h2>
            <div class="question-buttons">
                <button class="yes-button" id="yesButton">Yes! 💖</button>
                <button class="no-button" id="noButton">Maybe Later</button>
            </div>
        `;
        // Re-attach event listeners
        document.getElementById('yesButton').addEventListener('click', handleYesClick);
        document.getElementById('noButton').addEventListener('click', handleNoClick);
    }, 500);
}

if (yesButton) {
    yesButton.addEventListener('click', handleYesClick);
}

if (noButton) {
    noButton.addEventListener('click', handleNoClick);
}


function createGiftSparkles() {
    const sparkleContainer = document.querySelector('.gift-sparkles');
    if (!sparkleContainer) return;
    
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'gift-sparkle';
        const angle = (Math.PI * 2 * i) / 30;
        const distance = 100 + Math.random() * 100;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        sparkle.style.left = '50%';
        sparkle.style.top = '50%';
        sparkle.style.setProperty('--x', x + 'px');
        sparkle.style.setProperty('--y', y + 'px');
        sparkle.style.animationDelay = (Math.random() * 0.5) + 's';
        
        sparkleContainer.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1500);
    }
}

// Smooth fade-in animation for quote on load
window.addEventListener('load', () => {
    const quoteContainer = document.querySelector('.quote-container');
    quoteContainer.style.opacity = '0';
    quoteContainer.style.animation = 'fadeInUp 1s ease-out forwards';
    createSparkles();
});
