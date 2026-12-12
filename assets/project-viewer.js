// Enhance the existing project figures. Without JavaScript the galleries stay readable.
for (const article of document.querySelectorAll('.case')) {
  const figures = [...article.querySelectorAll('figure')];
  const details = article.querySelector('details');
  const result = details.querySelector('p');
  const labels = article.id === 'thermal-setup'
    ? ['Chamber', 'Fixture', 'Clamp CAD', 'Sample']
    : ['Layout', 'Sensing pod', 'Electrode', 'Simulation'];
  const controls = document.createElement('div');
  controls.className = 'figure-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', article.querySelector('h3').textContent + ' views');
  const stage = document.createElement('div');
  stage.className = 'figure-stage';
  stage.setAttribute('aria-live', 'polite');
  details.before(controls, stage);
  stage.append(...figures);
  details.replaceWith(result);

  function select(index) {
    figures.forEach((figure, i) => {
      figure.hidden = i !== index;
      controls.children[i].setAttribute('aria-pressed', String(i === index));
    });
  }
  labels.forEach((label, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => select(index));
    controls.append(button);
  });
  select(0);
}
