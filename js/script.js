/* Datos editables del portfolio. Deja los valores vacíos hasta tener enlaces reales. */
const contact = { email: '', github: '', linkedin: '' };

/* Añade objetos siguiendo esta estructura cuando tengas proyectos reales:
   { name, description, image, imageAlt, technologies: [], features: [],
     learnings: [], repository, demo }
   Las imágenes usan rutas relativas, por ejemplo assets/captura.webp.
*/
const projects = [];

document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
menu.hidden = false;
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Abrir menú');
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); }
});
matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);

const navLinks = [...nav.querySelectorAll('a')];
const sections = navLinks.map(link => document.querySelector(link.hash));
let scheduled = false;
function updateNavigation() {
  const marker = document.querySelector('.header').offsetHeight + 60;
  let active = sections[0];
  for (const section of sections) if (section.getBoundingClientRect().top <= marker) active = section;
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) active = sections.at(-1);
  for (const link of navLinks) {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  scheduled = false;
}
window.addEventListener('scroll', () => {
  if (!scheduled) { scheduled = true; requestAnimationFrame(updateNavigation); }
}, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

function externalURL(value) {
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : null; }
  catch { return null; }
}
function create(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
// Los contactos sin configurar se muestran como texto, nunca como enlaces rotos.
for (const row of document.querySelectorAll('[data-contact]')) {
  const type = row.dataset.contact;
  const value = contact[type].trim();
  const href = type === 'email' ? (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'mailto:' + value : null) : externalURL(value);
  if (!href) continue;
  const link = create('a', '', 'contact-row');
  link.href = href;
  if (type !== 'email') { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
  row.querySelector('small').textContent = type === 'email' ? value : 'Ver perfil profesional';
  link.append(...row.childNodes);
  row.replaceWith(link);
}

function addList(parent, title, values) {
  if (!values?.length) return;
  parent.append(create('h4', title));
  const list = create('ul');
  values.forEach(value => list.append(create('li', value)));
  parent.append(list);
}
const projectList = document.querySelector('#project-list');
const validProjects = projects.filter(project => project.name && project.description);
for (const project of validProjects) {
  const card = create('article', '', 'project-card');
  if (project.image) {
    const image = create('img'); image.src = project.image; image.alt = project.imageAlt || 'Captura de ' + project.name; image.loading = 'lazy'; card.append(image);
  }
  const content = create('div', '', 'project-content');
  content.append(create('h3', project.name), create('p', project.description));
  const tags = create('div', '', 'project-tags');
  (project.technologies || []).forEach(tech => tags.append(create('span', tech, 'tag')));
  content.append(tags);
  addList(content, 'Funcionalidades', project.features);
  addList(content, 'Aprendizajes', project.learnings);
  const links = create('div', '', 'project-actions');
  for (const [label, value] of [['Repositorio GitHub', project.repository], ['Ver demo', project.demo]]) {
    const href = externalURL(value);
    if (!href) continue;
    const link = create('a', label); link.href = href; link.target = '_blank'; link.rel = 'noopener noreferrer'; links.append(link);
  }
  content.append(links); card.append(content); projectList.append(card);
}
document.querySelector('#project-empty').hidden = validProjects.length > 0;
document.querySelector('#year').textContent = String(new Date().getFullYear());
