const fs = require('fs');
const path = require('path');
const { createHash } = require('crypto');

const folder = __dirname;
const htmlPath = path.join(folder, 'index.html');
const tempPath = path.join(folder, 'index.html.sync-tmp');
const professions = { MEDIC: '医疗', WARRIOR: '近卫', SNIPER: '狙击', CASTER: '术师', SPECIAL: '特种', TANK: '重装', SUPPORT: '辅助', PIONEER: '先锋' };
const names = values => (values || []).map(value => value && value.name).filter(Boolean);
const serialize = value => JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const dataFolder = path.join(folder, 'guide-data');
const chunkSize = 64;

function writePack(kind, payload) {
  const script = `receiveGuideData(${serialize(payload)});\n`;
  const hash = createHash('sha256').update(script).digest('hex').slice(0, 20);
  const file = `${kind}-${hash}.js`;
  const target = path.join(dataFolder, file);
  if (!fs.existsSync(target)) {
    fs.writeFileSync(target + '.tmp', script, { flag: 'wx' });
    fs.renameSync(target + '.tmp', target);
  } else if (fs.readFileSync(target, 'utf8') !== script) {
    throw new Error(`攻略包内容和文件指纹不一致：${file}`);
  }
  return file;
}

try {
  const raw = JSON.parse(fs.readFileSync(path.join(folder, 'all_guides.json'), 'utf8').replace(/^\uFEFF/, ''));
  if (!raw || !Array.isArray(raw.guides) || raw.guides.some(guide => !guide || guide.guideId == null)) throw new Error('all_guides.json 格式不正确：需要包含 guides 数组和每篇攻略的 guideId');
  const guides = raw.guides.map(guide => ({
    i: String(guide.guideId), t: guide.title || '', a: (guide.author && guide.author.nickname) || '',
    c: guide.collected || 0, l: guide.liked || 0, v: guide.viewed || 0, s: guide.applicableScope || '',
    b: names(guide.bonds),
    st: (guide.strategies || []).map(strategy => [strategy.name || '', strategy.initiatorName || '', strategy.hp || 0, strategy.effect || '']),
    fc: ((guide.formation && guide.formation.chars) || []).map(character => [character.name || '', character.mergeLevel || 0, professions[character.profession] || character.profession || '', character.skillName || '', character.moduleName || '']),
    ph: (guide.phases || []).map(phase => {
      const bonds = phase.bonds || {};
      return [phase.startRound, phase.endRound, (phase.chars || []).map(character => [character.name || '', character.mergeLevel || 0]), (phase.items || []).map(item => [item.name || '', item.shopLevel || 0, item.purchasePrice || 0, '']), {season: names(bonds.season), regular: names(bonds.regular)}, phase.operationIdea || ''];
    }),
    fbd: (() => { const bonds = (guide.formation && guide.formation.bonds) || {}; return {season: names(bonds.season), regular: names(bonds.regular)}; })(),
    it: (guide.recommendedItems || []).map(item => [item.name || '', item.shopLevel || 0, item.purchasePrice || 0, '']),
    oi: guide.operationIdea || '', d: (guide.publishAt || '').slice(0, 10), pd: (guide.latestEditAt || '').slice(0, 10), sea: (guide.season && guide.season.phaseName) || ''
  }));
  const html = fs.readFileSync(htmlPath, 'utf8');
  const start = '/* GUIDE_LIB:START */';
  const end = '/* GUIDE_LIB:END */';
  const startIndex = html.indexOf(start);
  const endIndex = html.indexOf(end);
  if (startIndex < 0 || endIndex <= startIndex || html.indexOf(start, startIndex + start.length) !== -1 || html.indexOf(end, endIndex + end.length) !== -1) throw new Error('网页中攻略数据标记缺失或重复，未修改网页');
  if (guides.some(guide => !/^\d{1,40}$/.test(guide.i)) || new Set(guides.map(guide => guide.i)).size !== guides.length) {
    throw new Error('攻略 ID 不正确或重复');
  }
  fs.mkdirSync(dataFolder, { recursive: true });
  const details = [];
  for (let offset = 0; offset < guides.length; offset += chunkSize) {
    details.push(writePack('detail', guides.slice(offset, offset + chunkSize)));
  }
  const indexRecords = guides.map(({ i, t, a, c, l, v, s, b, st, fc, ph, d, pd, sea }) => ({
    i, t, a, c, l, v, s, b, d, pd, sea,
    st: st.map(([label, agent, , effect]) => [label, agent, null, (effect.match(/【[^【】]+】/g) || []).join('')]),
    fc: fc.map(([name]) => [name]),
    ph: ph.map(phase => [null, null, phase[2].map(([name]) => [name])])
  }));
  const source = { index: writePack('index', { meta: raw.meta || {}, guides: indexRecords }), details, chunkSize, covenants: [...new Set(guides.flatMap(guide => guide.b))] };
  const block = `${start}\nconst GUIDE_SOURCE = ${serialize(source)};\n`;
  fs.writeFileSync(tempPath, html.slice(0, startIndex) + block + html.slice(endIndex), {encoding: 'utf8', flag: 'wx'});
  fs.renameSync(tempPath, htmlPath);
  console.log(`同步成功：${guides.length} 篇攻略已生成索引与 ${details.length} 份详情包，入口已更新。`);
  console.log('如果网页已经打开，请刷新页面。');
} catch (error) {
  if (fs.existsSync(tempPath)) console.error('如存在未完成的 index.html.sync-tmp，请检查后删除再重试。');
  console.error('同步失败：' + error.message);
  process.exitCode = 1;
}
