const S = window.SITE;
const page = document.body.dataset.page;
const home = page === 'home' ? '' : 'index.html';
const url = p => 'project.html?id=' + encodeURIComponent(p.slug);
const number = i => String(i + 1).padStart(2, '0');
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
const profile = `<section id="about">
  <h2>About me</h2><p class="lead">${S.about}</p>
  <dl>${[['Education',S.major + ', ' + S.school + ' · ' + S.education],['Experience',S.experience],['Skills',S.skills],['Selected coursework',S.courses]].map(([label,value]) =>
    `<div id="${label.toLowerCase().split(' ')[0]}"><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
</section>`;

function renderHome() {
  const [first,...rest] = S.projects;
  return `<section class="hero">
    <div><h1>${S.name}<svg viewBox="0 0 470 36" aria-hidden="true"><path d="M6 26Q176 -2 461 14Q253 10 38 30" /></svg></h1>
    <p class="school">${S.major} <span>·</span> ${S.school}</p>
    <p class="intro">${S.intro}</p></div>
    <img src="${S.portrait}" alt="${S.portraitAlt}">
  </section>
  <section id="projects">
    <div class="heading"><h2>Selected work</h2><span class="mono">01 — ${number(S.projects.length)}</span></div>
    <a class="feature" href="${url(first)}">${picture(first)}
      <div><small>01 &nbsp; / &nbsp; ${meta(first)}</small><h3>${first.title}</h3>
      <p>${first.summary}</p>${maybe(first.role,r=>`<b>${r}</b>`)}
      ${maybe(first.award,a=>`<mark>${a}</mark>`)}
      <strong>View project ↗</strong></div>
    </a>
    ${rest.map((p,i)=>`<a class="entry" href="${url(p)}">
      <small>${number(i+1)}</small><h3>${p.title}</h3><span>${p.role || p.category}</span><small>${p.status || ''}</small><i>↗</i>
    </a>`).join('')}
  </section>${profile}`;
}
function renderProject() {
  const id = new URLSearchParams(location.search).get('id');
  const p = S.projects.find(item=>item.slug===id);
  if(!p) return '<h2>Project not found</h2><a href="index.html#projects">← All work</a>';
  document.title = p.title + ' · ' + S.name;
  const next = S.projects[(S.projects.indexOf(p)+1)%S.projects.length];
  return `<article><a href="index.html#projects">← All work</a>
    <small>${meta(p)}</small><h1>${p.title}</h1><p class="lead">${p.summary}</p>
    <div class="spread">${picture(p)}<div>
    ${maybe(p.contribution || p.role, role=>`<h2>My role</h2><p>${role}</p>`)}
    ${maybe(p.tags?.length,()=>`<p class="mono">${p.tags.join(' · ')}</p>`)}
    ${maybe(p.award,a=>`<mark>${a}</mark>`)}
    ${(p.links || []).map(([label,href])=>`<a href="${href}">${label} ↗</a>`).join('')}
    </div></div>
    ${(p.sections || []).map(([title,body,img,alt])=>`<section><h2>${title}</h2><div><p>${body}</p>${picture({cover:img,alt})}</div></section>`).join('')}
    <a href="${url(next)}">Next project · ${next.title} →</a></article>`;
}
function renderCV(){
  document.title = S.name + ' · CV';
  return `<article><button onclick="window.print()">Print / Save PDF</button><h1>${S.name}</h1>${profile}<h2>Projects</h2>
    ${S.projects.map(p=>`<h3><a href="${url(p)}">${p.title}</a></h3><p>${p.summary} ${p.contribution || p.role || ''}</p>`).join('')}</article>`;
}
document.body.innerHTML = header + '<main>' +
  (page==='project' ? renderProject() : page==='cv' ? renderCV() : renderHome()) +
  `</main><footer id="contact"><a href="${S.github}">© ${S.name} · GitHub ↗</a><a href="#top">Back to top ↑</a></footer>`;
