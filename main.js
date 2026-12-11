const S = window.SITE;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const linkHtml = (l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`;
const tags = (list) => `<div class="tags">${list.map((t) => `<span>${esc(t)}</span>`).join("")}</div>`;
const timeline = (items) =>
  items
    .map((i) => `<li>${i.when ? `<span class="when">${esc(i.when)}</span>` : ""}<strong>${esc(i.what)}</strong><p>${esc(i.detail)}</p></li>`)
    .join("");
const groups = (list) => list.map((g) => `<div><h3>${esc(g.group)}</h3>${tags(g.items)}</div>`).join("");

document.title = `${S.name} ${S.nameEn || ""} | 作品集`;
$("brand").textContent = S.name;
$("name").textContent = S.name;
$("title").textContent = S.title;
$("tagline").textContent = S.tagline;
$("avatar").innerHTML = S.avatar
  ? `<img src="${esc(S.avatar)}" alt="${esc(S.name)}">`
  : esc(S.nameEn ? S.nameEn.split(/[\s-]+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase() : S.name[0]);
$("links").innerHTML = S.links.map(linkHtml).join("");
$("links2").innerHTML = S.links.map(linkHtml).join("");

$("about-text").innerHTML = S.about.map((p) => `<p>${esc(p)}</p>`).join("");
if (S.aboutEn) $("about-en").textContent = S.aboutEn;
else $("about-en").remove();
$("interests").innerHTML = (S.interests || [])
  .map((i) => `<div class="interest"><span>${esc(i.label)}</span><p>${esc(i.text)}</p></div>`)
  .join("");

$("project-list").innerHTML = S.projects
  .map(
    (p) => `
  <article class="card">
    <div class="thumb">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">` : `<span>${esc(p.title[0])}</span>`}</div>
    <div class="card-body">
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      ${p.status ? `<p class="status">${esc(p.status)}</p>` : ""}
      ${tags(p.tags)}
      ${p.links.length ? `<div class="card-links">${p.links.map(linkHtml).join("")}</div>` : ""}
    </div>
  </article>`
  )
  .join("");
$("other-list").innerHTML = (S.otherProjects || [])
  .map((o) => `<li><strong>${esc(o.title)}</strong>：${esc(o.desc)}</li>`)
  .join("");

$("edu").innerHTML = timeline(S.education);
$("exp").innerHTML = timeline(S.experience);
$("skill-list").innerHTML = groups(S.skills);
$("course-list").innerHTML = groups(S.coursework || []);
$("course-note").textContent = S.courseworkNote || "";

if (S.email) {
  $("mail").href = `mailto:${S.email}`;
  $("mail").textContent = S.email;
} else {
  $("mail").remove();
}
$("footer").textContent = `© ${new Date().getFullYear()} ${S.name} ${S.nameEn || ""}`;

$("theme").onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
};
