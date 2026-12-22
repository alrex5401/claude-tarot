// 詢問 Gemini：Gemini 網頁沒有公開的「網址帶問題」用法，所以先複製、再開 Gemini 讓使用者貼上。
// 複製與開窗要在同一次點擊裡同步做完（中間不可以 await），不然瀏覽器會擋新分頁。
(function () {
  'use strict';

  const GEMINI_URL = 'https://gemini.google.com/app';

  function copySync(text) {
    const active = document.activeElement;
    const box = document.createElement('textarea');
    box.value = text;
    box.readOnly = true;               // 手機上不要跳出鍵盤
    box.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px;';
    document.body.appendChild(box);
    let ok = false;
    try {
      box.focus({ preventScroll: true });
      box.select();
      box.setSelectionRange(0, text.length);
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    box.remove();
    if (active && active.focus) active.focus({ preventScroll: true });
    return ok;
  }

  // 回傳 true＝已複製並開新分頁；false＝複製失敗，沒有開 Gemini
  function open(text) {
    if (!text || !copySync(text)) return false;
    window.open(GEMINI_URL, '_blank', 'noopener,noreferrer');
    return true;
  }

  window.TarotAskGemini = { open };
})();
