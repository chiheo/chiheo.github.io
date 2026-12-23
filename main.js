const S = window.SITE;
const page = document.body.dataset.page;
const home = page === 'home' ? '' : 'index.html';
const url = p => 'project.html?id=' + encodeURIComponent(p.slug);
const maybe = (value, render) => value ? render(value) : '';
// lazy: images below the first screen load only when scrolled near
const picture = (p, lazy) => maybe(p.cover, src =>
  `<img class="cover" src="${src}" alt="${p.alt || ''}" decoding="async"${lazy ? ' loading="lazy"' : ''}>`);
const meta = p => [p.category,p.status].filter(Boolean).join(' &nbsp; / &nbsp; ');
const header = `<a class="skip" href="#main">Skip to content</a><header id="top">
  <a class="brand" href="${home || '#top'}">
    <svg width="35" height="39" viewBox="0 0 36 40" aria-hidden="true">
      <path d="M17 3 22 15 34 19 23 24 19 37 13 25 2 21 12 16Z"
        fill="#f9eda8" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    </svg>WEI, YU-YI</a>
  <nav aria-label="Main"><a href="${home}#about">About</a><a href="${home}#projects">Projects</a><a href="${home}#timeline">Journey</a><a href="cv.html"${page === 'cv' ? ' aria-current="page"' : ''}>CV</a></nav>
</header>`;
const featured = S.projects.filter(p => p.featured);
const more = S.projects.filter(p => !p.featured);
const ordered = [...featured, ...more];
const emailActions = maybe(S.email, email => `<a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=${encodeURIComponent(email)}" target="_blank" rel="noopener noreferrer">Email ↗</a>
  <span class="email-copy"><button type="button">Copy email</button><span role="status"></span></span>`);
