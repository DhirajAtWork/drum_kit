// Map each drum key to its exact audio file inside the sounds/ folder
const soundMap = {
  w: "./sounds/tom-1.mp3",
  a: "./sounds/tom-2.mp3",
  s: "./sounds/tom-3.mp3",
  d: "./sounds/tom-4.mp3",
  j: "./sounds/snare.mp3",
  k: "./sounds/crash.mp3",
  l: "./sounds/kick-bass.mp3",
};

// Select all drum buttons
const drumButtons = document.querySelectorAll(".drum");

// Handle button clicks
drumButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const key = this.innerHTML.trim().toLowerCase();
    makeSound(key);
    buttonAnimation(key);
  });
});

// Handle keyboard presses
document.addEventListener("keydown", function (event) {
  const key = event.key.toLowerCase();
  if (soundMap[key]) {
    makeSound(key);
    buttonAnimation(key);
  }
});

// Play the matching drum sound
function makeSound(key) {
  const audioPath = soundMap[key];
  if (!audioPath) return;

  const audio = new Audio(audioPath);
  audio.currentTime = 0;
  audio.play().catch((err) => {
    console.error(`Failed to play "${audioPath}":`, err);
  });
}

// Trigger the pressed animation
function buttonAnimation(currentKey) {
  const activeButton = document.querySelector(`.${currentKey}`);
  if (!activeButton) return;

  activeButton.classList.add("pressed");
  setTimeout(() => {
    activeButton.classList.remove("pressed");
  }, 100);
}