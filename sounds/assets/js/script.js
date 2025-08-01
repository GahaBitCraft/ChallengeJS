let sound1 = document.getElementById("Sound-1").value;
let sound2 = document.getElementById("Sound-2").value;
let sound3 = document.getElementById("Sound-3").value;
let sound4 = document.getElementById("Sound-4").value;
let sound5 = document.getElementById("Sound-5").value;
let sound6 = document.getElementById("Sound-6").value;
let sound7 = document.getElementById("Sound-7").value;
let sound8 = document.getElementById("Sound-8").value;
let sound9 = document.getElementById("Sound-9").value;

let nameOfSounds = {
  soundNams: [
    "DoorBell",
    "ClearThroat",
    "FightClub",
    "JimmyCoffee",
    "Hal9000",
    "Static",
    "Aww",
    "Cash",
    "Swish",
  ],
  soundIds: [
    "Sound-1",
    "Sound-2",
    "Sound-3",
    "Sound-4",
    "Sound-5",
    "Sound-6",
    "Sound-7",
    "Sound-8",
    "Sound-9",
  ],
  soundsMap: {
    "Sound-1": sound1,
    "Sound-2": sound2,
    "Sound-3": sound3,
    "Sound-4": sound4,
    "Sound-5": sound5,
    "Sound-6": sound6,
    "Sound-7": sound7,
    "Sound-8": sound8,
    "Sound-9": sound9,
  },
};

console.log(nameOfSounds["soundIds"]);
console.log(nameOfSounds["soundsMap"]);

function playSound() {
  let soundName = document.activeElement.value; // TO ID: document.activeElement.id;
  console.log(soundName);
  const soundToPlay = new Audio(`assets/sounds/${soundName}.mp3`);
  soundToPlay.play();
}
