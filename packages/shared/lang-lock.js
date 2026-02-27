(function (global) {
  function stripLatin(text) {
    return (text || '')
      .toString()
      .replace(/[A-Za-z]+/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function enforce(targetLang, text) {
    const s = (text || '').toString();
    if (targetLang === 'zh') return stripLatin(s);
    return s;
  }

  global.AI0LangLock = { enforce };
})(window);

