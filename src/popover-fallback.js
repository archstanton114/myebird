// Fallback for WebViews without the Popover API (Safari / WKWebView before iOS 17).
// Without it, the Settings panel renders permanently in the page flow and
// hidePopover() throws, so the X button does nothing.
if (!('popover' in HTMLElement.prototype)) {
  document.documentElement.classList.add('no-popover');

  const OPEN = 'popover-open';
  const nativeMatches = Element.prototype.matches;
  // ':popover-open' is an invalid selector in these browsers and would throw.
  Element.prototype.matches = function (selector) {
    return selector === ':popover-open' ? this.classList.contains(OPEN) : nativeMatches.call(this, selector);
  };

  HTMLElement.prototype.showPopover = function () {
    this.classList.add(OPEN);
  };
  HTMLElement.prototype.hidePopover = function () {
    this.classList.remove(OPEN);
  };
  HTMLElement.prototype.togglePopover = function () {
    this.classList.toggle(OPEN);
  };

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest?.('[popovertarget]');
    if (trigger) {
      document.getElementById(trigger.getAttribute('popovertarget'))?.togglePopover();
      return;
    }
    // Light dismiss: tapping outside an open popover closes it.
    for (const popover of document.querySelectorAll(`[popover].${OPEN}`)) {
      if (!popover.contains(event.target)) popover.hidePopover();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    for (const popover of document.querySelectorAll(`[popover].${OPEN}`)) popover.hidePopover();
  });
}
