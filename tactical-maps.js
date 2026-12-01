/* Reference points use the 488 × 275 preview coordinate space. Each row stores left X, right X, Y. */
const TacticalMaps = (() => {
  const desert = [[123, 386, 78], [124, 393, 105], [127, 401, 133], [121, 404, 167]];
  const palace = [[115, 362, 81], [110, 369, 108], [102, 379, 138], [95, 385, 169]];
  const maps = [
    { id: 'formula', file: '基本公式', cols: 9, points: [] }
,    { id: 'desert-swamp', file: '荒漠-沼泽', cols: 9, points: desert }
,    { id: 'desert-open', file: '荒漠-开阔', cols: 9, points: desert }
,    { id: 'desert-originium', file: '荒漠-活性源石', cols: 9, points: desert }
,    { id: 'desert-platform', file: '荒漠-射击台', cols: 9, points: desert }
,    { id: 'desert-tutorial', file: '荒漠-新手固定图', cols: 9, points: desert }
,    { id: 'city-vents', file: '都市-源石气流', cols: 9, points: [[123, 389, 87], [119, 395, 112], [115, 400, 139], [110, 410, 168]] }
,    { id: 'snow-open', file: '雪原-开阔', cols: 9, points: [[123, 378, 108], [118, 382, 135], [108, 390, 163], [98, 398, 194]] }
,    { id: 'snow-stealth', file: '雪原-隐匿模块', cols: 9, points: [[145, 415, 139], [138, 420, 166], [130, 426, 195], [118, 433, 228]] }
,    { id: 'palace-cannon', file: '金殿-盐坨子炮', cols: 9, points: palace }
,    { id: 'palace-module', file: '金殿-优化模块', cols: 9, points: palace }
,  ];
  // Annotations for the existing 4 × 9 guide grid, checked against PRTS and field data.
  // Gate pins follow the reference image. The first pin is blue and the rest are red.
  const terrain = {
    'desert-swamp': { field: '06-1'
,      normal: ["###HhmrfR", "###hgmgd#", "##hggmgd#", "BrrrrrrrR"], boss: ["###HhmrfO", "###hgmgff", "##hggmgff", "BrrrrrrrO"]
,      gates: [[111,153], [392,65], [456,68], [416,154], [479,152]]
,    }
,    'desert-open': { field: '02-1'
,      normal: ["#rrrrrrfR", "#rggrrrf#", "#rggr##f#", "Brrrr##rR"], boss: ["#rrrrrrfO", "#rggrrrff", "#rggr##ff", "Brrrr##rO"]
,      gates: [[111,153], [392,65], [456,68], [416,154], [479,152]]
,    }
,    'desert-originium': { field: '04-1'
,      normal: ["#ddHH#dfR", "#grrarrf#", "#grrarrf#", "Brr###rrR"], boss: ["#ddHH#dfO", "#grrarrff", "#grrarrff", "Brr###rrO"]
,      gates: [[111,153], [392,65], [456,68], [416,154], [479,152]]
,    }
,    'desert-platform': { field: '03-1'
,      normal: ["###grrrfR", "###drppd#", "#pprrggd#", "BrrrrrrrR"], boss: ["###grrrfO", "###drppff", "#pprrggff", "BrrrrrrrO"]
,      gates: [[111,153], [392,65], [456,68], [416,154], [479,152]]
,    }
,    'desert-tutorial': { field: '01-1'
,      normal: ["#grrrrrfR", "#grdggrf#", "#grddgrf#", "Brr###rrR"], boss: ["#grrrrrfO", "#grdggrff", "#grddgrff", "Brr###rrO"]
,      gates: [[111,153], [392,65], [456,68], [416,154], [479,152]]
,    }
,    'city-vents': { field: '05-1'
,      normal: ["HHhrrr#fR", "HHhrgr#f#", "HHhr#r#f#", "Brrr#rrrR"], boss: ["HHhrrrgfO", "HHhrgrgff", "HHhr#rgff", "Brrr#rrrO"]
,      gates: [[111,153], [390,67], [457,67], [413,152], [479,152]]
,    }
,    'snow-open': { field: '11-1'
,      normal: ["#gggrrrfR", "#rrrrggH#", "#rhHrrrf#", "BrrrrgHfR"], boss: ["#gggrrrfO", "#rrrrggff", "#rhHrrrff", "BrrrrgHfO"]
,      gates: [[97,179], [368,104], [432,106], [389,181], [459,183]]
,    }
,    'snow-stealth': { field: '09-2'
,      normal: ["#rrrrrrfR", "#rgrii#d#", "#rHrhi#d#", "BrrrHirrR"], boss: ["#rrrrrrfO", "#rgrii#ff", "#rHrhi#ff", "BrrrHirrO"]
,      gates: [[94,222], [377,122], [394,222]]
,    }
,    'palace-cannon': { field: '10-1'
,      normal: ["#hrrrrrfR", "#hrgrrr##", "#hrgrgrf#", "Brrrrg#rR"], boss: ["#hrrrrrfO", "#hrgrrrff", "#hrgrgrff", "Brrrrg#rO"]
,      gates: [[91,153], [373,66], [438,67], [395,153], [468,153]]
,    }
,    'formula': { normal: ['rrrrrrrrr', 'rrrrrrrrr', 'rrrrrrrrr', 'rrrrrrrrr'], boss: ['rrrrrrrrr', 'rrrrrrrrr', 'rrrrrrrrr', 'rrrrrrrrr'] }
,    'palace-module': { field: '12-1'
,      normal: ["#ggrru#fR", "#rrrHurf#", "#rrrHg###", "BrgrrurrR"], boss: ["#ggrru#fO", "#rrrHurff", "#rrrHg#ff", "BrgrrurrO"]
,      gates: [[91,153], [373,66], [438,67], [395,153], [468,153]]
,    }
,  };
  const stages = { early: '道中前期', late: '道中后期', large: '大型 BOSS', small: '小型 BOSS' };
  const facing = { up: '上', right: '右', down: '下', left: '左' };
  const primaryVideo = 'https://www.bilibili.com/video/BV1F9s36AEUe/';
  const pithVideo = 'https://www.bilibili.com/video/BV1EusT62EpD/';
  const SUMMON_TITLE = '浊心斯卡蒂的召唤物';
  const mobileSwitchNames = {
    formula: '公式', 'desert-swamp': '沼泽', 'desert-open': '荒漠', 'desert-originium': '源石',
    'desert-platform': '长廊', 'city-vents': '气流', 'snow-open': '雪原',
    'snow-stealth': '隐匿', 'palace-cannon': '盐炮', 'palace-module': '加速',
    'desert-tutorial': '新手',
  };
  const mapNames = {
    'desert-swamp': '荒漠沼泽', 'desert-open': '荒漠开阔', 'desert-originium': '原石地板'
,    'desert-platform': '荒漠长廊', 'city-vents': '都市气流'
,    'snow-open': '雪原开阔', 'snow-stealth': '雪原隐匿', 'palace-cannon': '盐坨子炮', 'palace-module': '加速地板'
,  };
  const SUMMON_EMBLEM = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#f4f2ec"/><path d="M26 8c-5-2-11 0-13 5-2 4-1 9 3 11l2-3c-3-1-4-4-3-7 1-3 5-5 8-3 3 1 4 4 3 7l3 2c2-5 1-9-3-12z" fill="#39434d"/><path d="M14 28c3 2 8 2 11-1l-2-3c-2 2-6 3-8 1z" fill="#39434d"/></svg>';
  const pithPositions = {
    17: [[2,4,'华法琳','down'],[3,3,'Pith'],[3,4,'水月','up'],[3,5,'乌尔比安','left'],[4,2,'幽灵鲨','right'],[4,3,'归溟幽灵鲨','right'],[4,4,'斯卡蒂','right'],[4,5,'歌蕾蒂娅','up']]
,    24: [[3,2,'浊心斯卡蒂','down'],[3,3,'Pith','down'],[3,4,'华法琳','right'],[3,5,'水月','left'],[4,2,'深巡'],[4,3,'安哲拉'],[4,4,'归溟幽灵鲨','right'],[4,5,'斯卡蒂','up'],[4,6,'乌尔比安']]
,                73: [[3,3,'Pith','right'],[3,4,'歌蕾蒂娅','down'],[3,6,'水月','right'],[3,7,'华法琳','left'],[4,3,'幽灵鲨','right'],[4,4,'归溟幽灵鲨','right'],[4,5,'斯卡蒂','right'],[4,6,'乌尔比安','up']]
,    76: [[3,3,'Pith','right'],[3,4,'浊心斯卡蒂','down'],[3,6,'水月','right'],[3,7,'华法琳','left'],[4,3,'克莱门莎','right'],[4,4,'归溟幽灵鲨','right'],[4,5,'乌尔比安','right'],[4,6,'斯卡蒂','up']]
,                103: [[2,3,'华法琳','right'],[2,4,'水月','left'],[2,5,'安哲拉','down'],[3,2,'Pith','right'],[3,3,'归溟幽灵鲨'],[3,4,'斯卡蒂','right'],[3,5,'乌尔比安','up'],[4,3,'幽灵鲨']]
,    114: [[2,3,'浊心斯卡蒂','down'],[2,4,'华法琳','right'],[2,5,'水月','left'],[3,2,'Pith','right'],[3,3,'克莱门莎'],[3,4,'归溟幽灵鲨','right'],[3,5,'乌尔比安','up'],[4,3,'幽灵鲨']]
,                144: [[1,4,'归溟幽灵鲨','down'],[2,3,'Pith','right'],[2,4,'幽灵鲨','down'],[3,3,'华法琳','right'],[3,4,'水月','down'],[4,2,'安哲拉','up'],[4,3,'斯卡蒂','left'],[4,4,'乌尔比安','left']]
,    153: [[1,4,'歌蕾蒂娅','right'],[1,5,'乌尔比安','right'],[1,6,'水月','down'],[2,3,'Pith','right'],[2,4,'幽灵鲨'],[2,6,'华法琳','up'],[3,3,'浊心斯卡蒂','right'],[3,4,'归溟幽灵鲨','down'],[4,4,'克莱门莎']]
,    165: [[3,3,'Pith','right'],[3,4,'歌蕾蒂娅','down'],[3,7,'华法琳','down'],[4,3,'幽灵鲨','right'],[4,4,'归溟幽灵鲨','right'],[4,5,'乌尔比安','right'],[4,6,'斯卡蒂','right'],[4,7,'水月','up']]
,    171: [[3,3,'浊心斯卡蒂','right'],[3,4,'歌蕾蒂娅','down'],[3,5,'华法琳','right'],[3,6,'水月','left'],[4,3,'克莱门莎','right'],[4,4,'归溟幽灵鲨','right'],[4,5,'幽灵鲨','right'],[4,6,'乌尔比安','up']]
,                184: [[1,4,'斯卡蒂','down'],[1,5,'华法琳','right'],[1,6,'水月','left'],[2,3,'Pith','right'],[2,4,'归溟幽灵鲨'],[2,5,'乌尔比安','right'],[2,6,'安哲拉','up'],[3,4,'幽灵鲨']]
,    190: [[2,3,'Pith','right'],[2,4,'归溟幽灵鲨','right'],[2,5,'乌尔比安','right'],[3,5,'水月','up'],[3,6,'华法琳','left'],[4,2,'幽灵鲨','right'],[4,3,'浊心斯卡蒂','right'],[4,4,'克莱门莎','up']]
,            210: [[1,2,'华法琳','down'],[2,2,'水月','up'],[2,3,'安哲拉','left'],[2,4,'乌尔比安','left'],[3,2,'幽灵鲨','right'],[3,3,'归溟幽灵鲨','right'],[3,4,'斯卡蒂','up'],[4,3,'Pith','up']]
,    215: [[1,3,'华法琳','down'],[2,3,'水月','up'],[2,4,'斯卡蒂','left'],[3,2,'克莱门莎','right'],[3,3,'归溟幽灵鲨','right'],[3,4,'乌尔比安','up'],[4,2,'幽灵鲨','up'],[4,3,'浊心斯卡蒂']]
,                    238: [[3,2,'Pith','right'],[3,3,'歌蕾蒂娅','down'],[3,4,'华法琳','right'],[3,5,'水月','left'],[4,2,'幽灵鲨','right'],[4,3,'归溟幽灵鲨','right'],[4,4,'斯卡蒂','right'],[4,5,'乌尔比安','up']]
,    244: [[3,2,'Pith','right'],[3,3,'浊心斯卡蒂','down'],[3,4,'华法琳','right'],[3,5,'水月','left'],[4,2,'克莱门莎','right'],[4,3,'归溟幽灵鲨','right'],[4,4,'幽灵鲨','right'],[4,5,'乌尔比安','up']]
,                264: [[3,3,'Pith','down'],[3,5,'华法琳','right'],[3,6,'水月','left'],[4,2,'幽灵鲨','right'],[4,3,'归溟幽灵鲨','right'],[4,4,'斯卡蒂','right'],[4,5,'乌尔比安','right'],[4,6,'安哲拉','up']]
,    273: [[3,2,'浊心斯卡蒂','down'],[3,3,'Pith','down'],[3,6,'华法琳','down'],[4,2,'幽灵鲨','right'],[4,3,'克莱门莎','right'],[4,4,'归溟幽灵鲨','right'],[4,5,'乌尔比安','right'],[4,6,'水月','up']]
,                      };
  const plans = [
    { id: 'opus-11', mapId: 'palace-cannon', stage: 'early', title: '盐炮 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/5e9f3fe05b0d1007ed3cd7605432280f3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 56
,      placements: [
        { row: 3, col: 2, operator: '华法琳', facing: 'right' }
,        { row: 3, col: 3, operator: '水月', facing: 'down' }
,        { row: 3, col: 4, operator: '夜莺', facing: 'left' }
,        { row: 3, col: 5, operator: '斯卡蒂', facing: 'up' }
,        { row: 4, col: 2, operator: '深巡', facing: 'right' }
,        { row: 4, col: 3, operator: '幽灵鲨', facing: 'right' }
,        { row: 4, col: 4, operator: '归溟幽灵鲨', facing: 'right' }
,        { row: 4, col: 5, operator: '安哲拉', facing: 'up' }
,      ]
,    }
,    { id: 'opus-12', mapId: 'palace-cannon', stage: 'late', title: '盐炮 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/45709a12b9c5c886f9a74cca668783303632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 58
,      placements: [
        { row: 3, col: 2, operator: '华法琳', facing: 'right' }
,        { row: 3, col: 3, operator: '水月', facing: 'right' }
,        { row: 3, col: 4, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 3, col: 5, operator: '斯卡蒂', facing: 'up' }
,        { row: 4, col: 2, operator: '克莱门莎', facing: 'right' }
,        { row: 4, col: 3, operator: '浊心斯卡蒂', facing: 'up' }
,        { row: 4, col: 4, operator: '乌尔比安', facing: 'right' }
,        { row: 4, col: 5, operator: '归溟幽灵鲨', facing: 'up' }
,      ]
,    }
,                { id: 'opus-18', mapId: 'palace-module', stage: 'early', title: '加速 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/d60160affc72bc8aed91826b77e2ff553632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 64
,      placements: [
        { row: 1, col: 2, operator: '华法琳', facing: 'down' }
,        { row: 2, col: 2, operator: '水月', facing: 'right' }
,        { row: 2, col: 3, operator: '深巡', facing: 'down' }
,        { row: 3, col: 2, operator: '归溟幽灵鲨', facing: 'up' }
,        { row: 3, col: 3, operator: '斯卡蒂', facing: 'right' }
,        { row: 3, col: 4, operator: '安哲拉', facing: 'up' }
,        { row: 4, col: 2, operator: '幽灵鲨', facing: 'up' }
,        { row: 4, col: 3, operator: '夜莺', facing: 'up' }
,      ]
,    }
,    { id: 'opus-19', mapId: 'palace-module', stage: 'late', title: '加速 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/711612e35456842d385024600e1991923632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 66
,      placements: [
        { row: 1, col: 3, operator: '华法琳', facing: 'down' }
,        { row: 2, col: 2, operator: '浊心斯卡蒂', facing: 'down' }
,        { row: 2, col: 3, operator: '水月', facing: 'right' }
,        { row: 2, col: 4, operator: '乌尔比安', facing: 'down' }
,        { row: 3, col: 2, operator: '克莱门莎', facing: 'right' }
,        { row: 3, col: 3, operator: '归溟幽灵鲨', facing: 'up' }
,        { row: 3, col: 4, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 4, col: 4, operator: '斯卡蒂', facing: 'right' }
,      ]
,    }
,                { id: 'opus-25', mapId: 'snow-open', stage: 'early', title: '雪原 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/1b172d7e7b036e6c67d6b11c329bfd083632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 16
,      placements: [
        { row: 2, col: 4, operator: '华法琳', facing: 'right' }
,        { row: 2, col: 5, operator: '水月', facing: 'down' }
,        { row: 2, col: 6, operator: '夜莺', facing: 'down' }
,        { row: 2, col: 7, operator: '安哲拉', facing: 'up' }
,        { row: 3, col: 5, operator: '归溟幽灵鲨', facing: 'right' }
,        { row: 3, col: 6, operator: '深巡', facing: 'right' }
,        { row: 3, col: 7, operator: '斯卡蒂', facing: 'up' }
,        { row: 4, col: 5, operator: '幽灵鲨', facing: 'up' }
,      ]
,    }
,    { id: 'opus-26', mapId: 'snow-open', stage: 'late', title: '雪原 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/22df92b3dfa3be595527670756eca6033632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 3, col: 2, operator: '水月', facing: 'down' }
,        { row: 3, col: 3, operator: '华法琳', facing: 'left' }
,        { row: 3, col: 5, operator: '歌蕾蒂娅', facing: 'right' }
,        { row: 3, col: 6, operator: '斯卡蒂', facing: 'right' }
,        { row: 4, col: 2, operator: '克莱门莎', facing: 'right' }
,        { row: 4, col: 3, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 4, col: 4, operator: '乌尔比安', facing: 'right' }
,        { row: 4, col: 5, operator: '归溟幽灵鲨', facing: 'up' }
,      ]
,    }
,                { id: 'opus-32', mapId: 'snow-stealth', stage: 'early', title: '隐匿 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/f11b5444c5e7ee7c0c7790f963445fc93632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 25
,      placements: [
        { row: 1, col: 3, operator: '华法琳', facing: 'right' }
,        { row: 1, col: 4, operator: '水月', facing: 'down' }
,        { row: 1, col: 5, operator: '深巡', facing: 'right' }
,        { row: 1, col: 6, operator: '安哲拉', facing: 'down' }
,        { row: 2, col: 3, operator: '夜莺', facing: 'right' }
,        { row: 2, col: 4, operator: '归溟幽灵鲨', facing: 'right' }
,        { row: 2, col: 5, operator: '斯卡蒂', facing: 'up' }
,        { row: 3, col: 4, operator: '幽灵鲨', facing: 'up' }
,      ]
,    }
,    { id: 'opus-33', mapId: 'snow-stealth', stage: 'late', title: '隐匿 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/8dba95cfda1935789cf1f810306b22543632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 26
,      placements: [
        { row: 1, col: 3, operator: '华法琳', facing: 'right' }
,        { row: 1, col: 4, operator: '水月', facing: 'right' }
,        { row: 1, col: 5, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 1, col: 6, operator: '斯卡蒂', facing: 'right' }
,        { row: 2, col: 3, operator: '克莱门莎', facing: 'right' }
,        { row: 2, col: 4, operator: '浊心斯卡蒂', facing: 'up' }
,        { row: 2, col: 5, operator: '乌尔比安', facing: 'right' }
,        { row: 2, col: 6, operator: '归溟幽灵鲨', facing: 'up' }
,      ]
,    }
,            { id: 'opus-40', mapId: 'desert-originium', stage: 'early', title: '原石地板 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/0b3b42d59400545eedc952f55b1ed9743632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 32
,      placements: [
        { row: 2, col: 2, operator: '华法琳', facing: 'right' }
,        { row: 2, col: 3, operator: '水月', facing: 'right' }
,        { row: 2, col: 4, operator: '深巡', facing: 'down' }
,        { row: 3, col: 2, operator: '夜莺', facing: 'right' }
,        { row: 3, col: 3, operator: '归溟幽灵鲨', facing: 'up' }
,        { row: 3, col: 4, operator: '斯卡蒂', facing: 'right' }
,        { row: 3, col: 5, operator: '安哲拉', facing: 'right' }
,        { row: 4, col: 3, operator: '幽灵鲨', facing: 'up' }
,      ]
,    }
,    { id: 'opus-41', mapId: 'desert-originium', stage: 'late', title: '原石地板 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/9c548b3651edb878fb875e6ec59266873632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 2, col: 4, operator: '华法琳', facing: 'right' }
,        { row: 2, col: 5, operator: '水月', facing: 'right' }
,        { row: 2, col: 6, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 2, col: 7, operator: '斯卡蒂', facing: 'right' }
,        { row: 3, col: 4, operator: '克莱门莎', facing: 'right' }
,        { row: 3, col: 5, operator: '浊心斯卡蒂', facing: 'up' }
,        { row: 3, col: 6, operator: '乌尔比安', facing: 'right' }
,        { row: 3, col: 7, operator: '归溟幽灵鲨', facing: 'up' }
,      ]
,    }
,                { id: 'opus-47', mapId: 'desert-swamp', stage: 'early', title: '荒漠沼泽 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/eb80a893d8e1eb7253ed8aea6a82af933632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 40
,      placements: [
        { row: 3, col: 3, operator: '夜莺', facing: 'right' }
,        { row: 3, col: 4, operator: '华法琳', facing: 'down' }
,        { row: 4, col: 2, operator: '深巡', facing: 'right' }
,        { row: 4, col: 3, operator: '幽灵鲨', facing: 'right' }
,        { row: 4, col: 4, operator: '水月', facing: 'right' }
,        { row: 4, col: 5, operator: '归溟幽灵鲨', facing: 'right' }
,        { row: 4, col: 6, operator: '斯卡蒂', facing: 'right' }
,        { row: 4, col: 7, operator: '安哲拉', facing: 'up' }
,      ]
,    }
,    { id: 'opus-48', mapId: 'desert-swamp', stage: 'late', title: '荒漠沼泽 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/e3c1752a5d3f299f81db39fa200f285e3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 41
,      placements: [
        { row: 3, col: 3, operator: '浊心斯卡蒂', facing: 'down' }
,        { row: 3, col: 4, operator: '华法琳', facing: 'down' }
,        { row: 3, col: 5, operator: '斯卡蒂', facing: 'right' }
,        { row: 3, col: 6, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 4, col: 2, operator: '克莱门莎', facing: 'right' }
,        { row: 4, col: 3, operator: '归溟幽灵鲨', facing: 'right' }
,        { row: 4, col: 4, operator: '水月', facing: 'right' }
,        { row: 4, col: 5, operator: '乌尔比安', facing: 'up' }
,      ]
,    }
,                    { id: 'opus-54', mapId: 'desert-platform', stage: 'early', title: '长廊 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/cb69d8300a0171c1fb718624ee42739e3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 48
,      placements: [
        { row: 3, col: 2, operator: '夜莺', facing: 'right' }
,        { row: 3, col: 3, operator: '华法琳', facing: 'right' }
,        { row: 3, col: 4, operator: '水月', facing: 'right' }
,        { row: 3, col: 5, operator: '安哲拉', facing: 'down' }
,        { row: 4, col: 2, operator: '深巡', facing: 'right' }
,        { row: 4, col: 3, operator: '幽灵鲨', facing: 'right' }
,        { row: 4, col: 4, operator: '归溟幽灵鲨', facing: 'up' }
,        { row: 4, col: 5, operator: '斯卡蒂', facing: 'right' }
,      ]
,    }
,    { id: 'opus-55', mapId: 'desert-platform', stage: 'late', title: '长廊 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/eef50f50a303913960c7b9014a8005733632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 50
,      placements: [
        { row: 3, col: 2, operator: '浊心斯卡蒂', facing: 'down' }
,        { row: 3, col: 3, operator: '华法琳', facing: 'right' }
,        { row: 3, col: 4, operator: '水月', facing: 'right' }
,        { row: 3, col: 5, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 4, col: 2, operator: '克莱门莎', facing: 'right' }
,        { row: 4, col: 3, operator: '乌尔比安', facing: 'right' }
,        { row: 4, col: 4, operator: '归溟幽灵鲨', facing: 'up' }
,        { row: 4, col: 5, operator: '斯卡蒂', facing: 'right' }
,      ]
,    }
,                { id: 'opus-61', mapId: 'desert-open', stage: 'early', title: '荒漠开阔 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/91e1c2d79782f9c00ebb7b948b59cf4b3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 2
,      placements: [
        { row: 1, col: 4, operator: '华法琳', facing: 'right' }
,        { row: 1, col: 5, operator: '水月', facing: 'right' }
,        { row: 1, col: 6, operator: '深巡', facing: 'down' }
,        { row: 1, col: 7, operator: '安哲拉', facing: 'right' }
,        { row: 2, col: 4, operator: '夜莺', facing: 'right' }
,        { row: 2, col: 5, operator: '幽灵鲨', facing: 'up' }
,        { row: 2, col: 6, operator: '归溟幽灵鲨', facing: 'right' }
,        { row: 2, col: 7, operator: '斯卡蒂', facing: 'up' }
,      ]
,    }
,    { id: 'opus-62', mapId: 'desert-open', stage: 'late', title: '荒漠开阔 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/984c711abc60a1c60827354617b123ea3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 3
,      placements: [
        { row: 1, col: 4, operator: '华法琳', facing: 'right' }
,        { row: 1, col: 5, operator: '水月', facing: 'right' }
,        { row: 1, col: 6, operator: '归溟幽灵鲨', facing: 'right' }
,        { row: 1, col: 7, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 2, col: 4, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 2, col: 5, operator: '克莱门莎', facing: 'right' }
,        { row: 2, col: 6, operator: '乌尔比安', facing: 'up' }
,        { row: 2, col: 7, operator: '斯卡蒂', facing: 'right' }
,      ]
,    }
,                    {
      "id": "formula-base",
      "mapId": "formula",
      "stage": "large",
      "formulaBoard": true,
      "bosses": [
        "假想敌：械",
        "萨米的意志",
        "阿利斯泰尔，帝国余晖"
      ],
      "placements": [
        {
          "row": 2,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "④",
          "operator": "斯卡蒂",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 7,
          "slot": "⑤",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "slot": "⑥",
          "operator": "安哲拉",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 3,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "大体型 Boss 基础公式 · 械／萨米／帝国余晖",
      "reference": "boss-basic-standard.webp",
      "referenceLabel": "通用公式原图 · 反物质象姆",
      "notes": [
        "②浊心斯卡蒂（红蒂）可视情况换魔王；两者都没有时用阿戈尔干员。管／昆图斯分支需要红蒂，不能换魔王。",
        "原图的红色区域表示 Boss 体型范围，对应④⑤所在列。",
        "③至⑥原则上可替换为其他阿戈尔干员，③尽量保留幽灵鲨；具体 Boss 的血量与技力条件优先。",
        "没开灵巧时，⑧可换为阿戈尔干员，多吃一条鱼。",
        "有狙击镜时，克莱门莎无需用普攻打到 Boss，站在远处吃狙击镜增伤即可。",
        "歌蕾蒂娅策略换人时：⑦替换不影响克莱门莎吃灵巧；③尽量用幽灵鲨；④⑤⑥按条件替换。",
        "部分地图需要改变站位；加速与隐匿请看各自的大体型 Boss 摆法。",
        "没找到克莱门莎时，可用幽灵鲨替代：幽灵鲨朝左，后排按情况补充，主要承担吸引火力。后续地图不再单列这类摆法。"
      ]
    },
    {
      "id": "generic-pipe",
      "mapId": "formula",
      "stage": "large",
      "formulaBoard": true,
      "bosses": [
        "假想敌：管",
        "盐风主教昆图斯"
      ],
      "placements": [
        {
          "row": 2,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "④",
          "operator": "斯卡蒂",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 7,
          "slot": "⑤",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "slot": "⑥",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 3,
          "col": 5,
          "slot": "⑦",
          "label": "聚合",
          "role": "任意聚合干员"
        },
        {
          "row": 3,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "管／昆图斯对策",
      "reference": "boss-basic-pipe.webp",
      "referenceLabel": "通用公式原图 · 反物质象姆",
      "notes": [
        "对管与昆图斯使用聚合分支，主要用来防元素损伤。",
        "红蒂不能换魔王。",
        "灵巧达到40层时，⑦聚合干员与⑧灵巧干员可以互换位置。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "generic-armor",
      "mapId": "formula",
      "stage": "large",
      "formulaBoard": true,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 2,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "④",
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 7,
          "slot": "⑤",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "slot": "⑥",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 3,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "胄对策",
      "reference": "boss-basic-armor.webp",
      "referenceLabel": "通用公式原图 · 反物质象姆",
      "notes": [
        "胄的3×3眩晕导弹优先锁定攻击最高的单位。乌尔比安开技能后攻击超过克莱门莎，开局应尽快开出技能。",
        "④优先乌尔比安，⑤优先归溟幽灵鲨；归溟幽灵鲨位于乌尔比安周围八格，开局吞噬后为其补充技力，避免导弹锁到克莱门莎。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "generic-armor-2",
      "mapId": "formula",
      "stage": "large",
      "formulaBoard": true,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 2,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "④",
          "operator": "水月",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 7,
          "slot": "⑤",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "slot": "⑥",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 5,
          "slot": "⑦",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 3,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "胄（回技力变体）对策",
      "reference": "boss-basic-armor-alt.webp",
      "referenceLabel": "通用公式原图 · 反物质象姆",
      "notes": [
        "这个摆法让克莱门莎也能吃到归溟幽灵鲨的回技力效果；使用前要确保乌尔比安不会被吞噬伤害吃死。",
        "⑥乌尔比安仍需尽快开技能；⑦归溟幽灵鲨在其周围八格内补充技力。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "generic-cocoon",
      "mapId": "formula",
      "stage": "large",
      "formulaBoard": true,
      "bosses": [
        "假想敌：茧"
      ],
      "placements": [
        {
          "row": 2,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "③",
          "operator": "深巡",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "④",
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 7,
          "slot": "⑤",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "slot": "⑥",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 3,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "茧对策",
      "reference": "boss-basic-cocoon.webp",
      "referenceLabel": "通用公式原图 · 反物质象姆",
      "notes": [
        "③④⑥的最大生命值必须严格高于克莱门莎；⑤归溟幽灵鲨可换为其他阿戈尔干员。",
        "茧分别控制双方各自当前生命值最高的三名干员。红蒂维持血量，因此摆放前要核对实际生命值。",
        "对照精锐克莱门莎的血量，可选精锐深巡，以及精锐或非精锐的斯卡蒂、乌尔比安。",
        "这里使用通用公式的③④⑥编号；隐匿图有独立的①②③④编号与条件。"
      ]
    },
    {
      "id": "large-palace-module-standard",
      "mapId": "palace-module",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：械",
        "萨米的意志",
        "阿利斯泰尔，帝国余晖"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "幽灵鲨",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "斯卡蒂",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 6,
          "operator": "安哲拉",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 5,
          "label": "灵巧"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "加速 · 械／萨米／帝国余晖基础摆法",
      "reference": "boss-palace-module-standard.webp",
      "referenceLabel": "地图实景原图 · 反物质象姆",
      "notes": [
        "加速无法直接套用通用公式；这一摆法针对械、萨米的意志与帝国余晖。",
        "原图红圈标出 Boss 的判定格；这套站位可让克莱门莎触发狙击镜增伤。"
      ]
    },
    {
      "id": "large-palace-module-pipe",
      "mapId": "palace-module",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：管",
        "盐风主教昆图斯"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "幽灵鲨",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "安哲拉",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "down"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 7,
          "label": "灵巧"
        },
        {
          "row": 4,
          "col": 6,
          "label": "聚合"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "videoTime": 255,
      "videoSource": "https://www.bilibili.com/video/BV1haWq6JEPZ/",
      "title": "加速 · 管／昆图斯对策",
      "reference": "boss-palace-module-pipe.webp",
      "referenceLabel": "地图实景原图 · 反物质象姆",
      "notes": [
        "加速的管／昆图斯专用摆法，使用聚合防元素损伤。",
        "红蒂不能换魔王。"
      ]
    },
    {
      "id": "large-palace-module-armor",
      "mapId": "palace-module",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "幽灵鲨",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 6,
          "operator": "安哲拉",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 5,
          "label": "灵巧"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "加速 · 胄对策",
      "reference": "boss-palace-module-armor.webp",
      "referenceLabel": "地图实景原图 · 反物质象姆",
      "notes": [
        "乌尔比安的位置可略作调整，但其周围九宫格内不能有克莱门莎，并且要有归溟幽灵鲨。",
        "开局尽快让乌尔比安开技能，归溟幽灵鲨为其补充技力。"
      ]
    },
    {
      "id": "large-palace-module-cocoon",
      "mapId": "palace-module",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：茧"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "水月",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "斯卡蒂",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 5,
          "operator": "安哲拉",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "label": "灵巧"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "videoTime": 265,
      "videoSource": "https://www.bilibili.com/video/BV1haWq6JEPZ/",
      "title": "加速 · 茧对策",
      "reference": "boss-palace-module-cocoon.webp",
      "referenceLabel": "地图实景原图 · 反物质象姆",
      "notes": [
        "这套摆法无法同时满足“克莱门莎吃到灵巧”和“红蒂范围内有三名生命值高于克莱门莎的干员”，因此接受控制。"
      ]
    },
    {
      "id": "large-snow-stealth-standard",
      "mapId": "snow-stealth",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：械",
        "萨米的意志",
        "阿利斯泰尔，帝国余晖"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "幽灵鲨",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 3,
          "operator": "水月",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "安哲拉",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "斯卡蒂",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "隐匿 · 械／萨米／帝国余晖基础摆法",
      "reference": "boss-snow-stealth-standard.webp",
      "referenceLabel": "地图实景原图 · 反物质象姆",
      "notes": [
        "隐匿可以套用公式，但实际落点略有变化；这套针对械、萨米的意志与帝国余晖。",
        "水月与幽灵鲨可交换位置；图中位置便于帕拉斯叠层。"
      ]
    },
    {
      "id": "large-snow-stealth-pipe",
      "mapId": "snow-stealth",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：管",
        "盐风主教昆图斯"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "幽灵鲨",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "安哲拉",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 3,
          "label": "聚合"
        },
        {
          "row": 3,
          "col": 4,
          "label": "灵巧"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "videoTime": 235,
      "videoSource": "https://www.bilibili.com/video/BV1haWq6JEPZ/",
      "title": "隐匿 · 管／昆图斯对策",
      "reference": "boss-snow-stealth-pipe.webp",
      "referenceLabel": "地图实景原图 · 反物质象姆",
      "notes": [
        "隐匿的管／昆图斯摆法，使用聚合防元素损伤；红蒂不能换魔王。",
        "水月与幽灵鲨可交换位置；图中位置便于帕拉斯叠层。"
      ]
    },
    {
      "id": "large-snow-stealth-armor",
      "mapId": "snow-stealth",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "斯卡蒂",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 3,
          "operator": "水月",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "安哲拉",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "隐匿 · 胄对策",
      "reference": "boss-snow-stealth-armor.webp",
      "referenceLabel": "地图实景原图 · 反物质象姆",
      "notes": [
        "乌尔比安位置可略作调整；图中摆法能让乌尔比安与克莱门莎同时吃到归溟幽灵鲨的回技力效果。",
        "开局尽快让乌尔比安开出技能，以接住胄锁定最高攻击单位的眩晕导弹。"
      ]
    },
    {
      "id": "large-snow-stealth-cocoon",
      "mapId": "snow-stealth",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：茧"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "斯卡蒂",
          "facing": "down",
          "slot": "①",
          "slotMeaning": "本实景图血量检查编号"
        },
        {
          "row": 2,
          "col": 3,
          "operator": "水月",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "深巡",
          "facing": "left",
          "slot": "④",
          "slotMeaning": "本实景图血量检查编号"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "归溟幽灵鲨",
          "facing": "left",
          "slot": "③",
          "slotMeaning": "本实景图血量检查编号"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "left",
          "slot": "②",
          "slotMeaning": "本实景图血量检查编号"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "videoTime": 245,
      "videoSource": "https://www.bilibili.com/video/BV1haWq6JEPZ/",
      "title": "隐匿 · 茧对策",
      "reference": "boss-snow-stealth-cocoon.webp",
      "referenceLabel": "地图实景原图 · 反物质象姆",
      "notes": [
        "①②③④中至少三人的最大生命值要高于克莱门莎。不能确定时，多上斯卡蒂、乌尔比安或精锐深巡，并在战前核对血量。",
        "这四个编号对应本图标出的四个位置，和通用公式的③④⑥不同。"
      ]
    },
    {
      "id": "large-city-vents-base",
      "mapId": "city-vents",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：械",
        "萨米的意志",
        "阿利斯泰尔，帝国余晖"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right",
          "slot": "①",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right",
          "slot": "②",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "幽灵鲨",
          "facing": "right",
          "slot": "③",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 1,
          "col": 7,
          "operator": "斯卡蒂",
          "facing": "down",
          "slot": "④",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "left",
          "slot": "⑦",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "安哲拉",
          "facing": "left",
          "slot": "⑥",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 2,
          "col": 7,
          "operator": "乌尔比安",
          "facing": "left",
          "slot": "⑤",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "label": "灵巧",
          "slot": "⑧",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "videoTime": 225,
      "videoSource": "https://www.bilibili.com/video/BV1haWq6JEPZ/",
      "title": "气流 · 械／萨米／帝国余晖基础摆法",
      "reference": "boss-formula-city-vents.webp",
      "referenceLabel": "地图实景原图 · 反物质象姆",
      "notes": [
        "械、萨米的意志与帝国余晖使用这一基础摆法；胄与茧分别改用对应对策。",
        "本地图可套用其他通用公式，对策见本栏后续条目。"
      ]
    },
    {
      "id": "large-desert-swamp-base",
      "mapId": "desert-swamp",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：械",
        "萨米的意志",
        "阿利斯泰尔，帝国余晖"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right",
          "slot": "①",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right",
          "slot": "②",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "幽灵鲨",
          "facing": "right",
          "slot": "③",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 3,
          "col": 7,
          "operator": "斯卡蒂",
          "facing": "down",
          "slot": "④",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 4,
          "col": 5,
          "operator": "水月",
          "facing": "left",
          "slot": "⑦",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 4,
          "col": 6,
          "operator": "安哲拉",
          "facing": "left",
          "slot": "⑥",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 4,
          "col": 7,
          "operator": "乌尔比安",
          "facing": "left",
          "slot": "⑤",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 4,
          "label": "灵巧",
          "slot": "⑧",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "videoTime": 205,
      "videoSource": "https://www.bilibili.com/video/BV1haWq6JEPZ/",
      "title": "荒漠沼泽 · 械／萨米／帝国余晖基础摆法",
      "reference": "boss-formula-swamp.webp",
      "referenceLabel": "地图实景原图 · 反物质象姆",
      "notes": [
        "械、萨米的意志与帝国余晖使用这一基础摆法；胄与茧分别改用对应对策。",
        "本地图可套用其他通用公式，对策见本栏后续条目。",
        "Boss不是茧时，克莱门莎与红蒂可以交换位置。"
      ]
    },
    {
      "id": "large-snow-open-base",
      "mapId": "snow-open",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：械",
        "萨米的意志",
        "阿利斯泰尔，帝国余晖"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right",
          "slot": "①",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right",
          "slot": "②",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "幽灵鲨",
          "facing": "right",
          "slot": "③",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 1,
          "col": 7,
          "operator": "斯卡蒂",
          "facing": "down",
          "slot": "④",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "left",
          "slot": "⑦",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "安哲拉",
          "facing": "left",
          "slot": "⑥",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 2,
          "col": 7,
          "operator": "乌尔比安",
          "facing": "left",
          "slot": "⑤",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "label": "灵巧",
          "slot": "⑧",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "雪原 · 械／萨米／帝国余晖基础摆法",
      "reference": "boss-formula-snow-open.webp",
      "referenceLabel": "地图实景原图 · 反物质象姆",
      "notes": [
        "械、萨米的意志与帝国余晖使用这一基础摆法；胄与茧分别改用对应对策。",
        "本地图可套用其他通用公式，对策见本栏后续条目。"
      ]
    },
    {
      "id": "large-palace-cannon-base",
      "mapId": "palace-cannon",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：械",
        "萨米的意志",
        "阿利斯泰尔，帝国余晖"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right",
          "slot": "①",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right",
          "slot": "②",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "幽灵鲨",
          "facing": "right",
          "slot": "③",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 1,
          "col": 7,
          "operator": "斯卡蒂",
          "facing": "down",
          "slot": "④",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "left",
          "slot": "⑦",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "安哲拉",
          "facing": "left",
          "slot": "⑥",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 2,
          "col": 7,
          "operator": "乌尔比安",
          "facing": "left",
          "slot": "⑤",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "label": "灵巧",
          "slot": "⑧",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "盐炮 · 械／萨米／帝国余晖基础摆法",
      "reference": "boss-formula-palace-cannon.webp",
      "referenceLabel": "地图实景原图 · 反物质象姆",
      "notes": [
        "械、萨米的意志与帝国余晖使用这一基础摆法；胄与茧分别改用对应对策。",
        "本地图可套用其他通用公式，对策见本栏后续条目。"
      ]
    },
    {
      "id": "large-desert-open-base",
      "mapId": "desert-open",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：械",
        "萨米的意志",
        "阿利斯泰尔，帝国余晖"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right",
          "slot": "①",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right",
          "slot": "②",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "幽灵鲨",
          "facing": "right",
          "slot": "③",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 1,
          "col": 7,
          "operator": "斯卡蒂",
          "facing": "down",
          "slot": "④",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "left",
          "slot": "⑦",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "安哲拉",
          "facing": "left",
          "slot": "⑥",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 2,
          "col": 7,
          "operator": "乌尔比安",
          "facing": "left",
          "slot": "⑤",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "label": "灵巧",
          "slot": "⑧",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "videoTime": 215,
      "videoSource": "https://www.bilibili.com/video/BV1haWq6JEPZ/",
      "title": "荒漠开阔 · 械／萨米／帝国余晖基础摆法",
      "reference": "boss-formula-desert-open.webp",
      "referenceLabel": "地图实景原图 · 反物质象姆",
      "notes": [
        "械、萨米的意志与帝国余晖使用这一基础摆法；胄与茧分别改用对应对策。",
        "本地图可套用其他通用公式，对策见本栏后续条目。"
      ]
    },
    {
      "id": "large-desert-platform-base",
      "mapId": "desert-platform",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：械",
        "萨米的意志",
        "阿利斯泰尔，帝国余晖"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right",
          "slot": "①",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right",
          "slot": "②",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "幽灵鲨",
          "facing": "right",
          "slot": "③",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 3,
          "col": 7,
          "operator": "斯卡蒂",
          "facing": "down",
          "slot": "④",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 4,
          "col": 5,
          "operator": "水月",
          "facing": "left",
          "slot": "⑦",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 4,
          "col": 6,
          "operator": "安哲拉",
          "facing": "left",
          "slot": "⑥",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        },
        {
          "row": 4,
          "col": 7,
          "operator": "乌尔比安",
          "facing": "left",
          "slot": "⑤",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 4,
          "label": "灵巧",
          "slot": "⑧",
          "slotEvidence": "与第四张通用公式拓扑对应；本实景原图没有印编号"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "videoTime": 201,
      "videoSource": "https://www.bilibili.com/video/BV1haWq6JEPZ/",
      "title": "长廊 · 械／萨米／帝国余晖基础摆法",
      "reference": "boss-formula-desert-platform.webp",
      "referenceLabel": "地图实景原图 · 反物质象姆",
      "notes": [
        "械、萨米的意志与帝国余晖使用这一基础摆法；胄与茧分别改用对应对策。",
        "本地图可套用其他通用公式，对策见本栏后续条目。"
      ]
    },
    {
      "id": "derived-city-vents-pipe",
      "mapId": "city-vents",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：管",
        "盐风主教昆图斯"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "斯卡蒂",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "label": "聚合",
          "role": "任意聚合干员"
        },
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "气流 · 管／昆图斯对策",
      "reference": "boss-basic-pipe.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "对管与昆图斯使用聚合分支，主要用来防元素损伤。",
        "红蒂不能换魔王。",
        "灵巧达到40层时，⑦聚合干员与⑧灵巧干员可以互换位置。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-city-vents-armor",
      "mapId": "city-vents",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "气流 · 胄对策",
      "reference": "boss-basic-armor.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "胄的3×3眩晕导弹优先锁定攻击最高的单位。乌尔比安开技能后攻击超过克莱门莎，开局应尽快开出技能。",
        "④优先乌尔比安，⑤优先归溟幽灵鲨；归溟幽灵鲨位于乌尔比安周围八格，开局吞噬后为其补充技力，避免导弹锁到克莱门莎。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-city-vents-armor-2",
      "mapId": "city-vents",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "水月",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "气流 · 胄（回技力变体）对策",
      "reference": "boss-basic-armor-alt.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "这个摆法让克莱门莎也能吃到归溟幽灵鲨的回技力效果；使用前要确保乌尔比安不会被吞噬伤害吃死。",
        "⑥乌尔比安仍需尽快开技能；⑦归溟幽灵鲨在其周围八格内补充技力。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-city-vents-cocoon",
      "mapId": "city-vents",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：茧"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "深巡",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "气流 · 茧对策",
      "reference": "boss-basic-cocoon.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "③④⑥的最大生命值必须严格高于克莱门莎；⑤归溟幽灵鲨可换为其他阿戈尔干员。",
        "茧分别控制双方各自当前生命值最高的三名干员。红蒂维持血量，因此摆放前要核对实际生命值。",
        "对照精锐克莱门莎的血量，可选精锐深巡，以及精锐或非精锐的斯卡蒂、乌尔比安。",
        "这里使用通用公式的③④⑥编号；隐匿图有独立的①②③④编号与条件。"
      ]
    },
    {
      "id": "derived-desert-swamp-pipe",
      "mapId": "desert-swamp",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：管",
        "盐风主教昆图斯"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 7,
          "slot": "④",
          "operator": "斯卡蒂",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 7,
          "slot": "⑤",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 6,
          "slot": "⑥",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 5,
          "slot": "⑦",
          "label": "聚合",
          "role": "任意聚合干员"
        },
        {
          "row": 4,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "荒漠沼泽 · 管／昆图斯对策",
      "reference": "boss-basic-pipe.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "对管与昆图斯使用聚合分支，主要用来防元素损伤。",
        "红蒂不能换魔王。",
        "灵巧达到40层时，⑦聚合干员与⑧灵巧干员可以互换位置。",
        "其余替换与狙击镜条件沿用基础公式。",
        "Boss不是茧时，克莱门莎与红蒂可以交换位置。"
      ]
    },
    {
      "id": "derived-desert-swamp-armor",
      "mapId": "desert-swamp",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 7,
          "slot": "④",
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 7,
          "slot": "⑤",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 6,
          "slot": "⑥",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "荒漠沼泽 · 胄对策",
      "reference": "boss-basic-armor.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "胄的3×3眩晕导弹优先锁定攻击最高的单位。乌尔比安开技能后攻击超过克莱门莎，开局应尽快开出技能。",
        "④优先乌尔比安，⑤优先归溟幽灵鲨；归溟幽灵鲨位于乌尔比安周围八格，开局吞噬后为其补充技力，避免导弹锁到克莱门莎。",
        "其余替换与狙击镜条件沿用基础公式。",
        "Boss不是茧时，克莱门莎与红蒂可以交换位置。"
      ]
    },
    {
      "id": "derived-desert-swamp-armor-2",
      "mapId": "desert-swamp",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 7,
          "slot": "④",
          "operator": "水月",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 7,
          "slot": "⑤",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 6,
          "slot": "⑥",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 5,
          "slot": "⑦",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "荒漠沼泽 · 胄（回技力变体）对策",
      "reference": "boss-basic-armor-alt.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "这个摆法让克莱门莎也能吃到归溟幽灵鲨的回技力效果；使用前要确保乌尔比安不会被吞噬伤害吃死。",
        "⑥乌尔比安仍需尽快开技能；⑦归溟幽灵鲨在其周围八格内补充技力。",
        "其余替换与狙击镜条件沿用基础公式。",
        "Boss不是茧时，克莱门莎与红蒂可以交换位置。"
      ]
    },
    {
      "id": "derived-desert-swamp-cocoon",
      "mapId": "desert-swamp",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：茧"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "slot": "③",
          "operator": "深巡",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 7,
          "slot": "④",
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 7,
          "slot": "⑤",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 6,
          "slot": "⑥",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "荒漠沼泽 · 茧对策",
      "reference": "boss-basic-cocoon.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "③④⑥的最大生命值必须严格高于克莱门莎；⑤归溟幽灵鲨可换为其他阿戈尔干员。",
        "茧分别控制双方各自当前生命值最高的三名干员。红蒂维持血量，因此摆放前要核对实际生命值。",
        "对照精锐克莱门莎的血量，可选精锐深巡，以及精锐或非精锐的斯卡蒂、乌尔比安。",
        "这里使用通用公式的③④⑥编号；隐匿图有独立的①②③④编号与条件。",
        "茧对策不能交换克莱门莎与红蒂。"
      ]
    },
    {
      "id": "derived-snow-open-pipe",
      "mapId": "snow-open",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：管",
        "盐风主教昆图斯"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "斯卡蒂",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "label": "聚合",
          "role": "任意聚合干员"
        },
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "雪原 · 管／昆图斯对策",
      "reference": "boss-basic-pipe.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "对管与昆图斯使用聚合分支，主要用来防元素损伤。",
        "红蒂不能换魔王。",
        "灵巧达到40层时，⑦聚合干员与⑧灵巧干员可以互换位置。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-snow-open-armor",
      "mapId": "snow-open",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "雪原 · 胄对策",
      "reference": "boss-basic-armor.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "胄的3×3眩晕导弹优先锁定攻击最高的单位。乌尔比安开技能后攻击超过克莱门莎，开局应尽快开出技能。",
        "④优先乌尔比安，⑤优先归溟幽灵鲨；归溟幽灵鲨位于乌尔比安周围八格，开局吞噬后为其补充技力，避免导弹锁到克莱门莎。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-snow-open-armor-2",
      "mapId": "snow-open",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "水月",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "雪原 · 胄（回技力变体）对策",
      "reference": "boss-basic-armor-alt.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "这个摆法让克莱门莎也能吃到归溟幽灵鲨的回技力效果；使用前要确保乌尔比安不会被吞噬伤害吃死。",
        "⑥乌尔比安仍需尽快开技能；⑦归溟幽灵鲨在其周围八格内补充技力。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-snow-open-cocoon",
      "mapId": "snow-open",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：茧"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "深巡",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "雪原 · 茧对策",
      "reference": "boss-basic-cocoon.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "③④⑥的最大生命值必须严格高于克莱门莎；⑤归溟幽灵鲨可换为其他阿戈尔干员。",
        "茧分别控制双方各自当前生命值最高的三名干员。红蒂维持血量，因此摆放前要核对实际生命值。",
        "对照精锐克莱门莎的血量，可选精锐深巡，以及精锐或非精锐的斯卡蒂、乌尔比安。",
        "这里使用通用公式的③④⑥编号；隐匿图有独立的①②③④编号与条件。"
      ]
    },
    {
      "id": "derived-palace-cannon-pipe",
      "mapId": "palace-cannon",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：管",
        "盐风主教昆图斯"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "斯卡蒂",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "label": "聚合",
          "role": "任意聚合干员"
        },
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "盐炮 · 管／昆图斯对策",
      "reference": "boss-basic-pipe.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "对管与昆图斯使用聚合分支，主要用来防元素损伤。",
        "红蒂不能换魔王。",
        "灵巧达到40层时，⑦聚合干员与⑧灵巧干员可以互换位置。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-palace-cannon-armor",
      "mapId": "palace-cannon",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "盐炮 · 胄对策",
      "reference": "boss-basic-armor.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "胄的3×3眩晕导弹优先锁定攻击最高的单位。乌尔比安开技能后攻击超过克莱门莎，开局应尽快开出技能。",
        "④优先乌尔比安，⑤优先归溟幽灵鲨；归溟幽灵鲨位于乌尔比安周围八格，开局吞噬后为其补充技力，避免导弹锁到克莱门莎。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-palace-cannon-armor-2",
      "mapId": "palace-cannon",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "水月",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "盐炮 · 胄（回技力变体）对策",
      "reference": "boss-basic-armor-alt.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "这个摆法让克莱门莎也能吃到归溟幽灵鲨的回技力效果；使用前要确保乌尔比安不会被吞噬伤害吃死。",
        "⑥乌尔比安仍需尽快开技能；⑦归溟幽灵鲨在其周围八格内补充技力。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-palace-cannon-cocoon",
      "mapId": "palace-cannon",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：茧"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "深巡",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "盐炮 · 茧对策",
      "reference": "boss-basic-cocoon.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "③④⑥的最大生命值必须严格高于克莱门莎；⑤归溟幽灵鲨可换为其他阿戈尔干员。",
        "茧分别控制双方各自当前生命值最高的三名干员。红蒂维持血量，因此摆放前要核对实际生命值。",
        "对照精锐克莱门莎的血量，可选精锐深巡，以及精锐或非精锐的斯卡蒂、乌尔比安。",
        "这里使用通用公式的③④⑥编号；隐匿图有独立的①②③④编号与条件。"
      ]
    },
    {
      "id": "derived-desert-open-pipe",
      "mapId": "desert-open",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：管",
        "盐风主教昆图斯"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "斯卡蒂",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "label": "聚合",
          "role": "任意聚合干员"
        },
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "荒漠开阔 · 管／昆图斯对策",
      "reference": "boss-basic-pipe.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "对管与昆图斯使用聚合分支，主要用来防元素损伤。",
        "红蒂不能换魔王。",
        "灵巧达到40层时，⑦聚合干员与⑧灵巧干员可以互换位置。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-desert-open-armor",
      "mapId": "desert-open",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "荒漠开阔 · 胄对策",
      "reference": "boss-basic-armor.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "胄的3×3眩晕导弹优先锁定攻击最高的单位。乌尔比安开技能后攻击超过克莱门莎，开局应尽快开出技能。",
        "④优先乌尔比安，⑤优先归溟幽灵鲨；归溟幽灵鲨位于乌尔比安周围八格，开局吞噬后为其补充技力，避免导弹锁到克莱门莎。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-desert-open-armor-2",
      "mapId": "desert-open",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "水月",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "荒漠开阔 · 胄（回技力变体）对策",
      "reference": "boss-basic-armor-alt.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "这个摆法让克莱门莎也能吃到归溟幽灵鲨的回技力效果；使用前要确保乌尔比安不会被吞噬伤害吃死。",
        "⑥乌尔比安仍需尽快开技能；⑦归溟幽灵鲨在其周围八格内补充技力。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-desert-open-cocoon",
      "mapId": "desert-open",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：茧"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "slot": "③",
          "operator": "深巡",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "slot": "④",
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "slot": "⑤",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "slot": "⑥",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "荒漠开阔 · 茧对策",
      "reference": "boss-basic-cocoon.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "③④⑥的最大生命值必须严格高于克莱门莎；⑤归溟幽灵鲨可换为其他阿戈尔干员。",
        "茧分别控制双方各自当前生命值最高的三名干员。红蒂维持血量，因此摆放前要核对实际生命值。",
        "对照精锐克莱门莎的血量，可选精锐深巡，以及精锐或非精锐的斯卡蒂、乌尔比安。",
        "这里使用通用公式的③④⑥编号；隐匿图有独立的①②③④编号与条件。"
      ]
    },
    {
      "id": "derived-desert-platform-pipe",
      "mapId": "desert-platform",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：管",
        "盐风主教昆图斯"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 7,
          "slot": "④",
          "operator": "斯卡蒂",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 7,
          "slot": "⑤",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 6,
          "slot": "⑥",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 5,
          "slot": "⑦",
          "label": "聚合",
          "role": "任意聚合干员"
        },
        {
          "row": 4,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "长廊 · 管／昆图斯对策",
      "reference": "boss-basic-pipe.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "对管与昆图斯使用聚合分支，主要用来防元素损伤。",
        "红蒂不能换魔王。",
        "灵巧达到40层时，⑦聚合干员与⑧灵巧干员可以互换位置。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-desert-platform-armor",
      "mapId": "desert-platform",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 7,
          "slot": "④",
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 7,
          "slot": "⑤",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 6,
          "slot": "⑥",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "长廊 · 胄对策",
      "reference": "boss-basic-armor.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "胄的3×3眩晕导弹优先锁定攻击最高的单位。乌尔比安开技能后攻击超过克莱门莎，开局应尽快开出技能。",
        "④优先乌尔比安，⑤优先归溟幽灵鲨；归溟幽灵鲨位于乌尔比安周围八格，开局吞噬后为其补充技力，避免导弹锁到克莱门莎。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-desert-platform-armor-2",
      "mapId": "desert-platform",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：胄"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "slot": "③",
          "operator": "幽灵鲨",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 7,
          "slot": "④",
          "operator": "水月",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 7,
          "slot": "⑤",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 6,
          "slot": "⑥",
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 5,
          "slot": "⑦",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "长廊 · 胄（回技力变体）对策",
      "reference": "boss-basic-armor-alt.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "这个摆法让克莱门莎也能吃到归溟幽灵鲨的回技力效果；使用前要确保乌尔比安不会被吞噬伤害吃死。",
        "⑥乌尔比安仍需尽快开技能；⑦归溟幽灵鲨在其周围八格内补充技力。",
        "其余替换与狙击镜条件沿用基础公式。"
      ]
    },
    {
      "id": "derived-desert-platform-cocoon",
      "mapId": "desert-platform",
      "stage": "large",
      "formulaBoard": false,
      "bosses": [
        "假想敌：茧"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "slot": "①",
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 5,
          "slot": "②",
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "slot": "③",
          "operator": "深巡",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 7,
          "slot": "④",
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 7,
          "slot": "⑤",
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 6,
          "slot": "⑥",
          "operator": "斯卡蒂",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 5,
          "slot": "⑦",
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 4,
          "slot": "⑧",
          "label": "灵巧",
          "role": "任意灵巧干员"
        }
      ],
      "source": "https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153",
      "sourceLabel": "反物质象姆 · 大体型 Boss 公式化站位",
      "title": "长廊 · 茧对策",
      "reference": "boss-basic-cocoon.webp",
      "referenceLabel": "通用公式原图",
      "notes": [
        "③④⑥的最大生命值必须严格高于克莱门莎；⑤归溟幽灵鲨可换为其他阿戈尔干员。",
        "茧分别控制双方各自当前生命值最高的三名干员。红蒂维持血量，因此摆放前要核对实际生命值。",
        "对照精锐克莱门莎的血量，可选精锐深巡，以及精锐或非精锐的斯卡蒂、乌尔比安。",
        "这里使用通用公式的③④⑥编号；隐匿图有独立的①②③④编号与条件。"
      ]
    },
    {
      "id": "small-boss-formula-fin",
      "mapId": "formula",
      "stage": "small",
      "title": "小体型 · 假想敌：鳍基础公式（矩兽可参考）",
      "bosses": [
        "假想敌：鳍",
        "矩兽"
      ],
      "placements": [
        {
          "row": 2,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 4,
          "operator": "安哲拉",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 3,
          "label": "聚合",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "先看通用公式，实际格位与摆法按对应地图调整。",
        "准备：浊心斯卡蒂二技能＋Y模；克莱门莎二、三技能均可，开启灵巧时推荐三技能，道中处理困难可带二技能。聚合干员和深巡都带到关底，深巡即使未精锐也保留。",
        "适用对象以鳍为主；视频约01:55说明两套小体型对策也可用于矩兽。具体地图仍应看各自摆法。",
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。",
        "安哲拉可替换；乌尔比安因攻击力高而选用，也可替换。",
        "浊心斯卡蒂推荐二技能＋Y模。原视频认为三技能更容易出现神经损伤爆条、眩晕和漏怪。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 1-5",
      "videoTime": 83,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-formula-fin.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left",
      "formulaBoard": true
    },
    {
      "id": "small-boss-formula-gun",
      "mapId": "formula",
      "stage": "small",
      "title": "小体型 · 假想敌：铳基础公式（矩兽可参考）",
      "bosses": [
        "假想敌：铳",
        "矩兽"
      ],
      "placements": [
        {
          "row": 2,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 3,
          "operator": "安哲拉",
          "facing": "up"
        },
        {
          "row": 3,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "先看通用公式，实际格位与摆法按对应地图调整。",
        "准备：浊心斯卡蒂二技能＋Y模；克莱门莎二、三技能均可，开启灵巧时推荐三技能，道中处理困难可带二技能。聚合干员和深巡都带到关底，深巡即使未精锐也保留。",
        "主要用于铳；原视频说明，两套小体型对策也可用于矩兽。",
        "铳优先锁定防御力最高的单位，部分技能会向该单位冲锋。",
        "深巡是铳对策的关键干员，不可随意替换。",
        "安哲拉、乌尔比安可以替换。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。",
        "可用聚合干员替换安哲拉，开启聚合。图外的聚合图标表示替换建议，不是额外部署格。",
        "即使开启聚合，浊心斯卡蒂仍推荐二技能＋Y模，兼顾可能出现的鳍。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 1-6",
      "videoTime": 99,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-formula-gun.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left",
      "formulaBoard": true
    },
    {
      "id": "small-boss-desert-open-matrix-left",
      "mapId": "desert-open",
      "stage": "small",
      "title": "荒漠开阔 · 矩兽 · 左侧",
      "bosses": [
        "矩兽"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 3,
          "operator": "安哲拉",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "矩兽可左右镜像。",
        "原图按灵巧40层摆放；不足40层时，建议互换归溟幽灵鲨与水月的位置。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 2-1",
      "videoTime": 124,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-open-matrix-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-desert-open-fin-left",
      "mapId": "desert-open",
      "stage": "small",
      "title": "荒漠开阔 · 假想敌：鳍 · 左侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "安哲拉",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 3,
          "label": "聚合",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 2-2",
      "videoTime": 128,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-open-fin-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-desert-open-gun-left",
      "mapId": "desert-open",
      "stage": "small",
      "title": "荒漠开阔 · 假想敌：铳 · 左侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 3,
          "operator": "安哲拉",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "可用聚合干员替换安哲拉，开启聚合。图外的聚合图标表示替换建议，不是额外部署格。",
        "深巡是铳对策的关键干员，不可随意替换。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 2-3",
      "videoTime": 140,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-open-gun-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-desert-open-fin-right",
      "mapId": "desert-open",
      "stage": "small",
      "title": "荒漠开阔 · 假想敌：鳍 · 右侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "安哲拉",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "浊心斯卡蒂",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 7,
          "label": "灵巧"
        },
        {
          "row": 2,
          "col": 7,
          "label": "聚合",
          "facing": "left"
        }
      ],
      "notes": [
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 2-4",
      "videoTime": 134,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-open-fin-right.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "right"
    },
    {
      "id": "small-boss-desert-open-gun-right",
      "mapId": "desert-open",
      "stage": "small",
      "title": "荒漠开阔 · 假想敌：铳 · 右侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "operator": "安哲拉",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "深巡",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "浊心斯卡蒂",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 7,
          "label": "灵巧"
        }
      ],
      "notes": [
        "可用聚合干员替换安哲拉，开启聚合。图外的聚合图标表示替换建议，不是额外部署格。",
        "深巡是铳对策的关键干员，不可随意替换。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 2-5",
      "videoTime": 144,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-open-gun-right.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "right"
    },
    {
      "id": "small-boss-desert-originium-matrix-left",
      "mapId": "desert-originium",
      "stage": "small",
      "title": "原石地板 · 矩兽 · 左侧",
      "bosses": [
        "矩兽"
      ],
      "placements": [
        {
          "row": 2,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 3,
          "operator": "安哲拉",
          "facing": "up"
        },
        {
          "row": 3,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "矩兽可左右镜像。",
        "原图按灵巧40层摆放；不足40层时，建议互换归溟幽灵鲨与水月的位置。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 4-1",
      "videoTime": 172,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-originium-matrix-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-desert-originium-fin-left",
      "mapId": "desert-originium",
      "stage": "small",
      "title": "原石地板 · 假想敌：鳍 · 左侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 2,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 4,
          "operator": "安哲拉",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 3,
          "label": "聚合",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 4-2",
      "videoTime": 179,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-originium-fin-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-desert-originium-gun-left",
      "mapId": "desert-originium",
      "stage": "small",
      "title": "原石地板 · 假想敌：铳 · 左侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 2,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 3,
          "operator": "安哲拉",
          "facing": "up"
        },
        {
          "row": 3,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "可用聚合干员替换安哲拉，开启聚合。图外的聚合图标表示替换建议，不是额外部署格。",
        "深巡是铳对策的关键干员，不可随意替换。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 4-3",
      "videoTime": 188,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-originium-gun-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-desert-originium-fin-right",
      "mapId": "desert-originium",
      "stage": "small",
      "title": "原石地板 · 假想敌：鳍 · 右侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 2,
          "col": 4,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "安哲拉",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "up"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "浊心斯卡蒂",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 7,
          "label": "灵巧"
        },
        {
          "row": 3,
          "col": 7,
          "label": "聚合",
          "facing": "left"
        }
      ],
      "notes": [
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 4-4",
      "videoTime": 184,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-originium-fin-right.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "right"
    },
    {
      "id": "small-boss-desert-originium-gun-right",
      "mapId": "desert-originium",
      "stage": "small",
      "title": "原石地板 · 假想敌：铳 · 右侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 2,
          "col": 4,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 7,
          "operator": "安哲拉",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 4,
          "operator": "深巡",
          "facing": "up"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "浊心斯卡蒂",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 3,
          "col": 7,
          "label": "灵巧"
        }
      ],
      "notes": [
        "可用聚合干员替换安哲拉，开启聚合。图外的聚合图标表示替换建议，不是额外部署格。",
        "深巡是铳对策的关键干员，不可随意替换。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 4-5",
      "videoTime": 194,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-originium-gun-right.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "right"
    },
    {
      "id": "small-boss-snow-open-matrix-left",
      "mapId": "snow-open",
      "stage": "small",
      "title": "雪原 · 矩兽 · 左侧",
      "bosses": [
        "矩兽"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 3,
          "operator": "安哲拉",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "矩兽可左右镜像。",
        "原图按灵巧40层摆放；不足40层时，建议互换归溟幽灵鲨与水月的位置。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 7-1",
      "videoTime": 239,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-snow-open-matrix-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-snow-open-fin-left",
      "mapId": "snow-open",
      "stage": "small",
      "title": "雪原 · 假想敌：鳍 · 左侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "安哲拉",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 3,
          "label": "聚合",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 7-2",
      "videoTime": 244,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-snow-open-fin-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-snow-open-gun-left",
      "mapId": "snow-open",
      "stage": "small",
      "title": "雪原 · 假想敌：铳 · 左侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 3,
          "operator": "安哲拉",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "可用聚合干员替换安哲拉，开启聚合。图外的聚合图标表示替换建议，不是额外部署格。",
        "深巡是铳对策的关键干员，不可随意替换。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 7-3",
      "videoTime": 254,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-snow-open-gun-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-snow-open-fin-right",
      "mapId": "snow-open",
      "stage": "small",
      "title": "雪原 · 假想敌：鳍 · 右侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 2,
          "col": 3,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "安哲拉",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 3,
          "operator": "乌尔比安",
          "facing": "up"
        },
        {
          "row": 3,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 6,
          "label": "灵巧"
        },
        {
          "row": 4,
          "col": 6,
          "label": "聚合",
          "facing": "left"
        }
      ],
      "notes": [
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 7-4",
      "videoTime": 248,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-snow-open-fin-right.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "right"
    },
    {
      "id": "small-boss-snow-open-gun-right",
      "mapId": "snow-open",
      "stage": "small",
      "title": "雪原 · 假想敌：铳 · 右侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 2,
          "col": 4,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 7,
          "operator": "安哲拉",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 4,
          "operator": "深巡",
          "facing": "up"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "up"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 8,
          "label": "灵巧"
        }
      ],
      "notes": [
        "可用聚合干员替换安哲拉，开启聚合。图外的聚合图标表示替换建议，不是额外部署格。",
        "深巡是铳对策的关键干员，不可随意替换。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 7-5",
      "videoTime": 258,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-snow-open-gun-right.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "right"
    },
    {
      "id": "small-boss-palace-cannon-matrix-left",
      "mapId": "palace-cannon",
      "stage": "small",
      "title": "盐炮 · 矩兽 · 左侧",
      "bosses": [
        "矩兽"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 3,
          "operator": "安哲拉",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "矩兽可左右镜像。",
        "原图按灵巧40层摆放；不足40层时，建议互换归溟幽灵鲨与水月的位置。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 8-1",
      "videoTime": 262,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-palace-cannon-matrix-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-palace-cannon-fin-left",
      "mapId": "palace-cannon",
      "stage": "small",
      "title": "盐炮 · 假想敌：鳍 · 左侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "安哲拉",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 3,
          "label": "聚合",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 8-2",
      "videoTime": 268,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-palace-cannon-fin-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-palace-cannon-gun-left",
      "mapId": "palace-cannon",
      "stage": "small",
      "title": "盐炮 · 假想敌：铳 · 左侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 3,
          "operator": "安哲拉",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "可用聚合干员替换安哲拉，开启聚合。图外的聚合图标表示替换建议，不是额外部署格。",
        "深巡是铳对策的关键干员，不可随意替换。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 8-3",
      "videoTime": 277,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-palace-cannon-gun-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-palace-cannon-fin-right",
      "mapId": "palace-cannon",
      "stage": "small",
      "title": "盐炮 · 假想敌：鳍 · 右侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "安哲拉",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "浊心斯卡蒂",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 7,
          "label": "灵巧"
        },
        {
          "row": 2,
          "col": 7,
          "label": "聚合",
          "facing": "left"
        }
      ],
      "notes": [
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 8-4",
      "videoTime": 274,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-palace-cannon-fin-right.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "right"
    },
    {
      "id": "small-boss-palace-cannon-gun-right",
      "mapId": "palace-cannon",
      "stage": "small",
      "title": "盐炮 · 假想敌：铳 · 右侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 2,
          "col": 5,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "克莱门莎",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 7,
          "operator": "浊心斯卡蒂",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 7,
          "operator": "乌尔比安",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 8,
          "operator": "安哲拉",
          "facing": "down"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 8,
          "label": "灵巧"
        }
      ],
      "notes": [
        "可用聚合干员替换安哲拉，开启聚合。图外的聚合图标表示替换建议，不是额外部署格。",
        "深巡是铳对策的关键干员，不可随意替换。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 8-5",
      "videoTime": 283,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-palace-cannon-gun-right.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "right"
    },
    {
      "id": "small-boss-desert-platform-matrix-left",
      "mapId": "desert-platform",
      "stage": "small",
      "title": "长廊 · 矩兽 · 左侧",
      "bosses": [
        "矩兽"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "水月",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "归溟幽灵鲨",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "安哲拉",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "深巡",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "right"
        }
      ],
      "markers": [
        {
          "row": 3,
          "col": 7,
          "label": "灵巧"
        }
      ],
      "notes": [
        "矩兽可左右镜像。",
        "方案二：水月原位换深巡，归鲨原位换水月，深巡原位可换其他干员，使深巡承伤更稳。",
        "安哲拉所在格为高台，可换歌蕾蒂娅，不必为了额外阿戈尔人数强留。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 3-1",
      "videoTime": 148,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-platform-matrix-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-desert-platform-fin-left",
      "mapId": "desert-platform",
      "stage": "small",
      "title": "长廊 · 假想敌：鳍 · 左侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 7,
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 7,
          "operator": "安哲拉",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 7,
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 5,
          "label": "灵巧"
        },
        {
          "row": 3,
          "col": 6,
          "label": "聚合"
        }
      ],
      "notes": [
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "建议互换乌尔比安与归溟幽灵鲨的位置；Boss未被阻挡时有物理、法术减伤护盾。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 3-2",
      "videoTime": 154,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-platform-fin-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-desert-platform-gun-left",
      "mapId": "desert-platform",
      "stage": "small",
      "title": "长廊 · 假想敌：铳 · 左侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "安哲拉",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "乌尔比安",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        }
      ],
      "markers": [
        {
          "row": 3,
          "col": 7,
          "label": "灵巧"
        }
      ],
      "notes": [
        "本图开启聚合时，可替换归溟幽灵鲨；替换对象与普通铳公式不同。",
        "深巡是铳对策的关键干员，不可随意替换。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 3-3",
      "videoTime": 163,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-platform-gun-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-desert-platform-fin-right",
      "mapId": "desert-platform",
      "stage": "small",
      "title": "长廊 · 假想敌：鳍 · 右侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "安哲拉",
          "facing": "right"
        },
        {
          "row": 4,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "up"
        },
        {
          "row": 4,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 6,
          "operator": "浊心斯卡蒂",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 3,
          "col": 7,
          "label": "聚合",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 7,
          "label": "灵巧"
        }
      ],
      "notes": [
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。",
        "如果灵巧干员只能上高台，可与聚合干员互换，或将整套站位左移一格。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 3-4",
      "videoTime": 158,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-platform-fin-right.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "right"
    },
    {
      "id": "small-boss-desert-platform-gun-right",
      "mapId": "desert-platform",
      "stage": "small",
      "title": "长廊 · 假想敌：铳 · 右侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 7,
          "operator": "安哲拉",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 4,
          "operator": "深巡",
          "facing": "up"
        },
        {
          "row": 4,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 6,
          "operator": "浊心斯卡蒂",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 7,
          "label": "灵巧"
        }
      ],
      "notes": [
        "可用聚合干员替换安哲拉，开启聚合。图外的聚合图标表示替换建议，不是额外部署格。",
        "深巡是铳对策的关键干员，不可随意替换。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 3-5",
      "videoTime": 168,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-platform-gun-right.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "right"
    },
    {
      "id": "small-boss-desert-swamp-matrix-left",
      "mapId": "desert-swamp",
      "stage": "small",
      "title": "荒漠沼泽 · 矩兽 · 左侧",
      "bosses": [
        "矩兽"
      ],
      "placements": [
        {
          "row": 2,
          "col": 6,
          "operator": "深巡",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 7,
          "operator": "安哲拉",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "up"
        },
        {
          "row": 3,
          "col": 7,
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 6,
          "operator": "克莱门莎",
          "facing": "up"
        },
        {
          "row": 4,
          "col": 7,
          "operator": "水月",
          "facing": "right"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 8,
          "label": "灵巧"
        }
      ],
      "notes": [
        "矩兽可左右镜像。",
        "用克莱门莎与浊心斯卡蒂“一鱼多吃”，让深巡处于浊心斯卡蒂的治疗范围内。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 5-1",
      "videoTime": 199,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-swamp-matrix-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-desert-swamp-fin-left",
      "mapId": "desert-swamp",
      "stage": "small",
      "title": "荒漠沼泽 · 假想敌：鳍 · 左侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 2,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 7,
          "operator": "安哲拉",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "up"
        },
        {
          "row": 3,
          "col": 7,
          "operator": "水月",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 6,
          "operator": "克莱门莎",
          "facing": "up"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 5,
          "label": "聚合"
        },
        {
          "row": 4,
          "col": 7,
          "label": "灵巧"
        }
      ],
      "notes": [
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "沿用克莱门莎与浊心斯卡蒂“一鱼多吃”的技巧。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 5-2",
      "videoTime": 203,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-swamp-fin-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-desert-swamp-gun-left",
      "mapId": "desert-swamp",
      "stage": "small",
      "title": "荒漠沼泽 · 假想敌：铳 · 左侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "operator": "水月",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "深巡",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 3,
          "operator": "安哲拉",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 4,
          "col": 6,
          "operator": "克莱门莎",
          "facing": "up"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 7,
          "label": "灵巧"
        }
      ],
      "notes": [
        "可用聚合干员替换安哲拉，开启聚合。图外的聚合图标表示替换建议，不是额外部署格。",
        "深巡是铳对策的关键干员，不可随意替换。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 5-3",
      "videoTime": 214,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-swamp-gun-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-desert-swamp-fin-right",
      "mapId": "desert-swamp",
      "stage": "small",
      "title": "荒漠沼泽 · 假想敌：鳍 · 右侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "安哲拉",
          "facing": "right"
        },
        {
          "row": 4,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "up"
        },
        {
          "row": 4,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 6,
          "operator": "浊心斯卡蒂",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 3,
          "col": 7,
          "label": "聚合",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 7,
          "label": "灵巧"
        }
      ],
      "notes": [
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。",
        "如果灵巧干员只能上高台，可与聚合干员互换，或整体左移一格。",
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 5-4",
      "videoTime": 208,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-swamp-fin-right.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "right"
    },
    {
      "id": "small-boss-desert-swamp-gun-right",
      "mapId": "desert-swamp",
      "stage": "small",
      "title": "荒漠沼泽 · 假想敌：铳 · 右侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 3,
          "col": 4,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 5,
          "operator": "水月",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "right"
        },
        {
          "row": 3,
          "col": 7,
          "operator": "安哲拉",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 4,
          "operator": "深巡",
          "facing": "up"
        },
        {
          "row": 4,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "left"
        },
        {
          "row": 4,
          "col": 6,
          "operator": "浊心斯卡蒂",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 4,
          "col": 7,
          "label": "灵巧"
        }
      ],
      "notes": [
        "可用聚合干员替换安哲拉，开启聚合。图外的聚合图标表示替换建议，不是额外部署格。",
        "深巡是铳对策的关键干员，不可随意替换。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。",
        "不要左移；不可套用右鳍图允许左移的备注。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 5-5",
      "videoTime": 218,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-desert-swamp-gun-right.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "right"
    },
    {
      "id": "small-boss-city-vents-matrix-left",
      "mapId": "city-vents",
      "stage": "small",
      "title": "气流 · 矩兽 · 左侧",
      "bosses": [
        "矩兽"
      ],
      "placements": [
        {
          "row": 2,
          "col": 5,
          "operator": "安哲拉",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 7,
          "operator": "深巡",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "浊心斯卡蒂",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 7,
          "operator": "归溟幽灵鲨",
          "facing": "up"
        },
        {
          "row": 4,
          "col": 6,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 4,
          "col": 7,
          "operator": "水月",
          "facing": "up"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 4,
          "label": "灵巧"
        }
      ],
      "notes": [
        "气流图的Boss路线归为下方，右侧建议镜像。",
        "中间围墙（第3行第5列）保持空格。原视频评论已确认：围墙站人可能使铳远程锁定、不再靠近。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 6-1",
      "videoTime": 224,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-city-vents-matrix-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-city-vents-fin-left",
      "mapId": "city-vents",
      "stage": "small",
      "title": "气流 · 假想敌：鳍 · 左侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 2,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 7,
          "operator": "深巡",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 6,
          "operator": "浊心斯卡蒂",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 7,
          "operator": "归溟幽灵鲨",
          "facing": "up"
        },
        {
          "row": 4,
          "col": 6,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 4,
          "col": 7,
          "operator": "水月",
          "facing": "up"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 5,
          "label": "灵巧"
        },
        {
          "row": 3,
          "col": 4,
          "label": "聚合",
          "facing": "right"
        }
      ],
      "notes": [
        "气流图的Boss路线归为下方，右侧建议镜像。",
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "保留中间围墙（第3行第5列）为空。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 6-2",
      "videoTime": 230,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-city-vents-fin-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-city-vents-gun-left",
      "mapId": "city-vents",
      "stage": "small",
      "title": "气流 · 假想敌：铳 · 左侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 1,
          "col": 5,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "克莱门莎",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "深巡",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 3,
          "col": 4,
          "operator": "水月",
          "facing": "down"
        },
        {
          "row": 4,
          "col": 4,
          "operator": "安哲拉",
          "facing": null
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 7,
          "label": "灵巧"
        }
      ],
      "notes": [
        "气流图的Boss路线归为下方，右侧建议镜像。",
        "可用聚合干员替换安哲拉，开启聚合。图外的聚合图标表示替换建议，不是额外部署格。",
        "深巡是铳对策的关键干员，不可随意替换。",
        "灵巧格尽量用脆的干员，让Boss较快击倒；若能开启40层灵巧，建议将该干员下移一格，避开浊心斯卡蒂治疗。",
        "第3行第5列的围墙保持空格。原视频评论已确认：在墙上部署可能使铳整局射击、克莱门莎碰不到Boss。",
        "第4行第4列安哲拉的朝向未确认。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 6-3",
      "videoTime": 234,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-city-vents-gun-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-snow-stealth-matrix-left",
      "mapId": "snow-stealth",
      "stage": "small",
      "title": "隐匿 · 矩兽 · 左侧",
      "bosses": [
        "矩兽"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 3,
          "operator": "安哲拉",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "水月",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "隐匿图的Boss路线归为上方，右侧建议镜像。",
        "原图按灵巧40层摆放；不足40层时，建议互换归溟幽灵鲨与水月的位置。",
        "隐匿矩兽的右侧路线可能有例外，右侧摆法待确认。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 9-1",
      "videoTime": 289,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-snow-stealth-matrix-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-snow-stealth-fin-left",
      "mapId": "snow-stealth",
      "stage": "small",
      "title": "隐匿 · 假想敌：鳍 · 左侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 1,
          "col": 3,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 4,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "归溟幽灵鲨",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "安哲拉",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 3,
          "label": "聚合",
          "facing": "right"
        },
        {
          "row": 2,
          "col": 4,
          "label": "灵巧"
        }
      ],
      "notes": [
        "隐匿图的Boss路线归为上方，右侧建议镜像。",
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "建议互换乌尔比安与归溟幽灵鲨的位置；Boss未被阻挡时有物理、法术减伤护盾。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 9-2",
      "videoTime": 293,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-snow-stealth-fin-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-snow-stealth-gun-left",
      "mapId": "snow-stealth",
      "stage": "small",
      "title": "隐匿 · 假想敌：铳 · 左侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 1,
          "col": 4,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 5,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 6,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 3,
          "operator": "安哲拉",
          "facing": "up"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 5,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 6,
          "operator": "归溟幽灵鲨",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 1,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "隐匿图的Boss路线归为上方，右侧建议镜像。",
        "可用聚合干员替换安哲拉，开启聚合。图外的聚合图标表示替换建议，不是额外部署格。",
        "深巡是铳对策的关键干员，不可随意替换。",
        "灵巧达到40层时，建议互换水月与归溟幽灵鲨的位置，让浊心斯卡蒂也吃到归鲨的技力回复。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/#reply320233418913",
      "sourceLabel": "作者评论原图 9-3",
      "videoTime": 300,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-snow-stealth-gun-left.webp",
      "referenceLabel": "评论配图 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-palace-module-matrix-left",
      "mapId": "palace-module",
      "stage": "small",
      "title": "加速 · 矩兽 · 左侧",
      "bosses": [
        "矩兽"
      ],
      "placements": [
        {
          "row": 1,
          "col": 2,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 3,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 4,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 3,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "归溟幽灵鲨",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 3,
          "operator": "安哲拉",
          "facing": "up"
        },
        {
          "row": 3,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 2,
          "label": "灵巧"
        }
      ],
      "notes": [
        "矩兽可左右镜像。",
        "本图阵型靠左，浊心斯卡蒂位于第1行第2列，和盐炮的落点不同。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/?t=304",
      "sourceLabel": "作者视频 05:04",
      "videoTime": 304,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-palace-module-matrix-left.webp",
      "referenceLabel": "视频画面 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-palace-module-fin-left",
      "mapId": "palace-module",
      "stage": "small",
      "title": "加速 · 假想敌：鳍 · 左侧",
      "bosses": [
        "假想敌：鳍"
      ],
      "placements": [
        {
          "row": 1,
          "col": 2,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 3,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "归溟幽灵鲨",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 3,
          "operator": "水月",
          "facing": "up"
        },
        {
          "row": 3,
          "col": 4,
          "operator": "安哲拉",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 2,
          "label": "聚合"
        },
        {
          "row": 2,
          "col": 3,
          "label": "灵巧"
        }
      ],
      "notes": [
        "对鳍要开启聚合；克莱门莎装备不退者之盾时可不开。否则神经损伤爆条可能中断阻挡、导致漏怪。",
        "建议额外给“饼干或者饼干那个位置上的人”装备不退者之盾，避免眩晕后Boss跑掉。“饼干”对应的干员未确认。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/?t=309",
      "sourceLabel": "作者视频 05:09",
      "videoTime": 309,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-palace-module-fin-left.webp",
      "referenceLabel": "视频画面 · 反物质象姆",
      "side": "left"
    },
    {
      "id": "small-boss-palace-module-gun-left",
      "mapId": "palace-module",
      "stage": "small",
      "title": "加速 · 假想敌：铳 · 左侧",
      "bosses": [
        "假想敌：铳"
      ],
      "placements": [
        {
          "row": 1,
          "col": 2,
          "operator": "浊心斯卡蒂",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 3,
          "operator": "克莱门莎",
          "facing": "right"
        },
        {
          "row": 1,
          "col": 4,
          "operator": "深巡",
          "facing": "down"
        },
        {
          "row": 2,
          "col": 3,
          "operator": "水月",
          "facing": "left"
        },
        {
          "row": 2,
          "col": 4,
          "operator": "归溟幽灵鲨",
          "facing": "down"
        },
        {
          "row": 3,
          "col": 3,
          "operator": "安哲拉",
          "facing": "up"
        },
        {
          "row": 3,
          "col": 4,
          "operator": "乌尔比安",
          "facing": "left"
        }
      ],
      "markers": [
        {
          "row": 2,
          "col": 2,
          "label": "灵巧"
        }
      ],
      "notes": [
        "深巡是铳对策的关键干员，不可随意替换。",
        "本图开聚合需调整三处：安哲拉原位（第3行第3列）放水月，水月原位（第2行第3列）放灵巧干员，灵巧原位（第2行第2列）放聚合干员。",
        "加速右侧摆法待确认，请勿直接照搬盐炮右图。"
      ],
      "source": "https://www.bilibili.com/video/BV1vZsE6kEtw/?t=319",
      "sourceLabel": "作者视频 05:19",
      "videoTime": 319,
      "videoSource": "https://www.bilibili.com/video/BV1vZsE6kEtw/",
      "reference": "small-boss-palace-module-gun-left.webp",
      "referenceLabel": "视频画面 · 反物质象姆",
      "side": "left"
    },                                                                    { id: 'city-vents-early', mapId: 'city-vents', stage: 'early', title: '气流 · 道中前期'
,      source: primaryVideo, sourceLabel: '看原视频 · 总之就是个NPC', videoTime: 12, referenceLabel: '用户补充视频截图 · 总之就是个NPC'
,      placements: [
        { row: 1, col: 4, operator: '幽灵鲨', facing: 'right' }
,        { row: 1, col: 5, operator: '归溟幽灵鲨', facing: 'right' }
,        { row: 1, col: 6, operator: '深巡', facing: 'down' }
,        { row: 2, col: 3, operator: '夜莺', facing: 'right' }
,        { row: 2, col: 4, operator: '华法琳', facing: 'right' }
,        { row: 2, col: 5, operator: '水月', facing: 'up' }
,        { row: 2, col: 6, operator: '斯卡蒂', facing: 'down' }
,        { row: 3, col: 6, operator: '安哲拉', facing: 'left' }
,      ]
,    }
,    { id: 'city-vents-late', mapId: 'city-vents', stage: 'late', title: '气流 · 道中后期'
,      source: primaryVideo, sourceLabel: '看原视频 · 总之就是个NPC', videoTime: 13, referenceLabel: '用户补充视频截图 · 总之就是个NPC'
,      placements: [
        { row: 1, col: 3, operator: '歌蕾蒂娅', facing: 'right' }
,        { row: 1, col: 4, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 5, operator: '浊心斯卡蒂', facing: 'down' }
,        { row: 1, col: 6, operator: '乌尔比安', facing: 'down' }
,        { row: 2, col: 4, operator: '华法琳', facing: 'right' }
,        { row: 2, col: 5, operator: '水月', facing: 'up' }
,        { row: 2, col: 6, operator: '归溟幽灵鲨', facing: 'down' }
,        { row: 3, col: 6, operator: '斯卡蒂', facing: 'down' }
,      ]
,    }
,            ...[
      { time: 17, mapId: 'desert-open', stage: 'early', title: '荒漠开阔 · 道中前中期', note: '华法琳朝下，对准水月。' }
,      { time: 24, mapId: 'desert-open', summon: [2, 4], stage: 'late', title: '荒漠开阔 · 道中后期', note: "幽灵鲨守蓝门。第四排为深巡、安哲拉和乌尔比安。" }
,                        { time: 73, mapId: 'desert-platform', stage: 'early', title: '长廊 · 道中前中期' }
,      { time: 76, mapId: 'desert-platform', summon: [3, 5], stage: 'late', title: '长廊 · 道中后期' }
,                        { time: 103, mapId: 'desert-originium', stage: 'early', title: '原石地板 · 道中前中期' }
,      { time: 114, mapId: 'desert-originium', summon: [3, 6], stage: 'late', title: '原石地板 · 道中后期' }
,                        { time: 144, mapId: 'city-vents', stage: 'early', title: '气流 · 道中前中期', note: "第1行第4列放归溟幽灵鲨，第2行第4列放幽灵鲨。" }
,      { time: 153, mapId: 'city-vents', summon: [2, 5], stage: 'late', title: '气流 · 道中后期' }
,      { time: 165, mapId: 'desert-swamp', stage: 'early', title: '荒漠沼泽 · 道中前中期' }
,      { time: 171, mapId: 'desert-swamp', summon: [3, 7], stage: 'late', title: '荒漠沼泽 · 道中后期' }
,                        { time: 184, mapId: 'snow-stealth', stage: 'early', title: '隐匿 · 道中前中期' }
,      { time: 190, mapId: 'snow-stealth', stage: 'late', title: '隐匿 · 道中后期' }
,                  { time: 210, mapId: 'palace-module', stage: 'early', title: '加速 · 道中前中期' }
,      { time: 215, referenceTime: 213, mapId: 'palace-module', summon: [2, 2], stage: 'late', title: '加速 · 道中后期' }
,                              { time: 238, mapId: 'palace-cannon', stage: 'early', title: '盐炮 · 道中前中期' }
,      { time: 244, mapId: 'palace-cannon', summon: [3, 6], stage: 'late', title: '盐炮 · 道中后期' }
,                        { time: 264, mapId: 'snow-open', stage: 'early', title: '雪原 · 道中前中期' }
,      { time: 273, mapId: 'snow-open', summon: [3, 5], stage: 'late', title: '雪原 · 道中后期' }
,                                  ].map(({ time, referenceTime = time, title, ...plan }) => ({
      ...plan, id: `pith-${time}`, title: `Pith · ${title}`, source: `${pithVideo}?t=${referenceTime}`
,      sourceLabel: `蒙太麟 · ${Math.floor(referenceTime / 60)}:${String(referenceTime % 60).padStart(2, '0')}`
,      squad: 'pith', referenceLabel: '视频截图 · 蒙太麟'
,      placements: pithPositions[time]?.map(([row, col, operator, direction]) => ({ row, col, operator, facing: direction }))
,    }))
,  ];
  function mapPlans(map, squad) {
    return plans.filter(plan => plan.mapId === map.id && (plan.squad === 'both' || (plan.squad || 'standard') === squad));
  }

  function resolvePlan(id) {
    return plans.find(plan => plan.id === id) || plans.find(plan => plan.id === id.split('@')[0]);
  }

  const byId = id => maps.find(map => map.id === id);
  const name = (map, fallback = map.file.replace('-', '－')) => mapNames[map.id] || fallback;
  const thumbnail = map => 'map-thumbs/' + encodeURIComponent(map.file + '.webp');
  const text = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function renderList(container) {
    const regions = {};
    for (const map of maps) { if (map.id === 'formula') continue; (regions[map.file.split('-')[0]] ??= []).push(map); }
    container.innerHTML = Object.entries(regions).map(([region, entries]) => `
      <section class="map-region">
        <h3>${region}</h3>
        <div class="map-region-grid">
          ${entries.map(map => `<button type="button" class="map-entry" data-seltype="map" data-selkey="${map.id}" aria-label="${name(map)}">
            <img src="${thumbnail(map)}" alt="" width="910" height="512">
            <span>${name(map, map.file.split('-')[1])}</span>
          </button>`).join('')}
        </div>
      </section>`).join('');
  }

  const landmarks = {
    B: { css: 'blue', label: '蓝门', symbol: '蓝' }
,    R: { css: 'red', label: '红门', symbol: '红' }
,    O: { css: 'exit', label: 'Boss 传送出口', symbol: '传' }
,    r: { css: 'route', label: '通道 · 可部署' }
,    f: { css: 'floor', label: '通道 · 不可部署' }
,    g: { css: 'fence', label: '围栏格 · 近战可部署，地面敌人不可通行' }
,    h: { css: 'high', label: '高台 · 远程可部署' }
,    H: { css: 'high-blocked', label: '高台 · 不可部署' }
,    '#': { css: 'obstacle', label: '障碍 · 不可部署或通行' }
,    d: { css: 'device', label: '阻隔工事', symbol: '工' }
,    p: { css: 'platform', label: '射击台 · 远程可部署', symbol: '射' }
,    m: { css: 'swamp', label: '沼泽地段' }
,    a: { css: 'special', label: '活性源石', symbol: '源' }
,    i: { css: 'special', label: '隐匿模块', symbol: '隐' }
,    u: { css: 'special', label: '优化模块', symbol: '速' }
,    '?': { css: 'unknown', label: '地块未确认', symbol: '?' }
,  };

  // The ground plane stays fixed. Rotate the direction before projecting it onto the ellipse.
  function pieceGround(fill) {
    return `<circle cx="48" cy="48" r="34" fill="${fill}" stroke="#fff" stroke-width="4"/>`;
  }

  function portraitGeometry(direction) {
    const angle = { right: 0, down: 90, left: 180, up: 270 }[direction];
    const ground = pieceGround('#354952');
    // The arc, its flared shoulders and the tip form a single silhouette with a cut-out.
    const overlay = Object.hasOwn(facing, direction) ? `<g transform="translate(48 48)"><g class="map-facing map-facing-${direction}" transform="rotate(${angle})">
      <path fill="#ff9900" fill-rule="evenodd" d="M25.46 -25.46 A36 36 0 0 1 30.5 -19.13 C32.6 -15.6 32.7 -12.3 36.1 -9.1 L45.4 0 L36.1 9.1 C32.7 12.3 32.6 15.6 30.5 19.13 A36 36 0 0 1 25.46 25.46 L21.64 21.64 A30.6 30.6 0 0 0 21.64 -21.64 Z M36.2 -2.8 L39.6 0 L36.2 2.8 Z"/>
    </g></g>` : '';
    return { cx: 48, cy: 48, size: 64, imageSize: 78, ground, overlay };
  }

  function unitPortrait(unit) {
    const { cx, cy, size, imageSize, ground, overlay } = portraitGeometry(unit.facing);
    const url = unit.operator === 'Pith' ? 'avatars/卫戍_Pith.png' : avatarUrl(unit.operator);
    return `<svg class="map-unit-ground" viewBox="0 0 96 96" aria-hidden="true">${ground}</svg>
    <span class="map-unit-portrait" style="left:${cx / 96 * 100}%;top:${cy / 96 * 100}%;width:${size / 96 * 100}%;--portrait-image:${imageSize / size * 100}%">
      <span class="map-unit-initial">${text(unit.operator.slice(0, 1))}</span>
      <img src="${text(url)}" alt="" loading="lazy" onerror="this.hidden=true">
    </span><svg class="map-unit-ring" viewBox="0 0 96 96" aria-hidden="true">${overlay}</svg>`;
  }

  function unitLabel(unit, tile) {
    const direction = facing[unit.facing];
    return text(`${unit.operator}，第 ${unit.row} 行第 ${unit.col} 列${direction ? '，朝' + direction : '，朝向未确认'}${tile ? ' · ' + tile.label : ''}`);
  }

  // Original glyphs have different transparent margins. Fit their visible tips inside the rim.
  const covenantGlyphSizes = {
    不屈: 44, 萨尔贡: 44, 阿戈尔: 48, 伊比利亚: 52, 助力: 52,
    坚守: 60, 突袭: 60, 谢拉格: 60, 协防干员: 64, 炎: 64, 莱塔尼亚: 64, 迅捷: 64,
    叙拉古: 68, 绝技: 68, 奥术: 72, 独行: 72, 调和: 72, 远见: 76, 奇迹: 76,
    投资人: 80, 维多利亚: 80, 聚合: 80,
  };

  function covenantBadge(name) {
    const fill = name === '灵巧' ? '#165957' : name === '聚合' ? '#ac5369' : '#294e62';
    const ground = pieceGround(fill);
    return { ground, imageSize: covenantGlyphSizes[name] || 56 };
  }

  function markerContent(label, direction) {
    if (label !== '灵巧' && label !== '聚合') return text(label);
    const { ground, imageSize } = covenantBadge(label);
    const { overlay } = portraitGeometry(direction);
    return `<span class="map-covenant-badge" style="--map-glyph-size:${imageSize / 96 * 100}%"><svg viewBox="0 0 96 96" aria-hidden="true">${ground}</svg>
      <img src="cov-icons/${encodeURIComponent(label)}.webp" alt="${label}" onerror="this.hidden=true"><span>${label}</span>${overlay ? `<svg class="map-marker-ring" viewBox="0 0 96 96" aria-hidden="true">${overlay}</svg>` : ''}</span>`;
  }

  function coordinateBoard(map, placements = [], side, markers = [], variant = 'normal', showGates = true) {
    const units = new Map(placements.map(unit => [`${unit.row},${unit.col}`, unit]));
    const markerByCell = new Map(markers.map(marker => [`${marker.row},${marker.col}`, marker]));
    const tiles = terrain[map.id]?.[variant];
    const columns = Array.from({ length: map.cols }, (_, i) => `<span class="map-axis">${i + 1}</span>`).join('');
    const rows = map.points.map((_, r) => {
      const cells = Array.from({ length: map.cols }, (_, c) => {
        const unit = units.get(`${r + 1},${c + 1}`);
        const marker = markerByCell.get(`${r + 1},${c + 1}`);
        const sourceCol = side === 'right' ? map.cols - c - 1 : c;
        const code = tiles?.[r]?.[sourceCol];
        const tile = !showGates && (code === 'B' || code === 'R') ? null : landmarks[code] || landmarks['?'];
        const cell = tile ? `map-cell map-cell-${tile.css}` : 'map-cell';
        if (marker) return `<span class="${cell} map-marker" title="${text(marker.label)}${facing[marker.facing] ? '，朝' + facing[marker.facing] : ''}${tile ? ' · ' + tile.label : ''}">${markerContent(marker.label, marker.facing)}</span>`;
        if (!unit) return tile ? `<span class="${cell}" title="${tile.label}">${tile.symbol || ''}</span>` : '<span class="map-cell"></span>';
        return `<span class="${cell} map-unit" title="${unitLabel(unit, tile)}">${unitPortrait(unit)}</span>`;
      }).join('');
      return `<span class="map-axis">${r + 1}</span>${cells}`;
    }).join('');
    return `<div class="map-board" style="--map-cols:${map.cols}" aria-hidden="true"><span class="map-axis">行</span>${columns}${rows}</div>`;
  }

  function landmarkLegend(map, showGates = true) {
    const data = terrain[map.id];
    const codes = data ? data.normal.concat(data.boss).join('') : '?';
    const used = showGates ? codes : codes.replace(/[BR]/g, '');
    return `<p class="map-legend">${Object.entries(landmarks).filter(([key]) => used.includes(key)).map(([, tile]) => `<span><i class="map-cell-${tile.css}" aria-hidden="true">${tile.symbol || ''}</i>${tile.label}</span>`).join('')}</p>`;
  }

  function boardVariant(plan) {
    // The snow-stealth late example also shows field 3.
    return plan.stage === 'small' || plan.stage === 'large' || plan.id === 'opus-33' ? 'boss' : 'normal';
  }

  function scenePosition(x, y) {
    return `left:${(100 * x / 488).toFixed(3)}%;top:${(100 * y / 275).toFixed(3)}%`;
  }

  function cellPosition(rows, cols, row, col) {
    const [left, right, y] = rows[row - 1];
    return scenePosition(left + (right - left) * (col - 1) / (cols - 1), y);
  }

  function desertBoard(map, variant, { side, placements = [], markers = [], summon = null, formulaBoard = false, showCoordinates = false, showLegend = true } = {}) {
    const art = formulaBoard || map.id === 'formula' || map.id.startsWith('desert-') ? DesertSwampArt : SeasonalMapArt;
    const source = formulaBoard ? terrain.formula[variant] : terrain[map.id][variant];
    const tiles = side === 'right' ? source.map(line => Array.from(line).reverse().join('')) : source;

    const units = placements.map(unit => {
      const { row, col } = unit;
      const code = tiles[row - 1][col - 1];
      return `<span class="map-unit" data-row="${row}" data-col="${col}" title="${unitLabel(unit, landmarks[code])}" style="${art.position(row, col)}">${unitPortrait(unit)}${unit.slot ? `<b class="map-unit-index">${text(unit.slot)}</b>` : ''}</span>`;
    }).join('');
    const labels = markers.map(({ row, col, label, slot, facing: direction }) => `<span class="map-marker" data-row="${row}" data-col="${col}" title="${text(label)}${facing[direction] ? '，朝' + facing[direction] : ''}" style="${art.position(row, col)}">${markerContent(label, direction)}${slot ? `<b class="map-unit-index">${text(slot)}</b>` : ''}</span>`).join('');
    const summonMark = summon ? `<span class="map-unit map-summon" title="${SUMMON_TITLE}" style="${art.position(summon[0], summon[1])}">${SUMMON_EMBLEM}</span>` : '';
    return `<div class="map-redraw">
      <div class="map-redraw-stage" aria-hidden="true">
        ${art.render(tiles, showCoordinates, map.id, side)}
        ${units || labels || summonMark ? `<div class="map-operator-layer">${units}${labels}${summonMark}</div>` : ''}
      </div>
      ${showLegend ? art.legend(variant === 'boss', tiles, map.id) : ''}
    </div>`;
  }

  function referenceAsset(plan) {
    if (plan.reference) return 'aegir-references/' + plan.reference;
    const id = plan.id.split('@')[0];
    return 'aegir-references/' + id + (id.startsWith('boss-') ? '.webp' : '.jpg');
  }

  function referenceType(plan) {
    if (plan.referenceLabel) return plan.referenceLabel;
    if (plan.id.startsWith('opus-')) return '图文原图 · 逍遥闲庭';
    if (plan.id.startsWith('video-')) return '视频截图 · 总之就是个NPC';
    return '作者评论配图 · 反物质象姆';
  }

  function sourceLinks(plan) {
    return `<a class="article-source" href="${text(plan.source)}" target="_blank" rel="noopener noreferrer">${text(plan.sourceLabel)} ↗</a>${plan.videoTime ? `<a class="article-source" href="${plan.videoSource || primaryVideo}?t=${plan.videoTime}" target="_blank" rel="noopener noreferrer">视频定位 ${Math.floor(plan.videoTime / 60)}:${String(plan.videoTime % 60).padStart(2, '0')} ↗</a>` : ''}`;
  }

  function referenceFigure(map, showGates = true) {
    const marks = map.points.flatMap((_, r) => Array.from({ length: map.cols }, (_, c) => {
      return `<span style="${cellPosition(map.points, map.cols, r + 1, c + 1)}">${r + 1}·${c + 1}</span>`;
    })).join('');
    const data = terrain[map.id];
    const gates = showGates ? data.gates.map(([x, y], i) => {
      const gate = i === 0 ? landmarks.B : landmarks.R;
      return `<b class="map-gate-pin map-gate-${gate.css}" style="${scenePosition(x, y)}" title="${gate.label}">${gate.symbol}</b>`;
    }).join('') : '';
    return `<figure class="article-figure">
      <div class="map-reference"><img src="${thumbnail(map)}" alt="${name(map)}参考图${showGates ? '，图上标有蓝门和红门' : ''}" width="910" height="512"><div aria-hidden="true">${marks}${gates}</div></div>
      <figcaption>PRTS 战场 #${data.field.slice(0, 2)} · 场地 ${data.field.slice(-1)}。标点按「行·列」读，${showGates ? '图上的门位和坐标' : '图上的坐标'}是近似标记。</figcaption>
    </figure>`;
  }

  const archiveFields = [
    { id: 'normal', label: '常规场地', variant: 'normal' }
,    { id: 'boss-left', label: 'Boss · 蓝门在左', variant: 'boss', side: 'left' }
,    { id: 'boss-right', label: 'Boss · 蓝门在右', variant: 'boss', side: 'right' }
,  ];

  function archiveField(map, field) {
    const isBoss = field.variant === 'boss';
    const refSrc = isBoss ? `map-thumbs/boss/${terrain[map.id].field.split('-')[0]}-3.webp` : thumbnail(map);
    return `<div class="map-archive-board" role="group" aria-label="${field.label}坐标示意，${map.points.length} 行 ${map.cols} 列">
      ${desertBoard(map, field.variant, { side: field.side, showCoordinates: true })}
    </div>
    <details class="map-archive-reference">
      <summary>查看${isBoss ? ' Boss' : '常规'}场地原图</summary>
      <figure>
        <img src="${refSrc}" alt="${name(map)}${isBoss ? ' Boss' : '常规'}场地参考图" width="910" height="512" loading="lazy">
        <figcaption>PRTS 战场 ${terrain[map.id].field.split('-')[0]} · 场地 ${isBoss ? '3' : terrain[map.id].field.split('-')[1]}${field.side === 'right' ? '。原图为蓝门在左的版本，上方坐标图为蓝门在右的镜像。' : ''}</figcaption>
      </figure>
    </details>`;
  }

  function detail(id) {
    const map = byId(id);
    if (!map) return '<p class="dp-empty">没有找到该地图。</p>';
    return `<section class="map-detail" data-archive-map="${id}">
      <h2>${name(map)}</h2>
      <div class="map-field-controls" role="group" aria-label="选择场地">
        ${archiveFields.map((field, i) => `<button type="button" data-map-field="${field.id}" aria-pressed="${i === 0}" aria-controls="map-archive-field">${field.label}</button>`).join('')}
      </div>
      <div class="map-archive-field" id="map-archive-field">${archiveField(map, archiveFields[0])}</div>
    </section>`;
  }

  function switchArchiveField(button) {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const detail = button.closest('[data-archive-map]');
    const field = archiveFields.find(entry => entry.id === button.dataset.mapField);
    detail.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    detail.querySelector('.map-archive-field').innerHTML = archiveField(byId(detail.dataset.archiveMap), field);
  }

  function mirroredView(map, plan) {
    const flip = unit => ({
      ...unit
,      col: map.cols + 1 - unit.col
,      facing: unit.facing === 'left' ? 'right' : unit.facing === 'right' ? 'left' : unit.facing
,    });
    return {
      ...plan
,      side: plan.side === 'right' ? undefined : 'right'
,      placements: plan.placements?.map(flip)
,      summon: plan.summon ? [plan.summon[0], map.cols + 1 - plan.summon[1]] : null
,      markers: plan.markers?.map(flip)
,    };
  }

  function formulaFormation(plan) {
    const occupied = [...plan.placements, ...(plan.markers || []), ...(plan.summon ? [{ row: plan.summon[0], col: plan.summon[1] }] : [])];
    const minRow = Math.min(...occupied.map(unit => unit.row));
    const minCol = Math.min(...occupied.map(unit => unit.col));
    const rows = Math.max(...occupied.map(unit => unit.row)) - minRow + 1;
    const cols = Math.max(...occupied.map(unit => unit.col)) - minCol + 1;
    const position = (row, col) => 'left:' + (col - minCol + .5) / cols * 100 + '%;top:' + (row - minRow + .5) / rows * 100 + '%';
    const units = plan.placements.map(unit => `<span class="map-unit" data-row="${unit.row}" data-col="${unit.col}" title="${unitLabel(unit)}" style="${position(unit.row, unit.col)}">${unitPortrait(unit)}${unit.slot ? `<b class="map-unit-index">${text(unit.slot)}</b>` : ''}</span>`).join('');
    const markers = (plan.markers || []).map(marker => `<span class="map-marker" data-row="${marker.row}" data-col="${marker.col}" title="${text(marker.label)}${facing[marker.facing] ? '，朝' + facing[marker.facing] : ''}" style="${position(marker.row, marker.col)}">${markerContent(marker.label, marker.facing)}${marker.slot ? `<b class="map-unit-index">${text(marker.slot)}</b>` : ''}</span>`).join('');
    const summon = plan.summon ? `<span class="map-unit map-summon" title="${SUMMON_TITLE}" style="${position(...plan.summon)}">${SUMMON_EMBLEM}</span>` : '';
    return `<div class="map-formula" style="--formula-cols:${cols};aspect-ratio:${cols}/${rows}"><div class="map-operator-layer">${units}${markers}${summon}</div></div>`;
  }

  function displayPlanTitle(plan) {
    const parts = plan.title.split(' · ');
    if (parts[0] === 'Pith') parts.shift();
    return parts.length > 1 ? parts.slice(1).join(' · ') : parts[0];
  }

  function mapFormulaReference(plan) {
    if (!plan.id.startsWith('derived-')) return;
    return resolvePlan(`large-${plan.mapId}-base`);
  }

  function groupSmallBosses(entries) {
    const groups = new Map();
    for (const plan of entries) {
      const boss = plan.bosses?.[0] || plan.id;
      if (!groups.has(boss)) groups.set(boss, []);
      groups.get(boss).push(plan);
    }
    return [...groups.values()].flat();
  }

  function planCard(map, plan, mirrored = false, preview = false) {
    const indexed = !plan.placements?.length;
    const variant = boardVariant(plan);
    const view = mirrored ? mirroredView(map, plan) : plan;
    const isFormula = map.id === 'formula';
    const placements = indexed ? '' : `<figure>${isFormula ? formulaFormation(view) : desertBoard(map, variant, { ...view, showLegend: false })}<figcaption>
      <ul>${view.placements.map(p => `<li>${p.slot ? text(p.slot) + ' ' : ''}${text(p.operator)} · 第 ${p.row} 行第 ${p.col} 列 · ${p.facing ? '朝' + facing[p.facing] : '朝向未确认'}</li>`).join('')}${(view.markers || []).map(marker => `<li>${marker.slot ? text(marker.slot) + ' ' : ''}${text(marker.label)} · 第 ${marker.row} 行第 ${marker.col} 列${facing[marker.facing] ? ' · 朝' + facing[marker.facing] : ''}</li>`).join('')}</ul>
    </figcaption></figure>`;
    const notes = plan.notes || (plan.note ? [plan.note] : []);
    const authorNotes = notes.length ? `<aside class="map-plan-notes" aria-label="备注"><h6>备注</h6><ul>${notes.map(note => `<li>${text(note)}</li>`).join('')}</ul></aside>` : '';
    const content = `<div class="map-plan-content${isFormula ? ' map-plan-formula' : ''}">${placements}${authorNotes}</div>`;
    const bosses = plan.bosses?.map(text).join(' / ') || '';
    const mirrorable = !indexed && (plan.stage === 'large' || (preview && !isFormula && plan.stage === 'small' &&
      notes.some(note => /可左右镜像|右侧建议镜像/.test(note))));
    const mapReference = preview ? mapFormulaReference(plan) : undefined;
    const title = displayPlanTitle(plan);
    const planTitle = preview && mirrored && plan.stage === 'small'
      ? title.replace(/ · 左侧$/, ' · 右侧（镜像）') : title;
    const badge = indexed ? `<span>${plan.referenceLabel ? '原图站位' : '暂无坐标图'}</span>` : '';
    const mirrorButton = mirrorable ? `<button type="button" class="map-mirror" data-plan-mirror="${plan.id}" aria-pressed="${mirrored}">${mirrored ? '还原' : '镜像'}</button>` : '';
    return `<section class="map-plan" data-plan-id="${plan.id}">
      ${bosses || indexed || mirrorable ? `<div class="map-plan-head"><span>${bosses}</span><span class="map-plan-head-tools">${badge}${mirrorButton}</span></div>` : ''}
      <h5>${text(planTitle)}</h5>${content}
      ${mirrored ? (preview && plan.stage === 'small'
        ? '<p class="map-help">镜像视图：格位和朝向已翻转。备注与原图沿用原方案。</p>'
        : '<p class="map-help">镜像视图：大型 Boss 左右完全镜像，站位与地图已同步翻转。</p>') : ''}
      ${plan.side === 'right' && !indexed && !mirrored ? '<p class="map-help">右侧方案的行列从当前视图左上角起算。</p>' : ''}
      ${indexed && !plan.referenceLabel ? '<p class="map-help">可打开原图查看干员格位与朝向。</p>' : ''}
      <div class="map-plan-actions">
        <button type="button" class="map-open-reference" data-map-reference="${mapReference?.id ?? plan.id}" aria-haspopup="dialog">查看原图</button>
        ${mapReference
          ? `<button type="button" class="map-open-reference" data-map-reference="${plan.id}" aria-haspopup="dialog">通用公式原图</button><span class="map-reference-context">本图原图展示该地图的基础摆法，完整的 Boss 对策见站位图与通用公式原图。</span>`
          : `<span>${referenceType(plan)}</span>`}
      </div>
    </section>`;
  }

  /* ===================== AEGIR-HP-001 阿戈尔血量面板 =====================
     白值、模组与潜能数据来源：research/阿戈尔研究/阿戈尔白值及算法.md（维护者实测）。
     生命值 = (白值 + 模组固定值 + 潜能固定值)
              × (1 + (幽灵鲨天赋一[只作用于幽灵鲨] + 35 + 层数 + 归溟天赋一[持有归溟幽灵鲨]) / 100，加算) × 练度乘算；
     模组与潜能固定值只作用于白值段，练度加成在盟约之后乘算，与局内精锐状态无关。
     能承受吞噬次数 = floor(生命值 / 5000)。 */
  const AEGIR_OPS = [
    { id: 'specter', name: '幽灵鲨', tier: 1, hp: [1878, 2380], modules: [['无模组', 0], ['精锐X模组（无效果）', 0]], talent: [12, 5, 2], deploy: [1, 2], deepsea: true }
,    { id: 'andreana', name: '安哲拉', tier: 2, hp: [1163, 1403], modules: [['无模组', 0], ['精锐X模组', 70]], deepsea: true }
,    { id: 'skadi', name: '斯卡蒂', tier: 3, hp: [2938, 3553], modules: [['无模组', 0], ['精锐X模组', 200], ['精锐Y模组', 300]], deploy: [4, 8], deepsea: true }
,    { id: 'gluu', name: '深巡', tier: 3, hp: [2334, 3020], modules: [['无模组', 0], ['精锐X模组（无效果）', 0]] }
,    { id: 'specter-alter', name: '归溟幽灵鲨', tier: 4, hp: [2214, 2604], modules: [['无模组', 0], ['精锐X模组', 200], ['精锐Y模组', 200], ['精锐特限模组', 240]], deepsea: true }
,    { id: 'mizuki', name: '水月', tier: 4, hp: [1336, 1336], modules: [['无模组', 0], ['精锐X模组', 120], ['精锐Y模组（无效果）', 0], ['精锐特限模组', 140]] }
,    { id: 'gladiia', name: '歌蕾蒂娅', tier: 5, hp: [1754, 2122], modules: [['无模组', 0], ['精锐X模组', 110]], deepsea: true }
,    { id: 'ulpianus', name: '乌尔比安', tier: 5, hp: [4697, 5575], modules: [['无模组', 0], ['精锐X模组', 330], ['精锐Y模组', 360]], potentialHp: [3, 250], deepsea: true }
,    { id: 'skadi-alter', name: '浊心斯卡蒂', tier: 6, hp: [1202, 1468], modules: [['无模组', 0], ['精锐X模组', 84]] }
,    { id: 'clementsa', name: '克莱门莎', tier: 6, hp: [2040, 2491], modules: [['无模组', 0]] }
,  ];
  const AEGIR_TRAINING = [[0, '无加成', 1], [1, '精二1级+', 1.05], [2, '精二60级+', 1.1]];
  const AEGIR_STORE_KEY = 'wsxy_aegir_hp_v1';

  function aegirDefaultStore() {
    return {
      layers: 0,
      deploy: false,
      covenant: true,
      drawerH: null,
      kernel: false,
      temp: 0,
      ops: Object.fromEntries(AEGIR_OPS.map(op => [op.id, { state: 'normal', module: 0, potential: 1, training: 0 }]))
,    };
  }

  function aegirLoadStore() {
    const fallback = aegirDefaultStore();
    try {
      const raw = localStorage.getItem(AEGIR_STORE_KEY);
      if (!raw) return fallback;
      const saved = JSON.parse(raw);
      const store = aegirDefaultStore();
      store.layers = Math.min(600, Math.max(0, Math.round(Number(saved.layers) || 0)));
      store.deploy = saved.deploy === true;
      store.covenant = saved.covenant !== false;
      store.kernel = saved.kernel === true;
      if (Number.isFinite(Number(saved.drawerH)) && Number(saved.drawerH) >= 48) store.drawerH = Number(saved.drawerH);
      store.temp = Math.min(600, Math.max(0, Math.round(Number(saved.temp) || 0)));
      if (saved.ops && typeof saved.ops === 'object') {
        for (const op of AEGIR_OPS) {
          const s = saved.ops[op.id];
          if (!s) continue;
          store.ops[op.id] = {
            state: s.state === 'elite' ? 'elite' : 'normal'
,            module: Math.min(op.modules.length - 1, Math.max(0, Math.round(Number(s.module) || 0)))
,            potential: Math.min(6, Math.max(1, Math.round(Number(s.potential) || 1)))
,            training: [0, 1, 2].includes(s.training) ? s.training : 0
,          };
        }
      }
      return store;
    } catch {
      return fallback;
    }
  }

  const aegirStore = typeof window === 'undefined' ? aegirDefaultStore() : aegirLoadStore();
  function aegirSaveStore() {
    try { localStorage.setItem(AEGIR_STORE_KEY, JSON.stringify(aegirStore)); } catch { /* 隐私模式下忽略 */ }
  }

  function aegirTempLayers() {
    return Math.max(0, Math.round(aegirStore.temp));
  }

  function aegirCalc(opId, override = {}) {
    const op = AEGIR_OPS.find(item => item.id === opId);
    if (!op) return null;
    const s = { ...aegirStore.ops[opId], ...override };
    const elite = s.state === 'elite';
    const module = op.modules[s.module] || op.modules[0];
    const moduleHp = elite ? module[1] : 0;
    const potentialHp = op.potentialHp && s.potential >= op.potentialHp[0] ? op.potentialHp[1] : 0;
    const white = (elite ? op.hp[1] : op.hp[0]) + moduleHp + potentialHp;
    const talentPct = op.talent ? op.talent[0] + (s.potential >= op.talent[1] ? op.talent[2] : 0) : 0;
    const layers = Number.isFinite(override.layers) ? override.layers : Math.max(0, Math.round(aegirStore.layers)) + aegirTempLayers();
    const kernelPct = (override.kernel === undefined ? aegirStore.kernel : override.kernel) && op.deepsea ? 20 : 0;
    const covOn = override.cov === undefined ? aegirStore.covenant : override.cov;
    const covMult = 1 + (talentPct + (covOn ? 35 + layers : 0) + kernelPct) / 100;
    const training = (AEGIR_TRAINING[s.training] || AEGIR_TRAINING[0])[2];
    const hp = Math.floor(white * covMult * training);
    return {
      hp
,      eat: Math.floor(hp / 5000)
,      layers
,      detail: {
        base: elite ? op.hp[1] : op.hp[0]
,        moduleHp
,        potentialHp
,        opTalent: op.talent
,        talentPct
,        covMult
,        kernelPct
,        covOn
,        trainingMult: training
,        trainingLabel: (AEGIR_TRAINING[s.training] || AEGIR_TRAINING[0])[1]
,        potential: s.potential
,      }
,    };
  }

  function mountHpDialog(container, ctx) {
    container.insertAdjacentHTML('beforeend', `
      <section class="map-hp-view" data-v="bold" hidden tabindex="-1" aria-label="血量计算器" title="">
        <div class="map-hp-head" data-hp-resize>
          <span class="map-hp-grip" aria-hidden="true"></span>
          <button type="button" class="map-hp-close" data-hp-back><span>收起</span></button>
        </div>
        <div class="map-hp-body" data-hp-body>
        <div class="map-hp-panel">
          <div class="map-hp-controls">
            <div class="map-hp-layer-group" data-hp-layer-group>
              <button type="button" class="map-hp-temp" data-hp-cov role="switch" aria-checked="true">
                <span>阿戈尔：</span><b data-hp-cov-value>0</b>
              </button>
              <span class="map-hp-layer-range"><input type="range" min="0" max="600" step="1" data-hp-layer-range aria-label="盟约层数滑条，与阿戈尔气泡联动"></span>
            </div>
            <button type="button" class="map-hp-temp" data-hp-temp role="switch" aria-checked="false" aria-description="部署叠加：点亮后悬停滚轮或方向键调整层数，未点亮时不生效">
              <span>部署叠加：</span><b data-hp-temp-value>+0</b>
            </button>
            <button type="button" class="map-hp-tool" data-hp-kernel aria-pressed="false" aria-description="编队拥有归溟幽灵鲨时，深海猎人生命值 +20%">持有归溟幽灵鲨</button>
            <button type="button" class="map-hp-tool map-hp-tool-strong" data-hp-training>练度设置</button>
          </div>
          <div class="map-hp-ops" data-hp-ops role="group" aria-label="阿戈尔干员生命值，点击头像切换普通／精锐">
            ${AEGIR_OPS.map(op => `
              <button type="button" class="map-hp-op" data-hp-op="${op.id}">
                <span class="map-hp-op-avatar"><img src="${avatarUrl(op.name)}" alt="" draggable="false" loading="lazy" onerror="this.hidden=true"></span>
                <span class="map-hp-op-name">${text(op.name)}<i style="--tier: var(--tier-${op.tier}, currentColor)">${op.tier} 阶</i></span>
                <span class="map-hp-op-hprow"><b class="map-hp-op-hp" data-hp-hp>0</b><span class="map-hp-op-eat map-hp-eat-0" data-hp-eat>×0</span></span>
                <span class="map-hp-op-formula" data-hp-formula></span>
              </button>`).join('')}
          </div>
          <p class="map-help">血量按「(白值＋模组＋潜能固定值) × (盟约＋幽灵鲨天赋一＋归溟天赋一，加算) × 练度」计算：幽灵鲨的天赋只作用于幽灵鲨本人，模组只在精锐状态生效；×N 为还能承受的吞噬次数（每次吞噬固定 5000 点伤害）。头像蓝边为普通状态，金边为精锐。「阿戈尔」气泡点亮时盟约加成才生效（含基础 35% 与层数），悬停滚轮或方向键调层数；「部署叠加」点亮后悬停滚轮或方向键调整，未点亮时不生效。</p>
        </div>
        </div>
      </section>
      <dialog class="map-hp-training" aria-labelledby="aegir-hp-training-title" title="">
        <header class="map-hp-head">
          <button type="button" class="map-hp-nav" data-hp-train-back hidden aria-label="返回干员列表">‹</button>
          <div class="map-hp-title"><h3 id="aegir-hp-training-title" tabindex="-1">练度设置</h3><p data-hp-train-sub></p></div>
          <button type="button" class="map-open-reference" data-hp-train-close>完成</button>
        </header>
        <div class="map-hp-train-body" data-hp-train-body></div>
      </dialog>`);

    const view = container.querySelector('.map-hp-view');
    const covChip = view.querySelector('[data-hp-cov]');
    const covValue = view.querySelector('[data-hp-cov-value]');
    const tempChip = view.querySelector('[data-hp-temp]');
    const tempValue = view.querySelector('[data-hp-temp-value]');
    const layerRange = view.querySelector('[data-hp-layer-range]');
    const layerGroup = view.querySelector('[data-hp-layer-group]');
    const viewBody = view.querySelector('[data-hp-body]');
    const kernelBtn = view.querySelector('[data-hp-kernel]');
    const opsGrid = view.querySelector('[data-hp-ops]');
    const trainDialog = container.querySelector('.map-hp-training');
    const trainBody = trainDialog.querySelector('[data-hp-train-body]');
    const trainBack = trainDialog.querySelector('[data-hp-train-back]');
    const trainSub = trainDialog.querySelector('[data-hp-train-sub]');
    let currentOps = new Set();
    let trainOpId = null;
    let hpOpener = null;

    function eatClass(eat) {
      return eat >= 5 ? 'map-hp-eat-5' : eat >= 3 ? 'map-hp-eat-3' : eat >= 1 ? 'map-hp-eat-1' : 'map-hp-eat-0';
    }

    function renderLayer() {
      covValue.textContent = aegirStore.layers;
      layerRange.value = String(aegirStore.layers);
      covChip.setAttribute('aria-checked', String(aegirStore.covenant));
      const temp = aegirTempLayers();
      tempValue.textContent = '+' + temp;
      tempChip.setAttribute('aria-checked', String(aegirStore.deploy));
      covChip.setAttribute('aria-description', aegirStore.covenant
        ? `阿戈尔盟约加成：基础 35%＋层数 ${aegirStore.layers}%${temp > 0 ? '，含部署叠加 ' + temp : ''}；点击熄灭后无盟约加成`
        : '盟约气泡已熄灭：无基础与层数加成；点击点亮');
      kernelBtn.setAttribute('aria-pressed', String(aegirStore.kernel));
    }

    function opFormula(op, res) {
      const d = res.detail;
      const whiteParts = [String(d.base)];
      if (d.moduleHp) whiteParts.push('＋' + d.moduleHp);
      if (d.potentialHp) whiteParts.push('＋' + d.potentialHp);
      const whiteText = whiteParts.join('');
      const factors = [['白值 ' + whiteParts[0], ...whiteParts.slice(1)],
        ['× 盟约 ' + d.covMult.toFixed(2), '（' + res.layers + ' 层）'], ['× 练度 ' + d.trainingMult.toFixed(2)]];
      const covBits = [];
      if (d.talentPct) covBits.push(`幽灵鲨天赋一 ${d.talentPct}%（只作用于幽灵鲨）`);
      if (d.covOn) {
        covBits.push('基础 35%');
        covBits.push(`层数 ${res.layers}%`);
      } else {
        covBits.push('盟约气泡未点亮，无基础与层数加成');
      }
      if (d.kernelPct) covBits.push('归溟天赋一 20%');
      const tipBits = ['白值 ' + whiteText + (d.moduleHp || d.potentialHp ? '（基础白值＋模组＋潜能固定值）' : '')];
      tipBits.push(`盟约 ${d.covMult.toFixed(2)}（${covBits.join('＋')}，各部分加算）`);
      tipBits.push(`练度 ${d.trainingMult.toFixed(2)}（${d.trainingLabel}）`);
      return { factors, tip: tipBits.join('；') };
    }

    function renderOps() {
      for (const op of AEGIR_OPS) {
        const cell = opsGrid.querySelector(`[data-hp-op="${op.id}"]`);
        if (!cell) continue;
        const res = aegirCalc(op.id);
        cell.classList.toggle('elite', aegirStore.ops[op.id].state === 'elite');
        cell.classList.toggle('in-plan', currentOps.has(op.name));
        cell.querySelector('[data-hp-hp]').textContent = res.hp.toLocaleString('en-US');
        const eat = cell.querySelector('[data-hp-eat]');
        eat.textContent = '×' + res.eat;
        eat.className = 'map-hp-op-eat ' + eatClass(res.eat);
        const { factors, tip } = opFormula(op, res);
        const formulaEl = cell.querySelector('[data-hp-formula]');
        formulaEl.innerHTML = factors.map(parts => `<span>${parts.map(part => `<span>${text(part)}</span>`).join('<wbr>')}</span>`).join(' ');
        cell.setAttribute('aria-description', '点击切换普通／精锐；' + tip);
      }
    }

    function setLayers(value) {
      aegirStore.layers = Math.min(600, Math.max(0, Math.round(value)));
      aegirSaveStore();
      renderLayer();
      renderOps();
    }

    function adjustTemp(delta) {
      aegirStore.temp = Math.min(600, Math.max(0, aegirStore.temp + delta));
      aegirSaveStore();
      renderLayer();
      renderOps();
    }

    covChip.addEventListener('click', () => {
      aegirStore.covenant = !aegirStore.covenant;
      aegirSaveStore();
      renderLayer();
      renderOps();
    });
    layerGroup.addEventListener('wheel', event => {
      event.preventDefault();
      event.stopPropagation();
      const step = event.shiftKey ? 10 : 1;
      setLayers(aegirStore.layers + (event.deltaY < 0 ? step : -step));
    }, { passive: false });
    covChip.addEventListener('keydown', event => {
      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault();
        setLayers(aegirStore.layers + (event.key === 'ArrowUp' ? 1 : -1) * (event.shiftKey ? 10 : 1));
      }
    });
    layerRange.addEventListener('input', () => setLayers(Number(layerRange.value)));

    tempChip.addEventListener('click', () => {
      aegirStore.deploy = !aegirStore.deploy;
      aegirSaveStore();
      renderLayer();
    });
    tempChip.addEventListener('wheel', event => {
      if (!aegirStore.deploy) return;
      event.preventDefault();
      event.stopPropagation();
      adjustTemp((event.deltaY < 0 ? 1 : -1) * (event.shiftKey ? 10 : 1));
    }, { passive: false });
    tempChip.addEventListener('keydown', event => {
      if (!aegirStore.deploy) return;
      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault();
        adjustTemp((event.key === 'ArrowUp' ? 1 : -1) * (event.shiftKey ? 10 : 1));
      }
    });

    kernelBtn.addEventListener('click', () => {
      aegirStore.kernel = !aegirStore.kernel;
      aegirSaveStore();
      renderLayer();
      renderOps();
    });

    opsGrid.addEventListener('click', event => {
      const cell = event.target.closest('[data-hp-op]');
      if (!cell) return;
      const s = aegirStore.ops[cell.dataset.hpOp];
      s.state = s.state === 'elite' ? 'normal' : 'elite';
      aegirSaveStore();
      renderOps();
    });

    function trainSummary(op) {
      const s = aegirStore.ops[op.id];
      return `${AEGIR_TRAINING[s.training][1]} · 潜能 ${s.potential} · ${(op.modules[s.module] || op.modules[0])[0]}`;
    }

    function renderTrainGrid() {
      trainOpId = null;
      trainBack.hidden = true;
      trainSub.textContent = '点击头像进入干员，设置练度、潜能与模组。练度加成与盟约乘算，外部养成与局内普通／精锐无关。';
      trainBody.innerHTML = `<div class="map-hp-train-grid">${AEGIR_OPS.map(op => `
        <button type="button" class="map-hp-train-card" data-hp-train-op="${op.id}">
          <span class="map-hp-op-avatar${aegirStore.ops[op.id].state === 'elite' ? ' elite' : ''}"><img src="${avatarUrl(op.name)}" alt="" loading="lazy" onerror="this.hidden=true"></span>
          <span class="map-hp-train-name">${text(op.name)}</span>
          <small>${text(trainSummary(op))}</small>
        </button>`).join('')}</div>`;
    }

    function renderTrainEditor() {
      const op = AEGIR_OPS.find(item => item.id === trainOpId);
      if (!op) { renderTrainGrid(); return; }
      trainBack.hidden = false;
      trainSub.textContent = `${op.tier} 阶 · 普通白值 ${op.hp[0]} · 精锐白值 ${op.hp[1]}`;
      const s = aegirStore.ops[op.id];
      const group = (field, options, current) => options.map(([value, label, note]) =>
        `<button type="button" class="map-hp-train-opt${current === value ? ' active' : ''}" data-hp-train-set="${field}:${value}">${text(label)}${note ? `<small>${text(note)}</small>` : ''}</button>`).join('');
      const modules = op.modules.map(([label, hp], index) => [index, label, hp ? '+' + hp : null]);
      const potentials = [1, 2, 3, 4, 5, 6].map(value => [value, String(value), op.potentialHp && value === op.potentialHp[0] ? '+' + op.potentialHp[1] : null]);
      trainBody.innerHTML = `
        <div class="map-hp-train-editor">
          <div class="map-hp-train-op">
            <span class="map-hp-op-avatar${s.state === 'elite' ? ' elite' : ''}"><img src="${avatarUrl(op.name)}" alt="" onerror="this.hidden=true"></span>
            <b>${text(op.name)}</b>
          </div>
          <div class="map-hp-train-row" role="group" aria-label="练度">
            <h4>练度 <small>乘算，与盟约加成无关</small></h4>
            ${group('training', AEGIR_TRAINING.map(([value, label]) => [value, label]), s.training)}
          </div>
          <div class="map-hp-train-row" role="group" aria-label="潜能">
            <h4>潜能</h4>
            ${group('potential', potentials, s.potential)}
          </div>
          <div class="map-hp-train-row" role="group" aria-label="模组">
            <h4>模组 <small>仅精锐状态生效</small></h4>
            ${group('module', modules, s.module)}
          </div>
          ${op.talent ? `<p class="map-help">天赋一：生命上限 +${op.talent[0]}%，潜能五起额外 +${op.talent[2]}%（与盟约加算，只作用于幽灵鲨本人）。</p>` : ''}
          ${op.potentialHp ? `<p class="map-help">潜能 ${op.potentialHp[0]}：生命 +${op.potentialHp[1]}。</p>` : ''}
          ${op.deploy ? `<p class="map-help">部署时叠加阿戈尔层数：普通 +${op.deploy[0]}，精锐 +${op.deploy[1]}（主面板「部署叠加」气泡）。</p>` : ''}
        </div>`;
    }

    view.querySelector('[data-hp-training]').addEventListener('click', () => {
      renderTrainGrid();
      trainDialog.showModal();
    });
    trainDialog.querySelector('[data-hp-train-close]').addEventListener('click', () => trainDialog.close());
    trainBack.addEventListener('click', renderTrainGrid);
    trainDialog.addEventListener('click', event => { if (event.target === trainDialog) trainDialog.close(); });
    trainBody.addEventListener('click', event => {
      const card = event.target.closest('[data-hp-train-op]');
      if (card) { trainOpId = card.dataset.hpTrainOp; renderTrainEditor(); return; }
      const opt = event.target.closest('[data-hp-train-set]');
      if (!opt || !trainOpId) return;
      const [field, value] = opt.dataset.hpTrainSet.split(':');
      aegirStore.ops[trainOpId][field] = Number(value);
      aegirSaveStore();
      renderTrainEditor();
      renderOps();
    });

    let drawerAnimation = null;
    let drawerClosing = false;
    let dragState = null;
    let suppressClickUntil = 0;
    const drawerStyle = getComputedStyle(view);
    const drawerMinHeight = () => parseFloat(drawerStyle.getPropertyValue('--hp-min-height'));
    let expandedHeight = drawerMinHeight();
    const drawerMaxHeight = () => expandedHeight;
    const setDrawerHeight = height => {
      const bounded = Math.max(drawerMinHeight(), Math.min(drawerMaxHeight(), height));
      view.style.height = bounded + 'px';
      return bounded;
    };
    const sizeDrawer = (expand = false) => {
      if (view.hidden) return;
      const readingArea = view.closest('.dp-body');
      const filters = container.querySelector('.map-filters');
      if (!readingArea || !filters) return;
      const wasExpanded = view.offsetHeight >= expandedHeight - 1;
      const bodyStyle = getComputedStyle(viewBody);
      const contentHeight = view.querySelector('.map-hp-panel').offsetHeight +
        parseFloat(bodyStyle.paddingTop) + parseFloat(bodyStyle.paddingBottom);
      const readingBounds = readingArea.getBoundingClientRect();
      const available = Math.min(readingBounds.bottom, window.innerHeight) -
        Math.max(readingBounds.top, filters.getBoundingClientRect().bottom) -
        parseFloat(drawerStyle.getPropertyValue('--hp-edge-gap'));
      expandedHeight = Math.max(drawerMinHeight(), Math.min(available,
        view.firstElementChild.offsetHeight + contentHeight +
        parseFloat(drawerStyle.borderTopWidth) + parseFloat(drawerStyle.borderBottomWidth)));
      view.style.setProperty('--hp-expanded-height', expandedHeight + 'px');
      view.style.setProperty('--hp-bottom-inset', getComputedStyle(readingArea).paddingBottom);
      setDrawerHeight(expand || wasExpanded ? expandedHeight : aegirStore.drawerH || expandedHeight);
    };
    const stopDrawerAnimation = () => {
      if (drawerAnimation) drawerAnimation.cancel();
      drawerAnimation = null;
    };
    const animateDrawer = (closing, complete, startTop = view.getBoundingClientRect().top) => {
      stopDrawerAnimation();
      const bounds = view.getBoundingClientRect();
      const offset = startTop === null ? bounds.height : startTop - bounds.top;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { complete(); return; }
      const animation = view.animate([
        { transform: `translateY(${offset}px)` },
        { transform: closing ? 'translateY(100%)' : 'translateY(0)' }
      ], { duration: closing ? 180 : 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
      drawerAnimation = animation;
      animation.onfinish = () => {
        if (drawerAnimation !== animation) return;
        drawerAnimation = null;
        complete();
      };
    };
    function back() {
      if (view.hidden || drawerClosing) return;
      drawerClosing = true;
      dragState = null;
      view.classList.remove('is-dragging');
      animateDrawer(true, () => {
        view.hidden = true;
        if (hpOpener && hpOpener.isConnected) hpOpener.focus();
        hpOpener = null;
      });
    }

    function open(planId, opener) {
      const startTop = view.hidden ? null : view.getBoundingClientRect().top;
      drawerClosing = false;
      hpOpener = opener || null;
      if (planId) {
        const base = resolvePlan(planId);
        currentOps = new Set(base && base.placements ? base.placements.map(unit => unit.operator) : []);
      } else {
        currentOps = new Set();
      }
      if (document.getSelection) document.getSelection().removeAllRanges();
      view.hidden = false;
      renderLayer();
      renderOps();
      sizeDrawer(true);
      aegirStore.drawerH = setDrawerHeight(drawerMaxHeight());
      aegirSaveStore();
      animateDrawer(false, () => {}, startTop);
    }
    function toggle() {
      if (view.hidden || drawerClosing || (!drawerAnimation && view.getBoundingClientRect().height <= drawerMinHeight() + 0.01)) open(null, null);
      else back();
    }
    view.querySelector('[data-hp-back]').addEventListener('click', back);
    view.addEventListener('keydown', event => {
      if (trainDialog.open || event.target.matches('input')) return;
      if (event.key === 'Escape') { event.preventDefault(); back(); }
    });
    view.addEventListener('focusin', event => {
      if (!view.hidden && event.target.getBoundingClientRect().bottom > view.getBoundingClientRect().bottom) {
        setDrawerHeight(drawerMaxHeight());
      }
    });
    view.addEventListener('wheel', event => {
      if (event.ctrlKey || event.metaKey || event.target.closest('[data-hp-layer-group], [data-hp-temp]')) return;
      event.preventDefault();
      viewBody.scrollTop += event.deltaY;
    }, { passive: false });
    view.addEventListener('dragstart', event => event.preventDefault());
    view.addEventListener('click', event => {
      if (event.detail && performance.now() < suppressClickUntil) {
        event.stopImmediatePropagation();
        event.preventDefault();
      }
    }, true);
    view.addEventListener('pointerdown', event => {
      if (view.hidden || event.button !== 0 || !event.isPrimary) return;
      if (event.target.closest('input, a, summary, [data-hp-layer-range]')) return;
      suppressClickUntil = 0;
      const startTop = view.getBoundingClientRect().top;
      stopDrawerAnimation();
      const bounds = view.getBoundingClientRect();
      setDrawerHeight(bounds.height - (startTop - bounds.top));
      drawerClosing = false;
      dragState = {
        x: event.clientX, y: event.clientY, h: view.getBoundingClientRect().height,
        moved: false, id: event.pointerId, samples: [{ y: event.clientY, t: event.timeStamp }],
        touchBody: event.pointerType === 'touch' && viewBody.contains(event.target),
        scrollTop: viewBody.scrollTop, mode: null
      };
      // Capture on the original target so a stationary press still clicks its button.
      event.target.setPointerCapture(event.pointerId);
    });
    const samplePointer = event => {
      const samples = dragState.samples;
      samples.push({ y: event.clientY, t: event.timeStamp });
      while (samples.length > 2 && samples[1].t < event.timeStamp - 120) samples.shift();
    };
    view.addEventListener('pointermove', event => {
      if (!dragState || event.pointerId !== dragState.id) return;
      const dx = event.clientX - dragState.x;
      const dy = event.clientY - dragState.y;
      samplePointer(event);
      if (!dragState.moved && Math.hypot(dx, dy) > 6) {
        dragState.moved = true;
        dragState.mode = Math.abs(dy) >= Math.abs(dx) ? 'drawer' : 'horizontal';
        // Long content can be swiped only when fully open; the header always drags the drawer.
        if (dragState.mode === 'drawer' && dragState.touchBody && dragState.h >= drawerMaxHeight() - 1 &&
            (dragState.scrollTop > 0 || dy < 0)) dragState.mode = 'content';
        view.classList.add('is-dragging');
      }
      if (!dragState.moved) return;
      event.preventDefault();
      if (dragState.mode === 'content') viewBody.scrollTop = dragState.scrollTop - dy;
      if (dragState.mode === 'drawer') setDrawerHeight(dragState.h - dy);
    });
    const endDrawerDrag = event => {
      if (!dragState || event.pointerId !== dragState.id) return;
      const state = dragState;
      if (event.type === 'pointerup') samplePointer(event);
      dragState = null;
      view.classList.remove('is-dragging');
      if (!state.moved) return;
      // The compatibility click arrives after pointerup, including on dragged operator buttons.
      suppressClickUntil = performance.now() + 400;
      if (state.mode !== 'drawer') return;
      const first = state.samples[0];
      const last = state.samples[state.samples.length - 1];
      const distance = last.y - first.y;
      const velocity = distance / Math.max(1, last.t - first.t);
      if (event.type === 'pointerup' && distance > 28 && velocity > 0.75 &&
          event.timeStamp - state.samples[state.samples.length - 2].t < 100) {
        back();
      } else {
        aegirStore.drawerH = Math.round(view.getBoundingClientRect().height);
        aegirSaveStore();
      }
    };
    view.addEventListener('pointerup', endDrawerDrag);
    view.addEventListener('pointercancel', endDrawerDrag);
    view.addEventListener('lostpointercapture', endDrawerDrag);
    const drawerResize = new ResizeObserver(() => sizeDrawer());
    drawerResize.observe(view.querySelector('.map-hp-panel'));
    drawerResize.observe(document.getElementById('dp-body'));

    renderLayer();
    renderOps();

    return { open, back, toggle };
  }
  function mountReferenceViewer(container) {
    container.insertAdjacentHTML('beforeend', `<dialog class="map-image-dialog" aria-labelledby="aegir-image-title">
      <header><h3 id="aegir-image-title"></h3><button type="button" class="map-open-reference" data-image-close autofocus>关闭</button></header>
      <div class="map-image-stage" tabindex="0" aria-label="参考图区域"><img alt="" hidden><p role="status" hidden>参考图未能加载，请打开下方来源查看。</p></div>
      <footer><div class="map-plan-sources"></div></footer>
    </dialog>`);
    const dialog = container.querySelector('.map-image-dialog');
    const stage = dialog.querySelector('.map-image-stage');
    const image = stage.querySelector('img');
    const unavailable = stage.querySelector('p');
    let opener;
    image.addEventListener('load', () => {
      image.hidden = false;
    });
    image.addEventListener('error', () => { unavailable.hidden = false; });
    dialog.querySelector('[data-image-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      image.removeAttribute('src');
      if (opener?.isConnected) opener.focus();
    });
    container.addEventListener('click', event => {
      const button = event.target.closest('[data-map-reference]');
      if (!button) return;
      const plan = resolvePlan(button.dataset.mapReference);
      if (!plan) return;
      opener = button;
      dialog.querySelector('h3').textContent = plan.title;
      dialog.querySelector('.map-plan-sources').innerHTML = sourceLinks(plan);
      image.alt = `${plan.title}参考图（${referenceType(plan)}）`;
      image.hidden = true;
      unavailable.hidden = true;
      dialog.showModal();
      image.src = referenceAsset(plan);
    });
  }

  function mountArticle(container) {
    const preview = document.body.classList.contains('hp-neutral');
    mountReferenceViewer(container);
    const hpPanel = mountHpDialog(container, {
      selectedMapId: () => selectedMapId
,      squad: () => squadSwitch.getAttribute('aria-checked') === 'true' ? 'pith' : 'standard'
,      isMirrored: id => mirroredPlans.has(id)
,    });
    const mapChoice = container.querySelector('#aegir-map');
    const squadSwitch = container.querySelector('#aegir-squad');
    container.querySelector('#aegir-hp-open').addEventListener('click', hpPanel.toggle);
    const results = container.querySelector('#aegir-results');
    const summary = container.querySelector('#aegir-result-count');
    const mapTitle = container.querySelector('#aegir-map-title');
    const reference = container.querySelector('#aegir-map-reference');
    const mirroredPlans = new Set();
    let selectedMapId = maps[0].id;
    let previousMapId;
    mapChoice.insertAdjacentHTML('beforeend', '<span class="map-switch-thumb" aria-hidden="true"></span>' + maps.filter(map => map.id !== 'desert-tutorial').map((map, index) => {
      const fullName = text(name(map));
      const shortName = mobileSwitchNames[map.id];
      const label = shortName
        ? `<span class="map-switch-full">${fullName}</span><span class="map-switch-short">${text(shortName)}</span>`
        : fullName;
      return `<button type="button" class="map-switch-opt" data-map-choice="${map.id}" aria-pressed="${index === 0}" title="${fullName}" aria-label="${fullName}">${label}</button>`;
    }).join(''));
    const mapThumb = mapChoice.querySelector('.map-switch-thumb');
    let mapThumbPositioned = false;
    const positionMapThumb = () => {
      const active = mapChoice.querySelector('[data-map-choice][aria-pressed="true"]');
      if (!active || !active.offsetWidth || !active.offsetHeight) {
        mapThumbPositioned = false;
        return;
      }
      if (!mapThumbPositioned) mapThumb.style.transition = 'none';
      mapThumb.style.width = `${active.offsetWidth}px`;
      mapThumb.style.height = `${active.offsetHeight}px`;
      mapThumb.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
      if (!mapThumbPositioned) {
        mapThumb.getBoundingClientRect();
        mapThumb.style.transition = '';
        mapThumbPositioned = true;
      }
    };
    const centerMapChoice = active => {
      if (mapChoice.scrollWidth <= mapChoice.clientWidth) return;
      const target = active.offsetLeft - (mapChoice.clientWidth - active.offsetWidth) / 2;
      mapChoice.scrollTo({ left: Math.max(0, target), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    const mapChoiceObserver = new ResizeObserver(positionMapThumb);
    mapChoiceObserver.observe(mapChoice, { box: 'border-box' });
    mapChoice.querySelectorAll('[data-map-choice]').forEach(button => mapChoiceObserver.observe(button, { box: 'border-box' }));
    function update() {
      const map = byId(selectedMapId);
      const squad = squadSwitch.getAttribute('aria-checked') === 'true' ? 'pith' : 'standard';
      const matches = mapPlans(map, squad);
      if (map.id !== previousMapId) {
        reference.open = false;
        reference.hidden = map.id === 'formula';
        reference.querySelector('div').innerHTML = map.id === 'formula'
          ? ''
          : (map.id.startsWith('desert-') ? landmarkLegend(map, false) : SeasonalMapArt.legend(false, terrain[map.id].normal, map.id, false)) + referenceFigure(map, false);
        previousMapId = map.id;
      }
      mapTitle.textContent = name(map);
      let count = 0;
      const stageTitles = map.id === 'formula' ? { large: '大型 BOSS · 基础公式', small: '小型 BOSS · 半公式' } : stages;
      const renderStage = stage => {
        const title = stageTitles[stage];
        const entries = matches.filter(plan => plan.stage === stage);
        const shown = preview && stage === 'small' ? groupSmallBosses(entries) : entries;
        let notice = '';
        if (map.id === 'formula') notice = stage === 'large'
          ? '大体型 BOSS 的落点见各地图对应对策；编号对应图旁备注。'
          : '小型 BOSS 按路线和地图分别处理；请查看各地图的左右摆法。';
        if (!shown.length) notice = squad === 'pith' && mapPlans(map, 'standard').some(plan => plan.stage === stage)
          ? '这类站位收录在「泛用阿戈尔」，请切换分队查看。'
          : `还没有收录「${name(map)}」的${title}站位。`;
        count += shown.length;
        return `<section class="map-stage" data-stage="${stage}"><h4>${title}</h4>${notice ? `<p class="map-help">${notice}</p>` : ''}${shown.map(plan => planCard(map, plan, mirroredPlans.has(plan.id), preview)).join('')}</section>`;
      };
      const groups = map.id === 'formula' ? [['boss', 'BOSS 战', ['large', 'small']]]
        : [['road', '道中', ['early', 'late']], ['boss', 'BOSS 战', ['large', 'small']]];
      results.innerHTML = groups.map(([id, title, entries]) => `<section class="map-battle-group" data-battle="${id}"><h3>${title}</h3>${entries.map(renderStage).join('')}</section>`).join('');
      summary.textContent = count ? `${count} 套站位` : '当前没有可查看的站位。';
    }
    container.querySelector('.map-filters').addEventListener('click', event => {
      const button = event.target.closest('[data-map-choice]');
      if (!button) return;
      selectedMapId = button.dataset.mapChoice;
      mapChoice.querySelectorAll('[data-map-choice]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      positionMapThumb();
      centerMapChoice(button);
      update();
    });
    squadSwitch.addEventListener('click', () => {
      squadSwitch.setAttribute('aria-checked', String(squadSwitch.getAttribute('aria-checked') !== 'true'));
      update();
    });
    results.addEventListener('click', event => {
      const button = event.target.closest('[data-plan-mirror]');
      if (!button) return;
      const rawId = button.dataset.planMirror;
      const base = resolvePlan(rawId);
      if (!base) return;
      const plan = rawId.includes('@') ? { ...base, id: rawId } : base;
      if (!mirroredPlans.delete(rawId)) mirroredPlans.add(rawId);
      const section = results.querySelector(`.map-plan[data-plan-id="${rawId}"]`);
      if (section) section.outerHTML = planCard(byId(selectedMapId), plan, mirroredPlans.has(rawId), preview);
      results.querySelector(`[data-plan-mirror="${rawId}"]`)?.focus();
    });
    results.addEventListener('dblclick', event => {
      const section = event.target.closest('.map-plan');
      if (!section || event.target.closest('button, a, summary, input, dialog')) return;
      hpPanel.open(section.dataset.planId, section);
    });
    update();
  }

  const editorMaps = () => maps.map(map => ({ id: map.id, name: name(map) }));
  const editorTerrain = (mapId, variant) => terrain[mapId]?.[variant]?.slice();

  return { portraitGeometry, covenantBadge, editorMaps, editorTerrain, byId, name, renderList, detail, switchArchiveField, mountArticle, aegirHp: { ops: AEGIR_OPS, training: AEGIR_TRAINING, calc: aegirCalc, tempLayers: aegirTempLayers } };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = TacticalMaps;
