(() => {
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
  const pictures = [
    ['网站总览', 'terrain', '<h1 id="hp-title" tabindex="-1">卫戍协议规程<em>数据库</em></h1><p>《明日方舟》卫戍协议「规程」玩法资料站。<br>查盟约、看站位，准备下一局。</p>', [['articles','浏览攻略文章'], ['covenant','盟约一览']]],
    ['干员查询', 'filter', '<h2>按盟约<br>查干员</h2><p>按盟约、技能类型和触发效果筛选。应用本局 Ban 位后，可用干员数会随之更新。</p>', [['op-query','进入干员查询'], ['setup','配置本局']]],
    ['完整资料库', 'archive', '<h2>完整资料库</h2><p>查代理人、装备、敌人、机变阶段和地图，也可直接查看敌人悬赏。</p>', [['all','浏览档案库'], ['enemy/bounty','敌人悬赏']]],
    ['森空岛精选攻略', 'folios', '<h2>森空岛<br>精选攻略</h2><p>集中浏览已整理的社区攻略。按盟约、代理人或干员筛选，查看阵容与各回合打法。</p>', [['guide','查找对局方案']]],
    ['攻略文章专栏', 'fieldbook', '<h2>攻略文章专栏</h2><div class="hp-topics">' + row('articles/aegir-positioning','阿戈尔站位一图流','按地图、分队和战斗阶段查站位') + row('articles/gladiia-strategy','代理人策略','从歌蕾蒂娅「猎人战法」读起') + '</div>', [['articles','浏览全部攻略文章']]],
  ];

  home.innerHTML = `
    <section class="hp-banner" aria-label="站点特色" aria-roledescription="轮播">
      <div class="hp-wrap">
        <div class="hp-stage">${pictures.map(([label, image, text, actions], index) => `
          <div class="hp-slide hp-${image}${index === 0 ? ' hp-active' : ''}" role="group" aria-roledescription="宣传画面" aria-label="${index + 1} / 5 ${label}" ${index ? 'inert aria-hidden="true"' : ''}>
            <div class="hp-copy">${text}<div class="hp-actions">${actions.map(([target, name], position) => link(target, name, position ? 'hp-secondary' : 'hp-primary')).join('')}</div></div>
            <figure>${artwork(image)}${index === 0 ? '<figcaption>场景示意 · 非游戏地图</figcaption>' : ''}</figure>
          </div>`).join('')}
        </div>
        <div class="hp-under">
          <div class="hp-dots" role="group" aria-label="选择轮播画面">${pictures.map(([label], index) => `<button type="button" data-hp-slide="${index}" aria-label="第 ${index + 1} 张：${label}" ${index === 0 ? 'aria-current="true"' : ''}></button>`).join('')}</div>
          <span class="hp-caption" aria-hidden="true"><b>01</b> / 05 <i></i> <span>网站总览</span></span>
        </div>
      </div>
    </section>
    <section class="hp-directory" aria-labelledby="hp-index-title">
      <div class="hp-wrap hp-directory-wrap">
        <div class="hp-directory-main">
          <div class="hp-section-head"><h2 id="hp-index-title">功能索引</h2><p>读专题、找对局方案，或核对本局信息。</p></div>
          ${link('articles', '<span><strong>攻略文章</strong><small>查站位，也读机制、阵容与代理人策略。</small><span class="hp-read">浏览文章 <span aria-hidden="true">→</span></span></span><img src="home-preview/assets/field-plan.svg" alt="" width="380" height="235" loading="lazy">', 'hp-feature')}
          <div class="hp-shelves">
            <section><h3>实战与社区</h3>${row('guide','森空岛攻略','找具体对局方案、成型阵容和各回合打法。')}${row('enemy/room','对局信息','核对本局敌人、回合出怪。')}${row('enemy/bounty','敌人悬赏','按阶段查看敌人和悬赏信息。')}</section>
            <section><h3>盟约与干员</h3>${row('covenant','盟约一览','查效果、激活条件与关联干员。')}${row('op-query','干员查询','按盟约、技能与触发效果筛选。')}${row('setup','配置本局','打开局内信息，设置 Ban 位和敌人分组。')}</section>
            <section class="hp-archive-index"><h3>图鉴与地图</h3><div>${row('all/op','干员图鉴','按条件查阅干员档案。')}${row('all/enemy','敌人图鉴','按敌群查看敌人条目。')}${row('all/strategy','代理人图鉴','查询代理人和策略。')}${row('all/gear','装备图鉴','按关键词或阶级查装备。')}${row('all/mutation','机变阶段','查看阶段、事件和联合增益。')}${row('all/map','地图','按区域看常规与 Boss 场地。')}</div></section>
          </div>
        </div>
        <aside class="hp-rail" aria-labelledby="hp-rail-title"><h2 id="hp-rail-title">实战速查</h2>
          ${row('articles/aegir-positioning','阿戈尔站位一图流','按地图、分队和阶段查站位。')}${row('all/map','地图坐标','进入地图档案。')}${row('enemy/bounty','敌人悬赏','查看分期悬赏与详情。')}${row('setup','局内信息','设置 Ban 位和敌人分组。')}
        </aside>
      </div>
    </section>
    <div class="hp-foot"><div class="hp-wrap"><strong>卫戍协议规程数据库</strong><span>非官方玩家资料站 · 首页试用版</span><a href="index.html">回到原版入口</a></div></div>`;

  const mark = '<img src="home-preview/assets/mark.svg" alt="" width="34" height="34">';
  const brand = document.createElement('button');
  brand.className = 'hp-brand';
  brand.type = 'button';
  brand.setAttribute('aria-label', '卫戍协议规程数据库，返回首页');
  brand.innerHTML = mark + '<span>卫戍协议规程<small>数据库</small></span>';
  const homeButton = document.createElement('button');
  homeButton.className = 'hp-home-button';
  homeButton.type = 'button';
  homeButton.title = '返回首页';
  homeButton.setAttribute('aria-label', '返回首页');
  homeButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m3 11 9-8 9 8M5 10v10h5v-6h4v6h5V10"/></svg>';
  const drawerHome = document.createElement('button');
  drawerHome.type = 'button';
  drawerHome.className = 'mobile-nav-item hp-drawer-home';
  drawerHome.textContent = '首页';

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
  let suppressClick = 0;

  function schedule() {
    clearTimeout(timer);
    if (home.hidden || !visible || over || pointer || document.hidden || motion.matches ||
      banner.querySelector(':focus-visible') || _topOverlay()) return;
    timer = setTimeout(() => showSlide(index + 1), Math.max(5000, manualUntil - performance.now()));
  }

  function showSlide(requested, manual = false) {
    index = (requested + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      const on = position === index;
      slide.classList.toggle('hp-active', on);
      slide.inert = !on;
      if (on) { slide.removeAttribute('aria-hidden'); dots[position].setAttribute('aria-current', 'true'); }
      else { slide.setAttribute('aria-hidden', 'true'); dots[position].removeAttribute('aria-current'); }
    });
    caption.querySelector('b').textContent = `0${index + 1}`;
    caption.querySelector('span').textContent = pictures[index][0];
    if (manual) manualUntil = performance.now() + 10000;
    schedule();
  }

  function setSurface(isHome, focus = false) {
    if (!isHome && home.hidden) return;
    if (isHome) {
      if (_overlayStates.ban.open) closeBanModal();
      if (_overlayStates.nav.open) setMobileNav(false);
      if (_overlayStates.detail.open) setMobileDetail(false);
    }
    document.body.classList.toggle('hp-show', isHome);
    home.hidden = !isHome;
    if (isHome) {
      document.querySelector('.tab.active')?.removeAttribute('aria-current');
      document.querySelector('[data-mobile-tab][aria-current="page"]')?.removeAttribute('aria-current');
      drawerHome.setAttribute('aria-current', 'page');
      over = false;
      manualUntil = 0;
      home.scrollTop = 0;
      showSlide(0);
      if (focus) home.focus({ preventScroll: true });
    } else {
      document.querySelector('.tab.active')?.setAttribute('aria-current', 'page');
      drawerHome.removeAttribute('aria-current');
      syncMobileNav();
    }
    schedule();
  }

  function navigate(isHome, focus = false) {
    const next = new URL(location.href);
    next.hash = isHome ? '' : 'workspace';
    if (next.href !== location.href) history.pushState(null, '', next);
    setSurface(isHome, focus);
  }

  function openTarget(target) {
    if (target === 'setup') {
      openBanModal();
      schedule();
      return;
    }
    const [tab, sub] = target.split('/');
    navigate(false);
    if (currentTab() !== tab) switchTab(tab, 'reset');
    if (tab === 'all' && sub) document.querySelector(`[data-arch-group="${sub}"]`)?.click();
    if (tab === 'enemy' && sub) document.querySelector(`[data-room-group="${sub}"]`)?.click();
    if (tab === 'articles' && sub) {
      articleIndex.querySelector(`[data-open-article="${sub}"]`)?.click();
      return;
    }
    scroller.tabIndex = -1;
    scroller.focus({ preventScroll: true });
  }

  function setupEvents() {
    for (const button of [brand, homeButton, drawerHome]) button.addEventListener('click', () => navigate(true, true));
    document.addEventListener('click', event => {
      if (home.hidden || !event.target.closest('.tab[data-tab], [data-mobile-tab]')) return;
      navigate(false);
    }, true);
    document.addEventListener('keydown', event => {
      if (!home.hidden && ['q','e','a','d'].includes(event.key.toLowerCase()) && !_topOverlay() && !event.target.closest?.('input,textarea,select,[contenteditable]')) {
        event.preventDefault();
      }
    });
    window.addEventListener('popstate', () => setSurface(location.hash !== '#workspace'));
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
    stage.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
      schedule();
    });
    const finish = event => {
      if (pointer?.id !== event.pointerId) return;
      const dx = event.clientX - pointer.x;
      const dy = event.clientY - pointer.y;
      pointer = null;
      if (event.type === 'pointerup' && Math.abs(dx) >= 54 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        suppressClick = performance.now() + 300;
        showSlide(index + (dx < 0 ? 1 : -1), true);
      } else schedule();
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

  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = 'home-preview/preview.css';
  style.addEventListener('load', () => {
    header.append(brand);
    nav.append(homeButton);
    nav.after(home);
    document.querySelector('.mobile-nav-head').after(drawerHome);
    document.body.classList.add('hp-preview');
    setupEvents();
    if (location.hash !== '#workspace') setSurface(true);
  }, { once: true });
  document.head.append(style);
})();
