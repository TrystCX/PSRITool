const DesertSwampArt = (() => {
  const pitch = 96;
  const inset = 28;
  const width = 9 * pitch + 2 * inset;
  const height = 4 * pitch + 2 * inset;
  const origin = (row, col, ins = inset) => [ins + (col - 1) * pitch, ins + (row - 1) * pitch];
  const deployment = { r: 'ground', g: 'ground', m: 'ground', a: 'ground', h: 'high', p: 'high' };
  const walkable = new Set(['r', 'f', 'm', 'a', 'B', 'R', 'O']);
  const sand = '#d3b485';
  const swamp = '#77864d';
  const highland = '#947e64';
  const closed = '#4b4238';
  const hatching = '<g fill="none" stroke="#746f66" stroke-width="4"><rect x="9" y="9" width="78" height="78"/><path d="M9 29l20 -20M9 55l46 -46M9 81l72 -72M29 87l58 -58M55 87l32 -32M81 87l6 -6"/></g>';
  const fence = `<rect x="7" y="7" width="82" height="82" fill="none" stroke="${highland}" stroke-width="7"/>`;
  const highlandEdge = `<rect x="7" y="7" width="82" height="82" fill="none" stroke="${closed}" stroke-width="7"/>`;
  const originium = `<g class="originium-mark">
    <g fill="none" stroke="#746f66"><rect x="7" y="7" width="82" height="82" stroke-width="1.5"/>
      <path d="M15 35A35 35 0 0 1 35 15M61 15A35 35 0 0 1 81 35M81 61A35 35 0 0 1 61 81M35 81A35 35 0 0 1 15 61" stroke-width="3.5"/>
    </g>
    <g fill="#dc594d"><g transform="rotate(-45 48 48)"><g transform="translate(48 48) scale(.92) translate(-48 -48)">
      <path d="M43 16H53V34H43Z M40 35H56V39H40Z M43 40H53V68L48 78L43 68Z"/>
    </g></g><path d="M77 18c-2 0-3 1.5-3 3.5s2 4.5 3 7c1-2.5 3-5 3-7S79 18 77 18ZM67 28c-2.5 0-4 2-4 4.5s2.5 5.5 4 9c1.5-3.5 4-6.5 4-9S69.5 28 67 28ZM76 40c-4 0-6.5 3-6.5 6.5S73.5 55 76 60c2.5-5 6.5-10 6.5-13.5S80 40 76 40Z"/>
    </g>
  </g>`;
  const portal = '<path d="M-40 0H40" fill="none" stroke="#ff8d26" stroke-width="3"/><path d="M-19 0L0 -19 19 0Z" fill="#ff8d26"/>';

  function position(row, col, dims) {
    const ins = dims ? dims.ins : inset;
    const cols = dims ? dims.cols : 9;
    const rows = dims ? dims.rows : 4;
    const w = cols * pitch + 2 * ins;
    const h = rows * pitch + 2 * ins;
    const [left, top] = origin(row, col, ins);
    return `left:${(left + pitch / 2) * 100 / w}%;top:${(top + pitch / 2) * 100 / h}%`;
  }

  function gate(code) {
    const color = code === 'R' ? '#b83226' : '#16aaff';
    return `<g fill="none" stroke="${color}" stroke-width="3.5">
      <rect x="10" y="10" width="76" height="76"/>
      <path d="M19 19l10 10M77 19l-10 10M77 77l-10 -10M19 77l10 -10" stroke-linecap="round"/>
      <path d="M48 33L63 59H33Z" stroke-linejoin="round"/>
      <path d="M48 41V47M48 53v.5" stroke-linecap="round"/>
    </g>`;
  }

  function tile(code, row, col) {
    const [left, top] = origin(row, col);
    const kind = deployment[code];
    const isWalkable = walkable.has(code);
    const fill = code === 'm' ? swamp : code === 'h' || code === 'p' ? highland
      : isWalkable || code === 'g' ? sand : closed;
    const detail = code === 'g' ? fence
      : code === 'h' || code === 'p' ? highlandEdge
      : code === 'a' ? originium
      : code === 'f' || code === 'O' ? hatching
      : code === 'R' || code === 'B' ? gate(code) : '';
    return `<g data-terrain="${code}" data-deploy="${kind || 'none'}" data-ground-passable="${isWalkable}" data-row="${row}" data-col="${col}" transform="translate(${left} ${top})"><rect x="1" y="1" width="94" height="94" fill="${fill}"/>${detail}</g>`;
  }

  function render(tiles, showCoordinates, ins = inset) {
    if (!Number.isFinite(ins)) ins = inset;
    const cols = tiles[0].length;
    const rowsCount = tiles.length;
    const w = cols * pitch + 2 * ins;
    const h = rowsCount * pitch + 2 * ins;
    const art = tiles.map((line, index) => Array.from(line, (code, offset) => tile(code, index + 1, offset + 1)).join('')).join('');
    const portals = tiles.flatMap((line, index) => Array.from(line, (code, offset) => {
      if (code !== 'O') return '';
      const [left, top] = origin(index + 1, offset + 1, ins);
      const isTop = index === 0;
      const horizontal = `<g transform="translate(${left + pitch / 2} ${isTop ? top + pitch + 3 : top - 3})${isTop ? ' rotate(180)' : ''}">${portal}</g>`;
      const sides = `<g transform="translate(${left - 3} ${top + pitch / 2}) rotate(270)">${portal}</g><g transform="translate(${left + pitch + 3} ${top + pitch / 2}) rotate(90)">${portal}</g>`;
      return `<g data-portal="${index + 1},${offset + 1}">${horizontal}${sides}</g>`;
    })).join('');
    const viewBox = showCoordinates ? `-26 -26 ${w + 26} ${h + 26}` : `0 0 ${w} ${h}`;
    const axes = showCoordinates ? `<g fill="currentColor" font-size="26" text-anchor="middle" dominant-baseline="middle">
      ${Array.from(tiles[0], (_, index) => `<text x="${origin(1, index + 1, ins)[0] + pitch / 2}" y="-10">${index + 1}</text>`).join('')}
      ${tiles.map((_, index) => `<text x="-10" y="${origin(index + 1, 1, ins)[1] + pitch / 2}">${index + 1}</text>`).join('')}
    </g>` : '';
    return `<svg class="map-redraw-art" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${w}" height="${h}" rx="8" fill="#3a332b"/>
      ${art}${portals}${axes}
    </svg>`;
  }

  function legend(isBoss, tiles) {
    const swatch = (fill, detail = '') => `<svg viewBox="0 0 96 96" aria-hidden="true"><rect width="96" height="96" fill="${fill}"/>${detail}</svg>`;
    const codes = tiles.join('');
    return `<p class="map-redraw-key">
      <span>${swatch(sand)}通路 · 可部署</span>
      <span>${swatch(sand, hatching)}通路 · 不可部署</span>
      ${codes.includes('m') ? `<span>${swatch(swamp)}沼泽 · 可部署</span>` : ''}
      ${codes.includes('g') ? `<span>${swatch(sand, fence)}栏杆 · 近战可部署</span>` : ''}
      ${codes.includes('h') || codes.includes('p') ? `<span>${swatch(highland, highlandEdge)}高台 · 远程可部署</span>` : ''}
      ${codes.includes('a') ? `<span>${swatch(sand, originium)}活性源石 · 可部署</span>` : ''}
      <span>${swatch(closed)}不可通行 · 不可部署</span>
      ${isBoss ? `<span>${swatch(sand, `${hatching}<g transform="translate(48 75)">${portal}</g><g transform="translate(19 48) rotate(270)">${portal}</g><g transform="translate(77 48) rotate(90)">${portal}</g>`)}Boss 传送出口</span>` : `<span>${swatch(sand, gate('R'))}敌方出兵点</span>`}
      <span>${swatch(sand, gate('B'))}我方防守目标</span>
    </p>`;
  }

  return { position, render, legend };
})();
