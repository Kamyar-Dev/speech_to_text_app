document.addEventListener("DOMContentLoaded", () => {
  // -----------------------------
  // Audio Recording Elements & Variables
  // -----------------------------
  let mediaRecorder, audioChunks = [];
  const recordBtn = document.getElementById("record-btn");
  const stopBtn = document.getElementById("stop-btn");
  const resetBtn = document.getElementById("reset-btn");
  const sendBtn = document.getElementById("send-btn");
  const timerEl = document.getElementById("timer");
  const audioPlayback = document.getElementById("audio-playback");

  let recording = false;
  let timerInterval, seconds = 0;
  let startTime = 0, pausedTime = 0;

  // -----------------------------
  // Timer Functions
  // -----------------------------
  function updateTimer() {
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    timerEl.textContent = `${mins}:${secs}`;
  }

  function startTimer() {
    startTime = Date.now() - pausedTime;
    timerInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      seconds = Math.floor(elapsed / 1000);
      const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
      const secs = String(seconds % 60).padStart(2, '0');
      timerEl.textContent = `${mins}:${secs}`;
    }, 500);
  }

  function stopTimer() {
    clearInterval(timerInterval);
    pausedTime = Date.now() - startTime;
  }

  // -----------------------------
  // Recording Start / Pause / Resume
  // -----------------------------
  recordBtn.addEventListener("click", async () => {
    if (!mediaRecorder) {
      // First-time recording setup
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder = new MediaRecorder(stream);
      audioChunks = [];

      // Capture audio data
      mediaRecorder.ondataavailable = e => audioChunks.push(e.data);

      // When stopped, create audio preview
      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        audioPlayback.src = audioUrl;
        audioPlayback.style.display = "block";
        sendBtn.disabled = false;

        sendBtn.onclick = () => sendAudio(audioBlob);
      };

      // Start recording
      mediaRecorder.start();
      startTimer();
      showRecordingIndicator();
      recording = true;
      recordBtn.textContent = "⏸ توقف موقت";
      stopBtn.disabled = false;
      resetBtn.disabled = false;

    } else if (mediaRecorder.state === "recording") {
      // Pause recording
      mediaRecorder.pause();
      stopTimer();
      hideRecordingIndicator();
      recordBtn.textContent = "▶️ ادامه ضبط";
      recording = false;

    } else if (mediaRecorder.state === "paused") {
      // Resume recording
      mediaRecorder.resume();
      startTimer();
      showRecordingIndicator();
      recordBtn.textContent = "⏸ توقف موقت";
      recording = true;
    }
  });

  // -----------------------------
  // Stop Recording
  // -----------------------------
  stopBtn.addEventListener("click", () => {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
      stopTimer();
      pausedTime = 0;
      seconds = 0;
      hideRecordingIndicator();
      recordBtn.textContent = "🎙 شروع ضبط";
      recording = false;
    }
  });

  // -----------------------------
  // Reset Recording
  // -----------------------------
  resetBtn.addEventListener("click", () => {
    audioChunks = [];
    audioPlayback.src = "";
    audioPlayback.style.display = "none";
    sendBtn.disabled = true;
    stopTimer();
    pausedTime = 0;
    seconds = 0;
    timerEl.textContent = "00:00";
    recordBtn.textContent = "🎙 شروع ضبط";

    if (mediaRecorder) {
      mediaRecorder.stream.getTracks().forEach(track => track.stop());
      mediaRecorder = null;
    }

    recording = false;
    hideRecordingIndicator();
  });

  // -----------------------------
  // Send Audio to Server
  // -----------------------------
  function sendAudio(blob) {
    document.getElementById("processing-container").style.display = "block";
    document.getElementById("spinner").style.display = "block";
    document.getElementById("checkmark").style.display = "none";
    document.getElementById("success-message").style.display = "none";

    const formData = new FormData();
    formData.append("audio", blob, "recorded.webm");

    fetch("/record", { method: "POST", body: formData })
      .then(res => res.text())
      .then(text => {
        document.getElementById("output-text").value = text;
        document.getElementById("spinner").style.display = "none";
        document.getElementById("checkmark").style.display = "block";
        document.getElementById("success-message").style.display = "block";
        document.getElementById("processing-text").innerText = "";
      })
      .catch(() => {
        document.getElementById("spinner").style.display = "none";
        document.getElementById("processing-text").innerText = "❌ خطا در ارسال صدا.";
      });
  }
});

// -----------------------------
// Recording Indicator Controls
// -----------------------------
function showRecordingIndicator() {
  document.getElementById("recording-indicator").style.display = "inline-block";
}

function hideRecordingIndicator() {
  document.getElementById("recording-indicator").style.display = "none";
}
