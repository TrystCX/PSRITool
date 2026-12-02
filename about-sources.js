window.ABOUT_SOURCES = {
  checked_on: '2026-12-02',
  introduction: '本站是《明日方舟》卫戍协议「规程」玩法的非官方玩家资料站，提供盟约、干员与对局资料查询，以及社区攻略和站位阅读。内容适用于来源所示版本，来源核对不等于实战验证。',
  groups: [
    {
      id: 'game-data',
      title: '盟约、干员与基础资料',
      scope: '盟约、技能、特质、触发标签、代理人策略、装备与机变。',
      source_ids: ['SRC-001', 'SRC-002'],
      entries: [
        { source_id: 'SRC-001', label: 'PRTS Wiki · 卫戍协议／PRTS盟约记录', url: 'https://prts.wiki/w/卫戍协议·规程/PRTS盟约记录', note: 'PRTS Wiki 贡献者。基础整理使用本地存页及解析资料；一份 SingleFile 副本保存于 2026-11-15 12:08:39（UTC+8）。另一份副本取得时间未留档；此保存时间不代表首次取得或主站导入时间，也不能证明全部现用字段均来自这一副本。' },
        { source_id: 'SRC-002', label: 'SquadPool · 盟约查询', url: 'https://squad-pool.com/arknights-pacts', note: 'SquadPool 项目，个人作者未确认。离线网页与数据用于策略及标签整理；2026-12-01 本地核对 61 条策略转换一致。取得时间未留档，个别触发措辞经过规范化。' },
      ],
    },
    {
      id: 'enemy-rounds',
      title: '敌人与回合出怪',
      scope: '敌人图鉴、补充属性、回合预览与出怪规则。',
      source_ids: ['SRC-003', 'SRC-004'],
      entries: [
        { source_id: 'SRC-003', label: 'PRTS Wiki · 敌人一览', url: 'https://prts.wiki/w/敌人一览', note: 'PRTS Wiki 贡献者。敌人快照抓取时间为 2026-11-15T06:18:36.539Z（UTC）；从全量快照到站内子集的完整转换记录尚未补齐。' },
        { source_id: 'SRC-004', label: '回合出怪资料', url: null, note: '当前收录第 1–13 回合，所示规则适用联机绝境／终极模拟、规程序列 I。直接来源、转换过程和取得时间未留档，不能据此推定后续版本或其他难度。' },
      ],
    },
    {
      id: 'community',
      title: '森空岛社区攻略',
      scope: '社区对局方案、阵容与各回合打法；逐篇保留原作者昵称与攻略编号。',
      source_ids: ['SRC-005'],
      entries: [
        { source_id: 'SRC-005', label: '森空岛 · 卫戍协议攻略', url: 'https://game.skland.com/arknights/stronghold-guide', note: '原作者见各篇攻略。主站实际使用 4,664 篇，输入快照抓取于 2026-11-20T08:04:00.350Z（UTC）；2026-12-01 本地核对索引与详情对应。后续审核版本未自动替换当前快照；收录不代表逐篇人工验收。主站实际导入时间未留档。' },
      ],
    },
    {
      id: 'build-notes',
      title: '构筑提示与叠层参考',
      scope: '盟约构筑建议、运营与叠层提示。',
      source_ids: ['SRC-006', 'SRC-007', 'SRC-031'],
      entries: [
        { source_id: 'SRC-006', label: '取之有道 · 叠层从入门到精通', url: 'https://www.douyin.com/video/7708825809813449024', note: '用于叠层与运营研究；取得时间未留档。' },
        { source_id: 'SRC-007', label: 'YaCkylove · 基础运营思路与阵容速览', url: 'https://www.bilibili.com/video/BV1vasP6PEks/', note: '用于基础运营与阵容参考；取得时间未留档。' },
        { source_id: 'SRC-031', label: '早期一图流与结构化构筑整理', url: null, note: '维护者提供的 12 张一图流参与早期整理；原作者、原链接与取得时间未完整留档。后续人工修订与原图内容需分别看待。' },
      ],
    },
    {
      id: 'articles',
      title: '攻略文章与视频依据',
      scope: '当前五篇站内文章中，站位篇另见下一组；其他四篇的主要来源如下。',
      source_ids: ['SRC-014', 'SRC-015', 'SRC-016', 'SRC-017', 'SRC-023'],
      entries: [
        { source_id: 'SRC-014', label: '御守蜃钐 · 灵巧阿戈尔攻略', url: 'https://www.bilibili.com/video/BV1MjyLzXEWf/', note: '歌蕾蒂娅「猎人战法」的双吃、环吃及画面说明。取得时间未留档。' },
        { source_id: 'SRC-015', label: '慵懒の十三 · Pith 道中运营与关底换阵', url: 'https://www.bilibili.com/video/BV17ysA6TEay/', note: 'Pith「优等生」文章依据。来源发布于 2026-11-16 19:01:14（UTC+8）；补充媒体与元信息取得于 2026-11-25（北京时间），早期画面研究的取得时间未留档，二者不混用。' },
        { source_id: 'SRC-016', label: '总之就是个NPC · 昆昆阿戈尔', url: 'https://www.bilibili.com/video/BV1JKsr62ELA/', note: '昆图斯文章的机制、运营和作者样例；取得时间未留档，样例不等于独立通关率验证。' },
        { source_id: 'SRC-017', label: '黑蓑影卫攻略组 · 卡牌机制研究', url: 'https://www.bilibili.com/video/BV1QV1czHE9o/', note: '牌库与搜牌文章依据。文案：雅阁；数据收集与分析另含重辅猫咖。“23w次”是原作者研究口径，本站未独立复算；取得时间未留档。' },
        { source_id: 'SRC-023', label: '文章示意与图解', url: null, note: '由项目整理绘制，所据事实与打法沿各篇来源。重新绘制不代表已取得原作品的转载许可；来源中的禁止转载等条件仍须遵守。' },
      ],
    },
    {
      id: 'positions',
      title: '阿戈尔站位、公式与评论补充',
      scope: '120 套站位方案，包括道中、大小体型 Boss；示意、通用公式套用与地图实景按图旁说明区分。',
      source_ids: ['SRC-008', 'SRC-009', 'SRC-010', 'SRC-011', 'SRC-012', 'SRC-013'],
      entries: [
        { source_id: 'SRC-008', label: '逍遥闲庭 · 阿戈尔摆法图文合集', url: 'https://www.bilibili.com/opus/1270745157787975716', note: '泛用道中方案的图文来源；取得时间未留档。' },
        { source_id: 'SRC-009', label: '总之就是个NPC · 阿戈尔摆法一图流', url: 'https://www.bilibili.com/video/BV1F9s36AEUe/', note: '都市气流道中方案与相关评论参考。维护者于 2026-11-27 提供四张截图，其中旧 Boss 两图已退出当前 Boss 来源；早期视频／评论原件对应及取得时间未完整留档。' },
        { source_id: 'SRC-012', label: '蒙太麟 · Pith 阿戈尔站位教学', url: 'https://www.bilibili.com/video/BV1EusT62EpD/', note: 'Pith 道中方案参考；取得时间未留档。' },
        { source_id: 'SRC-010', label: '反物质象姆 · 大体型 Boss 公式化站位', url: 'https://www.bilibili.com/video/BV1haWq6JEPZ/', note: '视频及作者评论长图；43 条记录中 24 条依据作者明示套用到相应地图。取得时间未留档；套用不表示每张地图已经实战验证。' },
        { source_id: 'SRC-011', label: '反物质象姆 · 小体型 Boss 半公式化站位', url: 'https://www.bilibili.com/video/BV1vZsE6kEtw/', note: '视频、置顶评论和长图取得于 2026-11-29，当前 41 条方案。左右分录与镜像条件按具体来源备注，不能一概视为通用镜像。' },
        { source_id: 'SRC-013', label: '里雪りあ · 人型 Boss 行动路线', url: 'https://www.bilibili.com/video/BV1U7sG61EVc/', note: '仅作路线补充参考，不作为现用 Boss 部署公式的主要来源；取得时间未留档。' },
      ],
    },
    {
      id: 'maps',
      title: '地图与地形',
      scope: '十张地图的缩略图、常规场地与 Boss 场地坐标图。',
      source_ids: ['SRC-019', 'SRC-020', 'SRC-023'],
      entries: [
        { source_id: 'SRC-019', label: 'PRTS Wiki · 战场一览', url: 'https://prts.wiki/w/卫戍协议·规程/战场一览', note: 'PRTS Wiki 贡献者。保存的核对页面修订号为 450902；部分早期参考自述为 449305。取得时间未留档，页面修订号不等于本站取得日期。' },
        { source_id: 'SRC-020', label: 'Kengxxiao / ArknightsGameData', url: 'https://github.com/Kengxxiao/ArknightsGameData/tree/6f63c14e27b8/zh_CN/gamedata/levels/activities/act3autochess', note: '本地地形来源记录固定提交 6f63c14e27b8，Client 2.7.91 / Data 26-11-06-12-56-09 / V3_1。2026-12-01 从本地缓存重建 20 套地形一致；未联网核对远端提交身份。取得时间未留档。' },
        { source_id: 'SRC-023', label: '项目地图绘制', url: null, note: '按所存地形数据绘制，游戏地块和作者站位的含义沿各图说明；绘图与实战验证分开。' },
      ],
    },
    {
      id: 'bounties-hp',
      title: '悬赏与血量计算',
      scope: '前后期悬赏课件、机制与打法备注，以及阿戈尔血量估算。',
      source_ids: ['SRC-018', 'SRC-021'],
      entries: [
        { source_id: 'SRC-018', label: 'KB_Sora · 前后期悬赏课件', url: 'https://www.bilibili.com/video/BV1gqsm6SEtv/', note: 'P1／P2 课件用于当前 102 条分期悬赏及备注；部分轮选条目仍缺详情。取得时间未留档。' },
        { source_id: 'SRC-021', label: '项目维护者 · 白值与生命算法实测笔记', url: null, note: '血量计算器采用维护者记录的白值、算法及实测。原始实测取得时间、样本条件与部分外部记录未完整留档；计算结果为估算，不作为战斗模拟或所有条件的精确保证。' },
      ],
    },
    {
      id: 'assets',
      title: '站标、插画、游戏素材与字体',
      scope: '当前正式首页、全站图标、头像与资料配图；不同素材的来源状态分别说明。',
      source_ids: ['SRC-022', 'SRC-023', 'SRC-024', 'SRC-027', 'SRC-032'],
      entries: [
        { source_id: 'SRC-027', label: '站标与首页矢量插画', url: null, note: '项目制作记录记载为原创标志与矢量插画，当前默认首页及品牌导航已采用；导出的站点与安装图标也已现用。旧五幕预览复用部分素材。早期制作／取得时间与后加插画的完整制作记录未齐。' },
        { source_id: 'SRC-032', label: '首页阿戈尔横幅', url: null, note: '当前正式首页第六幕采用，记录表明裁自既有阿戈尔站位文章封面的潮汐与徽记。已知本地派生关系；原始作者、原链接、取得与裁切时间、使用条件仍待补证，不能笼统列为原创插画。' },
        { source_id: 'SRC-022', label: '《明日方舟》头像、职业、盟约与图鉴图标', url: null, note: '相关权利归《明日方舟》素材权利人。部分批次可对应 PRTS 或森空岛保存素材，仍有原始提供者、取得时间与使用条件未完整留档的素材；署名不代表已取得授权。' },
        { source_id: 'SRC-024', label: 'Noto Sans SC · v2.004', url: 'https://github.com/google/fonts/tree/2894aab31764f10f29c421bdfd2340d3b382d384/ofl/notosanssc', note: 'Noto 项目，Google Fonts 发行。部分文章标题与数字采用本地 WOFF2 字形子集，保留字重轴与版权信息；取得时间未留档。随附 OFL 1.1 许可，正文界面以系统黑体为主。' },
      ],
    },
    {
      id: 'recognition',
      title: '截图识别',
      scope: 'Ban 位与敌人截图识别使用的算法参考和图像／文字模板。',
      source_ids: ['SRC-025', 'SRC-026'],
      entries: [
        { source_id: 'SRC-026', label: 'dazauzai / ak-sweep', url: 'https://dazauzai.github.io/ak-sweep/', note: '识别算法参考项目；取得时间未留档，所存副本未找到明确代码许可，列出参考不代表已确认再利用条件。' },
        { source_id: 'SRC-025', label: '项目识别模板', url: null, note: '由游戏截图与本地模板整理，部分原始截图提供者、裁切事件、取得时间和使用条件未完整记录；不能将模板内嵌等同于素材权属已核实。' },
      ],
    },
  ],
  closing: '本说明只列当前站点实际采用或明确用于补充核对的资料。撤下的旧方案、独立视频文章和实验模块不计入现用内容。来源发布日期、本站保存／取得时间与本站导入时间分别记录；未标明导入时间的内容，其历史导入时间仍未留档。链接用于回查原作，部分页面可能需要平台登录或发生变更。资料整理、图示重绘和来源署名不表示官方背书或已经取得全部转载与素材使用许可。',
};
