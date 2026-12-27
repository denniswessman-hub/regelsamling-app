import {escapeHTML as esc, fold} from './core.mjs';
import {exercise, topics, sources} from './slutovning-data.mjs';

const {cases} = exercise;
const progressKey = 'regelsamling.slutovning.v1';
const duration = 60_000;
const icon = name => `<i data-icon="${name}"></i>`;
const number = n => String(n).padStart(2, '0');
const status = {again: 'Repetera', known: 'Kan det'};
const sourceRows = sources.flatMap(page => page.sections.flatMap(section => section.rows));
const sourceByName = new Map(sourceRows.map(({label, url}) => [
  label.split(' · ')[0].split(',')[0].replace(/^Dnr /, 'JO '), url
]));

export function sourceFor(ref) {
  const name = ref.startsWith('SFS ') ? ref.slice(4).split(',')[0] : ref.split(' ')[0];
  return sourceByName.get(['FAP', 'JO'].includes(name) ? ref.split(',')[0] : name);
}

export function readProgress(json) {
  let saved;
  try { saved = JSON.parse(json); } catch { return {}; }
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
  const marks = {};
  for (const {id} of cases) {
    if (typeof saved[id] === 'string' && Object.hasOwn(status, saved[id])) marks[id] = saved[id];
  }
  return marks;
}

function textWithLinks(text) {
  return esc(text).replace(/(sidan |på s\. )(\d+)/g, (label, _, page) =>
    `<button class="so-inline" data-page="${page}">${label}</button>`);
}

function topicHTML({page, topic, title, intro, note, sections, cases: ids}) {
  return `<details class="so-panel so-topic" id="so-page-${page}">
    <summary><span>s. ${number(page)}</span>${esc(topic)}${icon('down')}</summary>
    <div class="so-reading">
      <button class="so-back" data-return>${icon('arrow-left')}Tillbaka till fallet</button>
      ${title !== topic ? `<h2>${esc(title)}</h2>` : ''}
      <p class="so-lead">${esc(intro)}</p>
      ${sections.map(s => `
        <h3>${esc(s.title)}</h3>
        ${s.ref ? `<div class="so-ref">${esc(s.ref)}</div>` : ''}
        ${s.paragraphs.map(p => `<p>${textWithLinks(p)}</p>`).join('')}
        ${s.rows.length ? `<dl>${s.rows.map(r => `
          <div><dt>${esc(r.label)}</dt><dd>${textWithLinks(r.text)}</dd></div>`).join('')}</dl>` : ''}`).join('')}
      <p class="so-footnote">${textWithLinks(note)}</p>
      <h3>Öva på avsnittet</h3>
      <div class="so-related">${ids.map(id =>
        `<button data-case="${id}">Fall ${id} · ${esc(cases[id - 1].title)}</button>`).join('')}</div>
    </div>
  </details>`;
}

function sourceHTML({page, title, intro, note, sections}) {
  return `<section class="so-reading so-panel" id="so-page-${page}" tabindex="-1">
    <h2>${esc(title)}</h2><p class="so-lead">${esc(intro)}</p>
    ${sections.map(s => `
      <h3>${esc(s.title)}</h3>
      ${s.rows.map(r => `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">
        <strong>${esc(r.label)}</strong><span>${esc(r.text)}</span><span aria-hidden="true">↗</span>
      </a>`).join('')}`).join('')}
    <p class="so-footnote">${textWithLinks(note)}</p>
  </section>`;
}

