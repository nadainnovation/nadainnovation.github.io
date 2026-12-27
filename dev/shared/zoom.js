// Opens any <a data-zoom href="picture"> in a full-screen viewer.
// Without JavaScript the links still open the picture on its own.
(() => {
  const links = [...document.querySelectorAll('a[data-zoom]')];
  if (!links.length || !window.HTMLDialogElement) return;

  const box = document.createElement('dialog');
  box.className = 'zoom';
  box.setAttribute('aria-label', 'Enlarged picture');
  box.innerHTML = `
    <figure><img alt=""><figcaption></figcaption></figure>
    <div class="zoom-bar">
      <button type="button" data-step="-1">Previous</button>
      <button type="button" data-step="1">Next</button>
      <button type="button" data-close>Close</button>
    </div>`;
  document.body.append(box);

  const img = box.querySelector('img');
  const caption = box.querySelector('figcaption');
  let at = 0;

  const show = (i) => {
    at = (i + links.length) % links.length;
    const thumb = links[at].querySelector('img');
    img.src = links[at].href;
    img.alt = thumb ? thumb.alt : '';
    caption.textContent = links[at].dataset.zoom || img.alt;
  };

  links.forEach((link, i) => link.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    show(i);
    box.showModal();
  }));

  box.addEventListener('click', (e) => {
    const step = e.target.closest('[data-step]');
    if (step) show(at + Number(step.dataset.step));
    else if (e.target.closest('[data-close]') || !e.target.closest('img')) box.close();
  });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
  box.addEventListener('close', () => links[at].focus({ preventScroll: false }));
})();
