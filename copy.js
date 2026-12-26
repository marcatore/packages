const messages = {
  en: ['Copy', 'Copied', 'Text selected. Copy manually.'],
  it: ['Copia', 'Copiato', 'Testo selezionato. Copialo manualmente.'],
  ru: ['Копировать', 'Скопировано', 'Текст выделен. Скопируйте вручную.'],
};
const [label, success, manual] = messages[document.documentElement.lang] || messages.en;
const copyIcon = '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H6a3 3 0 0 0-3 3v7a2 2 0 0 0 2 2"/>';
const checkIcon = '<path d="m4 12 5 5L20 6"/>';

for (const code of document.querySelectorAll('pre > code')) {
  const pre = code.parentElement;
  const wrapper = document.createElement('div');
  wrapper.className = 'snippet';
  const button = document.createElement('button');
  button.type = 'button';
  button.title = label;
  button.setAttribute('aria-label', label);
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('aria-hidden', 'true');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('width', '19');
  icon.setAttribute('height', '19');
  icon.setAttribute('fill', 'none');
  icon.setAttribute('stroke', 'currentColor');
  icon.setAttribute('stroke-width', '1.8');
  icon.setAttribute('stroke-linecap', 'round');
  icon.innerHTML = copyIcon;
  button.append(icon);
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  pre.replaceWith(wrapper);
  wrapper.append(pre, button, status);

  let timer;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      icon.innerHTML = checkIcon;
      status.classList.add('sr-only');
      status.textContent = success;
    } catch {
      window.getSelection().selectAllChildren(code);
      icon.innerHTML = copyIcon;
      status.classList.remove('sr-only');
      status.textContent = manual;
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      icon.innerHTML = copyIcon;
      status.textContent = '';
    }, 2000);
  });
}
