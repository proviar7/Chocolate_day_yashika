// Fade in animations for intro
window.onload = () => {
    setTimeout(() => document.getElementById('welcomeText').classList.add('visible'), 500);
    setTimeout(() => document.getElementById('subText').classList.add('visible'), 1500);
    generateChocolateCubes(); // Generate cubes when page loads
};

// Smooth scroll function
function scrollToNext(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Falling Chocolates Background Effect
function createChocolate() {
    const chocolate = document.createElement('div');
    const types = ['🍫', '🍬', '💖']; // Use chocolate and heart emojis
    chocolate.innerHTML = types[Math.floor(Math.random() * types.length)];
    chocolate.style.position = 'fixed';
    chocolate.style.left = Math.random() * 100 + 'vw';
    chocolate.style.top = '-50px';
    chocolate.style.fontSize = Math.random() * 25 + 15 + 'px';
    chocolate.style.opacity = Math.random() * 0.7 + 0.3;
    chocolate.style.transition = 'top 6s linear, transform 6s linear';
    document.getElementById('chocolateBackground').appendChild(chocolate);

    setTimeout(() => {
        chocolate.style.top = '110vh';
        chocolate.style.transform = `translateX(${Math.random() * 100 - 50}px) rotate(${Math.random() * 360}deg)`;
    }, 100);

    setTimeout(() => chocolate.remove(), 6100);
}
setInterval(createChocolate, 400);

// Chocolate Bar & Cubes Logic
const notes = [
    "Cube 1: Tumhari muskurahat meri favourite chocolate hai. 💖",
    "Cube 2: Tumhari aankhein, jitna meetha to ye chocolate bhi nhi. ✨",
    "Cube 3: Tumhara saath, har chocolate se meetha hai. 🍫",
    "Cube 4: not only these day, i love you every second, every minute, every hour and everyday. 😊",
    "Cube 5: Tumhare bina zindagi adhoori, jaise sweetness ke bina chocolate. 🥰",
    "Cube 6: Tum ho toh sab kuch perfect hai, meri perfect chocolate. ❤️",
    "Cube 7: Tumhara har roop mujhe pasand hai, jaise chocolate ke har flavour. 😘",
    "Cube 8: I love you more than words, and more than chocolate! 💖🍫",
];

let openedCubesCount = 0;
const totalCubes = notes.length;
const cubesOpenedMessage = document.getElementById('cubes-opened-message');
const nextSectionBtn = document.getElementById('nextSectionBtn');

function generateChocolateCubes() {
    const chocolateBar = document.getElementById('chocolate-bar');
    for (let i = 0; i < totalCubes; i++) {
        const cube = document.createElement('div');
        cube.classList.add('chocolate-cube');
        cube.dataset.index = i; // Store index to retrieve note
        cube.innerHTML = ''; // Initial icon
        cube.addEventListener('click', handleCubeClick);
        chocolateBar.appendChild(cube);
    }
    updateCubesOpenedMessage();
}

function handleCubeClick(event) {
    const clickedCube = event.target;
    if (!clickedCube.classList.contains('opened')) {
        clickedCube.classList.add('opened');
        clickedCube.innerHTML = '✅'; // Show a tick mark or empty
        openedCubesCount++;
        updateCubesOpenedMessage();
        showNotePopup(notes[clickedCube.dataset.index]);

        if (openedCubesCount === totalCubes) {
            nextSectionBtn.style.display = 'block'; // Show next section button
            cubesOpenedMessage.innerHTML = "Waah! Tumne saare messages padh liye! Ab aage dekho...";
        }
    }
}

function updateCubesOpenedMessage() {
    cubesOpenedMessage.innerText = `Messages padhe: ${openedCubesCount}/${totalCubes}`;
}

const notePopup = document.getElementById('note-popup');
const noteText = document.getElementById('note-text');

function showNotePopup(message) {
    noteText.innerText = message;
    notePopup.style.display = 'flex'; // Show the popup
}

function closeNotePopup() {
    notePopup.style.display = 'none'; // Hide the popup
}
