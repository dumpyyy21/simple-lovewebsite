const progress = document.getElementById('progress');
const boostBtn = document.getElementById('boost');
const message = document.getElementById('message');
let supportLevel = 0;

boostBtn.addEventListener('click', () => {
    supportLevel += 10;
    if (supportLevel > 100) supportLevel = 100;
    progress.style.width = supportLevel + '%';
    message.textContent = `Support at ${supportLevel}%! You're my everything! 💕`;
    // Simple "confetti" effect (you can add a library for real confetti)
    createHearts();
});

function createHearts() {
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('div');
        heart.textContent = '💖';
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '100vh';
        heart.style.fontSize = '24px';
        heart.style.animation = 'floatUp 3s ease-out forwards';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 3000);
    }
}

// Add notes
const addNoteBtn = document.getElementById('addNote');
const noteList = document.getElementById('noteList');

addNoteBtn.addEventListener('click', () => {
    const newNote = prompt('Add a sweet note:');
    if (newNote) {
        const li = document.createElement('li');
        li.textContent = newNote + ' 💌';
        noteList.appendChild(li);
    }
});

// Music play
const playMusicBtn = document.getElementById('playMusic');
const bgMusic = document.getElementById('bgMusic');

playMusicBtn.addEventListener('click', () => {
    bgMusic.play().catch(e => console.log('Autoplay blocked; user must interact.'));
    playMusicBtn.textContent = 'Music Playing 🎶';
});

// Add floatUp animation for hearts (add to CSS if needed)
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% { transform: translateY(0); opacity: 1; }
        100% { transform: translateY(-100vh); opacity: 0; }
    }
`;
document.head.appendChild(style);