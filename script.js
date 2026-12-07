const chat = document.getElementById("chat");
const form = document.getElementById("chat-form");
const input = document.getElementById("message");
const keyInput = document.getElementById("api-key");
const language = document.getElementById("language");

keyInput.value = localStorage.getItem("bangladeshi_ai_key") || "";
keyInput.addEventListener("change", () => {
  localStorage.setItem("bangladeshi_ai_key", keyInput.value.trim());
});

function addMessage(text, who) {
  const div = document.createElement("div");
  div.className = "message " + who;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

async function askGemini(question) {
  const apiKey = keyInput.value.trim();
  if (!apiKey) {
    addMessage("Please paste your Gemini API key above first. Get one free from Google AI Studio.", "error");
    return;
  }

  const lang = language.value === "bn"
    ? "বাংলা ভাষায় উত্তর দাও।"
    : "Reply in English.";

  const systemPrompt = `You are Bangladeshi AI, a helpful, safe, student-friendly assistant. ${lang} Give clear, accurate answers. When the topic relates to Bangladesh, use reliable and up-to-date information. Do not help with harmful, illegal, sexual, or dangerous requests.`;

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: "user", parts: [{ text: question }] }]
      })
    }
  );

  const data = await response.json();
  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!response.ok || !reply) {
    addMessage("Sorry, I could not get an answer. Check your API key, internet connection, and whether your key has permission for Gemini.", "error");
    return;
  }

  addMessage(reply, "ai");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question) return;

  addMessage(question, "user");
  input.value = "";
  addMessage("Thinking...", "ai");

  try {
    chat.lastChild.remove();
    await askGemini(question);
  } catch (error) {
    addMessage("Connection problem. Please check your internet and try again.", "error");
  }
});

addMessage("স্বাগতম! Welcome to Bangladeshi AI. Ask me anything about Bangladesh, school, or the world.", "ai");