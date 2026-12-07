const chat = document.getElementById("chat");
const form = document.getElementById("chat-form");
const input = document.getElementById("message");

function addMessage(text, who) {
  const div = document.createElement("div");
  div.className = "message " + who;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

const replies = [
  "Great question! I am a demo AI. Soon you can connect me to Google AI Studio.",
  "I can help you learn HTML, CSS, JavaScript, and how AI apps work.",
  "Try asking: What is an AI model? or Give me a website project idea.",
  "You can build amazing things step by step. Keep learning!"
];

form.addEventListener("submit", function(event) {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, "user");
  input.value = "";
  setTimeout(function() {
    const reply = replies[Math.floor(Math.random() * replies.length)];
    addMessage(reply, "ai");
  }, 500);
});

addMessage("Hello Creative Lines! Welcome to Creative AI. Ask me anything.", "ai");