// ============================================================================
// STAR DIRECTOR — AI Entertainment Career Assistant
// ============================================================================

window.SD = window.SD || {};

SD.assistantState = {
  sessionId: '',
  history: []
};

SD.appendAssistantBubble = (sender, text) => {
  const box = document.getElementById('assistantMessages');
  if (!box) return;
  const el = document.createElement('div');
  el.className = `chat-bubble ${sender}`;
  el.innerHTML = sender === 'assistant' ? SD.renderMarkdown(text) : SD.escapeHtml(text);
  box.appendChild(el);
  box.scrollTop = box.scrollHeight;
};

SD.askAssistant = async (message) => {
  const trimmed = String(message || '').trim();
  if (!trimmed) return;

  SD.appendAssistantBubble('user', trimmed);
  SD.assistantState.history.push({ sender: 'user', message: trimmed });

  try {
    const data = await SD.api('/api/assistant/chat', {
      method: 'POST',
      body: JSON.stringify({
        session_id: SD.assistantState.sessionId,
        message: trimmed,
        history: SD.assistantState.history.slice(-6)
      })
    });
    SD.assistantState.sessionId = data.session_id || SD.assistantState.sessionId;
    SD.appendAssistantBubble('assistant', data.reply);
    SD.assistantState.history.push({ sender: 'assistant', message: data.reply });
  } catch (err) {
    SD.appendAssistantBubble('assistant', `Sorry, I couldn't respond right now: ${err.message}`);
  }
};

SD.initAssistant = () => {
  SD.appendAssistantBubble(
    'assistant',
    `### Welcome to Star Director Career Assistant\nI'm here to guide you step-by-step across **Indian cinema (South & North)**, **Hollywood filmmaking**, **direction**, **acting**, **screenwriting**, **cinematography**, **Bigg Boss & reality shows**, **anchoring**, **auditions** and **safety**.\n\nWhat dream or question should we map out first?`
  );

  document.getElementById('assistantForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('assistantInput');
    const q = input.value;
    input.value = '';
    SD.askAssistant(q);
  });

  document.querySelectorAll('.quick-ask-btn').forEach((btn) => {
    btn.addEventListener('click', () => SD.askAssistant(btn.getAttribute('data-q')));
  });

  document.getElementById('fabAssistantBtn').addEventListener('click', () => {
    SD.navigate('assistant');
  });
};
