const letterDialog = document.querySelector("#letter-dialog");
const openLetterButtons = document.querySelectorAll("#open-letter, #read-letter");
const closeLetterButtons = document.querySelectorAll("#close-letter, #done-letter");
const musicToggle = document.querySelector("#music-toggle");
const musicLabel = document.querySelector("#music-label");
const musicIcon = document.querySelector("#music-icon");
const musicStatus = document.querySelector("#music-status");
const AudioContextClass = window.AudioContext || window.webkitAudioContext;

let audioContext;
let musicTimer;
let noteIndex = 0;

openLetterButtons.forEach((button) => {
  button.addEventListener("click", () => letterDialog.showModal());
});

closeLetterButtons.forEach((button) => {
  button.addEventListener("click", () => letterDialog.close());
});

letterDialog.addEventListener("click", (event) => {
  if (event.target === letterDialog) {
    letterDialog.close();
  }
});

if (!AudioContextClass) {
  musicToggle.disabled = true;
  musicStatus.textContent = "تشغيل الموسيقى غير متاح في هذا المتصفح.";
}

function playNote() {
  const melody = [392, 440, 523.25, 440, 349.23, 392];
  const now = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const volume = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = melody[noteIndex % melody.length];
  volume.gain.setValueAtTime(0.0001, now);
  volume.gain.exponentialRampToValueAtTime(0.022, now + 0.12);
  volume.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
  oscillator.connect(volume);
  volume.connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + 1.2);
  noteIndex += 1;
}

musicToggle.addEventListener("click", async () => {
  if (musicTimer) {
    window.clearInterval(musicTimer);
    musicTimer = undefined;
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "موسيقى هادئة";
    musicIcon.textContent = "♫";
    musicStatus.textContent = "تم إيقاف الموسيقى.";
    return;
  }

  try {
    audioContext = audioContext || new AudioContextClass();
    if (audioContext.state === "suspended") {
      await audioContext.resume();
    }

    playNote();
    musicTimer = window.setInterval(playNote, 1450);
    musicToggle.setAttribute("aria-pressed", "true");
    musicLabel.textContent = "إيقاف الموسيقى";
    musicIcon.textContent = "Ⅱ";
    musicStatus.textContent = "الموسيقى الهادئة تعمل الآن.";
  } catch (error) {
    musicStatus.textContent = "تعذّر تشغيل الموسيقى. جرّبي مرة أخرى أو استخدمي متصفحًا آخر.";
    console.error("Could not start optional music:", error);
  }
});