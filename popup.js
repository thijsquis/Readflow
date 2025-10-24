// popup.js
document.addEventListener('DOMContentLoaded', () => {
  const enableToggle = document.getElementById('enableToggle');
  const fontSelect = document.getElementById('fontSelect');
  const fontSize = document.getElementById('fontSize');
  const saveBtn = document.getElementById('saveBtn');
  const status = document.getElementById('status');

  // Laad bestaande instellingen
  chrome.storage.sync.get(
    { enabled: true, font: 'OpenDyslexic', size: 16 },
    (settings) => {
      enableToggle.checked = settings.enabled;
      fontSelect.value = settings.font;
      fontSize.value = settings.size;
    }
  );

  saveBtn.addEventListener('click', async () => {
    const settings = {
      enabled: enableToggle.checked,
      font: fontSelect.value,
      size: parseInt(fontSize.value, 10),
    };

    // Sla instellingen op
    chrome.storage.sync.set(settings, () => {
      status.textContent = 'Instellingen opgeslagen!';
      setTimeout(() => (status.textContent = ''), 1500);
    });

    // Pas meteen toe op actieve tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.tabs.sendMessage(tab.id, {
      action: 'updateFontSettings',
      settings,
    });
  });
});
