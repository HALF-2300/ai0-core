(function () {
  const log = document.getElementById('log');
  const form = document.getElementById('form');
  const input = document.getElementById('input');

  function append(role, text) {
    const safe = window.AI0TextSafety ? window.AI0TextSafety.toSafeHtml(text) : text;
    const div = document.createElement('div');
    div.className = `msg msg-${role}`;
    div.innerHTML = safe;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = input.value.trim();
    if (!value) return;
    append('user', value);

    // Fake echo response with language lock helper
    let reply = `Echo: ${value}`;
    if (window.AI0LangLock) {
      reply = window.AI0LangLock.enforce('en', reply);
    }
    append('bot', reply);
    input.value = '';
  });
})();

