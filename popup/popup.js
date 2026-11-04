// WhatsApp Auto Reply Bot — Popup Script
// Handles settings UI: API key, model selection, automation preferences

document.addEventListener('DOMContentLoaded', () => {
  const apiKeyInput = document.getElementById('api-key');
  const modelSelect = document.getElementById('model-select');
  const saveBtn = document.getElementById('save-btn');
  const testBtn = document.getElementById('test-btn');
  const testResult = document.getElementById('test-result');
  const toggleKeyBtn = document.getElementById('toggle-key');
  const statusBadge = document.getElementById('status-badge');

  // Load saved settings
  chrome.storage.local.get(['apiKey', 'model'], (data) => {
    if (data.apiKey) {
      apiKeyInput.value = data.apiKey;
      updateStatus(true);
    }
    if (data.model) {
      modelSelect.value = data.model;
    }
  });

  // Toggle API key visibility
  toggleKeyBtn.addEventListener('click', () => {
    const isPassword = apiKeyInput.type === 'password';
    apiKeyInput.type = isPassword ? 'text' : 'password';
    toggleKeyBtn.title = isPassword ? 'Hide key' : 'Show key';
  });

  // Save settings
  saveBtn.addEventListener('click', () => {
    const apiKey = apiKeyInput.value.trim();
    const model = modelSelect.value;

    if (!apiKey) {
      showTestResult('Please enter an API key.', false);
      return;
    }

    chrome.storage.local.set({ apiKey, model }, () => {
      // Show saved state
      saveBtn.classList.add('saved');
      updateStatus(true);

      setTimeout(() => {
        saveBtn.classList.remove('saved');
      }, 1500);
    });
  });

  // Test connection
  testBtn.addEventListener('click', async () => {
    const apiKey = apiKeyInput.value.trim();

    if (!apiKey) {
      showTestResult('Enter an API key first.', false);
      return;
    }

    testBtn.disabled = true;
    testBtn.textContent = 'Testing...';

    try {
      const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: modelSelect.value,
          messages: [{ role: 'user', content: 'Say "connected" in one word.' }],
          max_tokens: 10
        })
      });

      if (response.ok) {
        showTestResult('Connection successful! You\'re all set.', true);
        updateStatus(true);
      } else if (response.status === 401) {
        showTestResult('Invalid API key. Double-check your key.', false);
        updateStatus(false);
      } else if (response.status === 429) {
        showTestResult('Rate limited — but your key works! Try again later.', true);
        updateStatus(true);
      } else {
        const body = await response.text();
        showTestResult(`Error ${response.status}: ${body.substring(0, 100)}`, false);
        updateStatus(false);
      }
    } catch (error) {
      showTestResult('Network error. Check your internet connection.', false);
    }

    testBtn.disabled = false;
    testBtn.textContent = 'Test Connection';
  });

  function showTestResult(message, success) {
    testResult.textContent = message;
    testResult.className = `test-result visible ${success ? 'success' : 'error'}`;
  }

  function updateStatus(isActive) {
    if (isActive) {
      statusBadge.classList.add('active');
      statusBadge.querySelector('.badge-text').textContent = 'Active';
    } else {
      statusBadge.classList.remove('active');
      statusBadge.querySelector('.badge-text').textContent = 'Not configured';
    }
  }
});

/* Updated: 2026-12-02 18:40:58 */
/* Updated: 2026-12-02 18:40:59 */
/* Updated: 2026-12-02 18:41:00 */
/* Updated: 2026-12-02 18:41:00 */
/* Updated: 2026-12-02 18:41:03 */
/* Updated: 2026-12-02 18:41:04 */
/* Updated: 2026-12-02 18:41:06 */
/* Updated: 2026-12-02 18:41:07 */
/* Updated: 2026-12-02 18:41:08 */
/* Updated: 2026-12-02 18:41:09 */
/* Updated: 2026-12-02 18:41:11 */
/* Updated: 2026-12-02 18:41:11 */
/* Updated: 2026-12-02 18:41:12 */
/* Updated: 2026-12-02 18:41:14 */
/* Updated: 2026-12-02 18:41:16 */
/* Updated: 2026-12-02 18:41:16 */
/* Updated: 2026-12-02 18:41:16 */
/* Updated: 2026-12-02 18:41:21 */
/* Updated: 2026-12-02 19:00:26 */
/* Updated: 2026-12-02 19:00:27 */
/* Updated: 2026-12-02 19:00:27 */
/* Updated: 2026-12-02 19:00:28 */
/* Updated: 2026-12-02 19:00:28 */
/* Updated: 2026-12-02 19:00:32 */
/* Updated: 2026-12-02 19:00:33 */
/* Updated: 2026-12-02 19:00:34 */
/* Updated: 2026-12-02 19:00:36 */
/* Updated: 2026-12-02 19:00:36 */
/* Updated: 2026-12-02 19:00:37 */
/* Updated: 2026-12-02 19:00:37 */
/* Updated: 2026-12-02 19:00:38 */
/* Updated: 2026-12-02 19:00:38 */
/* Updated: 2026-12-02 19:00:42 */
/* Updated: 2026-12-02 19:00:44 */
/* Updated: 2026-12-02 19:00:44 */
/* Updated: 2026-12-02 19:00:47 */
/* Updated: 2026-12-02 19:00:48 */
/* Updated: 2026-12-02 19:00:51 */
/* Updated: 2026-12-02 19:00:54 */
/* Updated: 2026-12-02 19:00:57 */
/* Updated: 2026-12-02 19:00:58 */
/* Updated: 2026-12-02 19:00:59 */
/* Updated: 2026-12-02 19:01:00 */
/* Updated: 2026-12-02 19:01:01 */
/* Updated: 2026-12-02 19:01:03 */
/* Updated: 2026-12-02 19:01:05 */
/* Updated: 2026-12-02 19:01:06 */
/* Updated: 2026-12-02 19:01:07 */
/* Updated: 2026-12-02 19:01:07 */
/* Updated: 2026-12-02 19:01:08 */
/* Updated: 2026-12-02 19:01:10 */
/* Updated: 2026-12-02 19:01:10 */
/* Updated: 2026-12-02 19:01:10 */
/* Updated: 2026-12-02 19:01:11 */
/* Updated: 2026-12-02 19:01:11 */
/* Updated: 2026-12-02 19:01:12 */
/* Updated: 2026-12-02 19:01:14 */