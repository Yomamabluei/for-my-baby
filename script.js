// Love messages array
const loveMessages = [
    "Mahal na mahal kita, cali.",
    "I wish i could hold you right now and tell you how much you mean to me.",
    "I'd choose you everytime.",
    "Having you is the biggest blessing na nangyare sa buhay ko.",
    "Theres nothing to wish for, because you are everything I could ever want, cali.",
    "Just ask, if you need anything, I will do it for you.",
    "You make me smile everytime I think of you.",
    "Promise me, you will never leave me.",
    "Don't change, I love you just the way you are, so please stay the same.",
    "Mahal na mahal kita, cali. You are my everything.",
];

// Special surprise messages
const specialMessages = [
    "wag kakain ng maraming sweets, mahal ko.",
    "iwasan mo mga noodles na yan ha.",
    "umuwi agad sa bahay pag tapos ng class.",
    "mag sabi ka agad sa akin pag may nangyari.",
    "nandito lang ako, mahal ko, palagi.",
    "call me anytime, kahit anong oras.",
    "wag kakalimutan ang engagement ring natin.",
    "pag may problema mag usap tayo agad.",
    "wag palagi mainit ang ulo, mahal ko mahal na mahal kita.",
    "kiss mo pwet ko, bati na tayo.",
];

document.addEventListener('DOMContentLoaded', function() {
    startCountdown();
    animateHearts();

    // Teddy bear messages array
    const teddyMessages = [
        "kulit mo mahal ko.",
        "ayshii, tigas ng ulo ah.",
        "kikiss talaga kita, isa pa.",
        "we will meet soon, i promise.",
        "I miss you, already my baby."
    ];

    const teddyBear = document.getElementById('teddyBear');
    const teddyLetter = document.getElementById('teddyLetter');
    let teddyIndex = 0;

    if (teddyBear) {
        teddyBear.addEventListener('click', () => {
            teddyLetter.textContent = teddyMessages[teddyIndex];
            teddyLetter.classList.add('show');
            teddyIndex = (teddyIndex + 1) % teddyMessages.length;
        });
    }

    // Load saved messages from localStorage
    loadSavedMessages();
});

// Change love message function
function changeLoveMessage() {
    const loveText = document.getElementById('loveText');
    const randomIndex = Math.floor(Math.random() * loveMessages.length);
    
    // Add fade effect
    loveText.style.opacity = '0';
    setTimeout(() => {
        loveText.textContent = loveMessages[randomIndex];
        loveText.style.opacity = '1';
    }, 300);
}

// Love calculator function
function calculateLove() {
    const meterFill = document.getElementById('loveMeter');
    const loveResult = document.getElementById('loveResult');
    
    // Animate the love meter
    meterFill.style.width = '100%';
    
    // Show result after animation
    setTimeout(() => {
        loveResult.textContent = "💕 I love you 100%... actually 1000%! 💕";
        loveResult.style.animation = 'pulse 1s ease-in-out';
    }, 1500);
}

// Show special message function
function showSpecialMessage() {
    const specialText = document.getElementById('specialText');
    const randomIndex = Math.floor(Math.random() * specialMessages.length);
    
    // Create a beautiful reveal effect
    specialText.style.transform = 'scale(0)';
    specialText.style.transition = 'transform 0.5s ease';
    
    setTimeout(() => {
        specialText.textContent = specialMessages[randomIndex];
        specialText.style.transform = 'scale(1)';
    }, 300);
}

