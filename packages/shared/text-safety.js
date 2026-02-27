(function (global) {
  function escapeHtml(str) {
    return (str || '')
      .toString()
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toSafeHtml(text) {
    return escapeHtml(text).replace(/\n/g, '<br>');
  }

  global.AI0TextSafety = { toSafeHtml };
})(window);

