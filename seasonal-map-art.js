const SeasonalMapArt = (() => {
  const pitch = 96;
  const inset = 28;
  const width = 9 * pitch + 2 * inset;
  const height = 4 * pitch + 2 * inset;
  const themes = {
    city: { ground: '#b9b9aa', high: '#7c8580', closed: '#434c49', background: '#303936' },
    snow: { ground: '#d5e2eb', high: '#7897aa', closed: '#354a59', background: '#273946' },
    palace: { ground: '#ada48f', high: '#8a7c62', closed: '#493c2c', background: '#302a22' },
  };
  const themeFor = id => themes[id.split('-')[0]];
  const origin = (row, col) => [inset + (col - 1) * pitch, inset + (row - 1) * pitch];
  const deployment = { r: 'ground', g: 'ground', i: 'ground', u: 'ground', h: 'high' };
  const walkable = new Set(['r', 'f', 'i', 'u', 'B', 'R', 'O']);
  const hatching = '<g fill="none" stroke="#746f66" stroke-width="4"><rect x="9" y="9" width="78" height="78"/><path d="M9 29l20 -20M9 55l46 -46M9 81l72 -72M29 87l58 -58M55 87l32 -32M81 87l6 -6"/></g>';
  const portal = '<path d="M-40 0H40" fill="none" stroke="#ff8d26" stroke-width="3"/><path d="M-19 0L0 -19 19 0Z" fill="#ff8d26"/>';
  const stealth = '<g fill="none"><rect x="7" y="7" width="82" height="82" stroke="#d66a4c" stroke-width="4"/><rect x="13" y="13" width="70" height="70" stroke="#745c9d" stroke-width="4"/></g>';
  const speed = `<g fill="none" stroke="#777b7d"><rect x="7" y="7" width="82" height="82" stroke-width="1.5"/><path d="M15 35A35 35 0 0 1 35 15M61 15A35 35 0 0 1 81 35M81 61A35 35 0 0 1 61 81M35 81A35 35 0 0 1 15 61" stroke="#555b5c" stroke-width="3.5"/></g>
    <g fill="#35b7e7"><path d="M32 66C38 53 51 37 72 26 68 38 58 49 50 56L43 61 40 70 31 74 34 66Z"/><path d="M24 72L69 29M30 57l-9 3M36 48l-11 3M45 39l-10 3M54 31l-7 2" fill="none" stroke="#35b7e7" stroke-width="3" stroke-linecap="round"/></g>
    <path d="M57 59l8-7 8 7M57 68l8-7 8 7" fill="none" stroke="#53d6d7" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const wind = '<g fill="none" stroke="#49b7e9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 17v57m-6-7 6 7 6-7M25 25v40"/></g>';
  const warning = '<g data-warning="true" fill="none" stroke="#d94638" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="48" cy="48" r="33"/><path d="M48 28L66 60H30Z M48 39v10M48 55v.5"/></g>';

  function gate(code) {
    const color = code === 'R' ? '#b83226' : '#16aaff';
    return `<g fill="none" stroke="${color}" stroke-width="3.5"><rect x="10" y="10" width="76" height="76"/><path d="M19 19l10 10M77 19l-10 10M77 77l-10 -10M19 77l10 -10" stroke-linecap="round"/><path d="M48 33L63 59H33Z" stroke-linejoin="round"/><path d="M48 41V47M48 53v.5" stroke-linecap="round"/></g>`;
  }

  function tile(code, row, col, theme, windy, warned) {
    const [left, top] = origin(row, col);
    const isWalkable = walkable.has(code);
    const fill = code === 'h' ? theme.high : isWalkable || code === 'g' ? theme.ground : theme.closed;
    const detail = code === 'g' ? `<rect x="7" y="7" width="82" height="82" fill="none" stroke="${theme.high}" stroke-width="7"/>`
      : code === 'h' ? `<rect x="7" y="7" width="82" height="82" fill="none" stroke="${theme.closed}" stroke-width="7"/>`
      : code === 'f' || code === 'O' ? hatching : code === 'R' || code === 'B' ? gate(code)
      : code === 'i' ? stealth : code === 'u' ? speed : '';
    return `<g data-terrain="${code}" data-deploy="${deployment[code] || 'none'}" data-ground-passable="${isWalkable}" data-row="${row}" data-col="${col}" transform="translate(${left} ${top})"><rect x="1" y="1" width="94" height="94" fill="${fill}"/>${detail}${windy ? `<g data-wind="down">${wind}</g>` : ''}${warned ? warning : ''}</g>`;
  }

  function render(tiles, showCoordinates, id, side) {
    const theme = themeFor(id);
    const windColumns = side === 'right' ? [6, 2] : [4, 8];
    const art = tiles.map((line, index) => Array.from(line, (code, offset) => tile(code, index + 1, offset + 1, theme, id === 'city-vents' && index < 3 && windColumns.includes(offset + 1), id === 'palace-cannon' && index === 3 && offset === 4)).join('')).join('');
    const portals = tiles.flatMap((line, index) => Array.from(line, (code, offset) => {
      if (code !== 'O') return '';
      const [left, top] = origin(index + 1, offset + 1);
      const isTop = index === 0;
      return `<g data-portal="${index + 1},${offset + 1}"><g transform="translate(${left + pitch / 2} ${isTop ? top + pitch + 3 : top - 3})${isTop ? ' rotate(180)' : ''}">${portal}</g><g transform="translate(${left - 3} ${top + pitch / 2}) rotate(270)">${portal}</g><g transform="translate(${left + pitch + 3} ${top + pitch / 2}) rotate(90)">${portal}</g></g>`;
    })).join('');
    const viewBox = showCoordinates ? `-26 -26 ${width + 26} ${height + 26}` : `0 0 ${width} ${height}`;
    const axes = showCoordinates ? `<g fill="currentColor" font-size="26" text-anchor="middle" dominant-baseline="middle">${Array.from(tiles[0], (_, index) => `<text x="${origin(1, index + 1)[0] + pitch / 2}" y="-10">${index + 1}</text>`).join('')}${tiles.map((_, index) => `<text x="-10" y="${origin(index + 1, 1)[1] + pitch / 2}">${index + 1}</text>`).join('')}</g>` : '';
    return `<svg class="map-redraw-art" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg"><rect width="${width}" height="${height}" rx="8" fill="${theme.background}"/>${art}${portals}${axes}</svg>`;
  }

  function legend(isBoss, tiles, id, showGates = true) {
    const theme = themeFor(id);
    const codes = tiles.join('');
    const swatch = (fill, detail = '') => `<svg viewBox="0 0 96 96" aria-hidden="true"><rect width="96" height="96" fill="${fill}"/>${detail}</svg>`;
    return `<p class="map-redraw-key">
      <span>${swatch(theme.ground)}通路 · 可部署</span><span>${swatch(theme.ground, hatching)}通路 · 不可部署</span>
      ${codes.includes('g') ? `<span>${swatch(theme.ground, `<rect x="7" y="7" width="82" height="82" fill="none" stroke="${theme.high}" stroke-width="7"/>`)}栏杆 · 近战可部署</span>` : ''}
      ${codes.includes('h') ? `<span>${swatch(theme.high, `<rect x="7" y="7" width="82" height="82" fill="none" stroke="${theme.closed}" stroke-width="7"/>`)}高台 · 远程可部署</span>` : ''}
      ${codes.includes('i') ? `<span>${swatch(theme.ground, stealth)}隐匿模块 · 可部署</span>` : ''}
      ${codes.includes('u') ? `<span>${swatch(theme.ground, speed)}优化模块 · 可部署</span>` : ''}
      ${id === 'city-vents' ? `<span>${swatch(theme.ground, wind)}气流 · 向下</span>` : ''}
      <span>${swatch(theme.closed)}不可通行 · 不可部署</span>
      ${isBoss ? `<span>${swatch(theme.ground, `${hatching}<g transform="translate(48 75)">${portal}</g><g transform="translate(19 48) rotate(270)">${portal}</g><g transform="translate(77 48) rotate(90)">${portal}</g>`)}Boss 传送出口</span>` : showGates ? `<span>${swatch(theme.ground, gate('R'))}敌方出兵点</span>` : ''}
      ${showGates ? `<span>${swatch(theme.ground, gate('B'))}我方防守目标</span>` : ''}
    </p>`;
  }

  return { position: DesertSwampArt.position, render, legend };
})();
