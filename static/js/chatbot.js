function toggleChat() {
    const body = document.getElementById('chatbot-body');
    body.style.display = body.style.display === 'block' ? 'none' : 'block';
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    if (!message) return;

    const messages = document.getElementById('chat-messages');
    messages.innerHTML += `<div class="user-message">${message}</div>`;

    // Simple FAQ responses
    let response = "Sorry, I don't understand. Please contact the placement coordinator.";
    const lower = message.toLowerCase();
    if (lower.includes('company') || lower.includes('apply')) {
        response = "To apply for companies, login and click 'Apply Now' on the Companies page.";
    } else if (lower.includes('test') || lower.includes('exam')) {
        response = "Check the Tests section for available placement tests.";
    } else if (lower.includes('material') || lower.includes('study')) {
        response = "Download preparation materials from the Materials section.";
    } else if (lower.includes('resume')) {
        response = "Upload your resume from your Profile page.";
    }

    setTimeout(() => {
        messages.innerHTML += `<div class="bot-message">${response}</div>`;
        messages.scrollTop = messages.scrollHeight;
    }, 800);

    input.value = '';
}