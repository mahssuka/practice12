const index = document.getElementById('work-index');
const controls = document.getElementById('filters');
const results = document.getElementById('results');

function element(tag, label, className) {
  const node = document.createElement(tag);
  if (label) node.textContent = label;
  if (className) node.className = className;
  return node;
}

function addLink(container, label, url) {
  if (!url) return;
  const link = element('a', label);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  container.append(link);
}

function card(project, number) {
  const row = element('details', '', 'project');
  row.dataset.type = project.type;
  const title = element('summary');
  title.append(
    element('span', String(number + 1).padStart(2, '0'), 'project-number'),
    element('span', project.title, 'project-title'),
    element('span', project.type, 'project-type')
  );

  const body = element('div', '', 'details-body');
  body.append(element('p', project.text));
  if (project.image) {
    const image = element('img');
    image.src = project.image;
    image.alt = 'Скриншот работы «' + project.title + '»';
    image.loading = 'lazy';
    body.append(image);
  }
  if (project.learned) body.append(element('p', 'Чему научилась. ' + project.learned));
  if (project.change) body.append(element('p', 'Что изменила. ' + project.change));
  if (project.demo || project.repo) {
    const actions = element('div', '', 'actions');
    addLink(actions, 'Открыть работу ↗', project.demo);
    addLink(actions, 'Исходный код ↗', project.repo);
    body.append(actions);
  }
  if (!project.demo) {
    body.append(element('p', 'Ссылка на приложение будет добавлена', 'pending'));
  }
  row.append(title, body);
  return row;
}

function filterBy(type) {
  let visible = 0;
  for (const row of index.children) {
    row.hidden = type !== 'Все' && type !== row.dataset.type;
    if (!row.hidden) visible += 1;
  }
  for (const button of controls.children) {
    button.setAttribute('aria-pressed', String(button.textContent === type));
  }
  results.textContent = 'Показано работ — ' + visible;
}

projects.forEach((project, number) => index.append(card(project, number)));
for (const type of ['Все', ...new Set(projects.map(project => project.type))]) {
  const button = element('button', type);
  button.type = 'button';
  button.addEventListener('click', () => filterBy(type));
  controls.append(button);
}
filterBy('Все');
