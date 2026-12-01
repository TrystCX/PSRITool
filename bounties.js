const BOUNTY_PHASES = [['前期悬赏', 3], ['后期悬赏', 9]];
const BOUNTY_EXTRA_STATS = [['interval', '攻击间隔'], ['range', '攻击半径'], ['regen', '生命自回／秒']];
const BOUNTY_GRADES = {
  hp: [[50000,'S'], [25000,'A+'], [12000,'A'], [8000,'B+'], [5000,'B'], [3500,'C'], [1000,'D']],
  atk: [[2500,'S+'], [2000,'S'], [1500,'A+'], [1000,'A'], [700,'B+'], [500,'B'], [300,'C'], [200,'D']],
  def: [[3000,'S+'], [2000,'S'], [1200,'A+'], [1000,'A'], [800,'B+'], [500,'B'], [200,'C'], [100,'D']],
  res: [[80,'S+'], [70,'S'], [60,'A+'], [50,'A'], [30,'B+'], [20,'B'], [10,'C'], [1,'D']],
  speed: [[1.8,'S+'], [1.5,'S'], [1.2,'A+'], [1,'A'], [.9,'B+'], [.7,'B'], [.5,'C'], [.3,'D']],
  interval: [[-1.1,'A+'], [-1.6,'A'], [-2.5,'B+'], [-3.3,'B'], [-4.5,'C'], [-6,'D']]
};

function bountyRecord(index) {
  const entry = MUTATION_DATA.rotation[index];
  if (!entry) return null;
  const detail = BOUNTY_DETAILS[index];
  return { ...entry, index, title: entry.base.replace(/[(（]敌方[)）]$/, ''), ...(detail?.match === entry.base ? detail : {}) };
}

function bountyAvatar(record, className) {
  return `<img class="${className}" src="${mutationIconUrl(record.icon)}" alt="" loading="lazy">`;
}

function bountyPrize(record) {
  const costs = [record.cost, ...(record.extraRewards || []).map(reward => reward.cost)].sort((left, right) => right - left);
  return costs[0] > 0 ? costs.map(cost => `+${cost}`).join('/') : '无赏金';
}

function bountyRecords() {
  return MUTATION_DATA.rotation.map((_, index) => bountyRecord(index));
}

function bountyArchiveHtml() {
  const records = bountyRecords();
  const legacy = records.filter(record => !record.part && !records.some(confirmed =>
    confirmed.part && confirmed.match === record.base &&
    [confirmed.category, ...(confirmed.extraRewards || []).map(reward => reward.category)].includes(record.name)));
  const cards = entries => `<div class="mut-roll-grid">${entries.map(record => {
      const key = `M:${record.index}`;
      return `<button type="button" class="mut-roll bounty-archive-card" data-mut="${key}" data-seltype="enemy" data-selkey="${key}">
        ${bountyAvatar(record, 'mut-roll-icon')}
        <span class="bounty-card-label"><strong>${escapeTxt(record.title)}</strong><small>${escapeTxt(record.category || record.name)}</small></span>
        <span class="bounty-prize">${bountyPrize(record)}</span>
      </button>`;
    }).join('')}</div>`;
  return BOUNTY_PHASES.map(([name, round], phase) => `<section class="bounty-phase">
    <h3 class="bounty-phase-title">${name}<span>第 ${round} 回合</span></h3>
    ${cards(records.filter(record => record.part === phase + 1))}
  </section>`).join('') + (legacy.length ? `<details class="bounty-legacy"><summary>旧档案 · 未收录于本次课件</summary>${cards(legacy)}</details>` : '');
}