const contacts = `<div class="contacts">
  ${emailActions}
  ${maybe(S.cv || (page === 'home' ? 'cv.html' : ''), cv => `<a href="${cv}">CV ↗</a>`)}
  <a href="${S.github}">GitHub ↗</a>
</div>`;
function video(src,p,label,media = {}) {
  const auto = media.autoplayLoop && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  return `<video controls playsinline preload="metadata" aria-label="${p.title} ${label}"
    ${media.width && media.height ? `width="${media.width}" height="${media.height}"` : ''}
    ${media.autoplayLoop ? 'muted' : ''} ${auto ? 'autoplay loop' : ''}
    ${maybe(p.cover,cover=>`poster="${cover}"`)} src="${src}"></video>`;
}
const projectOrder = ['plantpet', 'pizzalab', 'maze', 'nexus', 'ai-accessibility', 'medieval', 'woodworking'];
const homeProjects = projectOrder.map(slug => ordered.find(project => project.slug === slug)).filter(Boolean);
const journeyFields = [
  {color:'yellow', label:'Robotics & Physical Interaction', projects:['plantpet', 'nexus']},
  {color:'pink', label:'HCI & Immersive Experiences', projects:['pizzalab']},
  {color:'blue', label:'AI & Simulation', projects:['maze', 'ai-accessibility']},
  {color:'green', label:'Creative Coding & Making', projects:['medieval', 'woodworking']},
  {color:'lavender', label:'Workshops & Community', projects:['design-thinking-i', 'design-thinking-ii', 'taichi-volunteer']}
];
const journeyExperiences = [
  {slug:'design-thinking-i', title:'Design Thinking I', startDate:'2026-01', event:true, context:'Discovery & Insights'},
  {slug:'design-thinking-ii', title:'Design Thinking II', startDate:'2026-05', event:true, context:'Ideation & Development'},
  {slug:'taichi-volunteer', title:'TAICHI Volunteer', startDate:'2026-08', event:true}
];
const dateLabel = new Intl.DateTimeFormat('en-US', {month:'short', year:'numeric', timeZone:'UTC'});
const monthIndex = date => Number(date.slice(0,4)) * 12 + Number(date.slice(5,7)) - 1;
const monthDate = index => new Date(Date.UTC(Math.floor(index / 12), index % 12, 1));
const isMonth = date => /^\d{4}-(0[1-9]|1[0-2])$/.test(date);
const showDate = date => isMonth(date) ? dateLabel.format(monthDate(monthIndex(date))) : date;
function thumbnail(project) {
  if (project.cardCover) return project.cardCover;
  if (project.cover) return project;
  if (project.heroVideo?.poster) return {cover:project.heroVideo.poster, alt:project.heroVideo.alt};
  if (project.heroFigure) {
    const [cover, alt] = project.heroFigure;
    return {cover, alt};
  }
  const frame = project.storyboard?.find(item => item.image);
  return {cover:frame?.image, alt:frame?.alt};
}
// Strands that meet at "Me, now". Only experiences that led to one another share a strand. Each entry: label above or below its star, and its height (px) in the wide map.
const journeyStrands = [
  {'design-thinking-i':['above',95], 'design-thinking-ii':['above',75], pizzalab:['below',175], 'taichi-volunteer':['above',125]},
  {woodworking:['above',305], nexus:['above',275], plantpet:['above',286]},
  {maze:['above',410]},
  {medieval:['above',474]},
  {'ai-accessibility':['above',358]}
];
function constellation(items) {
  const first = monthIndex(items[0].startDate);
  const today = new Date();
  const present = Math.max(today.getFullYear() * 12 + today.getMonth(), ...items.map(p => monthIndex(p.startDate)));
  const months = present + 1 - first;
  const xOf = month => 14 + (month - first) * 796 / months;
  const row = 78, top = 44, meRow = top + items.length * row, narrowHeight = meRow + row + 44;
  const me = {x:880, y:215}, north = {x:930, y:66};
  const lanes = [10, 28, 46, 64, 82];

  const stars = items.map((p,i) => {
    const lane = Math.max(0, journeyStrands.findIndex(strand => strand[p.slug]));
    const [side, y] = journeyStrands[lane][p.slug] || ['above', 240];
    const start = monthIndex(p.startDate);
    const ongoing = p.endDate === 'Present';
    const last = ongoing ? present : isMonth(p.endDate || '') ? monthIndex(p.endDate) : start;
    // A trail shows how long something took; entries with only a start month stay a single star.
    const trail = ongoing || last > start;
    const tone = journeyFields.find(field => field.projects.includes(p.slug))?.color || 'yellow';
    const after = items.findIndex(item => monthIndex(item.startDate) > last);
    return {p, lane, tone, side, y, start, ongoing, trail, x:xOf(start),
      // trailMonths (data.js) overrides the length when whole months would overstate it.
      endX:trail ? xOf(p.trailMonths ? start + p.trailMonths : last + 1) : xOf(start),
      my:top + i * row, endY:trail ? p.trailMonths ? top + (i + p.trailMonths * .6) * row : (after < 0 || ongoing ? meRow - 34 : top + after * row - 34) : top + i * row};
  });
  const strands = journeyStrands.map((_,lane) => ({stars:stars.filter(star => star.lane === lane)}));
  const trails = wide => stars.filter(star => star.trail).map(star => {
    const d = wide ? `M${star.x},${star.y}H${star.endX}` : `M${lanes[star.lane]},${star.my}V${star.endY}`;
    const line = cls => `<path class="${cls} tone-${star.tone}" d="${d}" vector-effect="non-scaling-stroke"/>`;
    return line('sky-trail') + line('sky-core');
  }).join('');
  const links = wide => strands.filter(strand => strand.stars.length).map(strand => {
    const d = strand.stars.map((star,i) => {
      const next = strand.stars[i + 1];
      if (!wide) return `M${lanes[star.lane]},${star.my}${next ? `V${next.my}` : `V${meRow - 34}L46,${meRow}`}`;
      // Leave from the end of the trail, or branch off midway if the next thing began before this one finished.
      const from = next ? Math.max(star.x, Math.min(star.endX, next.x - 22)) : star.endX;
      if (next) return `M${from},${star.y}L${next.x},${next.y}`;
      // Rows below "Me, now" run level until the present, then turn in together, so no lines cross.
      return `M${from},${star.y}${star.y > me.y ? `H${xOf(present + 1)}` : ''}L${me.x},${me.y}`;
    }).join('');
    return `<path class="sky-link" d="${d}" vector-effect="non-scaling-stroke"/>`;
  }).join('');
  const ticks = [first];
  for (let month = first + 2; month < present; month++) if (month % 3 === 0) ticks.push(month);
  const tickName = month => new Intl.DateTimeFormat('en-US', {month:'short', timeZone:'UTC'}).format(monthDate(month)) +
    (month === first || month % 12 === 0 ? ` ${Math.floor(month / 12)}` : '');
  const dates = ({p, ongoing, trail}) => showDate(p.startDate) + (ongoing ? ' – Present' : trail ? ' – ' + showDate(p.endDate) : '');
  return `<div class="constellation" style="--narrow-height:${narrowHeight}px">
    <svg class="constellation-svg wide" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
      ${ticks.map(month => `<path class="sky-grid" d="M${xOf(month)},505V515" vector-effect="non-scaling-stroke"/>`).join('')}
      <path class="sky-axis" d="M${xOf(first)},510H${xOf(present + 1)}" vector-effect="non-scaling-stroke"/>
      <g class="sky-draw">${trails(true)}${links(true)}</g>
      <path class="sky-future" d="M${me.x},${me.y}L${north.x},${north.y}" vector-effect="non-scaling-stroke"/>
    </svg>
    <svg class="constellation-svg narrow" viewBox="0 0 100 ${narrowHeight}" aria-hidden="true">
      <g class="sky-draw">${trails(false)}${links(false)}</g>
      <path class="sky-future" d="M46,${meRow}V${meRow + row}"/>
    </svg>
    <div class="sky-ticks" aria-hidden="true">${ticks.map(month => `<span style="left:${xOf(month)/10}%">${tickName(month)}</span>`).join('')}<span class="tick-now" style="left:${xOf(present + 1)/10}%">Now</span></div>
    <ol class="constellation-nodes">${stars.map((star,i) => {
      const {p} = star;
      const title = p.slug === 'pizzalab' ? 'OpenHCI · Pizzalab' : p.title;
      const detail = p.summary || p.context;
      const content = `<span class="node-star" aria-hidden="true"></span><span class="node-label"><b>${title}</b><span>${dates(star)}</span></span>`;
      return `<li class="node-${star.side} tone-${star.tone}" style="--x:${star.x/10}%;--y:${star.y}px;--mx:${lanes[star.lane]}px;--my:${star.my}px;--at:${((star.start - first) / months).toFixed(3)}">
        ${p.event ? `<span class="node-target">${content}</span>` : `<a class="node-target" href="${url(p)}"${detail ? ` aria-describedby="journey-note-${i}"` : ''}>${content}</a>`}
        ${maybe(detail,text=>`<span class="node-note" id="journey-note-${i}">${text}</span>`)}
      </li>`;
    }).join('')}</ol>
    <div class="sky-me" style="--x:${me.x/10}%;--y:${me.y}px;--my:${meRow}px"><i aria-hidden="true"></i><b>Me, now</b><span>Still exploring...</span></div>
    <div class="sky-north" style="--x:${north.x/10}%;--y:${north.y}px;--my:${meRow + row}px"><i aria-hidden="true"></i><span>North Star</span></div>
  </div>
  <ul class="sky-legend" aria-label="Project fields">${journeyFields.filter(field => items.some(p => field.projects.includes(p.slug))).map(field => `<li class="tone-${field.color}"><span aria-hidden="true"></span>${field.label}</li>`).join('')}</ul>
  <p class="sky-key">Colors show fields. Lines show how one experience led to another.</p>`;
}

