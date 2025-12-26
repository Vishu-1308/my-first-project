function sendMessage() {
    let inputBox = document.getElementById("userInput");
    let userText = inputBox.value.trim();
    if (userText === "") return;

    let chatbox = document.getElementById("chatbox");

    // Display user's message
    let userMessage = document.createElement("p");
    userMessage.textContent = "You: " + userText;
    chatbox.appendChild(userMessage);

    // Simple bot responses
    let botMessage = document.createElement("p");
    if (userText.toLowerCase().includes("hi") || userText.toLowerCase().includes("hello")) {
        botMessage.textContent = "Bot: Hello! How are you?";
    } else if (userText.toLowerCase().includes("how are you")) {
        botMessage.textContent = "Bot: I am fine, thank you!";
    } else if (userText.toLowerCase().includes("bye")) {
        botMessage.textContent = "Bot: Goodbye!";
    } else {
        botMessage.textContent = "Bot: Sorry, I don't understand that.";
    }

    chatbox.appendChild(botMessage);
    inputBox.value = "";  // Clear input
    chatbox.scrollTop = chatbox.scrollHeight;  // Auto-scroll
}
