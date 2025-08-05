
function submitOrder() {
  const order = document.getElementById("orderInput").value;

  fetch("/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ order: order })
  })
  .then(res => res.json())
  .then(data => {
    const msg = data[0]?.confirmation || "❌ Could not get confirmation.";
    document.getElementById("output").innerHTML = `<br><strong>${msg}</strong>`;
    document.getElementById("output").style.display = "block";
      // 🔊 Speak out the message
  speakResponse(msg);
  })
  .catch(error => {
    document.getElementById("output").innerText = "❌ Error receiving confirmation.";
    console.error(error);
  });
}

function speakResponse(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.pitch = 1.1;  // slight uplift
  utterance.rate = 0.95;  // slower = more human
  utterance.volume = 1;

  // Optional: pick a more human-like voice
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(voice => voice.name.includes("Google") || voice.name.includes("Jenny"));
  if (preferred) utterance.voice = preferred;

  window.speechSynthesis.cancel(); // cancel existing speech
  window.speechSynthesis.speak(utterance);
}





function startRecording() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = 'en-US';
  recognition.start();

  recognition.onresult = function(event) {
    const spokenText = event.results[0][0].transcript;
    document.getElementById("orderInput").value = spokenText;
    submitOrder();
  };

  recognition.onerror = function(event) {
    document.getElementById("output").innerText = "❌ Error capturing voice";
  };
}
