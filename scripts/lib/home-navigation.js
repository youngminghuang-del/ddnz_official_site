// Inline on the twelve static homepages only. Keep native links usable even if
// the application bundle is late or fails. The server renders the same panels.
(() => {
  const controller = new AbortController();
  const header = () => document.querySelector('header[data-early-home]');
  const expanded = 'button[aria-controls][aria-expanded="true"]';
  const panels = 'details[open], ' + expanded;
  const listen = (event, handler, capture = false) =>
    document.addEventListener(event, handler, { capture, signal: controller.signal });
  let render, pressing = false, pending;
  function show(button, open) {
    const id = button.getAttribute('aria-controls');
    const panel = document.getElementById(id);
    if (!panel) return;
    button.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    if (id === 'mobile-navigation') {
      button.dataset.openLabel ||= button.getAttribute('aria-label');
      button.setAttribute('aria-label', open ? button.dataset.closeLabel : button.dataset.openLabel);
      header().toggleAttribute('data-mobile-open', open);
      document.body.classList.toggle('early-home-lock', open);
    }
  }
  function close(container, except) {
    for (const item of container.querySelectorAll(panels)) {
      if (item.contains(except)) continue;
      if (item.tagName === 'DETAILS') item.open = false;
      else show(item, false);
    }
  }
  // Do not replace an open menu, or a pressed button between touch and click.
  function handoff() {
    const bar = header();
    if (!render || pressing || pending || bar?.querySelector(panels)) return;
    const target = document.activeElement;
    const id = bar?.contains(target) && target.getAttribute('aria-controls');
    controller.abort();
    delete window.ddnzHomeReady;
    render();
    if (id) requestAnimationFrame(() => {
      if (document.activeElement === document.body)
        document.querySelector('header [aria-controls="' + CSS.escape(id) + '"]')?.focus({preventScroll:true});
    });
    render = null;
  }
  window.ddnzHomeReady = start => { render = start; handoff(); };
  listen('pointerdown', event => {
    const bar = header();
    if (!bar) return;
    pressing = bar.contains(event.target);
    if (!pressing) {
      pending = null;
      close(bar);
    }
  });
  function release() {
    pressing = false;
    setTimeout(handoff, 0);
  }
  listen('pointerup', release);
  listen('pointercancel', release);
  listen('click', event => {
    const bar = header();
    if (!bar || !bar.contains(event.target)) return;
    const button = event.target.closest('button[aria-controls]');
    if (button) {
      const id = button.getAttribute('aria-controls');
      const panel = document.getElementById(id);
      // A cached stylesheet can paint the trigger before the parser reaches
      // the panel. Replay that single activation when its markup is available.
      if (!panel && document.readyState === 'loading') {
        pending = pending === button ? null : button;
        return;
      }
      if (!panel || !bar.contains(panel)) return;
      const open = button.getAttribute('aria-expanded') !== 'true';
      const group = button.closest('[data-destination-regions], #mobile-navigation') || bar;
      close(group);
      show(button, open);
    } else if (event.target.closest('summary')) {
      // The Vietnamese and Thai navigation use native disclosures.
      if (!event.target.closest('details')?.parentElement.closest('details')) close(bar, event.target);
    } else if (event.target.closest('a')) {
      close(bar);
    }
    setTimeout(handoff, 0);
  });
  listen('DOMContentLoaded', () => {
    const trigger = pending;
    pending = null;
    if (trigger?.isConnected) trigger.click();
  });
  listen('toggle', handoff, true);
  listen('keydown', event => {
    const bar = header();
    if (event.key === 'Escape') pending = null;
    if (!bar || !bar.querySelector(panels)) return;
    if (event.key === 'Escape') {
      const control = bar.querySelector('details[open] > summary, ' + expanded);
      close(bar);
      control?.focus();
      handoff();
    } else if (event.key === 'Tab' && bar.hasAttribute('data-mobile-open')) {
      const items = [...bar.querySelectorAll('button,summary,a[href]')].filter(x=>x.getClientRects().length);
      const first = items[0], last = items.at(-1);
      if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    }
  });
  listen('focusin', event => {
    const bar = header();
    if (bar && !bar.contains(event.target)) { close(bar); handoff(); }
  });
  window.addEventListener('resize', () => {
    const bar = header();
    if (!bar) return;
    const active = bar.querySelector('details[open] > summary, ' + expanded);
    if (active && !active.getClientRects().length) { close(bar); handoff(); }
  }, {signal:controller.signal});
})();
