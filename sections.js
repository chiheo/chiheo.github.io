// Set to false to turn off the sliding sheets and keep everything else.
const SLIDING_SHEETS = true;
// How hard a sheet rocks when it lands: 0 is none, 3 is gentle, 5 is strong.
const SWAY = 3;
// How far away a section starts pulling you in, as a share of the screen: 0.3 is gentle, 0.55 is strong.
const PULL = 0.55;

// Homepage only: marks the current section in the menu and draws each title's underline once.
if (document.body.dataset.page === 'home') {
  const bar = document.querySelector('header');
  const items = [...document.querySelectorAll('nav a[href^="#"]')]
    .map(link => ({link, section: document.querySelector(link.hash)}))
    .filter(item => item.section);

  // Give the Journey title the same underline as Projects.
  const journey = document.querySelector('#timeline-title');
  if (journey && !journey.querySelector('.offset-title')) {
    const stroke = document.createElement('span');
    stroke.className = 'offset-title';
    stroke.append(...journey.childNodes);
    journey.append(stroke);
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('draw-title');

  const update = () => {
    const line = bar.offsetHeight + innerHeight * 0.3;
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const passed = items.filter(({section}) => section.getBoundingClientRect().top <= line);
    const current = atEnd ? items.at(-1) : passed.at(-1) || items[0];
    items.forEach(item => {
      if (item === current) item.link.setAttribute('aria-current', 'true');
      else item.link.removeAttribute('aria-current');
      if (item.section.getBoundingClientRect().top < innerHeight * 0.55) item.section.classList.add('is-seen');
    });
  };
  addEventListener('scroll', update, {passive: true});
  addEventListener('resize', update);
  addEventListener('load', update);
  update();

  // The sticky header is always in view, so "#top" links need an explicit scroll.
  document.querySelectorAll('a[href="#top"]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    scrollTo({top: 0});
    history.replaceState(null, '', location.pathname + location.search);
  }));

  const sheets = [...document.querySelectorAll('main > :is(.home-about, .home-section)')];
  if (SLIDING_SHEETS && !matchMedia('(prefers-reduced-motion: reduce)').matches) slideSections(bar, sheets);
}

function slideSections(bar, sections) {
  const root = document.documentElement;
  root.classList.add('slide');

  // A marker before each sheet: sticky sections move, so links and snapping need a fixed target.
  const sheets = sections.slice(1).map((section, i) => {
    const stop = document.createElement('div');
    stop.className = 'section-stop';
    stop.setAttribute('aria-hidden', 'true');
    section.before(stop);
    return {section, stop, previous: sections[i], swing: 0, speed: 0, lift: 0};
  });
  // A short last section cannot reach the menu bar, so it lands at the end of the page instead.
  const pageEnd = () => root.scrollHeight - innerHeight;
  const startOf = section => {
    const sheet = sheets.find(item => item.section === section);
    return sheet ? Math.min(pageEnd(), sheet.stop.getBoundingClientRect().bottom + scrollY - bar.offsetHeight) : 0;
  };

  // Hold each section once its end is on screen; tall ones get a short pause before the next slides in.
  const measure = () => {
    root.style.setProperty('--page', `${root.clientWidth}px`);
    sheets.forEach(sheet => {
      const {section, previous, stop} = sheet;
      // A last section shorter than the screen just follows on, instead of half covering the one before it.
      sheet.short = section === sections.at(-1) && section.offsetHeight < innerHeight - bar.offsetHeight;
      if (sheet.short) {
        previous.style.setProperty('--pin', '-9999px');
        stop.style.setProperty('--hold', '0px');
        return;
      }
      const pin = Math.min(bar.offsetHeight, innerHeight - previous.offsetHeight);
      previous.style.setProperty('--pin', `${pin}px`);
      stop.style.setProperty('--hold', pin < bar.offsetHeight ? `${Math.round(innerHeight * 0.28)}px` : '0px');
    });
    wake();
  };

  let frame = 0, last = 0;
  const tick = now => {
    const dt = Math.max(0, Math.min((now - last) / 1000 || 0.016, 0.032)); // never negative, or the spring blows up
    last = now;
    let moving = false;
    sheets.forEach(sheet => {
      const top = Math.floor(startOf(sheet.section) - scrollY);
      const lift = Math.max(0, Math.min(1, top / (innerHeight - bar.offsetHeight)));
      if (sheet.lift > 0 && lift === 0) sheet.speed -= SWAY; // a push on landing, so it rocks and settles
      sheet.lift = lift;
      sheet.speed += ((lift - sheet.swing) * 70 - sheet.speed * 4) * dt;
      sheet.swing += sheet.speed * dt;
      if (Math.abs(lift - sheet.swing) < 0.002 && Math.abs(sheet.speed) < 0.01) {
        sheet.swing = lift;
        sheet.speed = 0;
      } else moving = true;
      sheet.section.style.setProperty('--lift', lift.toFixed(4));
      sheet.section.style.setProperty('--swing', sheet.swing.toFixed(4));
    });
    frame = moving ? requestAnimationFrame(tick) : 0;
  };
  function wake() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  document.querySelectorAll('nav a[href^="#"]').forEach(link => link.addEventListener('click', event => {
    const section = document.querySelector(link.hash);
    if (!sections.includes(section) || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    history.pushState(null, '', link.hash);
    scrollTo({top: Math.ceil(startOf(section))});
    section.tabIndex = -1;
    section.focus({preventScroll: true});
  }));

  // Keyboard users: bring a focused link out from under the sheet that covers it.
  document.addEventListener('focusin', ({target}) => {
    const index = sections.findIndex(section => section !== target && section.contains(target));
    const next = sections[index + 1];
    if (index < 0 || !next || !target.matches(':focus-visible')) return;
    const box = target.getBoundingClientRect();
    if (box.bottom <= next.getBoundingClientRect().top) return;
    const inside = box.top - sections[index].getBoundingClientRect().top;
    scrollTo({top: startOf(sections[index]) + inside - 24});
  });

  // When scrolling stops between two sections, ease into the nearer one in the direction of travel.
  let lastY = scrollY, restedAt = scrollY, goingDown = false;
  addEventListener('scroll', () => {
    if (scrollY !== lastY) goingDown = scrollY > lastY;
    lastY = scrollY;
  }, {passive: true});
  addEventListener('scrollend', () => {
    const from = restedAt, here = scrollY, view = innerHeight - bar.offsetHeight;
    restedAt = here;
    for (const {section, short} of sheets) {
      if (short) continue;
      const start = Math.ceil(startOf(section)), gap = start - here;
      if (Math.abs(gap) <= 2) return;
      // Down: pull in from a distance, or back if this same scroll ran slightly past the landing.
      const pullDown = goingDown && (gap > 0 ? gap < innerHeight * PULL : from < start - 2 && -gap < innerHeight * PULL * 0.35);
      // Up: once the sheet is mostly lowered, let it drop away and show the previous section in full.
      const pullUp = !goingDown && gap > view * (1 - PULL) && gap < view - 2;
      if (pullDown || pullUp) {
        scrollTo({top: pullDown ? start : Math.max(0, start - view)});
        return;
      }
    }
  });

  const sizes = new ResizeObserver(measure);
  sections.forEach(section => sizes.observe(section));
  addEventListener('resize', measure);
  addEventListener('scroll', wake, {passive: true});
  measure();
  const linked = sections.find(section => `#${section.id}` === location.hash);
  if (linked) addEventListener('load', () => scrollTo({top: startOf(linked), behavior: 'instant'}), {once: true});
}
