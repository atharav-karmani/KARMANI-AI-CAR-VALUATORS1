/**
 * SACH AI (Smart Automotive Companion Hub) Chatbot Integration Script
 * Implements a premium, responsive glassmorphic chat widget.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. DYNAMIC DOM INJECTION
    const chatContainer = document.createElement('div');
    chatContainer.id = 'sach-chatbot-root';
    chatContainer.innerHTML = `
        <!-- Floating circular chatbot button -->
        <button class="sach-chat-trigger" id="sachTrigger" title="Chat with SACH AI">
            <i class="fa-solid fa-comments"></i>
        </button>

        <!-- Modern glassmorphism chat window -->
        <div class="sach-chat-window" id="sachWindow">
            <!-- Header -->
            <div class="sach-chat-header">
                <div class="sach-chat-title-group">
                    <div class="sach-chat-avatar">S</div>
                    <div class="sach-chat-title-info">
                        <h4 class="sach-chat-name">SACH AI</h4>
                        <span class="sach-chat-status">Online Assistant</span>
                    </div>
                </div>
                <div class="sach-chat-header-actions">
                    <button class="sach-chat-header-btn" id="sachClearBtn" title="Clear Chat History">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                    <button class="sach-chat-header-btn" id="sachDownloadBtn" title="Download Conversation">
                        <i class="fa-solid fa-download"></i>
                    </button>
                    <button class="sach-chat-header-btn" id="sachCloseBtn" title="Close Chat">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
            </div>

            <!-- Messages Box -->
            <div class="sach-chat-body" id="sachChatBody">
                <!-- Messages will be injected here -->
            </div>

            <!-- Footer / Input bar -->
            <div class="sach-chat-footer">
                <div class="sach-chat-input-wrapper">
                    <textarea id="sachInputField" class="sach-chat-input-field" placeholder="Ask about valuations, specs, compare..." rows="1"></textarea>
                    <button id="sachSendBtn" class="sach-chat-send-btn">
                        <i class="fa-solid fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(chatContainer);

    // 2. ELEMENT SELECTORS
    const triggerBtn = document.getElementById('sachTrigger');
    const chatWindow = document.getElementById('sachWindow');
    const closeBtn = document.getElementById('sachCloseBtn');
    const clearBtn = document.getElementById('sachClearBtn');
    const downloadBtn = document.getElementById('sachDownloadBtn');
    const chatBody = document.getElementById('sachChatBody');
    const inputField = document.getElementById('sachInputField');
    const sendBtn = document.getElementById('sachSendBtn');

    // 3. WELCOME MESSAGE DATA
    const welcomeHTML = `
        👋 Hello! I'm <strong>SACH AI</strong>.<br>
        Your <em>Smart Automotive Companion Hub</em>.<br>
        I can help you value vehicles, compare cars, explain specifications, estimate resale prices, and guide you through every feature of KARMANI AI.
        <div class="sach-chat-quick-actions-wrap">
            <button class="sach-chat-quick-btn" onclick="window.sachSendMessage('What is my car worth?')">
                🚗 Start Valuation
            </button>
            <button class="sach-chat-quick-btn" onclick="window.sachSendMessage('Compare Swift and Baleno')">
                🔍 Compare Cars
            </button>
            <button class="sach-chat-quick-btn" onclick="window.sachSendMessage('Show Audi')">
                🏷 Browse Brands
            </button>
            <button class="sach-chat-quick-btn" onclick="window.location.href='/dashboard'">
                📊 Dashboard
            </button>
            <button class="sach-chat-quick-btn" onclick="window.location.href='/favorites'">
                📄 My Reports
            </button>
            <button class="sach-chat-quick-btn" onclick="window.location.href='/contact'">
                ☎ Contact Support
            </button>
        </div>
    `;

    // 4. STORAGE KEYS
    const HISTORY_KEY = 'sach_chat_session_history';

    // 5. SESSION HISTORY LOADER
    function loadChatHistory() {
        const history = sessionStorage.getItem(HISTORY_KEY);
        if (history) {
            chatBody.innerHTML = history;
            attachCopyListeners();
            scrollToBottom();
        } else {
            appendMessage('assistant', welcomeHTML);
        }
    }

    function saveChatHistory() {
        sessionStorage.setItem(HISTORY_KEY, chatBody.innerHTML);
    }

    // 6. SCROLL HELPER
    function scrollToBottom() {
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    // 7. TIME STAMP HELPER
    function getFormattedTime() {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        minutes = minutes < 10 ? '0'+minutes : minutes;
        return `${hours}:${minutes} ${ampm}`;
    }

    // 8. MESSAGE APPEND ENGINE
    function appendMessage(sender, text) {
        const messageRow = document.createElement('div');
        messageRow.className = `sach-chat-message-row ${sender}`;
        
        const timestamp = getFormattedTime();
        
        let copyButtonHTML = '';
        if (sender === 'assistant') {
            copyButtonHTML = `
                <button class="sach-chat-copy-btn" title="Copy Response">
                    <i class="fa-regular fa-copy"></i>
                </button>
            `;
        }

        messageRow.innerHTML = `
            <div class="sach-chat-msg-bubble">
                <div class="sach-chat-msg-text">${text}</div>
                <span class="sach-chat-msg-time">${timestamp}</span>
                ${copyButtonHTML}
            </div>
        `;
        
        chatBody.appendChild(messageRow);
        attachCopyListeners();
        scrollToBottom();
        saveChatHistory();
    }

    // 9. COPY CLIPBOARD BINDINGS
    function attachCopyListeners() {
        const copyBtns = chatBody.querySelectorAll('.sach-chat-copy-btn');
        copyBtns.forEach(btn => {
            btn.onclick = (e) => {
                e.stopPropagation();
                const textDiv = btn.parentElement.querySelector('.sach-chat-msg-text');
                if (textDiv) {
                    const text = textDiv.innerText || textDiv.textContent;
                    navigator.clipboard.writeText(text).then(() => {
                        const icon = btn.querySelector('i');
                        icon.className = 'fa-solid fa-check';
                        icon.style.color = '#2ECC71';
                        setTimeout(() => {
                            icon.className = 'fa-regular fa-copy';
                            icon.style.color = '';
                        }, 2000);
                    }).catch(err => {
                        console.error('Failed to copy text: ', err);
                    });
                }
            };
        });
    }

    // 10. TYPING ANIMATION INDICATOR
    function showTypingIndicator() {
        const typingRow = document.createElement('div');
        typingRow.className = 'sach-chat-message-row assistant typing-indicator-row';
        typingRow.innerHTML = `
            <div class="sach-chat-typing-bubble">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        `;
        chatBody.appendChild(typingRow);
        scrollToBottom();
    }

    function removeTypingIndicator() {
        const typingRow = chatBody.querySelector('.typing-indicator-row');
        if (typingRow) {
            typingRow.remove();
        }
    }

    // 11. GLOBAL CHAT INTAKE HANDLER
    window.sachSendMessage = function(text) {
        if (!text || !text.trim()) return;
        
        appendMessage('user', text);
        showTypingIndicator();
        
        fetch('/api/sach-chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: text })
        })
        .then(response => response.json())
        .then(data => {
            removeTypingIndicator();
            appendMessage('assistant', data.response);
            
            // Handle optional backend-triggered redirections
            if (data.action === 'redirect' && data.url) {
                setTimeout(() => {
                    window.location.href = data.url;
                }, 2000);
            }
        })
        .catch(err => {
            removeTypingIndicator();
            appendMessage('assistant', "Oops! I'm having trouble connecting to the network right now. Please try again.");
            console.error("Chat error: ", err);
        });
    };

    // 12. TEXT AREA ENTER KEY HANDLING
    inputField.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            const val = inputField.value.trim();
            if (val) {
                window.sachSendMessage(val);
                inputField.value = '';
                inputField.rows = 1;
            }
        }
    });

    // Auto-expand textarea on typing
    inputField.addEventListener('input', () => {
        inputField.style.height = 'auto';
        inputField.style.height = (inputField.scrollHeight) + 'px';
        if (!inputField.value) {
            inputField.rows = 1;
            inputField.style.height = 'auto';
        }
    });

    sendBtn.addEventListener('click', () => {
        const val = inputField.value.trim();
        if (val) {
            window.sachSendMessage(val);
            inputField.value = '';
            inputField.style.height = 'auto';
        }
    });

    // 13. OPEN / CLOSE HANDLERS
    triggerBtn.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
        if (chatWindow.classList.contains('active')) {
            scrollToBottom();
            inputField.focus();
        }
    });

    closeBtn.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });

    // Close when escape is pressed
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            chatWindow.classList.remove('active');
        }
    });

    // 14. CLEAR CHAT
    clearBtn.addEventListener('click', () => {
        if (confirm('Clear chat history?')) {
            sessionStorage.removeItem(HISTORY_KEY);
            chatBody.innerHTML = '';
            appendMessage('assistant', welcomeHTML);
        }
    });

    // 15. DOWNLOAD CONVERSATION AS .TXT
    downloadBtn.addEventListener('click', () => {
        const messages = chatBody.querySelectorAll('.sach-chat-message-row');
        let txtContent = "SACH AI CONVERSATION HISTORY\n==============================\n\n";
        
        messages.forEach(msg => {
            const sender = msg.classList.contains('user') ? "USER" : "SACH AI";
            const textEl = msg.querySelector('.sach-chat-msg-text');
            const timeEl = msg.querySelector('.sach-chat-msg-time');
            
            if (textEl) {
                const text = textEl.innerText || textEl.textContent;
                const time = timeEl ? (timeEl.innerText || timeEl.textContent) : "";
                txtContent += `[${time}] ${sender}:\n${text}\n\n`;
            }
        });
        
        const blob = new Blob([txtContent], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'sach_chat_history.txt';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    });

    // 16. INITIALIZER
    loadChatHistory();
});
