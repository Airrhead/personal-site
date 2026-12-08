document.querySelectorAll('[data-pdf]').forEach(async (link) => {
  try {
    const response = await fetch(link.dataset.pdf, { method: 'HEAD' });
    if (!response.ok || !response.headers.get('content-type')?.includes('application/pdf')) return;
    link.href = link.dataset.pdf;
    link.textContent = 'PDF';
    link.removeAttribute('aria-disabled');
    link.removeAttribute('title');
    link.target = '_blank';
    link.rel = 'noopener';
  } catch { /* Keep the forthcoming label until the file is available. */ }
});
