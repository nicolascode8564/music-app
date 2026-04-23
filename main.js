var all_buttons = document.querySelectorAll(".sound")
var currentMusic;
var sounds = [
    "sounds/violin.mp3",
    "sounds/drums.mp3",
    "sounds/piano.mp3",
    "sounds/guitar.mp3",
    "sounds/clarinet.mp3"
]
all_buttons.forEach((button, index) =>{
    button.addEventListener("click", () => {
        if (currentMusic) {
            currentMusic.pause()
            currentMusic.currentTime = 0
        }
        currentMusic = new Audio(sounds[index])
        currentMusic.play()
    })
})