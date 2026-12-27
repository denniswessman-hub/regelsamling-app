import {aspirantData} from './aspirant-data.mjs';
import {escapeHTML as esc} from './core.mjs';

export function initAspirantView(root) {
  const filter = root.querySelector('#aspirant-filter');
  const results = root.querySelector('#aspirant-cases');
  const count = root.querySelector('#aspirant-count');
  const labels = new Map(aspirantData.topics.map(({id, label}) => [id, label]));
  filter.insertAdjacentHTML('beforeend', aspirantData.topics.map(({id, label}) =>
    `<option value="${esc(id)}">${esc(label)}</option>`).join(''));

  function render() {
    const cases = aspirantData.cases.filter(c => !filter.value || c.topic === filter.value);
    count.textContent = cases.length === 1 ? '1 övningsfall' : `${cases.length} övningsfall`;
    results.innerHTML = cases.map(c => `
      <article class="about-card aspirant-case" aria-labelledby="case-${esc(c.id)}">
        <span class="tag">${esc(labels.get(c.topic))}</span>
        <h2 id="case-${esc(c.id)}">${esc(c.title)}</h2>
        <p>${esc(c.scenario)}</p>
        <p class="aspirant-question"><strong>Din bedömning</strong> ${esc(c.question)}</p>
        <details class="aspirant-answer">
          <summary><span class="closed-label">Visa facit</span><span class="open-label">Dölj facit</span></summary>
          <p>${esc(c.answer)}</p>
          ${c.notes.map(note => `<p>${esc(note)}</p>`).join('')}
          <ul class="aspirant-sources" aria-label="Lagrum och källor">
            ${c.references.map(({label, url, record}) => `<li>
              <a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} hos riksdagen</a>
              ${record ? `<button type="button" class="text-button" data-record="${esc(record)}">Öppna i regelsamlingen</button>` : ''}
            </li>`).join('')}
          </ul>
        </details>
      </article>`).join('');
  }

  filter.addEventListener('change', render);
  render();
}