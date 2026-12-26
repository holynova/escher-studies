const $ = selector => document.querySelector(selector);
const films = [...document.querySelectorAll('.grid a')];
const views = [...document.querySelectorAll('#views button')];
const dialog = $('dialog');
const video = $('video');
let current = 0;
let sequence = false;
let opener;

for (const el of document.querySelectorAll('[data-en]')) el.dataset.zh = el.textContent;
for (const el of document.querySelectorAll('[data-label]')) el.dataset.cn = el.ariaLabel;
$('#lang').onclick = () => {
  const en = document.documentElement.lang !== 'en';
  document.documentElement.lang = en ? 'en' : 'zh-CN';
  $('#lang').textContent = en ? '中文' : 'EN';
  $('#lang').ariaLabel = en ? '切换为中文' : 'Switch to English';
  document.querySelectorAll('[data-en]').forEach(el => el.textContent = en ? el.dataset.en : el.dataset.zh);
  document.querySelectorAll('[data-label]').forEach(el => el.ariaLabel = en ? el.dataset.label : el.dataset.cn);
};
views.forEach((button, i) => button.onclick = () => {
  views.forEach(v => v.setAttribute('aria-pressed', String(button === v)));
  for (const film of films) {
    film.querySelector('img').src = 'posters/' + film.id + ['', '-6', '-10', '-14.7'][i] + '.jpg';
  }
});
function play(index, continuous = false) {
  current = (index + films.length) % films.length;
  sequence = continuous;
  const film = films[current];
  $('#title').textContent = film.querySelector('h2').textContent;
  $('#count').textContent = '0' + (current + 1) + ' / 03';
  if (!dialog.open) {
    opener = document.activeElement;
    dialog.showModal();
  }
  history.replaceState(null, '', '#' + film.id);
  video.src = film.href;
  video.play().catch(() => {}); // Native controls remain available if autoplay is blocked.
}
films.forEach((film, i) => film.onclick = e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  play(i);
});
$('#all').onclick = () => play(0, true);
$('#next').onclick = () => play(current + 1, sequence);
$('#prev').onclick = () => play(current - 1, sequence);
video.onended = () => { if (sequence && current < films.length - 1) play(current + 1, true); };
$('#close').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
dialog.onclose = () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
  history.replaceState(null, '', location.pathname + location.search);
  opener?.focus({preventScroll:true});
};
function fromLink() {
  const index = films.findIndex(f => '#' + f.id === location.hash);
  if (index >= 0) play(index);
  else if (dialog.open) dialog.close();
}
window.addEventListener('hashchange', fromLink);
fromLink();