function bountyDetailHtml(index) {
  const record = bountyRecord(index);
  if (!record) return '<div class="dp-empty">未找到该悬赏</div>';
  const phase = BOUNTY_PHASES[record.part - 1];
  const section = (title, text) => text ? `<section class="dp-sec"><h4>${title}</h4><div class="dp-text">${escapeTxt(text)}</div></section>` : '';
  const rewards = [{ category: record.category || record.name, reward: record.reward || record.desc }, ...(record.extraRewards || [])];
  const stats = record.stats || {};
  const number = value => value == null ? '—' : value.toLocaleString('zh-CN');
  const values = Object.fromEntries(ENEMY_GRADE_ROWS.map(([key]) => [key, number(stats[key === 'spd' ? 'speed' : key])]));
  const grades = {};
  for (const [key, thresholds] of Object.entries(BOUNTY_GRADES)) {
    const value = stats[key];
    if (value == null || (key === 'interval' && value <= 0)) continue;
    const gradeKey = key === 'speed' ? 'spd' : key === 'interval' ? 'aspd' : key;
    grades[gradeKey] = thresholds.find(([minimum]) => (key === 'interval' ? -value : value) >= minimum)?.[1] || 'E';
  }
  const extra = { interval: stats.interval == null ? '—' : `${number(stats.interval)} 秒`, range: number(stats.range), regen: number(stats.regen) };
  return `<article class="bounty-detail">
    <div class="enemy-dp-head">
      <span class="enemy-dp-code">${phase ? `第 ${phase[1]} 回合` : '旧档案'}</span>
      <div><h2>${escapeTxt(record.title)}</h2><div class="enemy-dp-sub">${escapeTxt([phase?.[0], record.tags].filter(Boolean).join(' · '))}</div></div>
    </div>
    <div class="enemy-stats-layout">
      <div class="enemy-stats-left">
        ${bountyAvatar(record, 'enemy-dp-big-avatar')}
        <div class="enemy-weight">重量 ${number(stats.weight)}</div>
        <div class="bounty-prize">击倒赏金 ${bountyPrize(record)}</div>
      </div>
      <div class="enemy-stats-right" aria-label="基础面板">${enemyGradeHtml(grades, values, true)}</div>
    </div>
    ${record.stats ? `<section class="dp-sec"><h4>基础数值</h4><div class="enemy-num-grid">${enemyNumGridHtml(extra, BOUNTY_EXTRA_STATS)}</div>
      <p class="enemy-dp-note">数值为课件基础值，字母为站内参考评级。课件未列攻击速度数值，评级按攻击间隔计算。</p></section>` : '<p class="bounty-pending">悬赏专用数值待核对，不引用普通敌人的面板。</p>'}
    ${section('机制摘要', record.mechanism)}
    ${section('备注', record.note)}
    ${record.resist ? enemyResistHtml({r: record.resist === '无异常状态抗性' ? [] : record.resist.split('、').map(escapeTxt)}) : ''}
    <section class="dp-sec"><h4>悬赏说明</h4><div class="dp-text">
      ${rewards.map(({category, reward}) => `<div>${escapeTxt(category)}：${escapeTxt(reward)}</div>`).join('')}
    </div></section>
  </article>`;
}

new ResizeObserver(([{ target }]) => {
  document.getElementById('enemy-view').style.setProperty('--bounty-toolbar-height', `${target.getBoundingClientRect().height}px`);
}).observe(document.querySelector('#tab-enemy > .enemy-toolbar'), { box: 'border-box' });

function renderBountyPrizeGroups(entries, renderGrid) {
  const groups = new Map();
  for (const record of entries) {
    if (!groups.has(record.cost)) groups.set(record.cost, []);
    groups.get(record.cost).push(record);
  }
  return [...groups].sort(([a], [b]) => a - b).map(([cost, records]) => `
    <section class="bounty-group" data-bounty-cost="${cost}">
      <h4>${cost ? `+${cost} 资金` : '无赏金'} <small>${records.length} 名敌人</small></h4>
      ${renderGrid(records)}
    </section>`).join('');
}

function renderBountyView(view) {
  const records = bountyRecords();
  const tabs = BOUNTY_PHASES.map(([name], index) =>
    `<button type="button" class="tier-tab" data-bounty-jump="${index + 1}">${name}</button>`).join('');
  const groupByPrize = document.body.classList.contains('hp-neutral');
  const renderGrid = entries => `<div class="tier-bubbles bounty-grid">${entries.map(record => {
    const key = `M:${record.index}`;
    return `<button type="button" class="op-bubble bounty-card" data-bounty="${key}" data-seltype="enemy" data-selkey="${key}">
      <span class="op-bubble-avatar-box">${bountyAvatar(record, 'op-bubble-avatar')}</span>
      <span class="op-bubble-name">${escapeTxt(record.title)} <span class="bounty-prize">${record.cost === 0 ? '+0' : bountyPrize(record).replaceAll('/', '/<wbr>')}</span></span>
    </button>`;
  }).join('')}</div>`;
  const groups = BOUNTY_PHASES.map(([name], index) => {
    const entries = records.filter(record => record.part === index + 1);
    return `<section class="tier-list bounty-list" id="bounty-list-${index + 1}" data-bounty-phase="${index + 1}">
      <div class="tier-list-header"><h3>${name} (${entries.length})</h3></div>
      ${groupByPrize ? renderBountyPrizeGroups(entries, renderGrid) : renderGrid(entries)}
    </section>`;
  }).join('');
  view.innerHTML = `<nav class="tier-tabs bounty-tabs" aria-label="悬赏分期">${tabs}</nav>${groups}`;
  view.querySelectorAll('[data-bounty-jump]').forEach(button => button.addEventListener('click', () => {
    const section = document.getElementById(`bounty-list-${button.dataset.bountyJump}`);
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    section.scrollIntoView({behavior, block: 'start'});
  }));
  view.querySelectorAll('[data-bounty]').forEach(button => button.addEventListener('click', () => toggleSelect('enemy', button.dataset.bounty)));
  syncSelection();
  updateBountyPhaseSpy();
}

function updateBountyPhaseSpy() {
  if (currentTab() !== 'enemy' || roomGroup !== 'bounty') return;
  const tabs = document.querySelector('.bounty-tabs');
  if (!tabs) return;
  const bottom = tabs.getBoundingClientRect().bottom;
  const current = document.getElementById('bounty-list-2').getBoundingClientRect().top <= bottom + 16 ? '2' : '1';
  tabs.querySelectorAll('[data-bounty-jump]').forEach(button => {
    const active = button.dataset.bountyJump === current;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
}