function answerHTML(c) {
  const related = topics.filter(t => t.cases.includes(c.id));
  return `<section id="so-answer" hidden>
    <h3 tabindex="-1">Facit och motivering</h3>
    <div class="so-related">${c.refs.map(ref =>
      `<a href="${esc(sourceFor(ref))}" target="_blank" rel="noopener noreferrer">${esc(ref)} ↗</a>`).join('')}</div>
    ${c.answer.map((text, i) => {
      const prefix = c.emphasis[i];
      return `<p><strong>${esc(prefix)}</strong>${esc(text.slice(prefix.length))}</p>`;
    }).join('')}
    <div class="so-alternative"><strong>Alternativ tolkning</strong><p>${esc(c.alternative)}</p></div>
    <h4>Repetera teorin</h4>
    <div class="so-related">${related.map(t => `<button data-page="${t.page}">${esc(t.topic)} →</button>`).join('')}</div>
    <h4>Hur gick det?</h4>
    <div class="so-rate">
      <button data-mark="again">${icon('refresh')} Repetera</button>
      <button data-mark="known">${icon('check')} Kan det</button>
    </div>
  </section>`;
}

export function initFinalExercise(root, drawIcons, syncHash, toast) {
  const $ = selector => root.querySelector(selector);
  const card = $('#so-exercise');
  const list = $('#so-list');
  const query = $('#so-query');
  let current = cases[0], part = 'cases', swapped = false, marks = {};
  try { marks = readProgress(localStorage.getItem(progressKey)); } catch {}
  $('#so-instructions').textContent = exercise.instructions;
  $('#so-intro').textContent = exercise.answerIntro;

  // Use a deadline so a background tab or a late tick never adds time.
  let remaining = duration, deadline = 0, interval;
  function paintTime() {
    const seconds = Math.ceil(remaining / 1000);
    $('#so-clock').textContent = seconds === 60 ? '1:00' : '0:' + number(seconds);
    $('#so-ring').style.strokeDashoffset = 100 * (1 - remaining / duration);
    $('#so-clock').classList.toggle('so-urgent', seconds <= 10);
    const label = deadline ? 'Pausa' : remaining === 0 ? 'Starta om' : remaining < duration ? 'Fortsätt' : 'Starta';
    const button = $('#so-start');
    if (button.textContent !== label) {
      button.innerHTML = icon(deadline ? 'pause' : 'play') + label;
      drawIcons(button);
    }
    $('#so-reset').disabled = remaining === duration && !deadline;
  }

  function tick() {
    remaining = Math.max(0, deadline - Date.now());
    if (!remaining) {
      clearInterval(interval);
      deadline = 0;
      $('#so-time-message').textContent = 'Tiden är ute. ' + exercise.followUp;
    }
    paintTime();
  }

  function pause() {
    if (!deadline) return;
    clearInterval(interval);
    tick();
    deadline = 0;
    paintTime();
  }

  function toggleTimer() {
    if (deadline) return pause();
    $('#so-time-message').textContent = '';
    if (!remaining) remaining = duration;
    deadline = Date.now() + remaining;
    interval = setInterval(tick, 200);
    paintTime();
  }

  function updateRoles() {
    $('#so-roles').textContent = swapped ? 'B läser · A svarar' : 'A läser · B svarar';
  }

  function renderCard() {
    const c = current;
    clearInterval(interval);
    deadline = 0;
    remaining = duration;
    card.innerHTML = `
      <div class="so-case-head">
        <span class="eyebrow">FALL ${number(c.id)} AV ${cases.length}</span>
        <button id="so-swap" title="Byt roller" aria-label="Byt roller" aria-describedby="so-roles"><span id="so-roles" aria-live="polite"></span> ${icon('swap')}</button>
      </div>
      <h2 id="so-title" tabindex="-1">${esc(c.title)}</h2>
      <p class="so-scenario">${esc(c.scenario)}</p>
      <p class="so-question">${esc(c.question)}</p>
      <details class="so-write">
        <summary>Skriv eget svar</summary>
        <textarea rows="4" aria-label="Eget svar" placeholder="Fakta, lagrum, beslut och nästa åtgärd …"></textarea>
        <small>Rensas när du byter fall eller laddar om sidan.</small>
      </details>
      <div class="so-controls">
        <div class="so-timer">
          <div class="so-dial">
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="29"/>
              <circle id="so-ring" cx="32" cy="32" r="29" pathLength="100" stroke-dasharray="100"/>
            </svg>
            <span id="so-clock" role="timer" aria-label="Tid kvar"></span>
          </div>
          <button id="so-start"></button>
          <button id="so-reset" aria-label="Återställ till en minut" title="Återställ till en minut">${icon('refresh')}</button>
        </div>
        <button id="so-reveal" aria-expanded="false" aria-controls="so-answer"><span>Visa facit</span> ${icon('down')}</button>
      </div>
      <p id="so-time-message" role="status"></p>
      ${answerHTML(c)}
      <div class="so-step">
        <button data-case="${c.id === 1 ? cases.length : c.id - 1}">${icon('arrow-left')}Föregående</button>
        <button id="so-shuffle">${icon('shuffle')}Slumpa</button>
        <button data-case="${c.id % cases.length + 1}">Nästa fall${icon('arrow')}</button>
      </div>`;
    drawIcons(card);
    updateRoles();
    paintTime();
    renderList();
  }

  function renderList() {
    const known = cases.filter(c => marks[c.id] === 'known').length;
    const again = cases.filter(c => marks[c.id] === 'again').length;
    list.innerHTML = `
      <div class="so-tally">
        <h2>Alla fall</h2>
        <span role="status">${known} av ${cases.length} klara</span>
      </div>
      <div class="so-track" aria-hidden="true">${cases.map(c => `<span class="${marks[c.id] || ''}"></span>`).join('')}</div>
      <div class="so-options">${cases.map(c => `
        <button data-case="${c.id}" aria-current="${c.id === current.id}" aria-label="Fall ${c.id}. ${esc(c.title)}. ${status[marks[c.id]] || 'Ej markerat'}">
          <span>${number(c.id)}</span>${esc(c.title)}
          ${marks[c.id] ? icon(marks[c.id] === 'known' ? 'check' : 'refresh') : ''}
        </button>`).join('')}
      </div>
      <select id="so-select" aria-label="Välj fall">${cases.map(c =>
        `<option value="${c.id}" ${c.id === current.id ? 'selected' : ''}>${number(c.id)} · ${esc(c.title)}${marks[c.id] ? ' · ' + status[marks[c.id]] : ''}</option>`).join('')}
      </select>
      ${(again || known) ? `<div class="so-manage">
          ${again ? `<button id="so-repeat">Repetera (${again}) →</button>` : ''}
          <button id="so-clear">Nollställ</button>
        </div>` : ''}`;
    drawIcons(list);
    for (const b of card.querySelectorAll('[data-mark]')) {
      b.setAttribute('aria-pressed', String(marks[current.id] === b.dataset.mark));
    }
  }

  function save() {
    try { localStorage.setItem(progressKey, JSON.stringify(marks)); }
    catch { toast('Markeringar sparas bara under det här passet.'); }
    renderList();
  }

  function filterTopics() {
    const terms = fold(query.value.trim()).split(/\s+/);
    let count = 0;
    for (const item of root.querySelectorAll('.so-topic')) {
      const content = fold(item.textContent);
      item.hidden = !terms.every(term => content.includes(term));
      if (!item.hidden) count++;
    }
    $('#so-matches').textContent = count ? `${count} av ${topics.length} avsnitt` : 'Inga träffar. Prova ett annat sökord.';
  }
  query.addEventListener('input', filterTopics);

  function showPart(name) {
    if (name !== 'cases') pause();
    part = name;
    for (const b of root.querySelectorAll('[data-part]')) {
      const active = b.dataset.part === part;
      b.setAttribute('aria-pressed', String(active));
      $('#so-' + b.dataset.part).hidden = !active;
    }
    if (part === 'topics' && !$('#so-chapters').children.length) {
      $('#so-chapters').innerHTML = topics.map(topicHTML).join('');
      drawIcons($('#so-chapters'));
      filterTopics();
    }
    if (part === 'sources' && !$('#so-sources').children.length) {
      $('#so-sources').innerHTML = sources.map(sourceHTML).join('');
    }
  }

  function focusOn(element) {
    element.focus({preventScroll: true});
    element.scrollIntoView({block: 'start', behavior: 'instant'});
  }

  function openPage(page) {
    const isTopic = topics.some(t => t.page === page);
    showPart(isTopic ? 'topics' : 'sources');
    const section = $('#so-page-' + page);
    if (isTopic) {
      query.value = '';
      filterTopics();
      section.open = true;
    }
    syncHash();
    focusOn(isTopic ? section.querySelector('summary') : section);
  }

  function selectCase(id) {
    showPart('cases');
    if (id !== current.id) {
      swapped = !swapped;
      current = cases[id - 1];
      renderCard();
    }
    syncHash();
    $('#so-title').focus({preventScroll: true});
    card.scrollIntoView({block: 'start', behavior: 'instant'});
  }

  function reveal() {
    const answer = $('#so-answer');
    const show = answer.hidden;
    pause();
    answer.hidden = !show;
    $('#so-reveal').setAttribute('aria-expanded', String(show));
    $('#so-reveal span').textContent = show ? 'Dölj facit' : 'Visa facit';
    if (show) {
      if (!$('#so-time-message').textContent) $('#so-time-message').textContent = exercise.followUp;
      focusOn($('#so-answer h3'));
    } else {
      $('#so-time-message').textContent = '';
    }
  }

  root.addEventListener('change', event => {
    if (event.target.id === 'so-select') selectCase(Number(event.target.value));
  });

  root.addEventListener('click', event => {
    const b = event.target.closest('button');
    if (!b) return;
    if (b.dataset.part) {
      showPart(b.dataset.part);
      syncHash();
      return;
    }
    if (b.hasAttribute('data-return')) {
      showPart('cases');
      syncHash();
      if ($('#so-answer').hidden) selectCase(current.id);
      else focusOn($('#so-answer h3'));
      return;
    }
    if (b.dataset.case) return selectCase(Number(b.dataset.case));
    if (b.dataset.page) return openPage(Number(b.dataset.page));
    if (b.dataset.mark) {
      const id = current.id;
      if (marks[id] === b.dataset.mark) delete marks[id];
      else marks[id] = b.dataset.mark;
      save();
      toast(marks[id] ? 'Fall ' + id + ' · ' + status[marks[id]] : 'Markeringen är borttagen');
      return;
    }
    switch (b.id) {
      case 'so-swap':
        swapped = !swapped;
        updateRoles();
        break;
      case 'so-start': toggleTimer(); break;
      case 'so-reset':
        pause();
        remaining = duration;
        $('#so-time-message').textContent = '';
        paintTime();
        break;
      case 'so-reveal': reveal(); break;
      case 'so-repeat': {
        const queue = [...cases.slice(current.id), ...cases.slice(0, current.id)];
        const next = queue.find(c => marks[c.id] === 'again');
        if (next === current) {
          const draft = $('.so-write textarea').value;
          renderCard();
          $('.so-write textarea').value = draft;
        }
        selectCase(next.id);
        break;
      }
      case 'so-shuffle': {
        const others = cases.filter(c => c !== current);
        const unmarked = others.filter(c => !marks[c.id]);
        const pool = unmarked.length ? unmarked : others;
        selectCase(pool[Math.floor(Math.random() * pool.length)].id);
        break;
      }
      case 'so-clear':
        if (confirm('Ta bort alla dina markeringar för Slutövningen på den här enheten?')) {
          marks = {};
          save();
          toast('Markeringarna är borttagna');
        }
        break;
    }
  });

  renderCard();
  return {
    pause,
    writeURL(params) {
      if (current.id !== 1) params.set('fall', current.id);
      if (part !== 'cases') params.set('del', part === 'topics' ? 'teori' : 'kallor');
    },
    restore(params) {
      const selected = cases.find(c => c.id === Number(params.get('fall'))) || cases[0];
      if (selected !== current) {
        current = selected;
        renderCard();
      }
      const section = params.get('del');
      showPart(section === 'teori' ? 'topics' : section === 'kallor' ? 'sources' : 'cases');
    }
  };
}
