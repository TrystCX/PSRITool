(() => {
  if (siteAppearance === 'legacy') return;
  const neutral = siteAppearance === 'neutral';
  const header = document.querySelector('body > header');
  const nav = document.querySelector('.tabs');
  const scroller = document.querySelector('.app-main');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const home = document.createElement('main');
  home.id = 'hp-home';
  home.hidden = true;
  home.tabIndex = -1;
  home.setAttribute('aria-label', '卫戍协议规程数据库首页');

  const artwork = name => `<img src="home-preview/assets/${name}.svg" alt="" draggable="false" decoding="async" width="${name === 'terrain' ? 1080 : 720}" height="${name === 'terrain' ? 760 : 480}">`;
  const link = (target, label, kind = '') => `<button type="button" class="hp-link ${kind}" data-hp-target="${target}">${label}</button>`;
  const row = (target, label, text) => link(target, `<span><strong>${label}</strong><small>${text}</small></span><span aria-hidden="true">→</span>`, 'hp-row');
  const aegirTarget = 'articles/aegir-positioning';
  const featuredMap = 'palace-module';
  const mapLinks = TacticalMaps.editorMaps().filter(({ id }) => !['formula', 'desert-tutorial', featuredMap].includes(id));
  const showcases = [{ id: featuredMap, name: TacticalMaps.name(TacticalMaps.byId(featuredMap)) }, ...mapLinks,
    { id: 'desert-platform', name: 'PITH · 荒漠长廊', planId: 'pith-73', shortName: 'PITH' }]
    .map(({ id, name, planId, shortName }) => {
      const plan = TacticalMaps.featuredDeployment(id, planId);
      return plan && { ...plan, name, shortName: shortName || name, target: `${aegirTarget}/${id}/${plan.squad}/${plan.id}` };
    }).filter(Boolean);
  const showcaseFrame = `<svg viewBox="0 0 380 196" aria-hidden="true" focusable="false">
    <path fill="#294340" d="M0 0h380v196H0z"/>
    <path d="M20 147 174 13m-154 161L205 13M31 196 258 13m-192 183L305 13M116 196 350 13M166 196 380 25M217 196 380 66M268 196 380 107" stroke="#678578" opacity=".45"/>
    <path d="M28 56V27h23m281 0h21v29M28 147v24h23m281 0h21v-24" fill="none" stroke="#b9cab8"/>
  </svg>`;
  const showcaseControl = (action, label, path) => `<button type="button" data-showcase="${action}" aria-label="${label}"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="${path}"/></svg></button>`;
  const aegirArt = `<svg class="hp-aegir-art" viewBox="0 0 720 480" aria-hidden="true" focusable="false">
    <path d="M174 54h372l90 82v224l-82 66H166l-82-66V136Z" fill="#172c2a" stroke="#476e62"/>
    <path d="M86 303Q200 178 337 270T636 225M86 326Q200 201 337 293T636 248M86 349Q200 224 337 316T636 271M106 370Q212 254 351 343T616 303M152 393Q251 292 381 368T580 344" stroke="#426f65" fill="none"/>
    <circle cx="360" cy="221" r="144" fill="none" stroke="#769d8c" stroke-dasharray="3 9"/>
    <path d="M360 81v39m0 206v41M216 221h66m156 0h66" fill="none" stroke="#84b9a7"/>
    <path d="m177 276 162-114 200 104-160 115z" fill="#24473e" stroke="#96b0a0" stroke-width="2"/>
    <path d="m177 276v13l202 105v-13zm202 105 160-115v13L379 394z" fill="#102721" stroke="#729487"/>
    <path d="m217 248 202 104m-161-132 201 103m-161-132 201 104M227 302l162-115M278 328l161-115M328 355l162-115" fill="none" stroke="#abc5b0" opacity=".63"/>
    <path d="m289 277 39-28 50 26-38 28zm51 26 38-28 50 26-38 28z" fill="#6fa38f" stroke="#d1d9bc"/>
    <path d="m339 141 26 66-65-18zm43 0 39 48-65 18z" fill="#a9cdb9"/>
    <path d="m360 96 14 33-14 39-14-39z" fill="#e6e5c8"/>
    <path d="m360 150 12 44 41 14-41 10-12 45-12-45-41-10 41-14z" fill="#e8ead3"/>
    <path d="M92 174v-34h34m468 0h34v34M92 323v34h34m468 0h34v-34M167 54h43m302 0h43m-388 372h43m302 0h43" fill="none" stroke="#89b2a1" stroke-width="2"/>
  </svg>`;
  const pictures = [
    ['网站总览', 'terrain', '<h1 id="hp-title" tabindex="-1">卫戍协议·规程<em>数据库</em></h1><p>《明日方舟》卫戍协议「规程」玩法资料站。<br>查盟约、看站位，准备下一局。</p>', [['articles','浏览专栏文章'], ['covenant','盟约一览']]],
    ['干员查询', 'filter', '<h2>按盟约<br>查干员</h2><p>按盟约、技能类型和触发效果筛选。应用本局 Ban 位后，可用干员数会随之更新。</p>', [['op-query','进入干员查询'], ['setup','配置本局']]],
    ['完整资料库', 'archive', '<h2>完整资料库</h2><p>查干员、装备、机变阶段和地图，也可直接查看敌人悬赏。</p>', [['all','浏览档案库'], ['bounty','敌人悬赏']]],
    ['森空岛精选攻略', 'folios', '<h2>森空岛<br>精选攻略</h2><p>集中浏览已整理的社区攻略。按盟约、代理人或干员筛选，查看阵容与各回合打法。</p>', [['guide','查找对局方案']]],
    ['专栏文章', 'fieldbook', '<h2>专栏文章</h2><div class="hp-topics">' + row(aegirTarget,'阿戈尔站位一图流','按地图、分队和战斗阶段查站位') + row('articles/gladiia-strategy','代理人策略','从歌蕾蒂娅「猎人战法」读起') + '</div>', [['articles','浏览全部专栏文章']]],
  ];
  if (neutral) pictures.push(['阿戈尔站位一图流', 'aegir', '<h2>阿戈尔<br>站位一图流</h2><p>选地图和分队，查道中与 Boss 战的部署格位、朝向和原图。</p>', [[aegirTarget, '打开站位一图流']]]);

  home.innerHTML = `
    <section class="hp-banner" aria-label="站点特色" aria-roledescription="轮播">
      <div class="hp-wrap">
        <div class="hp-stage">${pictures.map(([label, image, text, actions], index) => `
          <div class="hp-slide hp-${image}${index === 0 ? ' hp-active' : ''}" role="group" aria-roledescription="宣传画面" aria-label="${index + 1} / ${pictures.length} ${label}" ${index ? 'inert aria-hidden="true"' : ''}>
            <div class="hp-copy">${text}<div class="hp-actions">${actions.map(([target, name], position) => link(target, name, position ? 'hp-secondary' : 'hp-primary')).join('')}</div></div>
            <figure>${image === 'aegir' ? aegirArt : artwork(image)}${index === 0 ? '<figcaption>场景示意 · 非游戏地图</figcaption>' : ''}</figure>
          </div>`).join('')}
        </div>
        <div class="hp-under">
          <div class="hp-dots" role="group" aria-label="选择轮播画面">${pictures.map(([label], index) => `<button type="button" data-hp-slide="${index}" aria-label="第 ${index + 1} 张：${label}" ${index === 0 ? 'aria-current="true"' : ''}></button>`).join('')}</div>
          <span class="hp-caption" aria-hidden="true"><b>01</b> / ${String(pictures.length).padStart(2, '0')} <i></i> <span>网站总览</span></span>
        </div>
      </div>
    </section>
    <section class="hp-directory" aria-labelledby="hp-index-title">
      <div class="hp-wrap hp-directory-wrap">
        <div class="hp-directory-main">
          <div class="hp-section-head"><h2 id="hp-index-title">功能索引</h2><p>读专题、找对局方案，或核对本局信息。</p></div>
          <div class="hp-feature">
            <div class="hp-feature-copy"><strong>阿戈尔站位一图流</strong><small>按地图、分队和战斗阶段查看部署。</small>
              ${link(showcases[0].target, `<span data-showcase-label>查看${showcases[0].name}</span> <span aria-hidden="true">→</span>`, 'hp-read')}
              <div class="hp-showcase-controls" role="group" aria-label="切换站位图">
                ${showcaseControl('prev', '上一张站位图', 'm12 5-5 5 5 5')}
                <span class="hp-showcase-count">1 / ${showcases.length}</span>
                ${showcaseControl('next', '下一张站位图', 'm8 5 5 5-5 5')}
                ${showcaseControl('pause', '暂停自动轮换', 'M7 5v10m6-10v10')}
              </div>
            </div>
            <div class="hp-showcase-art" aria-hidden="true">${showcaseFrame}<div class="hp-showcase-board">${showcases[0].board()}</div></div>
          </div>
          <nav class="hp-map-links" aria-label="其他站位地图">${showcases.slice(1).map(({ target, shortName }) => link(target, shortName)).join('')}</nav>
          <div class="hp-shelves">
            <section><h3>实战与社区</h3>${row('guide','森空岛攻略','找具体对局方案、成型阵容和各回合打法。')}${row('enemy','敌人查询','查全部敌人，本局分组优先。')}${row('bounty','敌人悬赏','按阶段查看敌人和悬赏信息。')}${row('articles','专栏文章','浏览站位、机制和阵容专题。')}</section>
            <section><h3>盟约与干员</h3>${row('covenant','盟约一览','查效果、激活条件与关联干员。')}${row('op-query','干员查询','按盟约、技能与触发效果筛选。')}${row('strategy','策略查询','查代理人及泛用型、盟约型策略。')}${row('setup','配置本局','打开局内信息，设置 Ban 位和敌人分组。')}</section>
            <section class="hp-archive-index"><h3>图鉴与地图</h3><div>${row('all/op','干员图鉴','按条件查阅干员档案。')}${row('all/gear','装备图鉴','按关键词或阶级查装备。')}${row('all/mutation','机变阶段','查看阶段、事件和联合增益。')}${row('all/map','地图','按区域看常规与 Boss 场地。')}</div></section>
          </div>
        </div>
        <aside class="hp-rail" aria-labelledby="hp-rail-title"><h3 id="hp-rail-title">实战速查</h3>
          ${row(aegirTarget,'阿戈尔站位一图流','按地图、分队和阶段查站位。')}${row('all/map','地图坐标','进入地图档案。')}${row('bounty','敌人悬赏','查看分期悬赏与详情。')}${row('setup','局内信息','设置 Ban 位和敌人分组。')}
        </aside>
      </div>
    </section>
    <footer class="hp-foot"><div class="hp-wrap"><strong>卫戍协议规程数据库</strong><span>非官方玩家资料站${neutral ? '' : ' · 首页试用版'}</span>${neutral ? '' : '<a href="?home=legacy">回到原版入口</a>'}</div></footer>`;

  const mark = '<img src="home-preview/assets/mark.svg" alt="" width="44" height="44">';
  const brand = document.createElement('button');
  brand.className = 'hp-brand';
  brand.type = 'button';
  brand.innerHTML = mark + '<span>卫戍协议·规程<small>数据库</small></span>';
  const drawerHome = brand.cloneNode(true);
  brand.id = 'mobile-menu-open';
  drawerHome.classList.add('hp-drawer-home');
  drawerHome.querySelector('span').textContent = '卫戍协议·规程';
  drawerHome.setAttribute('aria-label', '卫戍协议·规程，返回首页');

  const slides = [...home.querySelectorAll('.hp-slide')];
  const dots = [...home.querySelectorAll('[data-hp-slide]')];
  const banner = home.querySelector('.hp-banner');
  const stage = home.querySelector('.hp-stage');
  const caption = home.querySelector('.hp-caption');
  let index = 0;
  let over = false;
  let visible = false;
  let manualUntil = 0;
  let timer;
  let pointer;
  let touchSwipe;
  let suppressClick = 0;
  let slideAnimations = [];
  let about;

  const wrapSlide = requested => (requested + slides.length) % slides.length;
  const offset = x => `translateX(${x}px)`;

  function clearSlideMotion() {
    slideAnimations.forEach(animation => animation.cancel());
    slideAnimations = [];
    for (const slide of slides) {
      slide.classList.remove('hp-sliding');
      slide.style.transform = '';
    }
  }

  function moveSlides(outgoing, incoming, from, to, width, direction) {
    const options = { duration:320, easing:'cubic-bezier(.22,.67,.32,1)', fill:'both' };
    outgoing.classList.add('hp-sliding');
    incoming.classList.add('hp-sliding');
    slideAnimations = [
      outgoing.animate([{ transform:offset(from) }, { transform:offset(to) }], options),
      incoming.animate([{ transform:offset(from + direction * width) }, { transform:offset(to + direction * width) }], options),
    ];
    slideAnimations[0].onfinish = clearSlideMotion;
  }

  function schedule() {
    clearTimeout(timer);
    if (about) {
      about.inert = !!_topOverlay();
      if (!about.hidden) {
        document.querySelector('.tab.active')?.removeAttribute('aria-current');
        document.querySelector('[data-mobile-tab][aria-current="page"]')?.removeAttribute('aria-current');
      }
    }
    if (home.hidden || !visible || over || pointer || touchSwipe || document.hidden || motion.matches ||
      banner.querySelector(':focus-visible') || _topOverlay()) return;
    timer = setTimeout(() => showSlide(index + 1), Math.max(5000, manualUntil - performance.now()));
  }

  function showSlide(requested, manual = false, drag = 0, animate = true) {
    const previous = index;
    index = wrapSlide(requested);
    if (neutral) clearSlideMotion();
    slides.forEach((slide, position) => {
      const on = position === index;
      slide.classList.toggle('hp-active', on);
      slide.inert = !on;
      if (on) { slide.removeAttribute('aria-hidden'); dots[position].setAttribute('aria-current', 'true'); }
      else { slide.setAttribute('aria-hidden', 'true'); dots[position].removeAttribute('aria-current'); }
    });
    if (neutral && animate && previous !== index && !motion.matches && !home.hidden) {
      const width = stage.clientWidth;
      const direction = Math.sign(requested - previous);
      moveSlides(slides[previous], slides[index], drag, -direction * width, width, direction);
    }
    caption.querySelector('b').textContent = String(index + 1).padStart(2, '0');
    caption.querySelector('span').textContent = pictures[index][0];
    if (manual) manualUntil = performance.now() + 10000;
    schedule();
  }

  function syncBrand() {
    const mobile = mobileLayout.matches;
    brand.setAttribute('aria-label', `卫戍协议·规程数据库，${mobile ? '打开导航' : '返回首页'}`);
    if (mobile) {
      brand.setAttribute('aria-controls', 'mobile-nav');
      brand.setAttribute('aria-expanded', String(_overlayStates.nav.open));
    } else {
      brand.removeAttribute('aria-controls');
      brand.removeAttribute('aria-expanded');
    }
    if (!mobile && !home.hidden) brand.setAttribute('aria-current', 'page');
    else brand.removeAttribute('aria-current');
  }

  function setSurface(surface, focus = false) {
    const isHome = surface === true;
    const isAbout = surface === 'about' && !!about;
    if (isHome || isAbout || focus) {
      if (_overlayStates.ban.open) closeBanModal();
      if (_overlayStates.nav.open) setMobileNav(false);
      if (_overlayStates.detail.open) setMobileDetail(false);
    }
    document.body.classList.toggle('hp-show', isHome);
    document.body.classList.toggle('hp-reading', isAbout);
    home.hidden = !isHome;
    if (about) {
      about.hidden = !isAbout;
      about.inert = !!_topOverlay();
    }
    document.querySelectorAll('[data-about-sources]').forEach(button => {
      if (isAbout) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    syncBrand();
    if (isHome) {
      document.querySelector('.tab.active')?.removeAttribute('aria-current');
      drawerHome.setAttribute('aria-current', 'page');
      over = false;
      manualUntil = 0;
      home.scrollTop = 0;
      showSlide(0, false, 0, false);
      if (focus) home.focus({ preventScroll: true });
    } else {
      document.querySelector('.tab.active')?.setAttribute('aria-current', 'page');
      drawerHome.removeAttribute('aria-current');
    }
    syncMobileNav();
    if (isAbout) {
      about.scrollTop = 0;
      if (focus) about.focus({ preventScroll: true });
    } else if (!isHome && focus) {
      scroller.tabIndex = -1;
      scroller.focus({ preventScroll: true });
    }
    schedule();
  }

  function writeRoute(parts, replace = false) {
    const next = new URL(location.href);
    next.hash = parts.map(encodeURIComponent).join('/');
    if (next.href === location.href) return;
    if (replace) history.replaceState(null, '', next);
    else history.pushState(null, '', next);
  }

  function navigate(surface, focus = false) {
    writeRoute(surface === 'about' ? ['about'] : []);
    setSurface(surface, focus);
  }

  const tabs = new Set([...nav.querySelectorAll('[data-tab]')].map(button => button.dataset.tab));
  const mapButtons = () => [...document.querySelectorAll('#aegir-map [data-map-choice]')];
  let restoring = false;
  let routeQueued = false;
  let routedPlan = '';

  function workspaceRoute() {
    const tab = currentTab();
    if (tab === 'all') return [tab, archGroup];
    if (tab === 'op-query' && selType === 'op') return [tab, selKey];
    if (tab === 'guide' && selType === 'guide') return [tab, selKey];
    if (tab === 'articles' && selType === 'article') {
      const map = `articles/${selKey}` === aegirTarget && mapButtons().slice(1).find(button => button.getAttribute('aria-pressed') === 'true');
      if (!map) return [tab, selKey];
      const squad = document.querySelector('#aegir-squad [aria-pressed="true"]')?.dataset.mapSquad;
      return routedPlan ? [tab, selKey, map.dataset.mapChoice, squad, routedPlan] : [tab, selKey, map.dataset.mapChoice];
    }
    return [tab];
  }

  function queueWorkspaceRoute() {
    if (restoring || routeQueued || !home.hidden || (about && !about.hidden)) return;
    routeQueued = true;
    const href = location.href;
    queueMicrotask(() => {
      routeQueued = false;
      if (href === location.href && home.hidden && (!about || about.hidden)) writeRoute(workspaceRoute());
    });
  }

  function openTarget(target) {
    if (target === 'setup') {
      openBanModal();
      schedule();
      return;
    }
    setSurface(false);
    const landed = showTarget(target.split('/'));
    queueWorkspaceRoute();
    if (target.startsWith('articles/')) {
      if (!landed) document.getElementById(selKey)?.querySelector('h2')?.focus({ preventScroll: true });
      return;
    }
    scroller.tabIndex = -1;
    scroller.focus({ preventScroll: true });
  }

  function showTarget([tab, sub, map, squad, plan], reset = false) {
    routedPlan = '';
    if (currentTab() !== tab) switchTab(tab, 'reset', { skipDefaultArticle: reset || !!sub });
    if (tab === 'all') {
      const group = Object.hasOwn(ARCH_PANELS, sub) ? sub : 'op';
      document.querySelector(`[data-arch-group="${group}"]`).click();
      return;
    }
    if (tab === 'articles' && [...articleCards].some(button => button.dataset.openArticle === sub)) {
      showDetail('article', sub);
      if (`articles/${sub}` === aegirTarget) {
        const buttons = mapButtons();
        const button = buttons.find(item => item.dataset.mapChoice === map) || buttons[0];
        if (button?.getAttribute('aria-pressed') !== 'true') button?.click();
        const article = document.getElementById(sub);
        const squadButtons = [...article.querySelectorAll('[data-map-squad]')];
        const squadButton = squadButtons.find(item => item.dataset.mapSquad === squad);
        if (squadButton && button?.dataset.mapChoice === map) {
          if (squadButton.getAttribute('aria-pressed') !== 'true') squadButton.click();
          const card = [...article.querySelectorAll('#aegir-results [data-plan-id]')].find(item => item.dataset.planId === plan);
          if (card) {
            routedPlan = plan;
            requestAnimationFrame(() => {
              if (!card.isConnected || article.hidden || routedPlan !== plan) return;
              const panel = document.getElementById('dp-body');
              const filters = article.querySelector('.map-filters');
              const stickyHeight = filters.offsetHeight + parseFloat(getComputedStyle(filters).top) + parseFloat(getComputedStyle(panel).paddingTop);
              panel.scrollTop += card.getBoundingClientRect().top - panel.getBoundingClientRect().top - stickyHeight - 12;
              const title = card.querySelector('h5');
              title.tabIndex = -1;
              title.focus({ preventScroll: true });
            });
            return true;
          }
        }
      }
      return;
    }
    if (tab === 'op-query' && operators.some(op => op.干员 === sub)) {
      showDetail('op', sub);
      return;
    }
    if (tab === 'guide' && Object.hasOwn(GUIDE_LIB_BY_ID, sub)) {
      showDetail('guide', sub);
      return;
    }
    if (reset && (tab === 'articles' || tab === 'op-query' || tab === 'guide')) {
      if (_overlayStates.detail.open) setMobileDetail(false);
      resetCrumbForCurrentTab();
      renderDetailPanel();
      if (tab === 'op-query') syncOpQueryCovDetail();
    }
  }

  function restoreGuideLocation(focus) {
    const href = location.href;
    const detail = document.getElementById('dp-body');
    const retry = () => {
      guideLoadStatus(detail, false, true);
      loadGuidePack(GUIDE_SOURCE.index, installGuideIndex).then(() => {
        if (location.href === href) restoreLocation(focus);
      }, () => {
        if (location.href === href) guideLoadStatus(detail, true, true, retry);
      });
    };
    if (mobileLayout.matches) setMobileDetail(true);
    retry();
  }

  function restoreLocation(focus = false) {
    const hash = location.hash.slice(1);
    let parts;
    try { parts = hash.split('/').map(decodeURIComponent); } catch { parts = []; }
    restoring = true;
    try {
      if (hash === 'about' && about) {
        setSurface('about', focus);
      } else if (hash === 'workspace') {
        setSurface(false, focus);
        const target = history.state?.wsxyTarget;
        if (typeof target === 'string' && tabs.has(target.split('/')[0])) showTarget(target.split('/'));
        writeRoute(workspaceRoute(), true);
      } else if (tabs.has(parts[0])) {
        setSurface(false, focus);
        showTarget(parts, true);
        if (parts[0] === 'guide' && parts[1] && !GUIDE_LIB) restoreGuideLocation(focus);
        else writeRoute(workspaceRoute(), true);
      } else {
        setSurface(true, focus);
        if (hash) writeRoute([], true);
      }
    } finally {
      restoring = false;
    }
  }

  function setupShowcase() {
    const card = home.querySelector('.hp-feature');
    const button = card.querySelector('.hp-read');
    const label = button.querySelector('[data-showcase-label]');
    const board = card.querySelector('.hp-showcase-board');
    const artwork = card.querySelector('.hp-showcase-art');
    const count = card.querySelector('.hp-showcase-count');
    const pause = card.querySelector('[data-showcase="pause"]');
    let current = 0;
    let inView = false;
    let hovering = false;
    let paused = false;
    let timer;
    let touch;
    let suppressUntil = 0;

    function scheduleShowcase() {
      clearTimeout(timer);
      if (!inView || home.hidden || document.hidden || paused || motion.matches || hovering || card.contains(document.activeElement)) return;
      timer = setTimeout(() => selectShowcase(current + 1), 5500);
    }

    function selectShowcase(next) {
      current = (next + showcases.length) % showcases.length;
      const { target, name, title, board: renderBoard } = showcases[current];
      button.dataset.hpTarget = target;
      label.textContent = `查看${name}`;
      button.setAttribute('aria-label', `${label.textContent} · ${title}`);
      count.textContent = `${current + 1} / ${showcases.length}`;
      board.innerHTML = renderBoard();
      if (!motion.matches) board.animate([{ opacity:.3 }, { opacity:1 }], { duration:240 });
      scheduleShowcase();
    }

    card.addEventListener('click', event => {
      const action = event.target.closest('[data-showcase]')?.dataset.showcase;
      if (action === 'prev' || action === 'next') selectShowcase(current + (action === 'next' ? 1 : -1));
      if (action === 'pause') {
        paused = !paused;
        pause.setAttribute('aria-label', paused ? '继续自动轮换' : '暂停自动轮换');
        pause.querySelector('path').setAttribute('d', paused ? 'm7 5 8 5-8 5Z' : 'M7 5v10m6-10v10');
        scheduleShowcase();
      }
      if (!action && performance.now() < suppressUntil) event.stopPropagation();
    });
    card.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') { hovering = true; scheduleShowcase(); }
    });
    card.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse') { hovering = false; scheduleShowcase(); }
    });
    card.addEventListener('focusin', scheduleShowcase);
    card.addEventListener('focusout', () => queueMicrotask(scheduleShowcase));
    card.addEventListener('touchstart', event => {
      touch = null;
      if (event.touches.length !== 1) return;
      const { clientX, clientY } = event.touches[0];
      const { left, right, top, bottom } = artwork.getBoundingClientRect();
      if (clientX >= left && clientX <= right && clientY >= top && clientY <= bottom) touch = { clientX, clientY };
    }, { passive: true });
    card.addEventListener('touchend', event => {
      if (!touch) return;
      const dx = event.changedTouches[0].clientX - touch.clientX;
      const dy = event.changedTouches[0].clientY - touch.clientY;
      touch = null;
      if (!event.touches.length && Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.45) {
        event.stopPropagation();
        suppressUntil = performance.now() + 400;
        selectShowcase(current + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });
    card.addEventListener('touchcancel', () => { touch = null; }, { passive: true });
    document.addEventListener('visibilitychange', scheduleShowcase);
    function syncShowcaseMotion() {
      pause.hidden = motion.matches;
      scheduleShowcase();
    }
    motion.addEventListener('change', syncShowcaseMotion);
    syncShowcaseMotion();
    new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .45;
      scheduleShowcase();
    }, { root: home, threshold: .45 }).observe(card);
  }

  function setupEvents() {
    brand.addEventListener('click', () => {
      if (!mobileLayout.matches) return navigate(true, true);
      brand.focus({ preventScroll: true });
      syncMobileNav();
      setMobileNav(true);
    });
    drawerHome.addEventListener('click', () => navigate(true, true));
    mobileLayout.addEventListener('change', syncBrand);
    document.addEventListener('click', event => {
      const button = event.target.closest('.tab[data-tab]');
      if (button && (!home.hidden || (about && !about.hidden))) setSurface(false);
    }, true);
    document.addEventListener('click', event => {
      if (event.target.closest('#aegir-map [data-map-choice], #aegir-squad [data-map-squad]')) {
        routedPlan = '';
        queueWorkspaceRoute();
      }
    });
    document.addEventListener('keydown', event => {
      if ((!home.hidden || (about && !about.hidden)) && ['q','e','a','d'].includes(event.key.toLowerCase()) && !_topOverlay() && !event.target.closest?.('input,textarea,select,[contenteditable]')) {
        event.preventDefault();
      }
    }, true);
    window.addEventListener('popstate', () => restoreLocation(true));
    home.addEventListener('click', event => {
      const target = event.target.closest('[data-hp-target]');
      if (target) openTarget(target.dataset.hpTarget);
      const dot = event.target.closest('[data-hp-slide]');
      if (dot) showSlide(Number(dot.dataset.hpSlide), true);
    });
    banner.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { over = true; schedule(); } });
    banner.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') { over = false; schedule(); } });
    banner.addEventListener('focusin', schedule);
    banner.addEventListener('focusout', () => queueMicrotask(schedule));
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener('change', schedule);
    new IntersectionObserver(([entry]) => { visible = entry.intersectionRatio >= .45; schedule(); }, { root: home, threshold: .45 }).observe(stage);
    new MutationObserver(schedule).observe(document.body, { attributes: true, attributeFilter: ['class'] });

    stage.addEventListener('dragstart', event => event.preventDefault());
    const drawDrag = dx => {
      if (!neutral || motion.matches) return 0;
      clearSlideMotion();
      const width = stage.clientWidth;
      const drag = Math.max(-width, Math.min(width, dx));
      const direction = drag > 0 ? -1 : 1;
      const next = slides[wrapSlide(index + direction)];
      next.classList.add('hp-sliding');
      slides[index].style.transform = offset(drag);
      next.style.transform = offset(drag + direction * width);
      return drag;
    };
    const settleDrag = (drag, direction = 0) => {
      if (direction && !home.hidden) {
        suppressClick = performance.now() + 300;
        showSlide(index + direction, true, Math.sign(drag) === -direction ? drag : 0);
        return;
      }
      if (drag) {
        clearSlideMotion();
        const side = drag > 0 ? -1 : 1;
        moveSlides(slides[index], slides[wrapSlide(index + side)], drag, 0, stage.clientWidth, side);
      }
      schedule();
    };
    const cancelTouch = () => {
      if (!touchSwipe) return;
      const { drag } = touchSwipe;
      touchSwipe = null;
      settleDrag(drag);
    };
    const touchOptions = { passive: true, capture: true };
    window.addEventListener('touchstart', event => {
      if (event.touches.length !== 1) {
        cancelTouch();
        return;
      }
      if (!stage.contains(event.target)) return;
      const touch = event.touches[0];
      suppressClick = 0;
      touchSwipe = { id: touch.identifier, x: touch.clientX, y: touch.clientY, maxY: 0, drag: 0, direction: 0 };
      schedule();
    }, touchOptions);
    const trackTouch = event => {
      if (!touchSwipe) return;
      const touch = Array.from(event.changedTouches).find(point => point.identifier === touchSwipe.id);
      if (!touch) return;
      const dx = touch.clientX - touchSwipe.x;
      const dy = Math.abs(touch.clientY - touchSwipe.y);
      touchSwipe.maxY = Math.max(touchSwipe.maxY, dy);
      if (dy >= 32 && dy >= Math.abs(dx)) {
        cancelTouch();
        return;
      }
      const horizontal = Math.abs(dx) > touchSwipe.maxY * 1.4;
      touchSwipe.direction = horizontal && Math.abs(dx) >= 38 ? -Math.sign(dx) : 0;
      if (event.type === 'touchend') {
        const { drag, direction } = touchSwipe;
        touchSwipe = null;
        settleDrag(drag, direction);
      } else if (horizontal && Math.abs(dx) >= 8) {
        touchSwipe.drag = drawDrag(dx);
      }
    };
    window.addEventListener('touchmove', trackTouch, touchOptions);
    window.addEventListener('touchend', trackTouch, touchOptions);
    window.addEventListener('touchcancel', event => {
      if (!touchSwipe) return;
      if (event.touches.length || touchSwipe.maxY > 32) {
        cancelTouch();
        return;
      }
      const { drag, direction } = touchSwipe;
      touchSwipe = null;
      settleDrag(drag, direction);
    }, touchOptions);
    banner.addEventListener('pointerdown', event => {
      if (event.pointerType === 'touch' || !event.isPrimary || event.button !== 0 || event.target.closest('.hp-under')) return;
      suppressClick = 0;
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, drag:0 };
      schedule();
    });
    if (neutral) window.addEventListener('pointermove', event => {
      if (pointer?.id !== event.pointerId) return;
      const dx = event.clientX - pointer.x;
      const dy = event.clientY - pointer.y;
      if (!pointer.horizontal && (Math.abs(dx) < 8 || Math.abs(dx) <= Math.abs(dy) * 1.15)) return;
      if (!pointer.horizontal) {
        pointer.horizontal = true;
        stage.setPointerCapture(event.pointerId);
        stage.classList.add('hp-dragging');
      }
      pointer.drag = drawDrag(dx);
    });
    const finish = event => {
      if (pointer?.id !== event.pointerId) return;
      const dx = event.clientX - pointer.x;
      const dy = event.clientY - pointer.y;
      const { drag, horizontal } = pointer;
      pointer = null;
      stage.classList.remove('hp-dragging');
      if (horizontal) suppressClick = performance.now() + 300;
      const swipe = event.type === 'pointerup' && Math.abs(dx) >= 54 && (horizontal || Math.abs(dx) > Math.abs(dy) * 1.15);
      settleDrag(drag, swipe ? -Math.sign(dx) : 0);
    };
    window.addEventListener('pointerup', finish);
    window.addEventListener('pointercancel', finish);
    stage.addEventListener('click', event => {
      if (event.detail && performance.now() < suppressClick) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);
  }

  function setupAbout() {
    const sources = window.ABOUT_SOURCES;
    const escape = text => String(text).replace(/[&<>"']/g, character => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[character]));
    function renderSourceTitle(entry) {
      const label = escape(entry.label);
      if (!entry.url) return label;
      const { hostname } = new URL(entry.url);
      const site = sources.link_sites[hostname] || hostname;
      return `<a href="${escape(entry.url)}" target="_blank" rel="noopener noreferrer">${label}<span class="hp-source-external">（${escape(site)}）</span></a>`;
    }
    about = document.createElement('main');
    about.id = 'hp-about';
    about.className = 'hp-about';
    about.hidden = true;
    about.tabIndex = -1;
    about.setAttribute('aria-labelledby', 'hp-about-title');
    about.innerHTML = `<article class="hp-about-body"><div class="hp-about-head"><h1 id="hp-about-title">关于与资料来源</h1></div>
        ${sources ? `<section class="hp-about-authors" aria-labelledby="hp-authors-title"><h2 id="hp-authors-title">网站作者</h2><p class="hp-about-author-names">${escape(sources.authors)}</p><p class="hp-about-assisting">辅助作者：${escape(sources.assisting_authors)}</p></section>
        <p class="hp-about-intro">${escape(sources.introduction)}</p>
        <div class="hp-source-groups">${sources.groups.map(group => `<section class="hp-source-group" aria-labelledby="hp-source-${escape(group.id)}"><h2 id="hp-source-${escape(group.id)}">${escape(group.title)}</h2><div class="hp-source-content"><ul>${group.entries.map(entry => `<li><h3>${renderSourceTitle(entry)}</h3><p>${escape(entry.note)}</p></li>`).join('')}</ul></div></section>`).join('')}</div>
        <p><a href="fonts/NotoSansSC-OFL.txt" target="_blank" rel="noopener">阅读字体 OFL 1.1 许可</a></p>` : '<p>资料来源未能加载，请刷新页面后重试。</p>'}
      </article>`;
    document.body.append(about);
    const buttons = ['tab', 'mobile-nav-item'].map(className => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = className;
      button.textContent = '关于';
      button.setAttribute('aria-label', '关于与资料来源');
      button.dataset.aboutSources = '';
      return button;
    });
    nav.querySelector('[data-tab="all"]').after(buttons[0]);
    document.querySelector('#mobile-ban-open').before(buttons[1]);
    buttons.forEach((button, position) => button.addEventListener('click', () => {
      if (position) setMobileNav(false);
      navigate('about', true);
    }));
  }

  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = neutral ? 'home-preview/neutral.css' : 'home-preview/preview.css';
  style.addEventListener('load', () => {
    nav.after(home);
    document.getElementById('mobile-menu-open').replaceWith(brand);
    header.append(nav);
    nav.setAttribute('role', 'navigation');
    nav.setAttribute('aria-label', '网站栏目');
    document.querySelector('#ban-open-btn').insertAdjacentHTML('afterbegin', '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 6h5m4 0h9M3 12h10m4 0h4M3 18h3m4 0h11"/><path d="M8 4v4m5 2v4m-7 2v4"/></svg>');
    document.querySelector('.mobile-nav-head > span').replaceWith(drawerHome);
    document.body.classList.add('hp-preview');
    if (neutral) setupAbout();
    setupEvents();
    setupShowcase();
    syncSiteRoute = queueWorkspaceRoute;
    restoreLocation();
    delete document.documentElement.dataset.siteStarting;
  }, { once: true });
  document.head.append(style);
})();