function renderJourney() {
  const entries = [...homeProjects, ...journeyExperiences];
  const items = entries.filter(p => isMonth(p.startDate)).sort((a,b) =>
    a.startDate.localeCompare(b.startDate) || (a.endDate || a.startDate).localeCompare(b.endDate || b.startDate));
  const yearOnly = entries.filter(p => /^\d{4}$/.test(p.startDate));
  return `<section id="timeline" class="home-section" aria-labelledby="timeline-title">
    <h2 id="timeline-title">My Journey</h2>
    <div class="journey-sky">
    ${items.length ? constellation(items) : ''}
    ${yearOnly.length ? `<ul>${yearOnly.map(p => `<li>${p.startDate} · <a href="${url(p)}">${p.title}</a></li>`).join('')}</ul>` : ''}
    <section class="journey-reflection shaped-me" aria-labelledby="shaped-me-title">
      <h3 id="shaped-me-title">What Shaped Me</h3>
      <div class="shaped-notes">
        <svg class="shaped-orbit" aria-hidden="true" focusable="false">
          <defs><marker id="shaped-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
            <path d="M2 1.5 8 5 2 8.5" fill="none" stroke="#fffdf3" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
          </marker></defs>
          <path class="shaped-orbit-line" marker-end="url(#shaped-arrow)"/>
          <path class="shaped-orbit-star" d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z"/>
        </svg>
        <div class="tone-green"><h4>Woodworking</h4><p>I learned to slow down and pay attention to the little things. The two little ears on my stool came from a mistake, and they’re now my favorite detail.</p></div>
        <div class="tone-yellow"><h4>neXus</h4><p>neXus was my first chance to work closely with industrial design students. I started thinking about the circuit and the shape it had to fit into as part of the same design.</p></div>
        <div class="tone-pink"><h4>Pizzalab</h4><p>Pizzalab was my first hands-on experience with HCI. Turning exercise data into playful portraits and reviews taught me how much I enjoy figuring out how to build an idea together.</p></div>
      </div>
    </section>
    ${northStar()}
    </div>
  </section>`;
}

