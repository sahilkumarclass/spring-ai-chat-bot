const chatForm = document.getElementById("chat-from");
const userInput = document.getElementById("user-prompt");
const chatMessages = document.getElementById("chat-messages");
const sendButton = document.getElementById("send-button");

const API_URL = "http://localhost:8080/api/v1/ai/chat";

// Handle form submission
chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = userInput.value.trim();

  if (!message) {
    return;
  }

  // Display user message
  addMessage("You", message);

  userInput.value = "";

  // Disable button
  sendButton.disabled = true;
  sendButton.textContent = "Thinking...";

  try {
    // Send request to Spring Boot
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: message,
      }),
    });

    // Check HTTP status
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    // Read response as text first
    const aiReply = await response.text();

    console.log("AI Response:", aiReply);

    if (!aiReply || !aiReply.trim()) {
      throw new Error("Empty response received from AI");
    }

    // Display AI response
    addMessage("Sahil AI", aiReply);
  } catch (error) {
    console.error("Chat Error:", error);

    addMessage("Sahil AI", `Error: ${error.message}`);
  } finally {
    sendButton.disabled = false;
    sendButton.textContent = "Ask AI";

    userInput.focus();
  }
});

// Display chat messages
function addMessage(sender, message) {
  const messageElement = document.createElement("p");

  messageElement.classList.add("chat-message");

  if (sender === "You") {
    messageElement.classList.add("user-message");
  } else {
    messageElement.classList.add("ai-message");
  }

  messageElement.textContent = `${sender}: ${message}`;

  chatMessages.appendChild(messageElement);

  chatMessages.scrollTop = chatMessages.scrollHeight;
}
