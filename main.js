const S = window.SITE;
const page = document.body.dataset.page;
const home = page === 'home' ? '' : 'index.html';
const url = p => 'project.html?id=' + encodeURIComponent(p.slug);
const number = i => String(i).padStart(2, '0');
const maybe = (value, render) => value ? render(value) : '';
const picture = p => maybe(p.cover, src => `<img class="cover" src="${src}" alt="${p.alt || ''}">`);
const meta = p => [p.category,p.status].filter(Boolean).join(' &nbsp; / &nbsp; ');
const header = `<header id="top">
  <a class="brand" href="${home || '#top'}">
    <svg width="35" height="39" viewBox="0 0 36 40" aria-hidden="true">
      <g transform="rotate(-9 18 20)" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <rect x="6" y="4" width="26" height="32" rx="3" fill="#f9eda8"/>
        <path d="M3 11h6m-6 6h6m-6 6h6m-6 6h6m6-14v2m9-2v2m-9 5q5 6 10 0" fill="none"/>
      </g>
    </svg>${S.name}</a>
  <nav><a href="${home}#projects">Work</a><a href="${home}#about">About</a><a href="${S.github}">GitHub ↗</a></nav>
</header>`;
const featured = S.projects.filter(p => p.featured);
const more = S.projects.filter(p => !p.featured);
const ordered = [...featured, ...more];
const contacts = `<div class="contacts">
  ${maybe(S.email, email => `<a href="mailto:${email}">Email ↗</a>`)}
  ${maybe(S.cv, cv => `<a href="${cv}">CV ↗</a>`)}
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

function video(src,p,label) {
  return `<video controls playsinline preload="metadata" aria-label="${p.title} ${label}"
    ${maybe(p.cover,cover=>`poster="${cover}"`)} src="${src}"></video>`;
}
function feature(p,i) {
  const media = p.preview ? video(p.preview,p,'preview') :
    maybe(p.cover,()=>`<a href="${url(p)}" aria-label="View ${p.title}">${picture(p)}</a>`);
  return `<div class="feature ${media ? '' : 'text-only'}">${media}
    <a class="description" href="${url(p)}">
      <div><small>${[number(i+1),meta(p)].filter(Boolean).join(' &nbsp; / &nbsp; ')}</small>
      <h3>${p.title}</h3></div>
      <div>${maybe(p.summary,s=>`<p>${s}</p>`)}${maybe(p.role,r=>`<b>${r}</b>`)}
      ${maybe(p.award,a=>`<mark>${a}</mark>`)}
      <strong>View project ↗</strong></div>
    </a></div>`;
}
function renderHome() {
  return `<section class="hero">
    <div><h1>${S.name}<svg viewBox="0 0 470 36" aria-hidden="true"><path d="M6 26Q176 -2 461 14Q253 10 38 30" /></svg></h1>
    <p class="school">${S.major} <span>·</span> ${S.school}</p>
    ${S.intro.map(text => `<p class="intro">${text}</p>`).join('')}</div>
    <img class="hero-panel" src="${S.portrait}" alt="${S.portraitAlt}" width="640" height="420">
  </section>
  <section id="projects">
    <div class="heading"><h2>Selected Work</h2><span class="mono">${ordered.length} projects</span></div>
    ${featured.length ? '<h3 class="group">Featured Projects</h3>' + featured.map(feature).join('') : ''}
    ${more.length ? '<h3 class="group">More Explorations</h3>' : ''}
    ${more.map((p,i)=>`<a class="entry" href="${url(p)}">
      <small>${number(featured.length+i+1)}</small><h3>${p.title}</h3><span>${p.role || p.category || ''}</span><small>${p.status || ''}</small><i>↗</i>
    </a>`).join('')}
  </section>${profile}`;
}
const section = (title,body) => body ? `<section><h2>${title}</h2><div>${body}</div></section>` : '';
const paragraph = text => maybe(text,t=>`<p>${t}</p>`);
// A section body is a string or an array of paragraphs; "> " marks a pull quote.
const prose = body => [].concat(body || []).map(t =>
  t.startsWith('> ') ? `<blockquote>${t.slice(2)}</blockquote>` : paragraph(t)).join('');
const facts = items => `<dl class="facts">${items.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const links = items => (items || []).map(([label,href])=>`<a href="${href}">${label} ↗</a>`).join('');
function figure([cover,alt,caption]){
  return maybe(cover,()=>`<figure>${picture({cover,alt})}${maybe(caption,c=>`<figcaption>${c}</figcaption>`)}</figure>`);
}
function storyboard(p) {
  const frames = (p.storyboard || []).filter(frame => frame.image || frame.video);
  if (!frames.length) return '';
  return `<div class="storyboard">${frames.map(frame => `<figure>
    ${frame.video ? video(frame.video, p, frame.alt || 'demo') : picture({cover: frame.image, alt: frame.alt})}
    ${maybe(frame.caption, caption => `<figcaption>${caption}</figcaption>`)}
  </figure>`).join('')}</div>`;
}
function renderProject() {
  const id = new URLSearchParams(location.search).get('id');
  const p = ordered.find(item=>item.slug.toLowerCase()===(id || '').toLowerCase());
  if(!p) return '<h2>Project not found</h2><a href="index.html#projects">← All work</a>';
  document.title = p.title + ' · ' + S.name;
  const next = ordered[(ordered.indexOf(p)+1)%ordered.length];
  const rows = (p.insights || []).map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('');
  const demo = p.demo || p.preview;
  return `<article class="${p.slug === 'nexus' ? 'nexus-study' : ''}"><a href="index.html#projects">← All work</a>
    <div class="project-heading">
    ${maybe(meta(p),m=>`<small>${m}</small>`)}<h1>${p.title}</h1>${maybe(p.tagline || p.summary,s=>`<p class="lead">${s}</p>`)}
    </div>
    <div class="spread">${picture(p)}<div>
    ${p.facts?.length ? facts(p.facts) : maybe(p.contribution || p.role, role=>`<h2>My role</h2><p>${role}</p>`)}
    ${maybe(p.tags?.length,()=>`<p class="mono">${p.tags.join(' · ')}</p>`)}
    ${maybe(p.award,a=>`<mark>${a}</mark>`)}${links(p.links)}
    </div></div>
    ${storyboard(p)}
    ${section('Demo Video',maybe(demo,src=>video(src,p,'demo')))}
    ${section('Research Question',paragraph(p.question))}
    ${(p.sections || []).map(([title,body,...img])=>section(title,prose(body)+figure(img))).join('')}
    ${section('Design decisions',maybe(rows,()=>`<table><thead><tr><th>Insight</th><th>Design Response</th></tr></thead><tbody>${rows}</tbody></table>`))}
    ${section('Figures',(p.figures || []).map(figure).join(''))}
    ${section('Technical Architecture',paragraph(p.architecture))}
    ${section('Reflection',paragraph(p.reflection))}
    ${section('Links',links(p.references))}
    <a href="${url(next)}">Next project · ${next.title} →</a></article>`;
}

function renderCV(){
  document.title = S.name + ' · CV';
  return `<article><button onclick="window.print()">Print / Save PDF</button><h1>${S.name}</h1>${profile}<h2>Projects</h2>
    ${ordered.map(p=>`<h3><a href="${url(p)}">${p.title}</a></h3><p>${p.summary || ""} ${p.contribution || p.role || ''}</p>`).join('')}</article>`;
}
document.body.innerHTML = header + '<main>' +
  (page==='project' ? renderProject() : page==='cv' ? renderCV() : renderHome()) +
  `</main><footer id="contact"><a href="${S.github}">© ${S.name} · GitHub ↗</a><a href="#top">Back to top ↑</a></footer>`;
