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
  const pictures = [
    ['网站总览', 'terrain', '<h1 id="hp-title" tabindex="-1">卫戍协议规程<em>数据库</em></h1><p>《明日方舟》卫戍协议「规程」玩法资料站。<br>查盟约、看站位，准备下一局。</p>', [['articles','浏览攻略文章'], ['covenant','盟约一览']]],
    ['干员查询', 'filter', '<h2>按盟约<br>查干员</h2><p>按盟约、技能类型和触发效果筛选。应用本局 Ban 位后，可用干员数会随之更新。</p>', [['op-query','进入干员查询'], ['setup','配置本局']]],
    ['完整资料库', 'archive', '<h2>完整资料库</h2><p>查代理人、装备、敌人、机变阶段和地图，也可直接查看敌人悬赏。</p>', [['all','浏览档案库'], ['enemy/bounty','敌人悬赏']]],
    ['森空岛精选攻略', 'folios', '<h2>森空岛<br>精选攻略</h2><p>集中浏览已整理的社区攻略。按盟约、代理人或干员筛选，查看阵容与各回合打法。</p>', [['guide','查找对局方案']]],
    ['攻略文章专栏', 'fieldbook', '<h2>攻略文章专栏</h2><div class="hp-topics">' + row('articles/aegir-positioning','阿戈尔站位一图流','按地图、分队和战斗阶段查站位') + row('articles/gladiia-strategy','代理人策略','从歌蕾蒂娅「猎人战法」读起') + '</div>', [['articles','浏览全部攻略文章']]],
  ];
  if (neutral) pictures.push(['阿戈尔站位一图流', 'aegir', '<h2>阿戈尔<br>站位一图流</h2><p>选地图和分队，查道中与 Boss 战的部署格位、朝向和原图。</p>', [['articles/aegir-positioning', '打开站位一图流']]]);

  home.innerHTML = `
    <section class="hp-banner" aria-label="站点特色" aria-roledescription="轮播">
      <div class="hp-wrap">
        <div class="hp-stage">${pictures.map(([label, image, text, actions], index) => `
          <div class="hp-slide hp-${image}${index === 0 ? ' hp-active' : ''}" role="group" aria-roledescription="宣传画面" aria-label="${index + 1} / ${pictures.length} ${label}" ${index ? 'inert aria-hidden="true"' : ''}>
            <div class="hp-copy">${text}<div class="hp-actions">${actions.map(([target, name], position) => link(target, name, position ? 'hp-secondary' : 'hp-primary')).join('')}</div></div>
            <figure>${image === 'aegir' ? '<img src="home-preview/assets/aegir-banner.webp" alt="" draggable="false" decoding="async" width="1030" height="870">' : artwork(image)}${index === 0 ? '<figcaption>场景示意 · 非游戏地图</figcaption>' : ''}</figure>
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
          ${link('articles', '<span><strong>攻略文章</strong><small>查站位，也读机制、阵容与代理人策略。</small><span class="hp-read">浏览文章 <span aria-hidden="true">→</span></span></span><img src="home-preview/assets/field-plan.svg" alt="" width="380" height="235" loading="lazy">', 'hp-feature')}
          <div class="hp-shelves">
            <section><h3>实战与社区</h3>${row('guide','森空岛攻略','找具体对局方案、成型阵容和各回合打法。')}${row('enemy/room','对局信息','核对本局敌人、回合出怪。')}${row('enemy/bounty','敌人悬赏','按阶段查看敌人和悬赏信息。')}</section>
            <section><h3>盟约与干员</h3>${row('covenant','盟约一览','查效果、激活条件与关联干员。')}${row('op-query','干员查询','按盟约、技能与触发效果筛选。')}${row('setup','配置本局','打开局内信息，设置 Ban 位和敌人分组。')}</section>
            <section class="hp-archive-index"><h3>图鉴与地图</h3><div>${row('all/op','干员图鉴','按条件查阅干员档案。')}${row('all/enemy','敌人图鉴','按敌群查看敌人条目。')}${row('all/strategy','代理人图鉴','查询代理人和策略。')}${row('all/gear','装备图鉴','按关键词或阶级查装备。')}${row('all/mutation','机变阶段','查看阶段、事件和联合增益。')}${row('all/map','地图','按区域看常规与 Boss 场地。')}</div></section>
          </div>
        </div>
        <aside class="hp-rail" aria-labelledby="hp-rail-title"><h3 id="hp-rail-title">实战速查</h3>
          ${row('articles/aegir-positioning','阿戈尔站位一图流','按地图、分队和阶段查站位。')}${row('all/map','地图坐标','进入地图档案。')}${row('enemy/bounty','敌人悬赏','查看分期悬赏与详情。')}${row('setup','局内信息','设置 Ban 位和敌人分组。')}
        </aside>
      </div>
    </section>
    <footer class="hp-foot"><div class="hp-wrap"><strong>卫戍协议规程数据库</strong><span>非官方玩家资料站${neutral ? '' : ' · 首页试用版'}</span>${neutral ? '' : '<a href="?home=legacy">回到原版入口</a>'}</div></footer>`;

  const mark = '<img src="home-preview/assets/mark.svg" alt="" width="44" height="44">';
  const brand = document.createElement('button');
  brand.className = 'hp-brand';
  brand.type = 'button';
  brand.setAttribute('aria-label', '卫戍协议规程数据库，返回首页');
  brand.innerHTML = mark + '<span>卫戍协议规程<small>数据库</small></span>';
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
    if (home.hidden || !visible || over || pointer || document.hidden || motion.matches ||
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

  function setSurface(surface, focus = false) {
    const isHome = surface === true;
    const isAbout = surface === 'about' && !!about;
    if (isHome || isAbout) {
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
    if (isHome) brand.setAttribute('aria-current', 'page');
    else brand.removeAttribute('aria-current');
    if (isHome) {
      document.querySelector('.tab.active')?.removeAttribute('aria-current');
      document.querySelector('[data-mobile-tab][aria-current="page"]')?.removeAttribute('aria-current');
      drawerHome.setAttribute('aria-current', 'page');
      over = false;
      manualUntil = 0;
      home.scrollTop = 0;
      showSlide(0, false, 0, false);
      if (focus) home.focus({ preventScroll: true });
    } else {
      document.querySelector('.tab.active')?.setAttribute('aria-current', 'page');
      drawerHome.removeAttribute('aria-current');
      syncMobileNav();
    }
    if (isAbout) {
      about.scrollTop = 0;
      if (focus) about.focus({ preventScroll: true });
    } else if (!isHome && focus) {
      scroller.tabIndex = -1;
      scroller.focus({ preventScroll: true });
    }
    schedule();
  }

  function navigate(surface, focus = false) {
    const next = new URL(location.href);
    next.hash = surface === 'about' ? 'about' : surface ? '' : 'workspace';
    if (next.href !== location.href) history.pushState(null, '', next);
    setSurface(surface, focus);
  }

  const locationSurface = () => location.hash === '#about' && about ? 'about' : location.hash !== '#workspace';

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
    for (const button of [brand, drawerHome]) button.addEventListener('click', () => navigate(true, true));
    document.addEventListener('click', event => {
      if ((home.hidden && (!about || about.hidden)) || !event.target.closest('.tab[data-tab], [data-mobile-tab]')) return;
      navigate(false);
    }, true);
    document.addEventListener('keydown', event => {
      if ((!home.hidden || (about && !about.hidden)) && ['q','e','a','d'].includes(event.key.toLowerCase()) && !_topOverlay() && !event.target.closest?.('input,textarea,select,[contenteditable]')) {
        event.preventDefault();
      }
    }, true);
    window.addEventListener('popstate', () => setSurface(locationSurface(), true));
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
      suppressClick = 0;
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, drag:0 };
      schedule();
    });
    if (neutral) window.addEventListener('pointermove', event => {
      if (pointer?.id !== event.pointerId) return;
      const dx = event.clientX - pointer.x;
      const dy = event.clientY - pointer.y;
      if (!pointer.horizontal && (Math.abs(dx) < 8 || Math.abs(dx) <= Math.abs(dy) * 1.3)) return;
      if (!pointer.horizontal) {
        pointer.horizontal = true;
        stage.setPointerCapture(event.pointerId);
        stage.classList.add('hp-dragging');
      }
      if (motion.matches) return;
      clearSlideMotion();
      const width = stage.clientWidth;
      const drag = Math.max(-width, Math.min(width, dx));
      const direction = drag > 0 ? -1 : 1;
      pointer.drag = drag;
      const next = slides[wrapSlide(index + direction)];
      next.classList.add('hp-sliding');
      slides[index].style.transform = offset(drag);
      next.style.transform = offset(drag + direction * width);
    });
    const finish = event => {
      if (pointer?.id !== event.pointerId) return;
      const dx = event.clientX - pointer.x;
      const dy = event.clientY - pointer.y;
      const { drag, horizontal } = pointer;
      pointer = null;
      stage.classList.remove('hp-dragging');
      if (horizontal) suppressClick = performance.now() + 300;
      if (event.type === 'pointerup' && Math.abs(dx) >= 54 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        suppressClick = performance.now() + 300;
        showSlide(index + (dx < 0 ? 1 : -1), true, drag);
      } else {
        if (drag) {
          clearSlideMotion();
          const direction = drag > 0 ? -1 : 1;
          moveSlides(slides[index], slides[wrapSlide(index + direction)], drag, 0, stage.clientWidth, direction);
        }
        schedule();
      }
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
    about = document.createElement('main');
    about.id = 'hp-about';
    about.className = 'hp-about';
    about.hidden = true;
    about.tabIndex = -1;
    about.setAttribute('aria-labelledby', 'hp-about-title');
    about.innerHTML = `<article class="hp-about-body"><div class="hp-about-head"><h1 id="hp-about-title">关于与资料来源</h1></div>
        ${sources ? `<p class="hp-about-intro">${escape(sources.introduction)}</p>
        <p class="hp-about-date">本说明核对日期：${escape(sources.checked_on)} · 以本地留档为依据</p>
        <div class="hp-source-groups">${sources.groups.map(group => `<section class="hp-source-group" aria-labelledby="hp-source-${escape(group.id)}"><h2 id="hp-source-${escape(group.id)}">${escape(group.title)}</h2><div class="hp-source-content"><p class="hp-source-scope">${escape(group.scope)}</p><ul>${group.entries.map(entry => `<li><h3>${entry.url ? `<a href="${escape(entry.url)}" target="_blank" rel="noopener noreferrer">${escape(entry.label)}<span class="hp-source-external">（原始来源，新窗口）</span></a>` : escape(entry.label)}</h3><p>${escape(entry.note)}</p></li>`).join('')}</ul></div></section>`).join('')}</div>
        <p class="hp-about-conditions">${escape(sources.closing)}</p>
        <p><a href="fonts/NotoSansSC-OFL.txt" target="_blank" rel="noopener">阅读字体 OFL 1.1 许可<span class="hp-source-external">（新窗口）</span></a></p>` : '<p>资料来源未能加载，请刷新页面后重试。</p>'}
      </article>`;
    document.body.append(about);
    const buttons = ['tab', 'mobile-nav-item'].map(className => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = className;
      button.textContent = className === 'tab' ? '关于' : '关于与资料来源';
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
    header.append(brand, nav);
    nav.setAttribute('role', 'navigation');
    nav.setAttribute('aria-label', '网站栏目');
    document.querySelector('#ban-open-btn').insertAdjacentHTML('afterbegin', '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 6h5m4 0h9M3 12h10m4 0h4M3 18h3m4 0h11"/><path d="M8 4v4m5 2v4m-7 2v4"/></svg>');
    document.querySelector('.mobile-nav-head').after(drawerHome);
    document.body.classList.add('hp-preview');
    if (neutral) setupAbout();
    setupEvents();
    setSurface(locationSurface());
  }, { once: true });
  document.head.append(style);
})();
