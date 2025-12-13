// -----------------------------
// 1. AI "Brain" using Closure
// -----------------------------
function createAI() {
    let memory = [];

    return async function respond(userMessage) {

        memory.push({ role: "user", text: userMessage });

        // Fake thinking delay
        await new Promise(res => setTimeout(res, 800 + Math.random() * 800));

        // Very simple logic (you can improve it)
        let aiResponse = "";

        if (userMessage.includes("hello") || userMessage.includes("hi")) {
            aiResponse = "Hello! How can I assist you today?";
        } 
        else if (userMessage.includes("who are you")) {
            aiResponse = "I'm a AI Chatbot made in JavaScript!";
        } 
        else if (userMessage.includes("date") || userMessage.includes("time")) {
            aiResponse = "Current time is " + new Date().toLocaleTimeString();
        } 
        else {
            aiResponse = "Interesting... tell me more about that!";
        }

        memory.push({ role: "ai", text: aiResponse });
        return aiResponse;
    };
}

const ai = createAI();

// -----------------------------
// 2. DOM elements
// -----------------------------
const chatBox = document.getElementById("chat-box");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// -----------------------------
// 3. Render messages
// -----------------------------
function addMessage(text, className) {
    const msg = document.createElement("div");
    msg.className = `message ${className}`;
    msg.innerText = text;

    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// -----------------------------
// 4. Typing Indicator
// -----------------------------
function showTyping() {
    const typing = document.createElement("div");
    typing.id = "typing";
    typing.className = "message ai-msg typing";
    typing.innerText = "AI is typing...";

    chatBox.appendChild(typing);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function removeTyping() {
    const typing = document.getElementById("typing");
    if (typing) typing.remove();
}

// -----------------------------
// 5. Handle Send Message
// -----------------------------
async function handleSend() {
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "user-msg");
    input.value = "";

    showTyping();

    const response = await ai(text);

    removeTyping();
    addMessage(response, "ai-msg");
}

sendBtn.addEventListener("click", handleSend);

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleSend();
});
