document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Active State
    const currentLocation = window.location.href;
    const menuItems = document.querySelectorAll('.nav-links a');
    menuItems.forEach(item => {
        if (item.href === currentLocation) {
            item.style.color = 'var(--primary-color)';
        }
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 2. AI Chatbot Interaction (for ai-helper.html)
    const chatInput = document.querySelector('.chat-input input');
    const sendBtn = document.querySelector('.chat-input button');
    const chatMessages = document.querySelector('.chat-messages');

    if (chatInput && sendBtn && chatMessages) {
        // Auto-scroll to bottom on load
        chatMessages.scrollTop = chatMessages.scrollHeight;

        function addMessage(text, isUser = false) {
            const msgDiv = document.createElement('div');
            msgDiv.className = `message ${isUser ? 'user-msg' : 'bot-msg'}`;

            const content = isUser
                ? `<p>${text}</p>`
                : `<p style="margin-bottom: 5px;"><strong>FitBot 🤖</strong></p><p>${text}</p>`;

            msgDiv.innerHTML = content;
            chatMessages.appendChild(msgDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        function handleChat() {
            const userText = chatInput.value.trim();
            if (!userText) return;

            // Add user message
            addMessage(userText, true);
            chatInput.value = '';

            // Simulate AI thinking delay
            setTimeout(() => {
                const responses = [
                    "That sounds like a great goal! Consistency is key.",
                    "Make sure to stay hydrated while doing that.",
                    "I recommend adding some protein to your next meal to help with recovery.",
                    "Great job! Would you like a customized workout plan for that?",
                    "Don't forget to warm up before starting heavy exercises!",
                    "Your progress is looking amazing based on your recent logs."
                ];
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                addMessage(randomResponse, false);
            }, 1000);
        }

        sendBtn.addEventListener('click', handleChat);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleChat();
        });
    }

    // 3. Animated Counter for Trackers (for trackers.html)
    const stats = document.querySelectorAll('.card div[style*="font-size: 3rem"]');
    if (stats.length > 0) {
        stats.forEach(stat => {
            const originalText = stat.innerText;
            const numericValue = parseFloat(originalText.replace(/,/g, '').replace(/[^\d.]/g, ''));
            const suffix = originalText.replace(/[0-9.,]/g, '').trim();

            let current = 0;
            const increment = numericValue / 50; // Speed of animation

            const timer = setInterval(() => {
                current += increment;
                if (current >= numericValue) {
                    current = numericValue;
                    clearInterval(timer);
                }
                // Format appropriately (integers vs decimals)
                if (Number.isInteger(numericValue)) {
                    stat.innerText = Math.round(current).toLocaleString();
                } else {
                    stat.innerText = current.toFixed(1) + (suffix ? suffix : '');
                }
            }, 20);
        });
    }

    // 4. Workout Start Buttons (for workouts.html)
    const workoutButtons = document.querySelectorAll('.card button');
    workoutButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.card');
            const workoutTitle = card.querySelector('h3').innerText;
            alert(`Starting ${workoutTitle}! Get ready... ⏱️`);
            btn.innerText = "In Progress...";
            btn.style.background = "var(--primary-color)";
            btn.style.color = "var(--bg-dark)";
        });
    });

    // 5. Auth Form Handling - REMOVED (Handled by js/auth.js)
});

