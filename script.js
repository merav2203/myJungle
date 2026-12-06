// =====================================================
// My Jungle - JavaScript
// =====================================================


// ===== Data: every animal with its key and sound file =====
var animals = [
    { key: "w", name: "Lion",     sound: "sounds/LION.wav" },
    { key: "a", name: "Elephant", sound: "sounds/ELEPHANT.mp3" },
    { key: "s", name: "Monkey",   sound: "sounds/MONKEY.wav" },
    { key: "d", name: "Parrot",   sound: "sounds/PARROT.mp3" },
    { key: "j", name: "Tiger",    sound: "sounds/TIGER.mp3" },
    { key: "k", name: "Frog",     sound: "sounds/FROG.mp3" },
    { key: "l", name: "Snake",    sound: "sounds/SNAKE.wav" }
];


// ===== Elements from the page =====
var animalButtons = document.querySelectorAll(".animal");
var musicButton = document.querySelector("#music-btn");
var nowPlaying = document.querySelector("#now-playing");
var counterText = document.querySelector("#counter");
var resetButton = document.querySelector("#reset-btn");


// ===== Background music =====
var backgroundMusic = new Audio("sounds/JUNGLE.mp3");
backgroundMusic.loop = true;      // repeat forever
backgroundMusic.volume = 0.3;     // quieter than the animals
var musicOn = true;


// ===== Sound counter =====
var soundCount = 0;


// -----------------------------------------------------
// Find an animal in the array by its key.
// Returns the animal object, or null if the key is not used.
// -----------------------------------------------------
function findAnimal(key) {
    for (var i = 0; i < animals.length; i++) {
        if (animals[i].key === key) {
            return animals[i];
        }
    }
    return null;
}


// -----------------------------------------------------
// Play the sound of the animal that matches the key,
// animate its button and update the texts on the page.
// -----------------------------------------------------
function makeSound(key) {
    var animal = findAnimal(key);

    // Ignore keys that do not belong to any animal
    if (animal === null) {
        return;
    }

    var audio = new Audio(animal.sound);
    audio.play();

    buttonAnimation(key);
    nowPlaying.textContent = "Now playing: " + animal.name + " 🐾";
    addToCounter();
}


// -----------------------------------------------------
// Add the "pressed" class for a short moment,
// so the button glows and shrinks when it plays.
// -----------------------------------------------------
function buttonAnimation(key) {
    var activeButton = document.querySelector("#" + key);
    activeButton.classList.add("pressed");

    setTimeout(function () {
        activeButton.classList.remove("pressed");
    }, 200);
}


// -----------------------------------------------------
// Start the background music if it should play
// and is not playing yet.
// -----------------------------------------------------
function startMusic() {
    if (musicOn && backgroundMusic.paused) {
        backgroundMusic.play();
    }
}


// -----------------------------------------------------
// Turn the background music on and off.
// -----------------------------------------------------
function toggleMusic() {
    if (backgroundMusic.paused) {
        musicOn = true;
        backgroundMusic.play();
        musicButton.textContent = "🔊 Music On";
    } else {
        musicOn = false;
        backgroundMusic.pause();
        musicButton.textContent = "🔇 Music Off";
    }
}


// =====================================================
// ELEMENT WE DID NOT LEARN IN CLASS: localStorage
// -----------------------------------------------------
// localStorage lets the browser save data on the user's
// computer, so the data stays even after the page is
// closed or refreshed.
//   localStorage.setItem(name, value) -> saves a value
//   localStorage.getItem(name)        -> reads a saved value
//                                        (null if nothing saved)
//   localStorage.removeItem(name)     -> deletes a saved value
// Here we use it to remember how many sounds the jungle
// has made, across all visits to the site.
// Note: localStorage always saves text, so we use
// Number() to turn it back into a number.
// =====================================================

// Load the saved count when the page opens
function loadCounter() {
    var savedCount = localStorage.getItem("jungleSoundCount");

    if (savedCount !== null) {
        soundCount = Number(savedCount);
    }

    counterText.textContent = soundCount;
}

// Add one to the count, show it and save it
function addToCounter() {
    soundCount++;
    counterText.textContent = soundCount;
    localStorage.setItem("jungleSoundCount", soundCount);
}

// Reset the count to zero and delete the saved value
function resetCounter() {
    soundCount = 0;
    counterText.textContent = soundCount;
    localStorage.removeItem("jungleSoundCount");
    nowPlaying.textContent = "The jungle is waiting...";
}


// =====================================================
// Event listeners
// =====================================================

// Click on an animal -> play its sound
for (var i = 0; i < animalButtons.length; i++) {
    animalButtons[i].addEventListener("click", function () {
        makeSound(this.id);
    });
}

// Press a key on the keyboard -> play the matching sound.
// toLowerCase() makes "W" and "w" work the same way.
document.addEventListener("keydown", function (event) {
    makeSound(event.key.toLowerCase());
    startMusic();
});

// Music on / off button
musicButton.addEventListener("click", toggleMusic);

// Reset counter button
resetButton.addEventListener("click", resetCounter);

// When the page finishes loading -> start the music and the counter.
window.addEventListener("load", function () {
    loadCounter();
    startMusic();
});

// Most browsers block sound until the user interacts with the page.
// So if the music did not start on load, the first click starts it.
document.addEventListener("click", function () {
    startMusic();
});
