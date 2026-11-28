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
  const stages = { early: '道中前期', late: '道中后期', large: '大型 Boss', small: '小型 Boss' };
  const facing = { up: '上', right: '右', down: '下', left: '左' };
  const primaryVideo = 'https://www.bilibili.com/video/BV1F9s36AEUe/';
  const pithVideo = 'https://www.bilibili.com/video/BV1EusT62EpD/';
  const bossRouteVideo = 'https://www.bilibili.com/video/BV1U7sG61EVc/';
  const bossFormulaSource = 'https://www.bilibili.com/video/BV1haWq6JEPZ/?p=1#reply320046425153';
  const SUMMON_TITLE = '浊心斯卡蒂的召唤物';
  const mapShortNames = {
    'desert-swamp': '荒漠沼泽', 'desert-open': '荒漠开阔', 'desert-originium': '活性源石'
,    'desert-platform': '射击台', 'desert-tutorial': '荒漠新手', 'city-vents': '都市气流'
,    'snow-open': '雪原开阔', 'snow-stealth': '雪原隐匿', 'palace-cannon': '盐坨子炮', 'palace-module': '优化模块', 'formula': '基本公式'
,  };
  const SUMMON_EMBLEM = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#f4f2ec"/><path d="M26 8c-5-2-11 0-13 5-2 4-1 9 3 11l2-3c-3-1-4-4-3-7 1-3 5-5 8-3 3 1 4 4 3 7l3 2c2-5 1-9-3-12z" fill="#39434d"/><path d="M14 28c3 2 8 2 11-1l-2-3c-2 2-6 3-8 1z" fill="#39434d"/></svg>';
  const pithPositions = {
    17: [[2,4,'华法琳','down'],[3,3,'Pith'],[3,4,'水月','up'],[3,5,'乌尔比安','left'],[4,2,'幽灵鲨','right'],[4,3,'归溟幽灵鲨','right'],[4,4,'斯卡蒂','right'],[4,5,'歌蕾蒂娅','up']]
,    24: [[3,2,'浊心斯卡蒂','down'],[3,3,'Pith','down'],[3,4,'华法琳','right'],[3,5,'水月','left'],[4,2,'深巡'],[4,3,'安哲拉'],[4,4,'归溟幽灵鲨','right'],[4,5,'斯卡蒂','up'],[4,6,'乌尔比安']]
,    37: [[1,4,'华法琳','right'],[1,5,'浊心斯卡蒂','right'],[1,6,'克莱门莎','right'],[1,7,'归溟幽灵鲨','down'],[2,4,'安哲拉','up'],[2,5,'斯卡蒂','left'],[2,6,'水月','left'],[2,7,'乌尔比安','left']]
,    49: [[1,3,'华法琳','right'],[1,4,'浊心斯卡蒂','right'],[1,5,'克莱门莎','right'],[1,6,'深巡','down'],[2,3,'安哲拉','up'],[2,4,'斯卡蒂','left'],[2,5,'水月','left'],[2,6,'乌尔比安','left']]
,    62: [[1,5,'深巡','down'],[1,6,'克莱门莎','left'],[1,7,'浊心斯卡蒂','left'],[1,8,'华法琳','left'],[2,5,'水月','right'],[2,6,'乌尔比安','right'],[2,7,'安哲拉','right'],[2,8,'斯卡蒂','up']]
,    73: [[3,3,'Pith','right'],[3,4,'歌蕾蒂娅','down'],[3,6,'水月','right'],[3,7,'华法琳','left'],[4,3,'幽灵鲨','right'],[4,4,'归溟幽灵鲨','right'],[4,5,'斯卡蒂','right'],[4,6,'乌尔比安','up']]
,    76: [[3,3,'Pith','right'],[3,4,'浊心斯卡蒂','down'],[3,6,'水月','right'],[3,7,'华法琳','left'],[4,3,'克莱门莎','right'],[4,4,'归溟幽灵鲨','right'],[4,5,'乌尔比安','right'],[4,6,'斯卡蒂','up']]
,    88: [[1,5,'浊心斯卡蒂','right'],[1,6,'克莱门莎','right'],[1,7,'归溟幽灵鲨','right'],[2,5,'华法琳','up'],[2,7,'安哲拉','down'],[2,8,'歌蕾蒂娅'],[3,5,'斯卡蒂','left'],[3,6,'水月','left'],[3,7,'乌尔比安','left']]
,    91: [[1,4,'浊心斯卡蒂','right'],[1,5,'克莱门莎','right'],[1,6,'深巡','down'],[2,5,'水月','down'],[2,6,'安哲拉','left'],[3,5,'乌尔比安','right'],[3,6,'斯卡蒂'],[3,7,'华法琳','up']]
,    97: [[3,4,'水月','right'],[3,5,'斯卡蒂','right'],[3,6,'乌尔比安','right'],[3,7,'安哲拉','down'],[4,4,'深巡','up'],[4,5,'克莱门莎','left'],[4,6,'浊心斯卡蒂','left'],[4,7,'华法琳','left']]
,    103: [[2,3,'华法琳','right'],[2,4,'水月','left'],[2,5,'安哲拉','down'],[3,2,'Pith','right'],[3,3,'归溟幽灵鲨'],[3,4,'斯卡蒂','right'],[3,5,'乌尔比安','up'],[4,3,'幽灵鲨']]
,    114: [[2,3,'浊心斯卡蒂','down'],[2,4,'华法琳','right'],[2,5,'水月','left'],[3,2,'Pith','right'],[3,3,'克莱门莎'],[3,4,'归溟幽灵鲨','right'],[3,5,'乌尔比安','up'],[4,3,'幽灵鲨']]
,    127: [[2,4,'华法琳','right'],[2,5,'浊心斯卡蒂','right'],[2,6,'克莱门莎','right'],[2,7,'归溟幽灵鲨','down'],[3,4,'安哲拉','up'],[3,5,'斯卡蒂','left'],[3,6,'水月','left'],[3,7,'乌尔比安','left']]
,    134: [[2,4,'华法琳','right'],[2,5,'浊心斯卡蒂','right'],[2,6,'克莱门莎','right'],[2,7,'深巡','down'],[3,4,'安哲拉','up'],[3,5,'斯卡蒂','left'],[3,6,'乌尔比安','left'],[3,7,'水月','left']]
,    137: [[2,4,'水月','right'],[2,5,'乌尔比安','right'],[2,6,'斯卡蒂','right'],[2,7,'安哲拉','down'],[3,4,'深巡','up'],[3,5,'克莱门莎','left'],[3,6,'浊心斯卡蒂','left'],[3,7,'华法琳','left']]
,    144: [[1,4,'归溟幽灵鲨','down'],[2,3,'Pith','right'],[2,4,'幽灵鲨','down'],[3,3,'华法琳','right'],[3,4,'水月','down'],[4,2,'安哲拉','up'],[4,3,'斯卡蒂','left'],[4,4,'乌尔比安','left']]
,    153: [[1,4,'歌蕾蒂娅','right'],[1,5,'乌尔比安','right'],[1,6,'水月','down'],[2,3,'Pith','right'],[2,4,'幽灵鲨'],[2,6,'华法琳','up'],[3,3,'浊心斯卡蒂','right'],[3,4,'归溟幽灵鲨','down'],[4,4,'克莱门莎']]
,    165: [[3,3,'Pith','right'],[3,4,'歌蕾蒂娅','down'],[3,7,'华法琳','down'],[4,3,'幽灵鲨','right'],[4,4,'归溟幽灵鲨','right'],[4,5,'乌尔比安','right'],[4,6,'斯卡蒂','right'],[4,7,'水月','up']]
,    171: [[3,3,'浊心斯卡蒂','right'],[3,4,'歌蕾蒂娅','down'],[3,5,'华法琳','right'],[3,6,'水月','left'],[4,3,'克莱门莎','right'],[4,4,'归溟幽灵鲨','right'],[4,5,'幽灵鲨','right'],[4,6,'乌尔比安','up']]
,    175: [[2,4,'华法琳','right'],[2,5,'克莱门莎','right'],[2,6,'浊心斯卡蒂','right'],[2,7,'归溟幽灵鲨','down'],[3,4,'安哲拉','up'],[3,5,'斯卡蒂','left'],[3,6,'水月','left'],[3,7,'乌尔比安','left']]
,    176: [[3,4,'安哲拉','down'],[3,5,'乌尔比安','left'],[3,6,'水月','left'],[3,7,'深巡','left'],[4,4,'斯卡蒂','right'],[4,5,'华法琳','right'],[4,6,'浊心斯卡蒂','right'],[4,7,'克莱门莎','up']]
,    178: [[3,4,'乌尔比安','right'],[3,5,'水月','right'],[3,6,'斯卡蒂','right'],[3,7,'安哲拉','down'],[4,4,'深巡','up'],[4,5,'克莱门莎','left'],[4,6,'浊心斯卡蒂','left'],[4,7,'华法琳','left']]
,    184: [[1,4,'斯卡蒂','down'],[1,5,'华法琳','right'],[1,6,'水月','left'],[2,3,'Pith','right'],[2,4,'归溟幽灵鲨'],[2,5,'乌尔比安','right'],[2,6,'安哲拉','up'],[3,4,'幽灵鲨']]
,    190: [[2,3,'Pith','right'],[2,4,'归溟幽灵鲨','right'],[2,5,'乌尔比安','right'],[3,5,'水月','up'],[3,6,'华法琳','left'],[4,2,'幽灵鲨','right'],[4,3,'浊心斯卡蒂','right'],[4,4,'克莱门莎','up']]
,    201: [[1,3,'华法琳','right'],[1,4,'浊心斯卡蒂','right'],[1,5,'克莱门莎','right'],[1,6,'归溟幽灵鲨','down'],[2,3,'安哲拉','up'],[2,4,'斯卡蒂','left'],[2,5,'乌尔比安','left'],[2,6,'水月','left']]
,    205: [[1,3,'华法琳','right'],[1,4,'浊心斯卡蒂','right'],[1,5,'克莱门莎','right'],[1,6,'深巡','down'],[2,3,'安哲拉','up'],[2,4,'斯卡蒂','left'],[2,5,'乌尔比安','left'],[2,6,'水月','left']]
,    210: [[1,2,'华法琳','down'],[2,2,'水月','up'],[2,3,'安哲拉','left'],[2,4,'乌尔比安','left'],[3,2,'幽灵鲨','right'],[3,3,'归溟幽灵鲨','right'],[3,4,'斯卡蒂','up'],[4,3,'Pith','up']]
,    215: [[1,3,'华法琳','down'],[2,3,'水月','up'],[2,4,'斯卡蒂','left'],[3,2,'克莱门莎','right'],[3,3,'归溟幽灵鲨','right'],[3,4,'乌尔比安','up'],[4,2,'幽灵鲨','up'],[4,3,'浊心斯卡蒂']]
,    222: [[1,6,'浊心斯卡蒂','down'],[2,6,'水月','down'],[2,7,'克莱门莎'],[3,4,'华法琳','right'],[3,6,'安哲拉','down'],[4,4,'幽灵鲨','up'],[4,5,'乌尔比安','left'],[4,6,'斯卡蒂','left']]
,    229: [[1,6,'浊心斯卡蒂','right'],[1,7,'克莱门莎','right'],[1,8,'水月','down'],[2,8,'安哲拉','down'],[3,8,'斯卡蒂','down'],[4,6,'华法琳','up'],[4,7,'幽灵鲨','left'],[4,8,'乌尔比安','left']]
,    232: [[1,2,'浊心斯卡蒂','right'],[1,3,'克莱门莎','right'],[1,4,'深巡','down'],[2,2,'安哲拉','down'],[2,3,'乌尔比安','left'],[2,4,'水月','left'],[3,2,'斯卡蒂','right'],[3,3,'华法琳','up']]
,    236: [[1,4,'安哲拉','right'],[1,5,'乌尔比安','right'],[1,6,'华法琳','down'],[2,4,'斯卡蒂','up'],[3,4,'水月','up'],[4,4,'深巡','up'],[4,5,'克莱门莎','left'],[4,6,'浊心斯卡蒂','left']]
,    238: [[3,2,'Pith','right'],[3,3,'歌蕾蒂娅','down'],[3,4,'华法琳','right'],[3,5,'水月','left'],[4,2,'幽灵鲨','right'],[4,3,'归溟幽灵鲨','right'],[4,4,'斯卡蒂','right'],[4,5,'乌尔比安','up']]
,    244: [[3,2,'Pith','right'],[3,3,'浊心斯卡蒂','down'],[3,4,'华法琳','right'],[3,5,'水月','left'],[4,2,'克莱门莎','right'],[4,3,'归溟幽灵鲨','right'],[4,4,'幽灵鲨','right'],[4,5,'乌尔比安','up']]
,    247: [[1,4,'华法琳','right'],[1,5,'浊心斯卡蒂','right'],[1,6,'克莱门莎','right'],[1,7,'归溟幽灵鲨','down'],[2,4,'安哲拉','up'],[2,5,'斯卡蒂','left'],[2,6,'水月','left'],[2,7,'乌尔比安','left']]
,    248: [[1,4,'华法琳','right'],[1,5,'浊心斯卡蒂','right'],[1,6,'克莱门莎','right'],[1,7,'深巡','down'],[2,4,'安哲拉','up'],[2,5,'斯卡蒂','left'],[2,6,'水月','left'],[2,7,'乌尔比安','left']]
,    256: [[2,4,'深巡','down'],[2,5,'克莱门莎','left'],[2,6,'浊心斯卡蒂','left'],[2,7,'华法琳','left'],[3,4,'水月','right'],[3,5,'乌尔比安','right'],[3,6,'斯卡蒂','right'],[3,7,'安哲拉','up']]
,    264: [[3,3,'Pith','down'],[3,5,'华法琳','right'],[3,6,'水月','left'],[4,2,'幽灵鲨','right'],[4,3,'归溟幽灵鲨','right'],[4,4,'斯卡蒂','right'],[4,5,'乌尔比安','right'],[4,6,'安哲拉','up']]
,    273: [[3,2,'浊心斯卡蒂','down'],[3,3,'Pith','down'],[3,6,'华法琳','down'],[4,2,'幽灵鲨','right'],[4,3,'克莱门莎','right'],[4,4,'归溟幽灵鲨','right'],[4,5,'乌尔比安','right'],[4,6,'水月','up']]
,    282: [[1,4,'华法琳','right'],[1,5,'浊心斯卡蒂','right'],[1,6,'克莱门莎','right'],[1,7,'归溟幽灵鲨','down'],[2,4,'安哲拉','up'],[2,5,'斯卡蒂','left'],[2,6,'水月','left'],[2,7,'乌尔比安','left']]
,    284: [[1,4,'华法琳','right'],[1,5,'浊心斯卡蒂','right'],[1,6,'克莱门莎','right'],[1,7,'深巡','down'],[2,4,'安哲拉','up'],[2,5,'斯卡蒂','left'],[2,6,'水月','left'],[2,7,'乌尔比安','left']]
,    296: [[2,4,'浊心斯卡蒂','down'],[3,4,'深巡','down'],[3,5,'克莱门莎','left'],[3,7,'华法琳','left'],[4,4,'水月','right'],[4,5,'乌尔比安','right'],[4,6,'斯卡蒂','right'],[4,7,'安哲拉','up']]
,    354: [[1,3,'安哲拉','right'],[1,4,'乌尔比安','right'],[1,5,'斯卡蒂','down'],[2,3,'水月','up'],[2,4,'浊心斯卡蒂','down'],[2,5,'华法琳','left'],[3,3,'深巡','up'],[3,4,'克莱门莎','left']]
,    368: [[1,4,'华法琳','right'],[1,5,'浊心斯卡蒂','right'],[1,6,'克莱门莎','right'],[1,7,'深巡','down'],[2,4,'安哲拉','up'],[2,5,'斯卡蒂','left'],[2,6,'水月','left'],[2,7,'乌尔比安','left']]
,  };
  const plans = [
    { id: 'opus-11', mapId: 'palace-cannon', stage: 'early', title: '传送炮 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/5e9f3fe05b0d1007ed3cd7605432280f3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 56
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
,    { id: 'opus-12', mapId: 'palace-cannon', stage: 'late', title: '传送炮 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/45709a12b9c5c886f9a74cca668783303632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 58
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
,    { id: 'opus-13', mapId: 'palace-cannon', stage: 'large', title: '传送炮 · 大型 Boss', source: 'https://i0.hdslb.com/bfs/new_dyn/f42ff039ff9d8add0d90b8cfd6585f333632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 1, col: 6, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 7, operator: '浊心斯卡蒂', facing: 'down' }
,        { row: 2, col: 5, operator: '歌蕾蒂娅', facing: 'right' }
,        { row: 2, col: 6, operator: '华法琳', facing: 'down' }
,        { row: 2, col: 7, operator: '归溟幽灵鲨', facing: 'down' }
,        { row: 3, col: 5, operator: '斯卡蒂', facing: 'up' }
,        { row: 3, col: 6, operator: '水月', facing: 'left' }
,        { row: 3, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'opus-14', mapId: 'palace-cannon', stage: 'small', title: '传送炮 · 小型 Boss · 左上', source: 'https://i0.hdslb.com/bfs/new_dyn/778146107b54a7bbca2b23697fcce70a3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 61
,      placements: [
        { row: 1, col: 5, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 6, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 1, col: 7, operator: '归溟幽灵鲨', facing: 'down' }
,        { row: 2, col: 5, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 2, col: 6, operator: '水月', facing: 'left' }
,        { row: 2, col: 7, operator: '乌尔比安', facing: 'left' }
,        { row: 3, col: 5, operator: '斯卡蒂', facing: 'right' }
,        { row: 3, col: 6, operator: '华法琳', facing: 'up' }
,      ]
,    }
,    { id: 'opus-15', mapId: 'palace-cannon', stage: 'small', title: '传送炮 · 小型 Boss · 右下', side: 'right', source: 'https://i0.hdslb.com/bfs/new_dyn/a114f0e5e3bea6c1e5428a72ea8287503632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 1, col: 3, operator: '乌尔比安', facing: 'right' }
,        { row: 1, col: 4, operator: '斯卡蒂', facing: 'right' }
,        { row: 2, col: 3, operator: '归溟幽灵鲨', facing: 'up' }
,        { row: 2, col: 4, operator: '浊心斯卡蒂', facing: 'down' }
,        { row: 2, col: 5, operator: '克莱门莎', facing: 'left' }
,        { row: 3, col: 3, operator: '歌蕾蒂娅', facing: 'up' }
,        { row: 3, col: 4, operator: '水月', facing: 'left' }
,        { row: 3, col: 5, operator: '华法琳', facing: 'left' }
,      ]
,    }
,    { id: 'opus-18', mapId: 'palace-module', stage: 'early', title: '加速地板 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/d60160affc72bc8aed91826b77e2ff553632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 64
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
,    { id: 'opus-19', mapId: 'palace-module', stage: 'late', title: '加速地板 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/711612e35456842d385024600e1991923632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 66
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
,    { id: 'opus-20', mapId: 'palace-module', stage: 'large', title: '加速地板 · 大型 Boss', source: 'https://i0.hdslb.com/bfs/new_dyn/be76fe375540d99ebb0548c46c13ac9f3632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 1, col: 5, operator: '华法琳', facing: 'right' }
,        { row: 1, col: 6, operator: '水月', facing: 'down' }
,        { row: 2, col: 6, operator: '浊心斯卡蒂', facing: 'down' }
,        { row: 2, col: 7, operator: '克莱门莎', facing: 'left' }
,        { row: 3, col: 6, operator: '归溟幽灵鲨', facing: 'down' }
,        { row: 4, col: 6, operator: '乌尔比安', facing: 'right' }
,        { row: 4, col: 7, operator: '歌蕾蒂娅', facing: 'right' }
,        { row: 4, col: 8, operator: '斯卡蒂', facing: 'up' }
,      ]
,    }
,    { id: 'opus-21', mapId: 'palace-module', stage: 'small', title: '加速地板 · 小型 Boss · 左上', source: 'https://i0.hdslb.com/bfs/new_dyn/d2597e11ccb9794ea7ea155a4728befc3632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 1, col: 3, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 4, operator: '浊心斯卡蒂', facing: 'down' }
,        { row: 2, col: 2, operator: '歌蕾蒂娅', facing: 'right' }
,        { row: 2, col: 3, operator: '华法琳', facing: 'right' }
,        { row: 2, col: 4, operator: '水月', facing: 'down' }
,        { row: 3, col: 2, operator: '斯卡蒂', facing: 'up' }
,        { row: 3, col: 3, operator: '乌尔比安', facing: 'left' }
,        { row: 3, col: 4, operator: '归溟幽灵鲨', facing: 'left' }
,      ]
,    }
,    { id: 'opus-22', mapId: 'palace-module', stage: 'small', title: '加速地板 · 小型 Boss · 右下', side: 'right', source: 'https://i0.hdslb.com/bfs/new_dyn/653f086873f102cf30f75292fbc688e43632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 2, col: 6, operator: '乌尔比安', facing: 'right' }
,        { row: 2, col: 7, operator: '歌蕾蒂娅', facing: 'right' }
,        { row: 2, col: 8, operator: '斯卡蒂', facing: 'down' }
,        { row: 3, col: 6, operator: '水月', facing: 'up' }
,        { row: 3, col: 7, operator: '华法琳', facing: 'left' }
,        { row: 4, col: 6, operator: '归溟幽灵鲨', facing: 'up' }
,        { row: 4, col: 7, operator: '克莱门莎', facing: 'left' }
,        { row: 4, col: 8, operator: '浊心斯卡蒂', facing: 'left' }
,      ]
,    }
,    { id: 'opus-25', mapId: 'snow-open', stage: 'early', title: '雪原基础图 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/1b172d7e7b036e6c67d6b11c329bfd083632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 16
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
,    { id: 'opus-26', mapId: 'snow-open', stage: 'late', title: '雪原基础图 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/22df92b3dfa3be595527670756eca6033632314179390191.jpg', sourceLabel: '看图文合集原图'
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
,    { id: 'opus-27', mapId: 'snow-open', stage: 'large', title: '雪原基础图 · 大型 Boss', source: 'https://i0.hdslb.com/bfs/new_dyn/142c5f8c287b1dc17aef6a81b0077a353632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 1, col: 6, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 7, operator: '浊心斯卡蒂', facing: 'down' }
,        { row: 2, col: 5, operator: '歌蕾蒂娅', facing: 'right' }
,        { row: 2, col: 6, operator: '华法琳', facing: 'down' }
,        { row: 2, col: 7, operator: '归溟幽灵鲨', facing: 'down' }
,        { row: 3, col: 5, operator: '斯卡蒂', facing: 'up' }
,        { row: 3, col: 6, operator: '水月', facing: 'left' }
,        { row: 3, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'opus-28', mapId: 'snow-open', stage: 'small', title: '雪原基础图 · 小型 Boss · 左上', source: 'https://i0.hdslb.com/bfs/new_dyn/d7559ad4a107929f357acd1bd510f73c3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 21
,      placements: [
        { row: 1, col: 5, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 6, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 1, col: 7, operator: '归溟幽灵鲨', facing: 'down' }
,        { row: 2, col: 6, operator: '华法琳', facing: 'right' }
,        { row: 2, col: 7, operator: '水月', facing: 'down' }
,        { row: 3, col: 5, operator: '斯卡蒂', facing: 'up' }
,        { row: 3, col: 6, operator: '歌蕾蒂娅', facing: 'left' }
,        { row: 3, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'opus-29', mapId: 'snow-open', stage: 'small', title: '雪原基础图 · 小型 Boss · 右下', side: 'right', source: 'https://i0.hdslb.com/bfs/new_dyn/5871c01b7cad2558ca1ed83cc659f07d3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 23
,      placements: [
        { row: 1, col: 3, operator: '乌尔比安', facing: 'right' }
,        { row: 1, col: 4, operator: '歌蕾蒂娅', facing: 'right' }
,        { row: 1, col: 5, operator: '斯卡蒂', facing: 'down' }
,        { row: 2, col: 3, operator: '水月', facing: 'up' }
,        { row: 2, col: 4, operator: '华法琳', facing: 'left' }
,        { row: 3, col: 3, operator: '归溟幽灵鲨', facing: 'up' }
,        { row: 3, col: 4, operator: '浊心斯卡蒂', facing: 'left' }
,        { row: 3, col: 5, operator: '克莱门莎', facing: 'left' }
,      ]
,    }
,    { id: 'opus-32', mapId: 'snow-stealth', stage: 'early', title: '隐匿地板 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/f11b5444c5e7ee7c0c7790f963445fc93632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 25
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
,    { id: 'opus-33', mapId: 'snow-stealth', stage: 'late', title: '隐匿地板 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/8dba95cfda1935789cf1f810306b22543632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 26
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
,    { id: 'opus-34', mapId: 'snow-stealth', stage: 'large', title: '隐匿地板 · 大型 Boss', source: 'https://i0.hdslb.com/bfs/new_dyn/d866f545a930f2c2918b9eb8f29ddb6f3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 28
,      placements: [
        { row: 1, col: 5, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 6, operator: '浊心斯卡蒂', facing: 'down' }
,        { row: 2, col: 5, operator: '华法琳', facing: 'right' }
,        { row: 2, col: 6, operator: '水月', facing: 'down' }
,        { row: 3, col: 6, operator: '乌尔比安', facing: 'down' }
,        { row: 4, col: 6, operator: '歌蕾蒂娅', facing: 'right' }
,        { row: 4, col: 7, operator: '归溟幽灵鲨', facing: 'right' }
,        { row: 4, col: 8, operator: '斯卡蒂', facing: 'up' }
,      ]
,    }
,    { id: 'opus-35', mapId: 'snow-stealth', stage: 'small', title: '隐匿地板 · 小型 Boss · 两侧共用', source: 'https://i0.hdslb.com/bfs/new_dyn/9563d10ac2e978970b5c91db67eaac6e3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 30
,      placements: [
        { row: 1, col: 4, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 5, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 1, col: 6, operator: '归溟幽灵鲨', facing: 'down' }
,        { row: 2, col: 4, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 2, col: 5, operator: '水月', facing: 'left' }
,        { row: 2, col: 6, operator: '乌尔比安', facing: 'left' }
,        { row: 3, col: 4, operator: '斯卡蒂', facing: 'right' }
,        { row: 3, col: 5, operator: '华法琳', facing: 'up' }
,      ]
,    }
,    { id: 'opus-40', mapId: 'desert-originium', stage: 'early', title: '源石 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/0b3b42d59400545eedc952f55b1ed9743632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 32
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
,    { id: 'opus-41', mapId: 'desert-originium', stage: 'late', title: '源石 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/9c548b3651edb878fb875e6ec59266873632314179390191.jpg', sourceLabel: '看图文合集原图'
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
,    { id: 'opus-42', mapId: 'desert-originium', stage: 'large', title: '源石 · 大型 Boss', source: 'https://i0.hdslb.com/bfs/new_dyn/f02f0588ca76e8f0be0683516a3980f43632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 35
,      placements: [
        { row: 2, col: 4, operator: '斯卡蒂', facing: 'down' }
,        { row: 2, col: 5, operator: '歌蕾蒂娅', facing: 'left' }
,        { row: 2, col: 6, operator: '乌尔比安', facing: 'left' }
,        { row: 2, col: 7, operator: '归溟幽灵鲨', facing: 'left' }
,        { row: 3, col: 5, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 3, col: 6, operator: '克莱门莎', facing: 'right' }
,        { row: 3, col: 7, operator: '水月', facing: 'up' }
,        { row: 4, col: 7, operator: '华法琳', facing: 'up' }
,      ]
,    }
,    { id: 'opus-43', mapId: 'desert-originium', stage: 'small', title: '源石 · 小型 Boss · 左上', source: 'https://i0.hdslb.com/bfs/new_dyn/1e4ad1c3dbf6aae92a1a353dc8e2fd4c3632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 2, col: 4, operator: '华法琳', facing: 'right' }
,        { row: 2, col: 5, operator: '克莱门莎', facing: 'right' }
,        { row: 2, col: 6, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 2, col: 7, operator: '归溟幽灵鲨', facing: 'down' }
,        { row: 3, col: 4, operator: '斯卡蒂', facing: 'up' }
,        { row: 3, col: 5, operator: '歌蕾蒂娅', facing: 'left' }
,        { row: 3, col: 6, operator: '乌尔比安', facing: 'left' }
,        { row: 3, col: 7, operator: '水月', facing: 'left' }
,      ]
,    }
,    { id: 'opus-44', mapId: 'desert-originium', stage: 'small', title: '源石 · 小型 Boss · 右下', side: 'right', source: 'https://i0.hdslb.com/bfs/new_dyn/fdf25cdf8f40a490e58b91c3ccbdd9e43632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 38
,      placements: [
        { row: 2, col: 3, operator: '水月', facing: 'right' }
,        { row: 2, col: 4, operator: '乌尔比安', facing: 'right' }
,        { row: 2, col: 5, operator: '歌蕾蒂娅', facing: 'right' }
,        { row: 2, col: 6, operator: '斯卡蒂', facing: 'down' }
,        { row: 3, col: 3, operator: '归溟幽灵鲨', facing: 'up' }
,        { row: 3, col: 4, operator: '浊心斯卡蒂', facing: 'left' }
,        { row: 3, col: 5, operator: '克莱门莎', facing: 'left' }
,        { row: 3, col: 6, operator: '华法琳', facing: 'left' }
,      ]
,    }
,    { id: 'opus-47', mapId: 'desert-swamp', stage: 'early', title: '沼泽 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/eb80a893d8e1eb7253ed8aea6a82af933632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 40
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
,    { id: 'opus-48', mapId: 'desert-swamp', stage: 'late', title: '沼泽 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/e3c1752a5d3f299f81db39fa200f285e3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 41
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
,    { id: 'opus-49', mapId: 'desert-swamp', stage: 'large', title: '沼泽 · 大型 Boss · 狙击镜', source: 'https://i0.hdslb.com/bfs/new_dyn/306232dc978941ee3570d0ac195dfaaa3632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 1, col: 5, operator: '华法琳', facing: 'right' }
,        { row: 1, col: 6, operator: '水月', facing: 'right' }
,        { row: 1, col: 7, operator: '归溟幽灵鲨', facing: 'down' }
,        { row: 2, col: 5, operator: '克莱门莎', facing: 'right' }
,        { row: 2, col: 6, operator: '浊心斯卡蒂', facing: 'up' }
,        { row: 2, col: 7, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 3, col: 6, operator: '斯卡蒂', facing: 'left' }
,        { row: 3, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'opus-50', mapId: 'desert-swamp', stage: 'large', title: '沼泽 · 大型 Boss · 常规摆法', source: 'https://i0.hdslb.com/bfs/new_dyn/d348fe570b611bb662944b07c9920dce3632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 1, col: 6, operator: '斯卡蒂', facing: 'right' }
,        { row: 1, col: 7, operator: '归溟幽灵鲨', facing: 'right' }
,        { row: 2, col: 5, operator: '华法琳', facing: 'right' }
,        { row: 2, col: 6, operator: '水月', facing: 'up' }
,        { row: 2, col: 7, operator: '乌尔比安', facing: 'left' }
,        { row: 3, col: 5, operator: '歌蕾蒂娅', facing: 'right' }
,        { row: 3, col: 6, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 3, col: 7, operator: '克莱门莎', facing: 'up' }
,      ]
,    }
,    { id: 'opus-51', mapId: 'desert-swamp', stage: 'small', title: '沼泽 · 小型 Boss · 左上', source: 'https://i0.hdslb.com/bfs/new_dyn/7d5cdd167ae0c90aa8068886a81071253632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 3, col: 4, operator: '华法琳', facing: 'right' }
,        { row: 3, col: 5, operator: '水月', facing: 'down' }
,        { row: 3, col: 6, operator: '浊心斯卡蒂', facing: 'left' }
,        { row: 4, col: 2, operator: '斯卡蒂', facing: 'left' }
,        { row: 4, col: 3, operator: '乌尔比安', facing: 'left' }
,        { row: 4, col: 4, operator: '歌蕾蒂娅', facing: 'left' }
,        { row: 4, col: 5, operator: '归溟幽灵鲨', facing: 'left' }
,        { row: 4, col: 6, operator: '克莱门莎', facing: 'up' }
,      ]
,    }
,    { id: 'opus-52', mapId: 'desert-swamp', stage: 'small', title: '沼泽 · 小型 Boss · 右下', side: 'right', source: 'https://i0.hdslb.com/bfs/new_dyn/550aaaddaa07d519595bc810d85b48453632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 2, col: 5, operator: '华法琳', facing: 'down' }
,        { row: 3, col: 4, operator: '归溟幽灵鲨', facing: 'right' }
,        { row: 3, col: 5, operator: '水月', facing: 'right' }
,        { row: 3, col: 6, operator: '斯卡蒂', facing: 'right' }
,        { row: 3, col: 7, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 4, col: 4, operator: '乌尔比安', facing: 'up' }
,        { row: 4, col: 5, operator: '克莱门莎', facing: 'left' }
,        { row: 4, col: 6, operator: '浊心斯卡蒂', facing: 'left' }
,      ]
,    }
,    { id: 'opus-54', mapId: 'desert-platform', stage: 'early', title: '装置 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/cb69d8300a0171c1fb718624ee42739e3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 48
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
,    { id: 'opus-55', mapId: 'desert-platform', stage: 'late', title: '装置 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/eef50f50a303913960c7b9014a8005733632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 50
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
,    { id: 'opus-56', mapId: 'desert-platform', stage: 'large', title: '装置 · 大型 Boss', source: 'https://i0.hdslb.com/bfs/new_dyn/fe90d1e463ce84e5dbef6c9c1e1212c43632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 1, col: 6, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 7, operator: '归溟幽灵鲨', facing: 'down' }
,        { row: 2, col: 5, operator: '斯卡蒂', facing: 'right' }
,        { row: 2, col: 6, operator: '华法琳', facing: 'down' }
,        { row: 2, col: 7, operator: '浊心斯卡蒂', facing: 'down' }
,        { row: 3, col: 5, operator: '歌蕾蒂娅', facing: 'up' }
,        { row: 3, col: 6, operator: '水月', facing: 'left' }
,        { row: 3, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'opus-57', mapId: 'desert-platform', stage: 'small', title: '装置 · 小型 Boss · 左上', source: 'https://i0.hdslb.com/bfs/new_dyn/0a0368e9752750affa01737ccffd0eaa3632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 1, col: 5, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 1, col: 6, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 7, operator: '归溟幽灵鲨', facing: 'down' }
,        { row: 2, col: 6, operator: '华法琳', facing: 'down' }
,        { row: 2, col: 7, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 3, col: 5, operator: '乌尔比安', facing: 'up' }
,        { row: 3, col: 6, operator: '水月', facing: 'left' }
,        { row: 3, col: 7, operator: '斯卡蒂', facing: 'left' }
,      ]
,    }
,    { id: 'opus-58', mapId: 'desert-platform', stage: 'small', title: '装置 · 小型 Boss · 右下', side: 'right', source: 'https://i0.hdslb.com/bfs/new_dyn/a0d234429d07f269fef3933a55dd59ad3632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 2, col: 5, operator: '华法琳', facing: 'down' }
,        { row: 3, col: 4, operator: '归溟幽灵鲨', facing: 'right' }
,        { row: 3, col: 5, operator: '水月', facing: 'right' }
,        { row: 3, col: 6, operator: '斯卡蒂', facing: 'right' }
,        { row: 3, col: 7, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 4, col: 4, operator: '乌尔比安', facing: 'up' }
,        { row: 4, col: 5, operator: '克莱门莎', facing: 'left' }
,        { row: 4, col: 6, operator: '浊心斯卡蒂', facing: 'left' }
,      ]
,    }
,    { id: 'opus-61', mapId: 'desert-open', stage: 'early', title: '栏杆 · 道中前期', source: 'https://i0.hdslb.com/bfs/new_dyn/91e1c2d79782f9c00ebb7b948b59cf4b3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 2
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
,    { id: 'opus-62', mapId: 'desert-open', stage: 'late', title: '栏杆 · 道中后期', source: 'https://i0.hdslb.com/bfs/new_dyn/984c711abc60a1c60827354617b123ea3632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 3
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
,    { id: 'opus-63', mapId: 'desert-open', stage: 'large', title: '栏杆 · 大型 Boss · 贪灵巧', source: 'https://i0.hdslb.com/bfs/new_dyn/24afc7a5f17776bf9777fd6006bc84513632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 5
,      placements: [
        { row: 1, col: 4, operator: '华法琳', facing: 'right' }
,        { row: 1, col: 5, operator: '水月', facing: 'right' }
,        { row: 1, col: 6, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 7, operator: '浊心斯卡蒂', facing: 'down' }
,        { row: 2, col: 4, operator: '斯卡蒂', facing: 'left' }
,        { row: 2, col: 5, operator: '歌蕾蒂娅', facing: 'left' }
,        { row: 2, col: 6, operator: '乌尔比安', facing: 'left' }
,        { row: 2, col: 7, operator: '归溟幽灵鲨', facing: 'left' }
,      ]
,    }
,    { id: 'opus-64', mapId: 'desert-open', stage: 'large', title: '栏杆 · 大型 Boss · 常规摆法', source: 'https://i0.hdslb.com/bfs/new_dyn/aac23124d83d9f12d0f587fab00536a43632314179390191.jpg', sourceLabel: '看图文合集原图', videoTime: 6
,      placements: [
        { row: 1, col: 4, operator: '斯卡蒂', facing: 'down' }
,        { row: 1, col: 5, operator: '歌蕾蒂娅', facing: 'left' }
,        { row: 1, col: 6, operator: '水月', facing: 'left' }
,        { row: 1, col: 7, operator: '归溟幽灵鲨', facing: 'left' }
,        { row: 2, col: 4, operator: '华法琳', facing: 'right' }
,        { row: 2, col: 5, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 2, col: 6, operator: '克莱门莎', facing: 'right' }
,        { row: 2, col: 7, operator: '乌尔比安', facing: 'up' }
,      ]
,    }
,    { id: 'opus-65', mapId: 'desert-open', stage: 'small', title: '栏杆 · 小型 Boss · 左上', source: 'https://i0.hdslb.com/bfs/new_dyn/3b89ea61f488a8c90fd3a461c959e2263632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 1, col: 4, operator: '华法琳', facing: 'right' }
,        { row: 1, col: 5, operator: '水月', facing: 'right' }
,        { row: 1, col: 6, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 7, operator: '浊心斯卡蒂', facing: 'down' }
,        { row: 2, col: 4, operator: '斯卡蒂', facing: 'left' }
,        { row: 2, col: 5, operator: '歌蕾蒂娅', facing: 'left' }
,        { row: 2, col: 6, operator: '乌尔比安', facing: 'left' }
,        { row: 2, col: 7, operator: '归溟幽灵鲨', facing: 'left' }
,      ]
,    }
,    { id: 'opus-66', mapId: 'desert-open', stage: 'small', title: '栏杆 · 小型 Boss · 右下', side: 'right', source: 'https://i0.hdslb.com/bfs/new_dyn/f7cee13bb781d61e9f21f372de5dc68a3632314179390191.jpg', sourceLabel: '看图文合集原图'
,      placements: [
        { row: 1, col: 3, operator: '归溟幽灵鲨', facing: 'right' }
,        { row: 1, col: 4, operator: '水月', facing: 'right' }
,        { row: 1, col: 5, operator: '歌蕾蒂娅', facing: 'right' }
,        { row: 1, col: 6, operator: '斯卡蒂', facing: 'down' }
,        { row: 2, col: 3, operator: '乌尔比安', facing: 'up' }
,        { row: 2, col: 4, operator: '克莱门莎', facing: 'left' }
,        { row: 2, col: 5, operator: '浊心斯卡蒂', facing: 'left' }
,        { row: 2, col: 6, operator: '华法琳', facing: 'left' }
,      ]
,    }
,    { id: 'formula-base', mapId: 'formula', stage: 'early', title: '基础公式', formulaBoard: true
,      bosses: ['假想敌：械', '萨米的意志', '阿利斯泰尔，帝国余晖'], source: bossFormulaSource, sourceLabel: '看作者评论第 3 张长图'
,      note: '遇到械、萨米的意志、阿利斯泰尔，帝国余晖就用这套基础公式；遇到胄换成胄对策，遇到茧换成茧对策，管与昆图斯同理。公式能够完美带入各种地图，请自行带入；灵巧位在蓝门一侧，随地图调整。胄、茧、管与昆图斯的替换摆法见下方的 Boss 对策公式。'
,      markers: [{ row: 3, col: 4, label: '灵巧' }]
,      placements: [
        { row: 2, col: 4, operator: '克莱门莎', facing: 'right' }
,        { row: 2, col: 5, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 2, col: 6, operator: '幽灵鲨', facing: 'right' }
,        { row: 2, col: 7, operator: '斯卡蒂', facing: 'down' }
,        { row: 3, col: 5, operator: '水月', facing: 'left' }
,        { row: 3, col: 6, operator: '安哲拉', facing: 'left' }
,        { row: 3, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'boss-formula-swamp', mapId: 'desert-swamp', stage: 'large', title: '沼泽 · 大型 Boss · 基础公式', bosses: ["假想敌：械","萨米的意志","阿利斯泰尔，帝国余晖"], source: bossFormulaSource, sourceLabel: '看作者评论第 3 张长图（第 2 小图）', note: '遇到械、萨米的意志、阿利斯泰尔，帝国余晖用这套基础公式；遇到胄换成胄对策，遇到茧换成茧对策；地图能够完美带入各种公式，请自行带入。灵巧位在蓝门一侧，随地图微调。', markers: [{ row: 4, col: 4, label: '灵巧' }]
,      placements: [
        { row: 3, col: 4, operator: '克莱门莎', facing: 'right' }
,        { row: 3, col: 5, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 3, col: 6, operator: '幽灵鲨', facing: 'right' }
,        { row: 3, col: 7, operator: '斯卡蒂', facing: 'down' }
,        { row: 4, col: 5, operator: '水月', facing: 'left' }
,        { row: 4, col: 6, operator: '安哲拉', facing: 'left' }
,        { row: 4, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'boss-palace-module-standard', mapId: 'palace-module', stage: 'large', trailing: true, title: '加速地板 · 大型 Boss · 狙击镜摆法'
,      bosses: ["假想敌：械","萨米的意志","阿利斯泰尔，帝国余晖"], source: bossFormulaSource, sourceLabel: '看作者评论第 1 张长图（第 1 小图）'
,      note: '这张图完全无法套用公式，这里是针对械、萨米的意志、阿利斯泰尔，帝国余晖的摆法。Boss 的判定格是红圈中的那一格，所以能触发狙击镜的增伤。'
,      markers: [{ row: 4, col: 5, label: '灵巧' }]
,      placements: [
        { row: 1, col: 4, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 5, operator: '水月', facing: 'right' }
,        { row: 1, col: 6, operator: '幽灵鲨', facing: 'down' }
,        { row: 2, col: 4, operator: '浊心斯卡蒂', facing: 'up' }
,        { row: 2, col: 6, operator: '斯卡蒂', facing: 'down' }
,        { row: 3, col: 6, operator: '乌尔比安', facing: 'down' }
,        { row: 4, col: 6, operator: '安哲拉', facing: 'left' }
,      ]
,    }
,    { id: 'boss-palace-module-pipe', mapId: 'palace-module', stage: 'large', trailing: true, title: '加速地板 · 大型 Boss · 管与昆图斯', note: '这张图完全无法套入公式，这里是针对管和昆图斯的摆法。'
,      bosses: ["假想敌：管","盐风主教昆图斯"], source: bossFormulaSource, sourceLabel: '看作者评论第 1 张长图（第 2 小图）'
,      markers: [{ row: 2, col: 7, label: '灵巧' }, { row: 4, col: 6, label: '聚合' }]
,      placements: [
        { row: 1, col: 4, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 5, operator: '水月', facing: 'right' }
,        { row: 1, col: 6, operator: '幽灵鲨', facing: 'down' }
,        { row: 2, col: 4, operator: '浊心斯卡蒂', facing: 'up' }
,        { row: 2, col: 6, operator: '安哲拉', facing: 'down' }
,        { row: 3, col: 6, operator: '乌尔比安', facing: 'down' }
,      ]
,    }
,    { id: 'boss-palace-module-armor', mapId: 'palace-module', stage: 'large', trailing: true, title: '加速地板 · 大型 Boss · 胄', note: '这张图完全无法套入公式，这里是针对胄的摆法。饼干（胄）的位置可以略作改变，但要保证：胄的九宫格内没有克莱门莎、有归溟幽灵鲨。'
,      bosses: ["假想敌：胄"], source: bossFormulaSource, sourceLabel: '看作者评论第 1 张长图（第 3 小图）'
,      markers: [{ row: 4, col: 5, label: '灵巧' }]
,      placements: [
        { row: 1, col: 4, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 5, operator: '水月', facing: 'right' }
,        { row: 1, col: 6, operator: '幽灵鲨', facing: 'down' }
,        { row: 2, col: 4, operator: '浊心斯卡蒂', facing: 'up' }
,        { row: 2, col: 6, operator: '乌尔比安', facing: 'down' }
,        { row: 3, col: 6, operator: '归溟幽灵鲨', facing: 'down' }
,        { row: 4, col: 6, operator: '安哲拉', facing: 'left' }
,      ]
,    }
,    { id: 'boss-palace-module-cocoon', mapId: 'palace-module', stage: 'large', trailing: true, title: '加速地板 · 大型 Boss · 茧', note: '这张图无法让克莱门莎吃到灵巧，也无法让浊心斯卡蒂范围内有三个生命值比克莱门莎高的干员，所以大大方方吃控制吧。这里是针对茧的摆法。'
,      bosses: ["假想敌：茧"], source: bossFormulaSource, sourceLabel: '看作者评论第 1 张长图（第 4 小图）'
,      markers: [{ row: 2, col: 4, label: '灵巧' }]
,      placements: [
        { row: 1, col: 4, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 5, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 1, col: 6, operator: '水月', facing: 'down' }
,        { row: 2, col: 6, operator: '乌尔比安', facing: 'down' }
,        { row: 3, col: 6, operator: '斯卡蒂', facing: 'down' }
,        { row: 4, col: 5, operator: '安哲拉', facing: 'left' }
,        { row: 4, col: 6, operator: '归溟幽灵鲨', facing: 'left' }
,      ]
,    }
,    { id: 'boss-snow-stealth-standard', mapId: 'formula', stage: 'large', title: '基础公式变体', formulaBoard: true
,      bosses: ['假想敌：械','萨米的意志','阿利斯泰尔，帝国余晖'], source: bossFormulaSource, sourceLabel: '看作者评论第 2 张长图（第 1 小图）'
,      note: '可以把水月和幽灵鲨的位置互换，这样摆是方便帕拉斯叠层。这里是针对械、萨米的意志、阿利斯泰尔，帝国余晖的摆法。'
,      markers: [{ row: 2, col: 4, label: '灵巧' }]
,      placements: [
        { row: 2, col: 5, operator: '克莱门莎', facing: 'right' }
,        { row: 2, col: 6, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 2, col: 7, operator: '幽灵鲨', facing: 'down' }
,        { row: 3, col: 4, operator: '水月', facing: 'up' }
,        { row: 3, col: 5, operator: '安哲拉', facing: 'left' }
,        { row: 3, col: 6, operator: '乌尔比安', facing: 'left' }
,        { row: 3, col: 7, operator: '斯卡蒂', facing: 'left' }
,      ]
,    }
,    { id: 'boss-snow-stealth-pipe', mapId: 'formula', stage: 'large', title: '管与昆图斯对策', formulaBoard: true
,      bosses: ['假想敌：管','盐风主教昆图斯'], source: bossFormulaSource, sourceLabel: '看作者评论第 2 张长图（第 2 小图）'
,      note: '可以把水月和幽灵鲨的位置互换，这样摆是方便帕拉斯叠层。这里是针对管和昆图斯的摆法。'
,      markers: [{ row: 3, col: 4, label: '聚合' }, { row: 4, col: 5, label: '灵巧' }]
,      placements: [
        { row: 2, col: 5, operator: '克莱门莎', facing: 'right' }
,        { row: 2, col: 6, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 2, col: 7, operator: '幽灵鲨', facing: 'down' }
,        { row: 3, col: 5, operator: '水月', facing: 'left' }
,        { row: 3, col: 6, operator: '安哲拉', facing: 'left' }
,        { row: 3, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'boss-snow-stealth-armor', mapId: 'formula', stage: 'large', title: '胄对策', formulaBoard: true
,      bosses: ['假想敌：胄'], source: bossFormulaSource, sourceLabel: '看作者评论第 2 张长图（第 3 小图）'
,      note: '饼干（胄）的位置可以略作改变，但这样能让饼干和克莱门莎同时吃到归溟幽灵鲨的技力。这里是针对胄的摆法。'
,      markers: [{ row: 2, col: 4, label: '灵巧' }]
,      placements: [
        { row: 2, col: 5, operator: '克莱门莎', facing: 'right' }
,        { row: 2, col: 6, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 2, col: 7, operator: '斯卡蒂', facing: 'down' }
,        { row: 3, col: 4, operator: '水月', facing: 'up' }
,        { row: 3, col: 5, operator: '安哲拉', facing: 'left' }
,        { row: 3, col: 6, operator: '归溟幽灵鲨', facing: 'left' }
,        { row: 3, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'boss-snow-stealth-cocoon', mapId: 'formula', stage: 'large', title: '茧对策', formulaBoard: true
,      bosses: ['假想敌：茧'], source: bossFormulaSource, sourceLabel: '看作者评论第 2 张长图（第 4 小图）'
,      note: '①②③④的位置上至少要有三个最大生命值高于克莱门莎的干员，不能确定的话就多上新斯卡蒂和乌尔比安，或者精锐的深巡。这里是针对茧的摆法。'
,      markers: [{ row: 2, col: 4, label: '灵巧' }]
,      placements: [
        { row: 2, col: 5, operator: '克莱门莎', facing: 'right' }
,        { row: 2, col: 6, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 2, col: 7, operator: '斯卡蒂', facing: 'down' }
,        { row: 3, col: 4, operator: '水月', facing: 'up' }
,        { row: 3, col: 5, operator: '深巡', facing: 'left' }
,        { row: 3, col: 6, operator: '归溟幽灵鲨', facing: 'left' }
,        { row: 3, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'boss-formula-city-vents', mapId: 'city-vents', stage: 'large', title: '喷气 · 大型 Boss · 基础公式'
,      bosses: ['假想敌：械', '萨米的意志', '阿利斯泰尔，帝国余晖'], source: bossFormulaSource, sourceLabel: '看作者评论第 3 张长图（第 1 小图）', note: '遇到械、萨米的意志、阿利斯泰尔，帝国余晖用这套基础公式；遇到胄换成胄对策，遇到茧换成茧对策；地图能够完美带入各种公式，请自行带入。灵巧位在蓝门一侧，随地图微调。'
,      markers: [{ row: 2, col: 4, label: '灵巧' }]
,      placements: [
        { row: 1, col: 4, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 5, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 1, col: 6, operator: '幽灵鲨', facing: 'right' }
,        { row: 1, col: 7, operator: '斯卡蒂', facing: 'down' }
,        { row: 2, col: 5, operator: '水月', facing: 'left' }
,        { row: 2, col: 6, operator: '安哲拉', facing: 'left' }
,        { row: 2, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'boss-formula-snow-open', mapId: 'snow-open', stage: 'large', title: '雪原基础图 · 大型 Boss · 基础公式'
,      bosses: ['假想敌：械', '萨米的意志', '阿利斯泰尔，帝国余晖'], source: bossFormulaSource, sourceLabel: '看作者评论第 3 张长图（第 3 小图）', note: '遇到械、萨米的意志、阿利斯泰尔，帝国余晖用这套基础公式；遇到胄换成胄对策，遇到茧换成茧对策；地图能够完美带入各种公式，请自行带入。灵巧位在蓝门一侧，随地图微调。'
,      markers: [{ row: 2, col: 4, label: '灵巧' }]
,      placements: [
        { row: 1, col: 4, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 5, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 1, col: 6, operator: '幽灵鲨', facing: 'right' }
,        { row: 1, col: 7, operator: '斯卡蒂', facing: 'down' }
,        { row: 2, col: 5, operator: '水月', facing: 'left' }
,        { row: 2, col: 6, operator: '安哲拉', facing: 'left' }
,        { row: 2, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'boss-formula-palace-cannon', mapId: 'palace-cannon', stage: 'large', title: '传送炮 · 大型 Boss · 基础公式'
,      bosses: ['假想敌：械', '萨米的意志', '阿利斯泰尔，帝国余晖'], source: bossFormulaSource, sourceLabel: '看作者评论第 3 张长图（第 4 小图）', note: '遇到械、萨米的意志、阿利斯泰尔，帝国余晖用这套基础公式；遇到胄换成胄对策，遇到茧换成茧对策；地图能够完美带入各种公式，请自行带入。灵巧位在蓝门一侧，随地图微调。'
,      markers: [{ row: 2, col: 4, label: '灵巧' }]
,      placements: [
        { row: 1, col: 4, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 5, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 1, col: 6, operator: '幽灵鲨', facing: 'right' }
,        { row: 1, col: 7, operator: '斯卡蒂', facing: 'down' }
,        { row: 2, col: 5, operator: '水月', facing: 'left' }
,        { row: 2, col: 6, operator: '安哲拉', facing: 'left' }
,        { row: 2, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'boss-formula-desert-open', mapId: 'desert-open', stage: 'large', title: '栏杆 · 大型 Boss · 基础公式'
,      bosses: ['假想敌：械', '萨米的意志', '阿利斯泰尔，帝国余晖'], source: bossFormulaSource, sourceLabel: '看作者评论第 3 张长图（第 5 小图）', note: '遇到械、萨米的意志、阿利斯泰尔，帝国余晖用这套基础公式；遇到胄换成胄对策，遇到茧换成茧对策；地图能够完美带入各种公式，请自行带入。灵巧位在蓝门一侧，随地图微调。'
,      markers: [{ row: 2, col: 4, label: '灵巧' }]
,      placements: [
        { row: 1, col: 4, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 5, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 1, col: 6, operator: '幽灵鲨', facing: 'right' }
,        { row: 1, col: 7, operator: '斯卡蒂', facing: 'down' }
,        { row: 2, col: 5, operator: '水月', facing: 'left' }
,        { row: 2, col: 6, operator: '安哲拉', facing: 'left' }
,        { row: 2, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'boss-formula-desert-platform', mapId: 'desert-platform', stage: 'large', title: '装置 · 大型 Boss · 基础公式'
,      bosses: ['假想敌：械', '萨米的意志', '阿利斯泰尔，帝国余晖'], source: bossFormulaSource, sourceLabel: '看作者评论第 3 张长图（第 6 小图）', note: '遇到械、萨米的意志、阿利斯泰尔，帝国余晖用这套基础公式；遇到胄换成胄对策，遇到茧换成茧对策；地图能够完美带入各种公式，请自行带入。灵巧位在蓝门一侧，随地图微调。'
,      markers: [{ row: 4, col: 4, label: '灵巧' }]
,      placements: [
        { row: 3, col: 4, operator: '克莱门莎', facing: 'right' }
,        { row: 3, col: 5, operator: '浊心斯卡蒂', facing: 'right' }
,        { row: 3, col: 6, operator: '幽灵鲨', facing: 'right' }
,        { row: 3, col: 7, operator: '斯卡蒂', facing: 'down' }
,        { row: 4, col: 5, operator: '水月', facing: 'left' }
,        { row: 4, col: 6, operator: '安哲拉', facing: 'left' }
,        { row: 4, col: 7, operator: '乌尔比安', facing: 'left' }
,      ]
,    }
,    { id: 'boss-snow-stealth-fallback', mapId: 'formula', stage: 'large', title: '幽灵鲨替补', formulaBoard: true
,      source: bossFormulaSource, sourceLabel: '看作者评论第 2 张长图（第 5 小图）'
,      note: '没有克莱门莎就用幽灵鲨，朝左，后面随便放；此时已经失去了抢播报的资本，好好吸引火力吧。'
,      placements: [{ row: 2, col: 8, operator: '幽灵鲨', facing: 'left' }]
,    }
,    { id: 'city-vents-early', mapId: 'city-vents', stage: 'early', title: '都市气流 · 道中前期'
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
,    { id: 'city-vents-late', mapId: 'city-vents', stage: 'late', title: '都市气流 · 道中后期'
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
,    { id: 'city-vents-large', mapId: 'city-vents', stage: 'large', title: '都市气流 · 大型 Boss'
,      source: primaryVideo, sourceLabel: '看原视频 · 总之就是个NPC', videoTime: 15, referenceLabel: '用户补充视频截图 · 总之就是个NPC'
,      placements: [
        { row: 1, col: 6, operator: '克莱门莎', facing: 'right' }
,        { row: 1, col: 7, operator: '浊心斯卡蒂', facing: 'down' }
,        { row: 2, col: 5, operator: '华法琳', facing: 'right' }
,        { row: 2, col: 6, operator: '水月', facing: 'down' }
,        { row: 2, col: 7, operator: '归溟幽灵鲨', facing: 'left' }
,        { row: 3, col: 6, operator: '乌尔比安', facing: 'right' }
,        { row: 3, col: 7, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 4, col: 7, operator: '斯卡蒂', facing: 'right' }
,      ]
,    }
,    { id: 'city-vents-small', mapId: 'city-vents', stage: 'small', title: '都市气流 · 小型 Boss'
,      source: primaryVideo, sourceLabel: '看原视频 · 总之就是个NPC', videoTime: 19, referenceLabel: '用户补充视频截图 · 总之就是个NPC'
,      placements: [
        { row: 1, col: 3, operator: '歌蕾蒂娅', facing: 'down' }
,        { row: 1, col: 4, operator: '斯卡蒂', facing: 'left' }
,        { row: 1, col: 5, operator: '乌尔比安', facing: 'left' }
,        { row: 1, col: 6, operator: '克莱门莎', facing: 'down' }
,        { row: 1, col: 7, operator: '浊心斯卡蒂', facing: 'left' }
,        { row: 2, col: 4, operator: '华法琳', facing: 'right' }
,        { row: 2, col: 5, operator: '水月', facing: 'up' }
,        { row: 2, col: 6, operator: '归溟幽灵鲨', facing: 'left' }
,      ]
,    }
,    ...[
      { time: 17, mapId: 'desert-open', stage: 'early', title: '田字格 · 道中前中期', note: '华法琳朝下，对准水月。' }
,      { time: 24, mapId: 'desert-open', summon: [2, 4], stage: 'late', title: '田字格 · 道中后期', note: '幽灵鲨守蓝门。第四排按原图复核更正为深巡、安哲拉，并补乌尔比安。' }
,      { time: 37, mapId: 'desert-open', summon: [4, 7], stage: 'large', title: '田字格 · 大型 Boss', note: '华法琳朝右，对准同排右一格的浊心斯卡蒂。召唤物位置为粗标，实机以视频为准。' }
,      { time: 49, mapId: 'desert-open', summon: [1, 7], stage: 'small', title: '田字格 · 小型 Boss · 左上' }
,      { time: 62, mapId: 'desert-open', summon: [1, 4], stage: 'small', title: '田字格 · 小型 Boss · 右下', side: 'right' }
,      { time: 73, mapId: 'desert-platform', stage: 'early', title: '长廊 · 道中前中期' }
,      { time: 76, mapId: 'desert-platform', summon: [3, 5], stage: 'late', title: '长廊 · 道中后期' }
,      { time: 88, mapId: 'desert-platform', summon: [4, 8], stage: 'large', title: '长廊 · 大型 Boss', note: '浊心斯卡蒂召唤物位置为粗标，实机以视频为准。' }
,      { time: 91, mapId: 'desert-platform', summon: [1, 7], stage: 'small', title: '长廊 · 小型 Boss · 左上' }
,      { time: 97, mapId: 'desert-platform', summon: [2, 3], stage: 'small', title: '长廊 · 小型 Boss · 右下', side: 'right' }
,      { time: 103, mapId: 'desert-originium', stage: 'early', title: '流血地板 · 道中前中期' }
,      { time: 114, mapId: 'desert-originium', summon: [3, 6], stage: 'late', title: '流血地板 · 道中后期' }
,      { time: 127, mapId: 'desert-originium', summon: [4, 7], stage: 'large', title: '流血地板 · 大型 Boss', note: '浊心斯卡蒂召唤物位置为粗标，实机以视频为准。' }
,      { time: 134, mapId: 'desert-originium', summon: [3, 8], stage: 'small', title: '流血地板 · 小型 Boss · 左上' }
,      { time: 137, mapId: 'desert-originium', summon: [1, 3], stage: 'small', title: '流血地板 · 小型 Boss · 右下', side: 'right' }
,      { time: 144, mapId: 'city-vents', stage: 'early', title: '通风口 · 道中前中期', note: '第 1、2 行第 4 列的两个兜帽头像按原图复核对调：上为归溟幽灵鲨，下为幽灵鲨。' }
,      { time: 153, mapId: 'city-vents', summon: [2, 5], stage: 'late', title: '通风口 · 道中后期' }
,      { time: 165, mapId: 'desert-swamp', stage: 'early', title: '减速地板 · 道中前中期' }
,      { time: 171, mapId: 'desert-swamp', summon: [3, 7], stage: 'late', title: '减速地板 · 道中后期' }
,      { time: 175, mapId: 'desert-swamp', summon: [4, 7], stage: 'large', title: '减速地板 · 大型 Boss', note: '浊心斯卡蒂召唤物位置为粗标，实机以视频为准。' }
,      { time: 176, mapId: 'desert-swamp', summon: [2, 8], stage: 'small', title: '减速地板 · 小型 Boss · 左上', note: '浊心斯卡蒂召唤物位置为粗标，实机以视频为准。' }
,      { time: 178, mapId: 'desert-swamp', summon: [3, 3], stage: 'small', title: '减速地板 · 小型 Boss · 右下', side: 'right' }
,      { time: 184, mapId: 'snow-stealth', stage: 'early', title: '隐匿地板 · 道中前中期' }
,      { time: 190, mapId: 'snow-stealth', stage: 'late', title: '隐匿地板 · 道中后期' }
,      { time: 201, mapId: 'snow-stealth', stage: 'large', title: '隐匿地板 · 大型 Boss' }
,      { time: 205, mapId: 'snow-stealth', summon: [1, 7], stage: 'small', title: '隐匿地板 · 小型 Boss · 左侧示例', note: '视频只画了蓝门在左的站位；右侧请结合实际路线复核，不宜直接照搬。' }
,      { time: 210, mapId: 'palace-module', stage: 'early', title: '加速地板 · 道中前中期' }
,      { time: 215, mapId: 'palace-module', summon: [2, 2], stage: 'late', title: '加速地板 · 道中后期', note: '此帧标题误写为「隐匿地板」，所在章节及地图均为加速地板。' }
,      { time: 222, mapId: 'palace-module', summon: [4, 7], stage: 'large', title: '加速地板 · 大型 Boss · 摆法一' }
,      { time: 229, mapId: 'palace-module', summon: [2, 9], stage: 'large', title: '加速地板 · 大型 Boss · 摆法二', note: '原图的克莱门莎在第 1 行第 7 列，现有档案将该格标为障碍；实机可部署性待核。' }
,      { time: 232, mapId: 'palace-module', summon: [1, 5], stage: 'small', title: '加速地板 · 小型 Boss · 左上' }
,      { time: 236, mapId: 'palace-module', summon: [4, 8], stage: 'small', title: '加速地板 · 小型 Boss · 右下', note: '浊心斯卡蒂召唤物位置为粗标，实机以视频为准。', side: 'right' }
,      { time: 238, mapId: 'palace-cannon', stage: 'early', title: '传送炮 · 道中前中期' }
,      { time: 244, mapId: 'palace-cannon', summon: [3, 6], stage: 'late', title: '传送炮 · 道中后期' }
,      { time: 247, mapId: 'palace-cannon', summon: [3, 7], stage: 'large', title: '传送炮 · 大型 Boss', note: '浊心斯卡蒂召唤物位置为粗标，实机以视频为准。' }
,      { time: 248, mapId: 'palace-cannon', summon: [1, 8], stage: 'small', title: '传送炮 · 小型 Boss · 左上' }
,      { time: 256, mapId: 'palace-cannon', summon: [3, 3], stage: 'small', title: '传送炮 · 小型 Boss · 右下', side: 'right' }
,      { time: 264, mapId: 'snow-open', stage: 'early', title: '雪原基础图 · 道中前中期' }
,      { time: 273, mapId: 'snow-open', summon: [3, 5], stage: 'late', title: '雪原基础图 · 道中后期' }
,      { time: 282, mapId: 'snow-open', summon: [3, 7], stage: 'large', title: '雪原基础图 · 大型 Boss' }
,      { time: 284, mapId: 'snow-open', summon: [2, 8], stage: 'small', title: '雪原基础图 · 小型 Boss · 左上' }
,      { time: 296, mapId: 'snow-open', summon: [3, 3], stage: 'small', title: '雪原基础图 · 小型 Boss · 右下', side: 'right' }
,      { time: 368, mapId: 'city-vents', summon: [3, 7], stage: 'small', title: '通风口 · 铳骑 · 左侧', bosses: ['假想敌：铳'], note: '作者示范蓝门在左，并说明单人模式也使用此摆法。召唤物位置为粗标，实机以视频为准。' }
,      { time: 354, mapId: 'city-vents', summon: [4, 3], stage: 'small', title: '通风口 · 铳骑 · 右侧', bosses: ['假想敌：铳'], side: 'right', note: '按作者字幕更正：华法琳朝左，对准浊心斯卡蒂。原图箭头有误；第 1、2 行第 3 列的地块与现有档案有出入，实机可部署性待核。召唤物位置为粗标，实机以视频为准。' }
,    ].map(({ time, title, ...plan }) => ({
      ...plan, id: `pith-${time}`, title: `Pith · ${title}`, source: `${pithVideo}?t=${time}`
,      sourceLabel: `蒙太麟 · ${Math.floor(time / 60)}:${String(time % 60).padStart(2, '0')}`
,      squad: 'pith', referenceLabel: '视频截图 · 蒙太麟'
,      placements: pithPositions[time]?.map(([row, col, operator, direction]) => ({ row, col, operator, facing: direction }))
,    }))
,  ];
  const byId = id => maps.find(map => map.id === id);
  const name = map => map.file.replace('-', '－');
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
            <span>${map.file.split('-')[1]}</span>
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

  function unitPortrait(unit) {
    const direction = facing[unit.facing];
    return `<span class="map-unit-portrait">
      <span class="map-unit-initial">${text(unit.operator.slice(0, 1))}</span>
      <img src="${unit.operator === 'Pith' ? 'avatars/卫戍_Pith.png' : avatarUrl(unit.operator)}" alt="" loading="lazy" onerror="this.hidden=true">
    </span>
    <svg class="map-unit-ring" viewBox="0 0 100 100" aria-hidden="true">
      <circle class="map-ring-inner" cx="50" cy="50" r="37.5" />
      <circle class="map-ring-outer" cx="50" cy="50" r="41" />
    </svg>
    ${direction ? `<svg class="map-facing map-facing-${unit.facing}" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M 82 24.4 A 41 41 0 0 1 82 75.6" />
      <polygon points="84,29 99,50 84,71" />
    </svg>` : ''}`;
  }

  function unitLabel(unit, tile) {
    const direction = facing[unit.facing];
    return text(`${unit.operator}，第 ${unit.row} 行第 ${unit.col} 列${direction ? '，朝' + direction : '，朝向未确认'}${tile ? ' · ' + tile.label : ''}`);
  }

  function coordinateBoard(map, placements = [], side, markers = [], variant = 'normal', showGates = true) {
    const units = new Map(placements.map(unit => [`${unit.row},${unit.col}`, unit]));
    const markerByCell = new Map(markers.map(marker => [`${marker.row},${marker.col}`, marker.label]));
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
        if (marker) return `<span class="${cell} map-marker" title="${text(marker)}${tile ? ' · ' + tile.label : ''}">${text(marker)}</span>`;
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
      return `<span class="map-unit" data-row="${row}" data-col="${col}" title="${unitLabel(unit, landmarks[code])}" style="${art.position(row, col)}">${unitPortrait(unit)}</span>`;
    }).join('');
    const labels = markers.map(({ row, col, label }) => `<span class="map-marker" data-row="${row}" data-col="${col}" style="${art.position(row, col)}">${text(label)}</span>`).join('');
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
    return 'aegir-references/' + plan.id + (plan.id.startsWith('boss-') ? '.webp' : '.jpg');
  }

  function referenceType(plan) {
    if (plan.referenceLabel) return plan.referenceLabel;
    if (plan.id.startsWith('opus-')) return '图文原图 · 逍遥闲庭';
    if (plan.id.startsWith('video-')) return '视频截图 · 总之就是个NPC';
    return '评论长图裁切 · 反物质象姆';
  }

  function sourceLinks(plan) {
    return `<a class="article-source" href="${text(plan.source)}" target="_blank" rel="noopener noreferrer">${text(plan.sourceLabel)} ↗</a>${plan.videoTime ? `<a class="article-source" href="${primaryVideo}?t=${plan.videoTime}" target="_blank" rel="noopener noreferrer">视频定位 ${Math.floor(plan.videoTime / 60)}:${String(plan.videoTime % 60).padStart(2, '0')} ↗</a>` : ''}`;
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
        <figcaption>PRTS 战场 ${terrain[map.id].field.split('-')[0]} · 场地 ${isBoss ? '3' : terrain[map.id].field.split('-')[1]}${field.side === 'right' ? '。原图为蓝门在左的版本，上方坐标图按右侧视角绘制。' : ''}</figcaption>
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
,      markers: plan.markers?.map(unit => ({ ...unit, col: map.cols + 1 - unit.col }))
,    };
  }

  function planCard(map, plan, mirrored = false) {
    const indexed = !plan.placements?.length;
    const variant = boardVariant(plan);
    const view = mirrored ? mirroredView(map, plan) : plan;
    const placements = indexed ? '' : `<figure>${desertBoard(map, variant, { ...view, showLegend: false })}<figcaption>
      <ul>${view.placements.map(p => `<li>${text(p.operator)} · 第 ${p.row} 行第 ${p.col} 列 · ${p.facing ? '朝' + facing[p.facing] : '朝向未确认'}</li>`).join('')}${(view.markers || []).map(marker => `<li>${text(marker.label)} · 第 ${marker.row} 行第 ${marker.col} 列</li>`).join('')}</ul>
    </figcaption></figure>`;
    const bosses = plan.bosses?.map(text).join(' / ') || '';
    const mirrorable = plan.stage === 'large' && !indexed;
    const badge = indexed ? `<span>${plan.referenceLabel ? '原图站位' : '待转录'}</span>` : '';
    const mirrorButton = mirrorable ? `<button type="button" class="map-mirror" data-plan-mirror="${plan.id}" aria-pressed="${mirrored}">${mirrored ? '还原' : '镜像'}</button>` : '';
    return `<section class="map-plan" data-plan-id="${plan.id}">
      ${bosses || indexed || mirrorable ? `<div class="map-plan-head"><span>${bosses}</span><span class="map-plan-head-tools">${badge}${mirrorButton}</span></div>` : ''}
      <h4>${text(plan.title)}</h4>${placements}
      ${mirrored ? '<p class="map-help">镜像视图：大型 Boss 左右完全镜像，站位与地图已同步翻转。</p>' : ''}
      ${plan.side === 'right' && !indexed && !mirrored ? '<p class="map-help">右侧方案的行列和朝向按原图读取。</p>' : ''}
      ${plan.note ? `<p>${text(plan.note)}</p>` : ''}
      ${indexed && !plan.referenceLabel ? '<p class="map-help">已定位参考画面，可打开原图核对干员格位与朝向。</p>' : ''}
      <div class="map-plan-actions">
        <button type="button" class="map-open-reference" data-map-reference="${plan.id}" aria-haspopup="dialog">查看原图</button>
        <span>${referenceType(plan)}</span>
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

  const aegirStore = aegirLoadStore();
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
        const base = plans.find(item => item.id === planId.split('@')[0]);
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
      <div class="map-image-stage" tabindex="0" aria-label="参考图区域"><img alt="" hidden><p role="status" hidden>本地参考图不可用，可以从下方来源查看。</p></div>
      <footer><div class="map-plan-sources"></div><button type="button" class="map-open-reference" data-image-zoom hidden>原尺寸</button></footer>
    </dialog>`);
    const dialog = container.querySelector('.map-image-dialog');
    const stage = dialog.querySelector('.map-image-stage');
    const image = stage.querySelector('img');
    const unavailable = stage.querySelector('p');
    const zoom = dialog.querySelector('[data-image-zoom]');
    let opener;
    image.addEventListener('load', () => {
      image.hidden = false;
      zoom.hidden = false;
    });
    image.addEventListener('error', () => { unavailable.hidden = false; });
    zoom.addEventListener('click', () => {
      const expanded = stage.classList.toggle('map-image-full');
      zoom.textContent = expanded ? '适应窗口' : '原尺寸';
      zoom.setAttribute('aria-pressed', String(expanded));
    });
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
      const plan = plans.find(item => item.id === button.dataset.mapReference);
      if (!plan) return;
      opener = button;
      dialog.querySelector('h3').textContent = plan.title;
      dialog.querySelector('.map-plan-sources').innerHTML = sourceLinks(plan);
      image.alt = `${plan.title}参考图（${referenceType(plan)}）`;
      image.hidden = true;
      unavailable.hidden = true;
      zoom.hidden = true;
      stage.classList.remove('map-image-full');
      zoom.textContent = '原尺寸';
      zoom.setAttribute('aria-pressed', 'false');
      dialog.showModal();
      image.src = referenceAsset(plan);
    });
  }

  function mountArticle(container) {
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
    const reference = container.querySelector('#aegir-map-reference');
    const mirroredPlans = new Set();
    let selectedMapId = maps[0].id;
    let previousMapId;
    mapChoice.insertAdjacentHTML('beforeend', '<span class="map-switch-thumb" aria-hidden="true"></span>' + maps.filter(map => map.id !== 'desert-tutorial').map((map, index) =>
      `<button type="button" class="map-switch-opt" data-map-choice="${map.id}" aria-pressed="${index === 0}">${text(mapShortNames[map.id] || name(map))}</button>`).join(''));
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
      const matches = plans.filter(plan => plan.mapId === map.id && (plan.squad || 'standard') === squad);
      if (map.id !== previousMapId) {
        reference.open = false;
        reference.querySelector('div').innerHTML = map.id === 'formula'
          ? '<p class="map-help">基本公式画在空白格位上，不对应实际场地；灵巧位画在蓝门一侧，随地图调整。</p>'
          : (map.id.startsWith('desert-') ? landmarkLegend(map, false) : SeasonalMapArt.legend(false, terrain[map.id].normal, map.id, false)) + referenceFigure(map, false);
        previousMapId = map.id;
      }
      let count = 0;
      const stageTitles = map.id === 'formula' ? { early: '基础公式', large: 'Boss 对策公式' } : stages;
      results.innerHTML = Object.entries(stageTitles).map(([stage, title]) => {
        const shown = matches.filter(plan => plan.stage === stage && !plan.trailing);
        let notice = '';
        if (stage === 'small' && shown.length) {
          const route = '大部分小 Boss 是左上右下的对应关系：左侧通常从上路到蓝门，右侧从下路到蓝门，再走另一路返回，并不是左右镜像；矩兽特殊，左右完全一样。具体转弯随地图而异。';
          notice = `${route} <a href="${bossRouteVideo}?t=18" target="_blank" rel="noopener noreferrer">查看路线 ↗</a>`;
        }
        if (!shown.length) notice = '还没有收录该阶段的站位。';
        count += shown.length;
        return `<section class="map-stage" data-stage="${stage}"><h3>${title}</h3>${notice ? `<p class="map-help">${notice}</p>` : ''}${shown.map(plan => planCard(map, plan, mirroredPlans.has(plan.id))).join('')}</section>`;
      }).join('');
      let trailingHtml = '';
      if (map.id === 'palace-module') {
        const own = matches.filter(plan => plan.trailing);
        if (own.length) {
          count += own.length;
          trailingHtml = `<section class="map-stage" data-stage="trailing"><h3>本图专用 · Boss 对策</h3><p class="map-help">这张图无法套用公式，以下为作者针对各 Boss 的专用摆法。</p>${own.map(plan => planCard(map, plan, mirroredPlans.has(plan.id))).join('')}</section>`;
        }
      } else if (map.id !== 'formula') {
        const variants = plans.filter(plan => plan.mapId === 'formula' && plan.id !== 'formula-base');
        if (variants.length) {
          count += variants.length;
          const clones = variants.map(variant => ({ ...variant, id: variant.id + '@' + map.id }));
          trailingHtml = `<section class="map-stage" data-stage="trailing"><h3>通用公式变体</h3><p class="map-help">基本公式中的 Boss 对策变体（空白格位示意），套用到本图时按地形与蓝门侧自行微调。</p>${clones.map(plan => planCard(map, plan, mirroredPlans.has(plan.id))).join('')}</section>`;
        }
      }
      results.innerHTML += trailingHtml;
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
      const base = plans.find(item => item.id === rawId || item.id === rawId.split('@')[0]);
      if (!base) return;
      const plan = rawId.includes('@') ? { ...base, id: rawId } : base;
      if (!mirroredPlans.delete(rawId)) mirroredPlans.add(rawId);
      const section = results.querySelector(`.map-plan[data-plan-id="${rawId}"]`);
      if (section) section.outerHTML = planCard(byId(selectedMapId), plan, mirroredPlans.has(rawId));
      results.querySelector(`[data-plan-mirror="${rawId}"]`)?.focus();
    });
    results.addEventListener('dblclick', event => {
      const section = event.target.closest('.map-plan');
      if (!section || event.target.closest('button, a, summary, input, dialog')) return;
      hpPanel.open(section.dataset.planId, section);
    });
    update();
  }

  return { byId, name, renderList, detail, switchArchiveField, mountArticle, aegirHp: { ops: AEGIR_OPS, training: AEGIR_TRAINING, calc: aegirCalc, tempLayers: aegirTempLayers } };
})();
