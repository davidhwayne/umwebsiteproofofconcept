document.addEventListener('DOMContentLoaded', () => {
  const bodyId = document.body.id;

  // ===== HOMEPAGE LOGIC =====
  if (bodyId === 'home-page') {
    const prompts = [
      "How do I apply?",
      "Where can I find my advisor?",
      "What’s the deadline to register?",
      "How do I get a 'Cane Card?",
      "How do I reset my password?",
      "Where do I view my courses?",
      "What are the graduate programs?"
    ];

    let current = 0;
    const textElement = document.getElementById("rotating-text");

    if (textElement) {
      setInterval(() => {
        current = (current + 1) % prompts.length;
        textElement.innerHTML = `<em>${prompts[current]}</em>`;
      }, 3000);
    }

    const chatForm = document.getElementById("chat-form");
    const chatInput = document.getElementById("chat-input");

    if (chatForm && chatInput) {
      chatForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const input = chatInput.value.trim();
        if (input) {
          window.location.href = `chat.html?question=${encodeURIComponent(input)}`;
        }
      });
    }
  }

  // ===== CHAT PAGE LOGIC =====
  if (bodyId === 'chat-page') {
    const chatForm = document.getElementById('chat-form');
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');

    const params = new URLSearchParams(window.location.search);
    const question = params.get("question");

    let questionHandled = false;

    // Show preloaded question if exists
    if (question) {
      questionHandled = true;

      // Display user message
      const userMsg = document.createElement('div');
      userMsg.classList.add('message', 'user');
      userMsg.textContent = question;
      chatMessages.appendChild(userMsg);

      // Display AI response
      const aiMsg = document.createElement('div');
      aiMsg.classList.add('message', 'ai');
      aiMsg.textContent = "Thanks for your question! Here's where to start looking...";
      chatMessages.appendChild(aiMsg);

      chatMessages.scrollTop = chatMessages.scrollHeight;

      // Clear input
      userInput.value = '';

      // Remove query string from URL to prevent duplicate display
      if (history.replaceState) {
        const cleanURL = window.location.origin + window.location.pathname;
        history.replaceState(null, '', cleanURL);
      }
    }

    // Handle new manual submissions only
    chatForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = userInput.value.trim();
      if (!input || questionHandled) {
        questionHandled = false; // reset after first run
        return;
      }

      // Display user message
      const userMsg = document.createElement('div');
      userMsg.classList.add('message', 'user');
      userMsg.textContent = input;
      chatMessages.appendChild(userMsg);

      // Display AI response
      const aiMsg = document.createElement('div');
      aiMsg.classList.add('message', 'ai');
      aiMsg.textContent = "That’s a great question! You can visit miami.edu or navigate to the relevant campus site for details.";
      chatMessages.appendChild(aiMsg);

      chatMessages.scrollTop = chatMessages.scrollHeight;
      userInput.value = '';
    });
  }
});