function northStar() {
  return `<div id="north-star" class="north-star">
    <h3>My North Star</h3>
    <p class="north-intro">A little compass for the way I want to grow.</p>
    <p class="north-note">I keep creating, chasing, and climbing, one <b>hill</b> after another. Staying <b>chill</b> along the way gives me the courage to face whatever is new.</p>
    <div class="north-map">
      <div class="north-center">
        <button class="north-flip" type="button" aria-label="Flip between 7hill and chill" aria-pressed="false">
          <span class="north-word" aria-hidden="true"><span class="flip-slot"><span class="flip-turn"><span class="flip-front">7</span><span class="flip-back">c</span></span></span><span>h<span class="north-i">ı<span class="north-shape"></span></span>ll</span></span>
        </button>
        <p class="north-shift">A little shift in perspective.</p>
      </div>
      <ul class="north-values">
        <li><span class="north-shape" aria-hidden="true"></span><h4>Explore &amp; Create</h4><p>Enjoy the process of discovering and creating.</p></li>
        <li><span class="north-shape" aria-hidden="true"></span><h4>Learn Deeply</h4><p>Ask questions and seek a deeper understanding.</p></li>
        <li><span class="north-shape" aria-hidden="true"></span><h4>Connect Courageously</h4><p>Take the initiative to reach out and learn from others.</p></li>
      </ul>
    </div>
  </div>`;
}

function renderHome() {
  return `<section id="about" class="home-about home-about-personal" aria-labelledby="about-title">
    <figure class="home-portrait"><img src="${S.homePortrait}" alt="Yu-Yi Wei holding a coffee cup in front of a painted brick wall" width="1536" height="2048" fetchpriority="high">
    </figure>
    <div class="home-intro">
      <h1 id="about-title">WEI, YU-YI <span class="name-divider" aria-hidden="true">|</span> <span lang="zh-Hant">魏瑜儀</span></h1>
      <p class="home-handle">(chiheo)</p>
      <div class="home-bio-copy">${S.homeAbout.map(paragraph).join('')}</div>
      <p class="home-statement">${S.homeStatement}</p>
      ${contacts}
    </div>
  </section>
  <section id="projects" class="home-section">
    <h2>Selected Work</h2>
    <div class="home-featured">${featuredHome.map((p,i) => projectCard(p, true, i > 0)).join('')}</div>
    ${moreHome.length ? `<h3 class="home-subhead">More projects</h3>
    <div class="home-projects home-more">${moreHome.map(p => projectCard(p, false, true)).join('')}</div>` : ''}
  </section>
  ${renderJourney()}`;
}

