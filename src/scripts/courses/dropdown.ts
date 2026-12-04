// Keep native selects as the state contract for existing lesson/demo scripts.
let closeCurrent: (() => void) | undefined;
let sequence = 0;

function enhance(select: HTMLSelectElement) {
  if (select.hidden || select.multiple || select.size > 1 || select.dataset.dropdownReady) return;
  select.dataset.dropdownReady = 'true';
  const wrapper = document.createElement('span');
  wrapper.className = 'course-select';
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'course-select-trigger';
  trigger.id = `course-select-${++sequence}`;
  trigger.setAttribute('role', 'combobox');
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.setAttribute('aria-autocomplete', 'none');
  const label = select.getAttribute('aria-label') || [...select.labels || []].map(label => {
    const copy = label.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('select,button,textarea,input').forEach(node => node.remove());
    return copy.textContent?.trim();
  }).filter(Boolean).join(' ') || '항목 선택';
  trigger.setAttribute('aria-label', label);
  for (const attribute of ['aria-labelledby', 'aria-describedby']) {
    if (select.hasAttribute(attribute)) trigger.setAttribute(attribute, select.getAttribute(attribute)!);
  }
  const value = document.createElement('span');
  value.className = 'course-select-value';
  trigger.append(value);
  const list = document.createElement('div');
  list.id = `${trigger.id}-options`;
  list.className = 'course-select-list';
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-label', label);
  list.hidden = true;
  // Top layer avoids clipping by the lesson panels and sticky headers.
  if ('showPopover' in list) list.setAttribute('popover', 'manual');
  trigger.setAttribute('aria-controls', list.id);
  wrapper.append(trigger);
  select.after(wrapper);
  document.body.append(list);
  select.classList.add('course-select-source');
  let active = -1;
  let opened = false;
  let items: HTMLElement[] = [];
  const enabled = (index: number) => !!select.options[index] && !select.options[index].disabled && !select.options[index].hidden && !(select.options[index].parentElement instanceof HTMLOptGroupElement && select.options[index].parentElement.disabled);
  const close = () => {
    if (!opened) return;
    opened = false;
    if (list.hasAttribute('popover') && list.matches(':popover-open')) list.hidePopover();
    list.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.removeAttribute('aria-activedescendant');
    if (closeCurrent === close) closeCurrent = undefined;
  };
  const highlight = (index: number) => {
    active = index;
    items.forEach((item, i) => item.toggleAttribute('data-active', i === active));
    if (items[active]) {
      trigger.setAttribute('aria-activedescendant', items[active].id);
      items[active].scrollIntoView({ block: 'nearest' });
    }
  };
  const sync = () => {
    value.textContent = select.selectedOptions[0]?.textContent || '선택하세요';
    trigger.disabled = select.disabled;
    if (select.disabled) close();
    items.forEach((item, i) => item.setAttribute('aria-selected', String(i === select.selectedIndex)));
  };
  const choose = (index: number) => {
    if (!enabled(index)) return;
    const changed = select.selectedIndex !== index;
    select.selectedIndex = index;
    close();
    trigger.focus({ preventScroll: true });
    if (changed) {
      select.dispatchEvent(new Event('input', { bubbles: true }));
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    sync();
  };
  const open = () => {
    if (select.disabled) return;
    closeCurrent?.();
    items = [...select.options].map((option, index) => {
      const item = document.createElement('div');
      item.className = 'course-select-option';
      item.id = `${list.id}-${index}`;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', String(option.selected));
      item.setAttribute('aria-disabled', String(!enabled(index)));
      item.hidden = option.hidden;
      item.textContent = option.textContent;
      item.addEventListener('pointerdown', event => event.preventDefault());
      item.addEventListener('click', () => choose(index));
      return item;
    });
    list.replaceChildren(...items);
    const rect = trigger.getBoundingClientRect();
    const below = window.innerHeight - rect.bottom - 12;
    const above = rect.top - 12;
    const upward = below < 180 && above > below;
    list.style.width = `${Math.min(Math.max(rect.width, 240), window.innerWidth - 24)}px`;
    list.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - Math.max(rect.width, 240) - 12))}px`;
    list.style.maxHeight = `${Math.max(44, Math.min(320, upward ? above : below))}px`;
    list.style.top = upward ? 'auto' : `${rect.bottom + 6}px`;
    list.style.bottom = upward ? `${window.innerHeight - rect.top + 6}px` : 'auto';
    list.hidden = false;
    if (list.hasAttribute('popover')) list.showPopover();
    opened = true;
    closeCurrent = close;
    trigger.setAttribute('aria-expanded', 'true');
    highlight(enabled(select.selectedIndex) ? select.selectedIndex : [...select.options].findIndex((_, i) => enabled(i)));
  };
  trigger.addEventListener('click', () => opened ? close() : open());
  let search = '';
  let lastTyped = 0;
  trigger.addEventListener('keydown', event => {
    // The slide deck also listens for arrows/space on window.
    event.stopPropagation();
    if (event.key === 'Tab') { close(); return; }
    if (event.key === 'Escape') { if (opened) { event.preventDefault(); event.stopPropagation(); close(); } return; }
    if (['Enter', ' '].includes(event.key)) {
      event.preventDefault();
      if (opened) choose(active); else open();
      return;
    }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      if (!opened) { open(); return; }
      const indices = [...select.options].flatMap((_, i) => enabled(i) ? [i] : []);
      const position = indices.indexOf(active);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? indices.length - 1 : Math.max(0, Math.min(indices.length - 1, position + (event.key === 'ArrowDown' ? 1 : -1)));
      highlight(indices[next]);
    } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      if (!opened) open();
      search = Date.now() - lastTyped > 700 ? event.key : search + event.key;
      lastTyped = Date.now();
      const index = [...select.options].findIndex((option, i) => enabled(i) && option.text.toLocaleLowerCase().startsWith(search.toLocaleLowerCase()));
      if (index >= 0) highlight(index);
    }
  });
  document.addEventListener('pointerdown', event => {
    if (event.target instanceof Node && !wrapper.contains(event.target) && !list.contains(event.target)) close();
  });
  trigger.addEventListener('blur', close);
  window.addEventListener('resize', close);
  document.addEventListener('scroll', event => { if (event.target !== list) close(); }, true);
  select.addEventListener('change', sync);
  select.addEventListener('input', sync);
  select.form?.addEventListener('reset', () => setTimeout(sync));
  // Programmatic resets, slide changes and deep links use select.value directly.
  for (const property of ['value', 'selectedIndex'] as const) {
    const descriptor = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, property)!;
    Object.defineProperty(select, property, {
      configurable: true,
      get() { return descriptor.get!.call(this); },
      set(next) { descriptor.set!.call(this, next); sync(); },
    });
  }
  select.focus = (options) => trigger.focus(options);
  [...select.labels || []].forEach(label => label.addEventListener('click', event => {
    if (event.target === label) { event.preventDefault(); trigger.focus(); }
  }));
  new MutationObserver(() => { sync(); if (opened) close(); }).observe(select, { attributes: true, childList: true, subtree: true, characterData: true });
  window.addEventListener('pageshow', sync);
  sync();
}

document.querySelectorAll<HTMLSelectElement>('select').forEach(enhance);
