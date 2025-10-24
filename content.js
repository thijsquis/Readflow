// content.js

function applyDyslexieFont(settings) {
  const { enabled, font, size } = settings;

  // Verwijder eventueel bestaand style-element
  let existingStyle = document.getElementById('dyslexie-style');
  if (existingStyle) existingStyle.remove();

  if (!enabled) return; // extensie uitgeschakeld → niets doen

  // Maak nieuw style-element
  const style = document.createElement('style');
  style.id = 'dyslexie-style';

  // Bepaal font URL
  let fontUrl = '';
  let fontFormat = '';
  if (font === 'OpenDyslexic') {
    fontUrl = chrome.runtime.getURL('fonts/OpenDyslexic-Regular.otf');
    fontFormat = 'opentype';
  } else if (font === 'Lexend') {
    fontUrl = chrome.runtime.getURL('fonts/Lexend-Regular.ttf');
    fontFormat = 'truetype';
  } else {
    fontUrl = ''; // voor Arial of standaard fonts
    fontFormat = '';
  }

  // Bouw CSS
  let cssText = '';
  if (fontUrl) {
    cssText += `
      @font-face {
        font-family: '${font}';
        src: url('${fontUrl}') format('${fontFormat}');
      }
    `;
  }

  cssText += `
    * {
      font-family: '${font}', Arial, sans-serif !important;
      font-size: ${size}px !important;
    }
  `;

  style.innerHTML = cssText;
  document.head.appendChild(style);

  console.log("ReadFlow: font toegepast:", settings);
}

// Pas toe bij paginalaad
chrome.storage.sync.get(
  { enabled: true, font: 'OpenDyslexic', size: 16 },
  applyDyslexieFont
);

// Luister naar updates vanuit de popup
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === 'updateFontSettings') {
    console.log("ReadFlow: updateFontSettings ontvangen:", msg.settings);
    applyDyslexieFont(msg.settings);
  }
});
