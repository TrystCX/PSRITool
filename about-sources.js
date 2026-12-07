window.ABOUT_SOURCES = {
  authors: 'TrystCX、GPT sol6.2、GPT astra 6.2',
  assisting_authors: 'deepseek v4 flash、cluade fable5.2',
  introduction: '本站是《明日方舟》卫戍协议「规程」的非官方玩家资料站，提供盟约、干员、对局资料、攻略专栏和站位查询。',
  link_sites: {
    'prts.wiki': 'PRTS Wiki · prts.wiki',
    'squad-pool.com': 'SquadPool · squad-pool.com',
    'game.skland.com': '森空岛 · skland.com',
    'www.douyin.com': '抖音 · douyin.com',
    'www.bilibili.com': '哔哩哔哩 · bilibili.com',
    'github.com': 'GitHub · github.com',
    'dazauzai.github.io': 'GitHub Pages · dazauzai.github.io',
  },
  groups: [
    {
      id: 'game-data',
      title: '盟约、干员与基础资料',
      source_ids: ['SRC-001', 'SRC-002', 'SRC-033'],
      entries: [
        { source_id: 'SRC-001', label: '卫戍协议／PRTS 盟约记录', url: 'https://prts.wiki/w/卫戍协议·规程/PRTS盟约记录', note: '盟约、干员和道具等基础资料参考 PRTS Wiki 贡献者的整理。' },
        { source_id: 'SRC-002', label: '盟约查询', url: 'https://squad-pool.com/arknights-pacts', note: '用于整理代理人策略和触发标签。' },
        { source_id: 'SRC-033', label: '喵宇404 · 卫戍协议：规程12.02更新数据一图流', url: null, note: '规程 2.0 的盟约、干员、策略、道具、召唤物、敌人规则及地图布局更新参考此图。' },
      ],
    },
    {
      id: 'enemy-rounds',
      title: '敌人与领袖',
      source_ids: ['SRC-003', 'SRC-035'],
      entries: [
        { source_id: 'SRC-003', label: '敌人一览', url: 'https://prts.wiki/w/敌人一览', note: '用于整理敌人图鉴与逐档基础属性。' },
        { source_id: 'SRC-035', label: '规程敌方资料', url: 'https://prts.wiki/w/卫戍协议·规程/PRTS盟约记录/敌方资料?oldid=456703#领袖', note: '领袖的模式生命值和规程特例取自该页，简介、基础面板与机制参考各领袖的单体档案。' },
      ],
    },
    {
      id: 'community',
      title: '社区攻略',
      source_ids: ['SRC-005'],
      entries: [
        { source_id: 'SRC-005', label: '卫戍协议攻略专区', url: 'https://game.skland.com/arknights/stronghold-guide', note: '这里可以查阅玩家分享的阵容、对局方案和各回合打法。' },
      ],
    },
    {
      id: 'build-notes',
      title: '构筑与叠层',
      source_ids: ['SRC-006', 'SRC-007'],
      entries: [
        { source_id: 'SRC-006', label: '取之有道 · 叠层从入门到精通', url: 'https://www.douyin.com/video/7708825809813449024', note: '叠层与运营提示参考。' },
        { source_id: 'SRC-007', label: 'YaCkylove · 基础运营思路与阵容速览', url: 'https://www.bilibili.com/video/BV1vasP6PEks/', note: '运营思路和阵容推荐参考。' },
      ],
    },
    {
      id: 'articles',
      title: '攻略专栏',
      source_ids: ['SRC-014', 'SRC-015', 'SRC-016', 'SRC-017'],
      entries: [
        { source_id: 'SRC-014', label: '御守蜃钐 · 灵巧阿戈尔攻略', url: 'https://www.bilibili.com/video/BV1MjyLzXEWf/', note: '歌蕾蒂娅「猎人战法」中的双吃、环吃打法及示例。' },
        { source_id: 'SRC-015', label: '慵懒の十三 · Pith 道中运营与关底换阵', url: 'https://www.bilibili.com/video/BV17ysA6TEay/', note: '「优等生」专栏的道中运营与关底换阵参考。' },
        { source_id: 'SRC-016', label: '总之就是个NPC · 昆昆阿戈尔', url: 'https://www.bilibili.com/video/BV1JKsr62ELA/', note: '昆图斯阿戈尔专栏的机制、运营与打法示例。' },
        { source_id: 'SRC-017', label: '黑蓑影卫攻略组 · 卡牌机制研究', url: 'https://www.bilibili.com/video/BV1QV1czHE9o/', note: '《卫戍协议卡牌机制》的牌库与搜牌部分参考这项研究。文案由雅阁撰写，重辅猫咖参与数据收集与分析。' },
      ],
    },
    {
      id: 'positions',
      title: '阿戈尔站位',
      source_ids: ['SRC-008', 'SRC-009', 'SRC-012', 'SRC-030', 'SRC-034', 'SRC-010', 'SRC-011', 'SRC-013'],
      entries: [
        { source_id: 'SRC-008', label: '逍遥闲庭 · 阿戈尔摆法图文合集', url: 'https://www.bilibili.com/opus/1270745157787975716', note: '通用道中站位的图文参考。' },
        { source_id: 'SRC-009', label: '总之就是个NPC · 阿戈尔摆法一图流', url: 'https://www.bilibili.com/video/BV1F9s36AEUe/', note: '都市气流道中站位参考视频及评论区补充。' },
        { source_id: 'SRC-012', label: '蒙太麟 · Pith 阿戈尔站位教学', url: 'https://www.bilibili.com/video/BV1EusT62EpD/', note: 'Pith 道中站位参考。' },
        { source_id: 'SRC-030', label: '反物质象姆 · 阿戈尔站位学｜雪山图道中站位详解', url: 'https://www.bilibili.com/video/BV1jf1XzkE4q/', note: '「雪原开阔」道中站位专栏的七套站位来自这期视频。' },
        { source_id: 'SRC-034', label: 'Scalpel_Ark · 歌阿非常规站位焚诀', url: 'https://www.bilibili.com/video/BV1Tisn6iEAi/', note: '歌蕾蒂娅阿戈尔道中专栏的八套站位来自这期视频。' },
        { source_id: 'SRC-010', label: '反物质象姆 · 大体型 Boss 公式化站位', url: 'https://www.bilibili.com/video/BV1haWq6JEPZ/', note: '大体型 Boss 站位参考视频及作者在评论区发布的长图。' },
        { source_id: 'SRC-011', label: '反物质象姆 · 小体型 Boss 半公式化站位', url: 'https://www.bilibili.com/video/BV1vZsE6kEtw/', note: '小体型 Boss 站位参考视频、作者置顶评论及配图。' },
        { source_id: 'SRC-013', label: '里雪りあ · 人型 Boss 行动路线', url: 'https://www.bilibili.com/video/BV1U7sG61EVc/', note: '人型 Boss 行动路线补充。' },
      ],
    },
    {
      id: 'maps',
      title: '地图与地形',
      source_ids: ['SRC-019', 'SRC-020'],
      entries: [
        { source_id: 'SRC-019', label: '战场一览', url: 'https://prts.wiki/w/卫戍协议·规程/战场一览', note: '战场名称、场地和地形核对参考。' },
        { source_id: 'SRC-020', label: 'Kengxxiao / ArknightsGameData', url: 'https://github.com/Kengxxiao/ArknightsGameData/tree/6f63c14e27b8/zh_CN/gamedata/levels/activities/act3autochess', note: '常规与 Boss 场地的格位图使用这里的游戏关卡数据。' },
      ],
    },
    {
      id: 'bounties-hp',
      title: '悬赏与血量计算',
      source_ids: ['SRC-018', 'SRC-021'],
      entries: [
        { source_id: 'SRC-018', label: 'KB_Sora · 前后期悬赏课件', url: 'https://www.bilibili.com/video/BV1gqsm6SEtv/', note: '悬赏分期、面板数值、机制和打法备注参考视频的 P1、P2。' },
        { source_id: 'SRC-021', label: '阿戈尔血量估算', url: null, note: '血量计算器根据基础属性、生命值公式和实测记录估算血量。' },
      ],
    },
    {
      id: 'assets',
      title: '游戏素材与字体',
      source_ids: ['SRC-022', 'SRC-024'],
      entries: [
        { source_id: 'SRC-022', label: '《明日方舟》游戏素材', url: null, note: '干员头像、职业图标、盟约图标与图鉴素材来自《明日方舟》，相关权利归原权利人所有。' },
        { source_id: 'SRC-024', label: 'Noto Sans SC', url: 'https://github.com/google/fonts/tree/2894aab31764f10f29c421bdfd2340d3b382d384/ofl/notosanssc', note: '部分文章标题和数字使用 Google Fonts 发布的 Noto Sans SC，采用 SIL 开放字体许可 OFL 1.1。' },
      ],
    },
    {
      id: 'recognition',
      title: '截图识别',
      source_ids: ['SRC-026'],
      entries: [
        { source_id: 'SRC-026', label: 'dazauzai / ak-sweep', url: 'https://dazauzai.github.io/ak-sweep/', note: 'Ban 位截图识别的算法参考。' },
      ],
    },
  ],
};
