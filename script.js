const API_URL = "https://phishing-detector-backend-ggnl.onrender.com/predict";

const urlInput = document.getElementById("urlInput");
const checkBtn = document.getElementById("checkBtn");
const loading = document.getElementById("loading");
const resultCard = document.getElementById("result");
const resultIcon = document.getElementById("resultIcon");
const resultLabel = document.getElementById("resultLabel");
const resultConfidence = document.getElementById("resultConfidence");
const resultUrl = document.getElementById("resultUrl");
const errorBox = document.getElementById("errorBox");
const errorMessage = document.getElementById("errorMessage");

checkBtn.addEventListener("click", analyzeUrl);
urlInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") analyzeUrl();
});

async function analyzeUrl() {
  const url = urlInput.value.trim();

  // Reset previous states
  resultCard.classList.add("hidden");
  errorBox.classList.add("hidden");

  if (!url) {
    showError("Please enter a URL to analyze.");
    return;
  }

  loading.classList.remove("hidden");
  checkBtn.disabled = true;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: url }),
    });

    const data = await response.json();

    loading.classList.add("hidden");
    checkBtn.disabled = false;

    if (!response.ok) {
      showError(data.error || "Something went wrong. Please try again.");
      return;
    }

    showResult(data);
  } catch (err) {
    loading.classList.add("hidden");
    checkBtn.disabled = false;
    showError("Could not connect to the server. Make sure the backend is running.");
  }
}

function showResult(data) {
  resultCard.classList.remove("hidden", "legitimate", "phishing");

  if (data.prediction === "Legitimate") {
    resultCard.classList.add("legitimate");
    resultIcon.textContent = "✅";
    resultLabel.textContent = "Legitimate Website";
  } else {
    resultCard.classList.add("phishing");
    resultIcon.textContent = "⚠️";
    resultLabel.textContent = "Phishing Website Detected";
  }

  resultConfidence.textContent = `Confidence: ${data.confidence}`;
  resultUrl.textContent = data.url;
}

function showError(message) {
  errorBox.classList.remove("hidden");
  errorMessage.textContent = message;
}