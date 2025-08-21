document.addEventListener("DOMContentLoaded", () => {
  // -----------------------------
  // File Selection & Display
  // -----------------------------
  const fileInput = document.getElementById("file-input");
  const browseBtn = document.getElementById("browse-btn");
  const sendBtn = document.getElementById("send-btn");
  const fileNameDisplay = document.getElementById("file-name");

  browseBtn.addEventListener("click", () => fileInput.click());

  fileInput.addEventListener("change", () => {
    if (fileInput.files.length > 0) {
      fileNameDisplay.textContent = fileInput.files[0].name;
      sendBtn.disabled = false;
    }
  });
});

// -----------------------------
// Auto Text Direction (RTL/LTR)
// -----------------------------
const outputText = document.getElementById("output-text");
outputText.addEventListener("input", () => {
  const text = outputText.value.trim();
  const isRTL = /^[\u0600-\u06FF\s]+$/.test(text);
  outputText.style.direction = isRTL ? "rtl" : "ltr";
});

// -----------------------------
// Upload File via AJAX
// -----------------------------
function uploadFile() {
  const fileInput = document.getElementById("file-input");
  const file = fileInput.files[0];

  if (!file) {
    alert("لطفاً یک فایل صوتی انتخاب کنید.");
    return;
  }

  // Show processing UI
  document.getElementById("processing-container").style.display = "block";
  document.getElementById("spinner").style.display = "block";
  document.getElementById("checkmark").style.display = "none";
  document.getElementById("success-message").style.display = "none";

  const formData = new FormData();
  formData.append("audio", file);

  const xhr = new XMLHttpRequest();
  xhr.open("POST", "/upload", true);

  xhr.onload = function () {
    const spinner = document.getElementById("spinner");
    const checkmark = document.getElementById("checkmark");
    const successMessage = document.getElementById("success-message");
    const processingText = document.getElementById("processing-text");

    spinner.style.display = "none";

    if (xhr.status === 200) {
      const text = xhr.responseText;
      outputText.value = text;

      // Detect language direction
      const isRTL = /^[\u0600-\u06FF\s]+$/.test(text);
      outputText.style.direction = isRTL ? "rtl" : "ltr";

      checkmark.style.display = "block";
      successMessage.style.display = "block";
      processingText.innerText = "";
    } else {
      processingText.innerText = `❌ ${xhr.responseText}`;
    }
  };

  xhr.onerror = function () {
    document.getElementById("spinner").style.display = "none";
    document.getElementById("processing-text").innerText = "❌ خطای شبکه یا اتصال به سرور.";
  };

  xhr.send(formData);
}

// -----------------------------
// Submit Event Listener
// -----------------------------
document.getElementById("upload-form").addEventListener("submit", function (e) {
  e.preventDefault();
  uploadFile();
});
