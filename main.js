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
      <g transform="rotate(-9 18 20)" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <rect x="6" y="4" width="26" height="32" rx="3" fill="#f9eda8"/>
        <path d="M3 11h6m-6 6h6m-6 6h6m-6 6h6m6-14v2m9-2v2m-9 5q5 6 10 0" fill="none"/>
      </g>
    </svg>${S.name}</a>
  <nav>${page === 'home'
    ? '<a href="#about">About</a><a href="#projects">Projects</a><a href="#timeline">Journey</a><a href="cv.html">CV</a>'
    : `<a href="${home}#projects">Work</a><a href="${home}#about">About</a><a href="${S.github}">GitHub ↗</a>`}</nav>
</header>`;
const featured = S.projects.filter(p => p.featured);
const more = S.projects.filter(p => !p.featured);
const ordered = [...featured, ...more];
const contacts = `<div class="contacts">
  ${maybe(S.email, email => `<a href="mailto:${email}">Email ↗</a>`)}
  ${maybe(S.cv || (page === 'home' ? 'cv.html' : ''), cv => `<a href="${cv}">CV ↗</a>`)}
  <a href="${S.github}">GitHub ↗</a>
</div>`;
const profile = `<section id="about">
  <div class="bio"><div><h2>About me</h2>${page === 'cv' ? `<p class="lead">${S.cvAbout}</p>` : S.about.map(text => `<p class="bio-copy">${text}</p>`).join('')}</div>
  ${maybe(S.photo,src=>`<img src="${src}" alt="${S.photoAlt || S.name}">`)}</div>
  <dl>${[['Education',S.major + ', ' + S.school + ' · ' + S.education],
    ['Awards',S.awards],['Activities',S.activities],['Experience',S.experience],
    ['Skills',S.skills],['Selected coursework',S.courses]].filter(([,v])=>v).map(([label,value]) =>
    `<div id="${label.toLowerCase().split(' ')[0]}"><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
  ${contacts}
</section>`;

function video(src,p,label,media = {}) {
  const auto = media.autoplayLoop && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  return `<video controls playsinline preload="metadata" aria-label="${p.title} ${label}"
    ${media.width && media.height ? `width="${media.width}" height="${media.height}"` : ''}
    ${media.autoplayLoop ? 'muted' : ''} ${auto ? 'autoplay loop' : ''}
    ${maybe(p.cover,cover=>`poster="${cover}"`)} src="${src}"></video>`;
}
const projectOrder = ['plantpet', 'pizzalab', 'nexus', 'maze', 'ai-accessibility', 'medieval', 'woodworking'];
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
const now = new Date();
const currentMonth = now.getFullYear() * 12 + now.getMonth();

function renderJourney() {
  const entries = [...homeProjects, ...journeyExperiences];
  const items = entries.filter(p => isMonth(p.startDate) && (!p.endDate || p.endDate === 'Present' || isMonth(p.endDate))).map(p => ({
    project:p, start:monthIndex(p.startDate), end:p.endDate === 'Present' ? Math.max(currentMonth,monthIndex(p.startDate)) : monthIndex(p.endDate || p.startDate)
  })).filter(item => item.end >= item.start).sort((a,b) => a.start - b.start || a.end - b.end);
  const yearOnly = homeProjects.filter(p => /^\d{4}$/.test(p.startDate) || /^\d{4}$/.test(p.endDate))
    .sort((a,b) => (a.endDate || a.startDate).localeCompare(b.endDate || b.startDate));
  if (!items.length && !yearOnly.length) return '';
  const start = items.length ? Math.floor(items[0].start / 3) * 3 : 0;
  const months = items.length ? Math.ceil((Math.max(...items.map(item => item.end)) + 1 - start) / 3) * 3 : 0;
  const recentMonths = Math.min(6, Math.floor(months / 6) * 3);
  const earlierMonths = months - recentMonths;
  const weightedLength = elapsed => Math.min(elapsed, earlierMonths) * 0.75 +
    Math.max(0, elapsed - earlierMonths) * 1.25;
  const percent = month => 100 * weightedLength(month - start) / weightedLength(months);
  const quarterStarts = Array.from({length:months / 3}, (_, i) => start + i * 3);
  const guides = quarterStarts.map(month =>
    `<span class="journey-guide" style="--at:${percent(month)}%"></span>`).join('');
  const ticks = quarterStarts.map((month,i) => {
    const year = Math.floor(month / 12);
    return `<span style="--at:${percent(month)}%"><b>${i === 0 || month % 12 === 0 ? year : ''}</b>Q${Math.floor(month % 12 / 3) + 1}</span>`;
  });
  const rows = items.map(({project:p,start:first,end}) => {
    const ongoing = p.endDate === 'Present';
    const field = journeyFields.find(field => field.projects.includes(p.slug));
    const left = percent(first);
    const right = percent(end + 1);
    const title = p.slug === 'pizzalab' ? 'OpenHCI · Pizzalab' : p.title;
    const date = showDate(p.startDate) + (p.endDate && p.startDate !== p.endDate ? ' – ' + showDate(p.endDate) : '');
    const content = `<span class="journey-brush" aria-hidden="true"></span>
      <span class="journey-name">${p.event ? '<span class="journey-diamond" aria-hidden="true"></span>' : ''}<b>${title}</b>
        ${ongoing ? `<small class="journey-progress">${p.status || 'In progress'}</small>` : ''}
      </span>
      <span class="journey-date">${date}${p.context ? ' · ' + p.context : ''}</span>`;
    const project = homeProjects.find(project => project.slug === p.slug);
    const classes = ['journey-row', p.event && 'journey-event', ongoing && 'journey-ongoing'].filter(Boolean).join(' ');
    return `<li style="--tone:var(--journey-${field.color});--start:${left}%;--end:${right}%">
      ${project ? `<a class="${classes}" href="${url(project)}">${content}</a>` : `<div class="${classes}">${content}</div>`}
    </li>`;
  });
  const visibleFields = journeyFields.filter(field => items.some(({project}) => field.projects.includes(project.slug)));
  return `<section id="timeline" class="home-section" aria-labelledby="timeline-title">
    <h2 id="timeline-title">My Journey</h2>
    ${items.length ? `<div class="journey-axis" aria-hidden="true"><div>${ticks.join('')}</div></div>
      <div class="journey-chart"><div class="journey-guides" aria-hidden="true">${guides}</div><ul class="journey-list">${rows.join('')}</ul></div>` : ''}
    ${yearOnly.length ? `<ul class="journey-year-only">${yearOnly.map(p => `<li>${showDate(p.startDate)}${p.endDate ? ' – ' + showDate(p.endDate) : ''} · <a href="${url(p)}">${p.title}</a></li>`).join('')}</ul>` : ''}
    ${visibleFields.length ? `<ul class="journey-legend" aria-label="Project fields">${visibleFields.map(field =>
      `<li><span aria-hidden="true" style="--tone:var(--journey-${field.color})"></span>${field.label}</li>`).join('')}</ul>` : ''}
    <div class="journey-reflection">
      <div class="reflection-copy">
      <h3>How It All Came Together</h3>
      <p class="reflection-opening">Looking back, I can see how these different experiences <mark>shaped who I am today</mark>.</p>
      <p>Somewhere along the way, I discovered a softer side of myself as an engineering student. I love figuring out how things work. I also find myself wondering what people notice, how they feel, and which small details stay with them.</p>
      <p>In design thinking workshops, I practiced listening before jumping to a solution. At OpenHCI, I got to bring those conversations into a VR game I helped build. That back-and-forth between listening and making is what drew me to human-computer interaction.</p>
      </div>
      <div class="reflection-stars" aria-hidden="true"><i></i><i></i><i></i></div>
    </div>
  </section>`;
}

function renderHome() {
  const portrait = S.photo || S.portrait;
  const portraitAlt = S.photo ? S.photoAlt || S.name : S.portraitAlt;
  return `<section id="about" class="home-about">
    <div class="home-intro">
      <h1>Hi, I’m Yu-Yi Wei!</h1>
      ${maybe(S.headline, text => `<p class="home-headline">${text}</p>`)}
      <p class="home-school">${S.major} · ${S.school}</p>
      <p class="home-bio">I’m interested in how people make sense of movement, touch, and feedback. From a VR pizza-throwing game to a mobile plant robot, I’ve been exploring these questions by building interactive prototypes with people from different disciplines.</p>
      ${contacts}
    </div>
    <figure class="home-portrait"><img src="${portrait}" alt="${portraitAlt}" fetchpriority="high">
      <span class="portrait-star" aria-hidden="true"></span>
    </figure>
  </section>
  <section id="projects" class="home-section">
    <h2><span class="offset-title">Projects</span></h2>
    <div class="home-featured">${featuredHome.map((p,i) => projectCard(p, true, i > 0)).join('')}</div>
    ${moreHome.length ? `<h3 class="home-subhead">More projects</h3>
    <div class="home-projects home-more">${moreHome.map(p => projectCard(p, false, true)).join('')}</div>` : ''}
  </section>
  ${renderJourney()}`;
}
// Homepage: these get large cards; the rest go in the smaller "More projects" grid.
const featuredSlugs = ['plantpet', 'pizzalab', 'nexus'];
const featuredHome = homeProjects.filter(p => featuredSlugs.includes(p.slug));
const moreHome = homeProjects.filter(p => !featuredSlugs.includes(p.slug));
function projectCard(p, large, lazy) {
  const media = thumbnail(p);
  const tone = journeyFields.find(field => field.projects.includes(p.slug))?.color || 'yellow';
  // Projects without an image get a tinted panel with the site's star motif, so the grid stays even.
  const visual = media.cover ? picture(media, lazy) :
    `<div class="home-project-placeholder" style="--tone:var(--journey-${tone})" aria-hidden="true"><span></span></div>`;
  return `<a class="home-project${large ? ' is-featured' : ''}" href="${url(p)}">
    ${visual}
    <div class="home-project-copy">
      <small>${[p.projectType, p.status].filter(Boolean).join(' · ')}</small>
      <h3>${p.title} <span aria-hidden="true">↗</span></h3>
      ${maybe(p.summary,s=>`<p>${s}</p>`)}
      ${maybe(p.role,r=>`<b>${r}</b>`)}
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
      return `<figure class="pizzalab-demo">
        ${location.protocol === 'file:' ? '' : `<iframe title="${title}" src="https://www.youtube-nocookie.com/embed/${id}"
          loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`}
        <figcaption>${caption}</figcaption>
        <a href="https://youtu.be/${id}" target="_blank" rel="noopener noreferrer">Watch the demo on YouTube ↗</a>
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
  if(!p) return '<h2>Project not found</h2><a href="index.html#projects">← All work</a>';
  document.title = p.title + ' · ' + S.name;
  const recommendations = ordered.filter(project => homeProjects.includes(project) && !project.customEnding);
  const next = recommendations[(recommendations.indexOf(p)+1)%recommendations.length];
  const rows = (p.insights || []).map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('');
  const demo = p.demo || p.preview;
  const studyClass = p.caseStudyClass ? `editorial-study ${p.caseStudyClass}` : p.editorial ? 'editorial-study nexus-portfolio' : p.roleItems ? 'editorial-study' : '';
  const heroVideo = maybe(p.heroVideo, media => `<figure class="study-hero-video">
    ${maybe(p.tags?.length, () => `<p class="mono">${p.tags.join(' · ')}</p>`)}
    ${video(media.src, {...p, cover:media.poster}, 'gameplay', media)}
    ${maybe(media.caption, caption => `<figcaption>${caption}</figcaption>`)}
  </figure>`);
  return `<article class="${studyClass}"><a href="index.html#projects">← All work</a>
    <div class="project-heading">
    ${maybe(meta(p),m=>`<small>${m}</small>`)}<h1>${p.title}</h1>${maybe(p.tagline || p.summary,s=>`<p class="lead">${s}</p>`)}
    ${paragraph(p.deck || (p.roleItems ? p.summary : ''))}
    ${maybe(p.headerLinks?.length, () => `<div class="study-actions">${p.headerLinks.map(([label, href]) =>
      `<a href="${href}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('')}</div>`)}
    </div>
    ${p.heroVideo?.afterFacts ? '' : heroVideo}
    ${maybe(p.heroFigure, img => `<div class="study-hero">${figure(img, '', {eager: Boolean(p.caseStudyClass)})}</div>`)}
    <div class="spread">${picture(p)}<div>
    ${p.facts?.length ? facts(p.facts) : maybe(p.contribution || p.role, role=>`<h2>My role</h2><p>${role}</p>`)}
    ${!p.heroVideo ? maybe(p.tags?.length,()=>`<p class="mono">${p.tags.join(' · ')}</p>`) : ''}
    ${p.facts?.some(([label]) => label === 'Recognition') ? '' : maybe(p.award,a=>`<mark>${a}</mark>`)}${links(p.links)}
    </div></div>
    ${p.heroVideo?.afterFacts ? heroVideo : ''}
    ${maybe(p.roleItems?.length,()=>section('My Role',paragraph(p.roleIntro)+prose([{list:p.roleItems}])))}
    ${p.storyboardSection ? '' : storyboard(p)}
    ${section('Demo Video',maybe(demo,src=>video(src,p,'demo')))}
    ${section('Research Question',paragraph(p.question))}
    ${(p.sections || []).map(([title,body,...img])=>section(title,prose(body)+figure(img)+(title === p.storyboardSection ? storyboard(p) : ''))).join('')}
    ${section('Design decisions',maybe(rows,()=>`<table><thead><tr><th>Insight</th><th>Design Response</th></tr></thead><tbody>${rows}</tbody></table>`))}
    ${section('Figures',(p.figures || []).map(figure).join(''))}
    ${section('Technical Architecture',paragraph(p.architecture))}
    ${section('Reflection',paragraph(p.reflection))}
    ${section('Links',links(p.references))}
    ${p.customEnding ? '' : maybe(next, project => `<a href="${url(project)}">Next project · ${project.title} →</a>`)}</article>`;
}

function renderCV(){
  document.title = S.name + ' · CV';
  return `<article><button onclick="window.print()">Print / Save PDF</button><h1>${S.name}</h1>${profile}<h2>Projects</h2>
    ${ordered.filter(p => !p.customEnding).map(p=>`<h3><a href="${url(p)}">${p.title}</a></h3><p>${p.summary || ""} ${p.contribution || p.role || ''}</p>`).join('')}</article>`;
}
document.body.innerHTML = header + '<main id="main" tabindex="-1">' +
  (page==='project' ? renderProject() : page==='cv' ? renderCV() : renderHome()) +
  '</main>' + (page === 'home' ? `<footer id="contact" class="home-contact">
    <h2>Get in touch</h2><div>
      ${maybe(S.email, email => `<a href="mailto:${email}">Email ↗</a>`)}
      <a href="${S.github}">GitHub ↗</a><a href="#top">Back to top ↑</a>
    </div></footer>` : `<footer id="contact"><a href="${S.github}">© ${S.name} · GitHub ↗</a><a href="#top">Back to top ↑</a></footer>`);