// Homepage: these get large cards; the rest go in the smaller "More projects" grid.
const featuredHome = homeProjects.filter(p => p.homeStudy);
const moreHome = homeProjects.filter(p => !p.homeStudy);
function projectCard(p, large, lazy) {
  const study = p.homeStudy;
  const media = thumbnail(p);
  const tone = journeyFields.find(field => field.projects.includes(p.slug))?.color || 'yellow';
  // Projects without an image get a tinted panel with the site's star motif, so the grid stays even.
  const visual = media.cover ? picture(media, lazy) :
    `<div class="home-project-placeholder" style="--tone:var(--journey-${tone})" aria-hidden="true"><span></span></div>`;
  return `<a class="home-project${large ? ' is-featured' : ''}" href="${url(p)}">
    ${visual}
    <div class="home-project-copy">
      <small>${study ? study.label + ' · ' + p.status : p.cardLabel || [p.projectType, p.status].filter(Boolean).join(' · ')}</small>
      <h3>${p.title} <span aria-hidden="true">↗</span></h3>
      ${study ? `<p class="study-question">${study.question}</p>
        <p>${study.method}</p>
        <p class="study-role"><strong>My role</strong> — ${study.role}</p>` :
        paragraph(p.summary) + maybe(p.role,r=>`<b>${r}</b>`)}
      ${maybe(p.award,a=>`<mark>${a}</mark>`)}
    </div>
  </a>`;
}
const section = (title,body) => body ? `<section><h2>${title === 'Overview' ? '<span class="offset-title">Project Overview</span>' : title}</h2><div>${body}</div></section>` : '';
const paragraph = text => maybe(text,t=>`<p>${t}</p>`);
// Section bodies can interleave paragraphs, pull quotes and data tables.
function prose(body) {
  return [].concat(body || []).map(block => {
    if (typeof block === 'string') {
      return block.startsWith('> ') ? `<blockquote>${block.slice(2)}</blockquote>` : paragraph(block);
    }
    if (block.figure) return figure(block.figure, block.narrow ? 'study-portrait' : '', {enlarge: block.enlarge});
    if (block.clip) {
      const [src, title, caption] = block.clip;
      return `<figure class="study-clip">${video(src, {title}, 'video')}<figcaption>${caption}</figcaption></figure>`;
    }
    if (block.youtubeEmbed) {
      const [title, id, caption] = block.youtubeEmbed;
      return `<figure class="study-youtube${block.verticalVideo ? ' study-youtube-vertical' : ''}">
        ${block.videoHeading ? `<h3>${title}</h3>` : ''}
        <iframe title="${title}" src="https://www.youtube-nocookie.com/embed/${id}"
          loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        ${maybe(caption, text => `<figcaption>${text}</figcaption>`)}
        ${block.videoFallback ? `<a href="https://youtu.be/${id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>` : ''}
      </figure>`;
    }
    if (block.poster) {
      const [cover, alt, caption, pdf] = block.poster;
      return `<figure class="pizzalab-poster">
        <a href="${pdf}" target="_blank" rel="noopener noreferrer" aria-label="Open the full project poster PDF">${picture({cover,alt},true)}</a>
        <figcaption>${caption}</figcaption>
        <a href="${pdf}" target="_blank" rel="noopener noreferrer">View full poster (PDF)</a>
      </figure>`;
    }
    if (block.documentLink) {
      const [label, href] = block.documentLink;
      return `<a class="study-document" href="${href}">${label} ↗</a>`;
    }
    if (block.metrics) return `<dl class="study-metrics">${block.metrics.map(([value,label]) =>
      `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
    if (block.blocks) return `<div class="${block.group || ''}">
      ${maybe(block.heading, title => `<h3>${title}</h3>`)}${prose(block.blocks)}</div>`;
    if (block.projectLink) {
      const project = ordered.find(item => item.slug === block.projectLink);
      return maybe(project, item => `<div class="related-project"><h3>${item.title}</h3>
        ${paragraph(block.text)}<a href="${url(item)}">${block.label}</a></div>`);
    }
    if (block.list) return `<ul>${block.list.map(item => `<li>${item}</li>`).join('')}</ul>`;
    if (block.definitions) return `<dl>${block.definitions.map(([label, text]) =>
      `<div><dt>${label}</dt><dd>${text}</dd></div>`).join('')}</dl>`;
    if (block.youtube) return youtubeLink(block.youtube);
    if (block.architecture) return architectureFigure(block.architecture);
    return `<table class="results-table">
      <thead><tr>${block.columns.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
      <tbody>${block.rows.map(([label, ...values]) => `<tr><th scope="row">${label}</th>
        ${values.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>`;
  }).join('');
}
const facts = items => `<dl class="facts">${items.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const links = items => (items || []).map(([label,href])=>`<a href="${href}">${label} ↗</a>`).join('');
function figure([cover,alt,caption], className = '', {enlarge, eager} = {}){
  return maybe(cover, () => {
    const image = picture({cover,alt}, !eager);
    const media = enlarge ? `<a href="${cover}" aria-label="Enlarge: ${alt}">${image}</a>` : image;
    return `<figure class="${className}">${media}${maybe(caption,c=>`<figcaption>${c}</figcaption>`)}</figure>`;
  });
}
function youtubeLink([title,link,caption]) {
  return `<div class="study-video">
    <h3>${title}</h3>
    <p>${caption}</p>
    <a href="${link}" aria-label="Watch ${title} on YouTube">Watch on YouTube ↗</a>
  </div>`;
}
function architectureFigure(modules) {
  return `<figure class="nexus-architecture">
    <h3>System architecture</h3>
    <div class="architecture-flow">
      <div>Web Control Interface</div><span aria-hidden="true">↓</span>
      <div>Wi-Fi / IP Control</div><span aria-hidden="true">↓</span>
      <ul aria-label="Independently controlled sensory modules">
        ${modules.map(([name, controls]) => `<li class="${controls ? 'developed-module' : ''}">
          <b>${name}</b><span>ESP8266</span>
          ${maybe(controls, text => `<span>${text}</span><span class="module-credit">Module I developed</span>`)}
        </li>`).join('')}
      </ul>
    </div>
    <figcaption>Wi-Fi-based control architecture, highlighting the three modules I developed.</figcaption>
  </figure>`;
}
function storyboard(p) {
  const frames = (p.storyboard || []).filter(frame => frame.image || frame.video);
  if (!frames.length) return '';
  return `<figure><div class="storyboard">${frames.map(frame => `<figure>
    ${frame.video ? video(frame.video, p, frame.alt || 'demo') : picture({cover: frame.image, alt: frame.alt}, true)}
    ${maybe(frame.caption, caption => `<figcaption>${caption}</figcaption>`)}
  </figure>`).join('')}</div>
  ${maybe(p.storyboardCaption, caption => `<figcaption>${caption}</figcaption>`)}
  </figure>`;
}
function renderProject() {
  const id = new URLSearchParams(location.search).get('id');
  const p = ordered.find(item=>item.slug.toLowerCase()===(id || '').toLowerCase());
  if(!p) return '<h2>Project not found</h2><a href="index.html#projects">← All projects</a>';
  document.title = p.title + ' · ' + S.name;
  // Same order as the homepage cards; the last project loops back to the first.
  const next = homeProjects[(homeProjects.indexOf(p)+1)%homeProjects.length];
  const rows = (p.insights || []).map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('');
  const demo = p.demo || p.preview;
  const studyClass = p.caseStudyClass ? `editorial-study ${p.caseStudyClass}` : p.editorial ? 'editorial-study nexus-portfolio' : '';
  const heroVideo = maybe(p.heroVideo, media => `<figure class="study-hero-video">
    ${maybe(p.tags?.length, () => `<p class="mono">${p.tags.join(' · ')}</p>`)}
    ${video(media.src, {...p, cover:media.poster}, 'gameplay', media)}
    ${maybe(media.caption, caption => `<figcaption>${caption}</figcaption>`)}
  </figure>`);
  return `<article class="${studyClass}"><a href="index.html#projects">← All projects</a>
    <div class="project-heading">
    ${maybe(meta(p),m=>`<small>${m}</small>`)}<h1>${p.title}</h1>${maybe(p.tagline || p.summary,s=>`<p class="lead">${s}</p>`)}
    ${maybe(p.awardInHeader && p.award,a=>`<mark>${a}</mark>`)}
    ${paragraph(p.deck)}
    ${maybe(p.headerLinks?.length, () => `<div class="study-actions">${p.headerLinks.map(([label, href]) =>
      `<a href="${href}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('')}</div>`)}
    </div>
    ${heroVideo}
    ${maybe(p.heroFigure, img => `<div class="study-hero">${figure(img, '', {eager: Boolean(p.caseStudyClass)})}</div>`)}
    <div class="spread">${picture(p)}<div>
    ${p.facts?.length ? facts(p.facts) : maybe(p.contribution || p.role, role=>`<h2>My role</h2><p>${role}</p>`)}
    ${!p.heroVideo ? maybe(p.tags?.length,()=>`<p class="mono">${p.tags.join(' · ')}</p>`) : ''}
    ${p.awardInHeader || p.facts?.some(([label]) => label === 'Recognition') ? '' : maybe(p.award,a=>`<mark>${a}</mark>`)}${links(p.links)}
    </div></div>
    ${p.storyboardSection ? '' : storyboard(p)}
    ${section('Demo Video',maybe(demo,src=>video(src,p,'demo')))}
    ${section('Research Question',paragraph(p.question))}
    ${(p.sections || []).map(([title,body,...img])=>section(title,prose(body)+figure(img)+(title === p.storyboardSection ? storyboard(p) : ''))).join('')}
    ${section('Design decisions',maybe(rows,()=>`<table><thead><tr><th>Insight</th><th>Design Response</th></tr></thead><tbody>${rows}</tbody></table>`))}
    ${section('Figures',(p.figures || []).map(figure).join(''))}
    ${section('Technical Architecture',paragraph(p.architecture))}
    ${section('Reflection',paragraph(p.reflection))}
    ${section('Links',links(p.references))}
    <a href="${url(next)}">Next project · ${next.title} →</a></article>`;
}

function renderCV(){
  document.title = S.name + ' · CV';
  // Most phones cannot show a PDF inside a page, so they get pictures of the same pages.
  const showPdf = navigator.pdfViewerEnabled && matchMedia('(min-width:741px) and (pointer:fine)').matches;
  return `<section class="cv" aria-labelledby="cv-title">
    <div class="cv-head"><h1 id="cv-title">CV</h1>
      <div class="cv-links"><a href="${S.cvPdf}" target="_blank" rel="noopener">Open PDF ↗</a>
      <a href="${S.cvPdf}" download>Download ↓</a>
      ${emailActions}</div></div>
    ${showPdf ? `<iframe class="cv-pdf" src="${S.cvPdf}#toolbar=0&navpanes=0&view=FitH" title="CV of ${S.name}, PDF in English"></iframe>`
      : S.cvPages.map((src, i) => `<img class="cv-page" src="${src}" alt="Page ${i + 1} of the CV. The PDF link above has selectable text." width="1405" height="1988">`).join('')}
  </section>`;
}
document.body.innerHTML = header + '<main id="main" tabindex="-1">' +
  (page==='project' ? renderProject() : page==='cv' ? renderCV() : renderHome()) +
  '</main>' + (page === 'home' ? `<footer id="contact" class="home-contact">
    <h2>Get in touch</h2><div>
      ${emailActions}
      <a href="${S.github}">GitHub ↗</a><a href="#top">Back to top ↑</a>
    </div></footer>` : `<footer id="contact"><a href="${S.github}">© ${S.name} · GitHub ↗</a><a href="#top">Back to top ↑</a></footer>`);

document.querySelectorAll('.email-copy').forEach(control => {
  const button = control.querySelector('button');
  const status = control.querySelector('[role="status"]');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(S.email);
      status.textContent = 'Copied!';
    } catch {
      status.textContent = S.email;
    }
  });
});

function setupNorthStar() {
  const button = document.querySelector('.north-flip');
  if (!button) return;
  const center = button.closest('.north-center');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let hovering = false;
  let pinned = false;
  let suppressHover = false;
  let hinting = false;
  const update = () => {
    const flipped = pinned || hinting || (hovering && !suppressHover);
    center.classList.toggle('is-flipped', flipped);
    button.setAttribute('aria-pressed', String(flipped));
  };
  let interval, reset;
  const stopHint = () => {
    clearTimeout(reset);
    hinting = false;
    update();
  };
  if ('IntersectionObserver' in window) {
    let visible = false;
    let firstHintPlayed = false;
    let firstHintTimer;
    const playHint = () => {
      if (hovering || pinned || document.hidden || button.matches(':focus-visible')) return;
      firstHintPlayed = true;
      hinting = true;
      update();
      reset = setTimeout(stopHint, 2000);
    };
    const sync = () => {
      clearTimeout(firstHintTimer);
      clearInterval(interval);
      stopHint();
      if (!visible || reduced.matches) return;
      if (!firstHintPlayed) firstHintTimer = setTimeout(playHint, 180);
      interval = setInterval(playHint, 10000);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .75;
      sync();
    }, {threshold:.75});
    reduced.addEventListener('change', sync);
    observer.observe(button);
  }
  button.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovering = true;
    stopHint();
  });
  button.addEventListener('pointerleave', () => {
    hovering = false;
    suppressHover = false;
    stopHint();
  });
  button.addEventListener('click', () => {
    pinned = !pinned;
    suppressHover = hovering && !pinned;
    stopHint();
  });
}

function animateConstellation() {
  const map = document.querySelector('.constellation');
  if (!map || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  // Draw the strands in time order on every visit; reset once the map is out of view.
  map.classList.add('will-draw');
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= .2) map.classList.add('is-drawn');
    else if (entry.intersectionRatio < .04) map.classList.remove('is-drawn');
  }, {threshold:[0,.04,.2]});
  observer.observe(map);
}

function drawShapedOrbit() {
  const notes = document.querySelector('.shaped-notes');
  if (!notes) return;
  const line = notes.querySelector('.shaped-orbit-line');
  const star = notes.querySelector('.shaped-orbit-star');
  const headings = [...notes.querySelectorAll('h4')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let length = 0, frame = 0, visible = false, started;
  const draw = () => {
    const area = notes.getBoundingClientRect();
    const boxes = headings.map(heading => {
      const box = heading.getBoundingClientRect();
      return {left:box.left-area.left, right:box.right-area.left, top:box.top-area.top, bottom:box.bottom-area.top};
    });
    const stacked = boxes[0].top !== boxes[1].top;
    let d = '', end;
    boxes.forEach(({left:l,right:r,top:t,bottom:b}, index) => {
      const y = (t+b)/2, x = (l+r)/2;
      const rx = (r-l)/2 + (stacked ? 12 : 15) + [1,5,0][index];
      const ry = (b-t)/2 + [6,9,7][index];
      const rotation = [-7,5,-4][index];
      const tilt = rotation * Math.PI / 180;
      const dx = rx * Math.cos(tilt), dy = rx * Math.sin(tilt);
      const sign = stacked ? 1 : -1;
      const start = [x+sign*dx,y+sign*dy];
      if (index === 0) d = `M${start.join(',')}`;
      else if (stacked) d += ` C4,${end[1]+12} 4,${t-13} ${l-4},${t-13} Q${r+17},${t-16} ${start.join(',')}`;
      else d += ` C${end[0]+35},${t-14} ${l-21},${t-15} ${start.join(',')}`;
      const opposite = [x-sign*dx,y-sign*dy];
      const drift = [[3, 5], [-.5, 1], [4, 3]][index];
      end = [opposite[0]+drift[0],opposite[1]+drift[1]];
      const arc = ` A${rx},${ry} ${rotation} 0 1 `;
      const looseness = index === 1 ? .25 : 1;
      const looseArc = ` A${rx+3*looseness},${ry+5*looseness} ${rotation+3*looseness} 0 1 `;
      const overlap = [start[0]-drift[0],start[1]+drift[1]];
      d += arc + opposite.join(',') + arc + overlap.join(',') + looseArc + end.join(',');
    });
    d += stacked ? ` Q4,${end[1]+1} 8,${end[1]+21}` : ` Q${end[0]+21},${end[1]+2} ${end[0]+40},${end[1]-16}`;
    line.setAttribute('d',d);
    length = line.getTotalLength();
  };
  const tick = time => {
    started ??= time;
    const elapsed = (time-started) % 6800;
    const progress = Math.min(1,elapsed/5200);
    const distance = length * progress;
    const point = line.getPointAtLength(distance);
    line.style.strokeDasharray = `${distance} ${length}`;
    line.style.markerEnd = progress === 1 ? 'url(#shaped-arrow)' : 'none';
    star.setAttribute('transform', `translate(${point.x} ${point.y})`);
    star.style.opacity = progress === 1 ? '0' : '1';
    frame = requestAnimationFrame(tick);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    started = undefined;
    if (visible && !reduced.matches) frame = requestAnimationFrame(tick);
    else {
      line.style.removeProperty('stroke-dasharray');
      line.style.removeProperty('marker-end');
      star.style.opacity = '0';
    }
  };
  draw();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, {threshold:.25}).observe(notes);
  }
  reduced.addEventListener('change', sync);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(draw);
    [notes,...headings].forEach(element => observer.observe(element));
  }
}

if (page === 'home') {
  drawShapedOrbit();
  setupNorthStar();
  animateConstellation();
}
