// DOM Elements
const landingScreen = document.getElementById('landingScreen');
const giftScreen = document.getElementById('giftScreen');
const surpriseScreen = document.getElementById('surpriseScreen');
const nameInput = document.getElementById('nameInput');
const continueBtn = document.getElementById('continueBtn');
const giftBox = document.getElementById('giftBox');
const herName = document.getElementById('herName');
const bgMusic = document.getElementById('bgMusic');
const musicControl = document.getElementById('musicControl');

let isPlaying = false;

// Continue Button Handler
continueBtn.addEventListener('click', function() {
    const name = nameInput.value.trim();
    if (name) {
        herName.textContent = name;
        landingScreen.style.display = 'none';
        giftScreen.style.display = 'flex';
        giftScreen.classList.add('active');
    } else {
        // Show error animation
        nameInput.style.borderColor = '#ff1493';
        nameInput.style.boxShadow = '0 0 20px rgba(255, 20, 147, 0.5)';
        setTimeout(() => {
            nameInput.style.borderColor = '';
            nameInput.style.boxShadow = '';
        }, 500);
    }
});

// Enter Key Handler
nameInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        continueBtn.click();
    }
});

// Gift Box Click Handler
giftBox.addEventListener('click', function() {
    if (!giftBox.classList.contains('opened')) {
        giftBox.classList.add('opened');
        setTimeout(() => {
            giftScreen.style.display = 'none';
            surpriseScreen.style.display = 'flex';
            surpriseScreen.classList.add('active');
            if (isPlaying) {
                bgMusic.play();
            }
        }, 800);
    }
});

// Music Control Handler
musicControl.addEventListener('click', function() {
    isPlaying = !isPlaying;
    if (isPlaying) {
        bgMusic.play();
        musicControl.classList.remove('muted');
    } else {
        bgMusic.pause();
        musicControl.classList.add('muted');
    }
});

// Focus on input on load
window.addEventListener('load', () => {
    nameInput.focus();
});

// Prevent default form submission
document.addEventListener('submit', (e) => {
    e.preventDefault();
});
