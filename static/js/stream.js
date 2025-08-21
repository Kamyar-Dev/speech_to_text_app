document.addEventListener("DOMContentLoaded", () => {
  // -----------------------------
  // Microphone Elements & State
  // -----------------------------
  const micCircle = document.querySelector('.mic-circle');
  const micIcon = document.querySelector('.mic-icon');
  const outputText = document.getElementById('output-text');
  let isRecording = false;
  let spacePressed = false;

  // -----------------------------
  // Beep Sound Utility
  // -----------------------------
  function playBeep(src) {
    const audio = new Audio(src);
    audio.play().catch(() => {}); // Ignore blocked playback errors
  }

  // -----------------------------
  // Recording Visual Feedback
  // -----------------------------
  function startRecordingVisual() {
    if (isRecording) return;
    isRecording = true;
    micCircle.style.animationPlayState = 'running';
    micIcon.style.color = 'red';
    playBeep('../static/sounds/start.mp3');
    document.getElementById('recording-status').textContent = '[شروع ضبط زنده...]';
  }

  function stopRecordingVisual() {
    if (!isRecording) return;
    isRecording = false;
    micCircle.style.animationPlayState = 'paused';
    micIcon.style.color = 'var(--accent)';
    playBeep('../static/sounds/stop.mp3');
    document.getElementById('recording-status').textContent = '[ضبط متوقف شد]';
  }

  // -----------------------------
  // Audio Recorder Setup
  // -----------------------------
  let mediaRecorder;
  let audioChunks = [];

  async function initRecorder() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);

    mediaRecorder.ondataavailable = (e) => {
      audioChunks.push(e.data);
    };

    mediaRecorder.onstop = async () => {
      const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
      audioChunks = [];

      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.webm');

      try {
        const res = await fetch('/stream', { method: 'POST', body: formData });
        const text = await res.text();
        document.getElementById('output-text').value += text + "\n";
      } catch (err) {
        console.error('خطا در ارسال صدا:', err);
      }
    };
  }

  initRecorder();

  // -----------------------------
  // Combined Start & Stop Logic (Recorder + Visual)
  // -----------------------------
  const originalStartRecording = startRecordingVisual;
  startRecordingVisual = function () {
    originalStartRecording();
    if (mediaRecorder && mediaRecorder.state !== "recording") {
      mediaRecorder.start();
    }
  };

  const originalStopRecording = stopRecordingVisual;
  stopRecordingVisual = function () {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
    }
    originalStopRecording();
  };

  // -----------------------------
  // Keyboard Controls (Space / Shift+R)
  // -----------------------------
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !spacePressed) {
      e.preventDefault();
      spacePressed = true;
      startRecordingVisual();
    }
    if (e.shiftKey && e.code === 'KeyR') {
      isRecording ? stopRecordingVisual() : startRecordingVisual();
    }
  });

  document.addEventListener('keyup', (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      spacePressed = false;
      stopRecordingVisual();
    }
  });
});

