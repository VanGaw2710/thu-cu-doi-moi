/* Thao tác được ghi vào nhật ký preview (2026-12-11) — tên = data-id trong DMXTradeIn. Dùng chung 3 trang SF-01..03. */
window.SF_TRACK = [
  { sel: '[data-id="ti-search"] input', name: 'ti-search', input: true },
  { sel: '[data-id="ti-search-clear"]', name: 'ti-search-clear' },
  { sel: '[data-id="ti-model"]', name: 'ti-model', data: (e) => ({ model: e.innerText.trim(), wasOpen: e.getAttribute('aria-checked') === 'true' }) },
  { sel: '[data-id="ti-cap"]', name: 'ti-cap', data: (e) => ({ cap: e.innerText.trim() }) },
  { sel: '[data-id="ti-not-found-retry"]', name: 'ti-not-found-retry' },
  { sel: '[data-id="ti-tier"]', name: 'ti-tier', data: (e) => ({ tier: e.innerText.trim().split('\n')[0], price: e.innerText.trim().split('\n').pop() }) },
  { sel: '[data-id="ti-old-change"]', name: 'ti-old-change' },
  { sel: '[data-id="ti-new-variant"]', name: 'ti-new-variant', data: (e) => ({ variant: e.innerText.trim() }) },
  { sel: '[data-id="ti-new-color"]', name: 'ti-new-color', data: (e) => ({ color: e.innerText.trim() }) },
  { sel: '[data-id="ti-next"]', name: 'ti-next', data: (e) => ({ label: e.innerText.trim() }) },
  { sel: '[data-id="ti-back"]', name: 'ti-back' },
  { sel: '[data-id="ti-sheet-close"]', name: 'ti-sheet-close' },
];