function startCountdown() {
    // Set the monthsary date to July 18
    const now = new Date();
    let monthsaryYear = now.getFullYear();
    const monthsaryDate = new Date(monthsaryYear, 6, 18); // July is month 6 (0-based)
    
    // If the date has passed this year, set to next year
    if (now > monthsaryDate) {
        monthsaryDate.setFullYear(monthsaryYear + 1);
    }
    
    function updateCountdown() {
        const nowTime = new Date().getTime();
        const distance = monthsaryDate.getTime() - nowTime;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        
        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Enhanced Background Music Controls
let isMusicPlaying = false;
let isMuted = false;

// Background music toggle with enhanced controls
function toggleMusic() {
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.querySelector('.music-btn');
    
    if (bgMusic && musicBtn) {
        if (bgMusic.paused) {
            bgMusic.play().catch(e => {
                console.log('Audio play failed:', e);
                showNotification('Music autoplay blocked. Click to enable music.');
            });
            musicBtn.innerHTML = '🔇';
            isMusicPlaying = true;
        } else {
            bgMusic.pause();
            musicBtn.innerHTML = '🎵';
            isMusicPlaying = false;
        }
    }
}

// Volume toggle function
function toggleVolume() {
    const bgMusic = document.getElementById('bgMusic');
    const volumeBtn = document.querySelector('.volume-btn');
    
    if (bgMusic && volumeBtn) {
        if (isMuted) {
            bgMusic.volume = 0.5; // Restore to 50% volume
            volumeBtn.innerHTML = '🔊';
            isMuted = false;
        } else {
            bgMusic.volume = 0;
            volumeBtn.innerHTML = '🔇';
            isMuted = true;
        }
    }
}

// Music Shelf Functions
function toggleMusicShelf() {
    const shelf = document.getElementById('musicShelf');
    if (shelf) {
        shelf.classList.toggle('show');
    }
}

// Play specific song from playlist
function playSong(songFile) {
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.querySelector('.music-btn');
    const currentSong = document.getElementById('currentSong');
    
    if (bgMusic && songFile) {
        // Update the audio source
        bgMusic.src = songFile;
        bgMusic.load();
        
        // Update current song display
        const songName = songFile.replace('.mp3', '').replace('.ogg', '');
        if (currentSong) {
            currentSong.textContent = songName.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        }
        
        // Auto-play the new song
        bgMusic.play().catch(e => {
            console.log('Auto-play failed:', e);
            showNotification('Click play to start music');
        });
        
        // Update button state
        if (musicBtn) {
            musicBtn.innerHTML = '🔇';
            isMusicPlaying = true;
        }
        
        // Close the shelf
        toggleMusicShelf();
    }
}

// Enhanced change music function
function changeMusic() {
    const musicSelect = document.getElementById('musicSelect');
    const bgMusic = document.getElementById('bgMusic');
    
    if (musicSelect && bgMusic) {
        const selectedMusic = musicSelect.value;
        let newSrc = '';
        
        switch(selectedMusic) {
            case 'romantic-piano':
                newSrc = 'romantic-piano.mp3';
                break;
            case 'love-ballad':
                newSrc = 'love-ballad.mp3';
                break;
            case 'acoustic-love':
                newSrc = 'acoustic-love.mp3';
                break;
            case 'soft-jazz':
                newSrc = 'soft-jazz.mp3';
                break;
        }
        
        if (newSrc) {
            playSong(newSrc);
        }
    }
}

// Auto-play music on user interaction
document.addEventListener('click', function(e) {
    const bgMusic = document.getElementById('bgMusic');
    if (bgMusic && bgMusic.paused && !e.target.closest('.music-controls')) {
        // Attempt to play music on first user interaction
        bgMusic.play().catch(() => {});
    }
});

// Initialize music settings
document.addEventListener('DOMContentLoaded', function() {
    const bgMusic = document.getElementById('bgMusic');
    if (bgMusic) {
        bgMusic.volume = 0.5; // Set default volume to 50%
        
        // Add event listeners for music
        bgMusic.addEventListener('play', function() {
            isMusicPlaying = true;
            document.querySelector('.music-btn').innerHTML = '🔇';
        });
        
        bgMusic.addEventListener('pause', function() {
            isMusicPlaying = false;
            document.querySelector('.music-btn').innerHTML = '🎵';
        });
        
        bgMusic.addEventListener('ended', function() {
            // Loop the music
            this.currentTime = 0;
            this.play();
        });
    }
});

// Show notification for music
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        font-size: 1rem;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
        animation: slideIn 0.5s ease-in-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease-in-out';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Add CSS animations for notifications
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyle);

// Keyboard shortcuts for music
document.addEventListener('keydown', function(e) {
    if (e.code === 'Space' && e.ctrlKey) {
        e.preventDefault();
        toggleMusic();
    }
    if (e.code === 'KeyM' && e.ctrlKey) {
        e.preventDefault();
        toggleVolume();
    }
});

// Animate hearts on scroll
function animateHearts() {
    const hearts = document.querySelectorAll('.heart');
    
    hearts.forEach((heart, index) => {
        heart.style.animationDelay = `${index * 0.5}s`;
    });
}

// Add some interactive sparkle effects
function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.animation = 'sparkle 1s ease-out forwards';
    sparkle.style.zIndex = '1000';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Add sparkle effect on click
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'BUTTON') {
        createSparkle(e.clientX, e.clientY);
    }
});

// Add CSS for sparkle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1.5) rotate(180deg);
            opacity: 0.8;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    #loveText, #specialText {
        transition: opacity 0.3s ease;
    }
`;
document.head.appendChild(style);
