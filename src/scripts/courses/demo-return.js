// Use the last viewed slide for explicit return links; the original lesson tab stays open.
function restoreLessonLinks() {
  document.querySelectorAll('a[href]').forEach(link => {
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || !/\/courses\/[^/]+\/day\/\d+\/$/.test(url.pathname)) return;
    try {
      const hash = localStorage.getItem(`course-position:${url.pathname}`);
      if (hash && /^#\d+$/.test(hash)) { url.hash = hash; link.href = url.href; }
    } catch {}
  });
}
restoreLessonLinks();
window.addEventListener('focus', restoreLessonLinks);
