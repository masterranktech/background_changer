// 1. Configuration
const TOTAL_IMAGES = 15; // easily scalable from 0 to N
let currentIndex = -1;

// 2. DOM Elements
const bgStage = document.getElementById("bgStage");
const buttonContainer = document.getElementById("buttonContainer");
const randomBtn = document.getElementById("randomBtn");

// 3. Generate Buttons Programmatically
function buildButtons() {
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < TOTAL_IMAGES; i++) {
        const btn = document.createElement("button");
        btn.className = "num-btn";
        btn.textContent = i;
        btn.dataset.index = i;
        btn.setAttribute("aria-label", `Switch to wallpaper ${i}`);
        fragment.appendChild(btn);
    }

    buttonContainer.appendChild(fragment);
}

// 4. Update Background & Active Button State
function setWallpaper(index) {
    if (index === currentIndex) return;
    currentIndex = index;

    // Apply new background image
    bgStage.style.backgroundImage = `url('imgs/${index}.jpg')`;

    // Toggle active class
    const allBtns = buttonContainer.querySelectorAll(".num-btn");
    allBtns.forEach(btn => {
        btn.classList.toggle("active", Number(btn.dataset.index) === index);
    });
}

// 5. Select a Random Non-Repeating Wallpaper
function setRandomWallpaper() {
    let nextIndex;
    do {
        nextIndex = Math.floor(Math.random() * TOTAL_IMAGES);
    } while (nextIndex === currentIndex && TOTAL_IMAGES > 1);

    setWallpaper(nextIndex);
}

// 6. Event Listeners
function setupEvents() {
    // Event Delegation for numbered buttons
    buttonContainer.addEventListener("click", (e) => {
        const btn = e.target.closest(".num-btn");
        if (!btn) return;
        setWallpaper(Number(btn.dataset.index));
    });

    // Random button click
    randomBtn.addEventListener("click", setRandomWallpaper);

    // Optional keyboard navigation (Left/Right arrows, Space for random)
    window.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
            setWallpaper((currentIndex + 1) % TOTAL_IMAGES);
        } else if (e.key === "ArrowLeft") {
            setWallpaper((currentIndex - 1 + TOTAL_IMAGES) % TOTAL_IMAGES);
        } else if (e.code === "Space") {
            e.preventDefault();
            setRandomWallpaper();
        }
    });
}

// 7. Initialize
function init() {
    buildButtons();
    setupEvents();
    setRandomWallpaper();
}

init();