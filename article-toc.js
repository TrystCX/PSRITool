const ArticleTocs = new Map();
const articleScrollBody = document.getElementById('dp-body');

for (const toc of document.querySelectorAll('.guide-article > .article-toc')) {
  const article = toc.closest('article');
  const currentLabel = toc.querySelector('.toc-current');
  const entries = [...toc.querySelectorAll('nav a[href^="#"]')].map(link => ({
    link, target: document.getElementById(link.hash.slice(1))
  })).filter(({ target }) => article.contains(target));
  if (!entries.length) continue;
  let selected;
  let selectedScroll;
  let scheduled = false;

  function setCurrent(current) {
    for (const { link } of entries) {
      if (link === current.link) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    currentLabel.textContent = current.link.textContent;
  }

  function readingEdge() {
    return articleScrollBody.getBoundingClientRect().top + parseFloat(getComputedStyle(articleScrollBody).paddingTop)
      + toc.offsetHeight;
  }

  function scheduleUpdate() {
    if (scheduled || article.hidden) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      if (!article.getClientRects().length || toc.open) return;
      if (selected && Math.abs(articleScrollBody.scrollTop - selectedScroll) <= 1) return;
      selected = null;
      const edge = readingEdge() + 20;
      let current = entries[0];
      for (const entry of entries) {
        if (entry.target.getBoundingClientRect().top <= edge) current = entry;
      }
      if (articleScrollBody.scrollTop > 4 && articleScrollBody.scrollTop + articleScrollBody.clientHeight >= articleScrollBody.scrollHeight - 4) {
        current = entries.at(-1);
      }
      setCurrent(current);
    });
  }

  for (const entry of entries) {
    entry.link.addEventListener('click', event => {
      event.preventDefault();
      toc.open = false;
      selected = entry;
      const top = articleScrollBody.scrollTop + entry.target.getBoundingClientRect().top - readingEdge() - 16;
      articleScrollBody.scrollTo({ top, behavior: 'instant' });
      selectedScroll = articleScrollBody.scrollTop;
      if (!entry.target.hasAttribute('tabindex')) entry.target.tabIndex = -1;
      entry.target.focus({ preventScroll: true });
      setCurrent(entry);
    });
  }
  articleScrollBody.addEventListener('scroll', scheduleUpdate, { passive: true });
  toc.addEventListener('toggle', scheduleUpdate);
  window.addEventListener('resize', scheduleUpdate);
  ArticleTocs.set(article.id, {
    refresh() {
      selected = null;
      toc.open = false;
      setCurrent(entries[0]);
      scheduleUpdate();
    }
  });
}
