/*
 * ===== 作品清单 =====
 * 想加新作品：复制一段 { ... }，改里面的字，保存，推送到 GitHub 就行。
 * 每一项能写的东西：
 *   id       英文短名，不能重复
 *   type     "mod"（MC 模组）/ "app"（软件）/ "plugin"（插件）/ "other"（其它）
 *   name     中文名            en     英文名（可以不写）
 *   desc     一两句简介（写在 [ ] 里可以写多段）
 *   cover    封面图，放在 img/ 文件夹里，要正方形；没有就删掉这行，会自动用名字首字当封面
 *   versions 模组支持的加载器和 MC 版本（以 MC百科 下载页为准），比如
 *            { Fabric: ["26.1.2", "26.3"], NeoForge: ["1.21.1", "26.3"] }
 *            网页会自动按大版本（1.21.x / 26.1.x …）分组，点「版本」弹出小气泡
 *   platform 软件 / 插件的运行平台，比如 ["Windows"]、["EchoMusic"]
 *   （不要再加别的标签；最新版本和更新日期会自动从 updates.js 里取）
 *   status   "released"（已发布）/ "dev"（开发中）
 *   modid    模组的 mod ID（游戏里的 modId），「阿秋模组更新提示器」靠它认出玩家装的是哪个作品
 *   repo     GitHub 仓库名（不开源就删掉这行）
 *   mcmod    MC百科页面的编号（www.mcmod.cn/class/编号.html 里的数字）
 *   series   小分类名（比如 "金源工艺系列"），选了分区后小分类栏按它列；不写就归到「未分类」
 *            软件写做给谁/哪一类（如 "桌面小帮手"），插件写给哪个软件做的（如 "EchoMusic"）
 *   links    额外的按钮：[{ text: "按钮文字", url: "链接" }]
 *   wiki     这个作品的攻略页（网站里的路径，比如 "Solapocalypsis/"；文件夹名按模组英文名的大小写，冒号和空格写成横杠），点卡片直接进这里，置顶大图也点进这里
 */
const WORKS = [
  // ---------- 焚于烈日之下 ----------
  {
    id: "solapocalypsis", type: "mod", modid: "solapocalypsis", status: "dev", featured: true,
    name: "焚于烈日之下", en: "Solapocalypsis",
    desc: "太阳失稳，即将焚尽世界。作为「磁极灯塔计划」最后的参与者，实验助手，活下去，拯救这个世界吧。",
    cover: "img/solapocalypsis.webp", banner: "img/hero.webp", wiki: "Solapocalypsis/",
    versions: { NeoForge: ["26.1.2"] },
  },

  // ---------- 前置库 ----------
  {
    id: "enplotify", type: "mod", modid: "enplotify", status: "released",
    name: "沉浸式剧情", en: "EnPlotify",
    desc: "沉浸式剧情前置库：黑屏逐字的剧情模式，以及可以自己写字、配图的海报、报纸、文档、黑板和白板。其它模组只需写好文本，就能用上这些。",
    cover: "img/enplotify.webp", repo: "EnPlotify",
    versions: { NeoForge: ["26.1.2"] },
  },
  {
    id: "arqiucore", type: "mod", modid: "arqiucore", status: "released",
    name: "阿秋模组核心", en: "Arqiu Core",
    desc: "Arqiu-owo 所有模组的核心。",
    cover: "img/arqiucore.webp", repo: "Arqiu-Core",
    versions: { Fabric: ["26.1.2", "26.2", "26.3"], NeoForge: ["1.21.1", "26.1.2", "26.2", "26.3"], Forge: ["1.20.1"] },
  },

  // ---------- 金源工艺系列 ----------
  {
    id: "origolds", type: "mod", modid: "origolds", mcmod: 30435, status: "released", series: "金源工艺系列",
    name: "金源工艺", en: "OriGolds",
    desc: "让金制装备不再垃圾，让镀金大法重出江湖，让附魔苹果成功复活。让金子再次伟大！",
    cover: "img/origolds.webp", repo: "OriGolds", wiki: "OriGolds/",
    versions: { NeoForge: ["1.21.1", "26.1.2", "26.3"] },
  },
  {
    id: "origolds-ar", type: "mod", modid: "origolds_ar", mcmod: 30436, status: "released", series: "金源工艺系列",
    name: "金源工艺：古金极锻", en: "OriGolds: Ancient Reforge",
    desc: "为《金源工艺》添加了后期玩法和一大堆实（超）用（标）的小道具。体验随机数的乐，感受道具赛的爽！",
    cover: "img/origolds-ar.webp", repo: "OriGolds-Ancient-Reforge", wiki: "OriGolds-Ancient-Reforge/",
    versions: { NeoForge: ["1.21.1", "26.1.2", "26.3"] },
  },
  {
    id: "origolds-ia", type: "mod", modid: "origolds_ia", mcmod: 32025, status: "released", series: "金源工艺系列",
    name: "金源工艺：工业时代", en: "OriGolds: Industrial Age",
    desc: "以金源工艺之力，自动化整个世界！",
    cover: "img/origolds-ia.webp", repo: "OriGolds-Industrialized-Age", wiki: "OriGolds-Industrialized-Age/",
    versions: { NeoForge: ["1.21.1", "26.1.2", "26.3"] },
  },
  {
    id: "origolds-assembled", type: "mod", modid: "origolds_assembled", status: "released", series: "金源工艺系列",
    name: "金源工艺 · 合", en: "OriGolds: Assembled",
    desc: "金源工艺、古金极锻、工业时代三合一，装这一个就够了。",
    cover: "img/origolds-assembled.webp", repo: "OriGolds-Assembled",
    versions: { NeoForge: ["1.21.1", "26.1.2", "26.3"] },
  },
  {
    id: "origolds-ga", type: "mod", modid: "origolds_ga", status: "dev", series: "金源工艺系列",
    name: "金源工艺：源金渴望", en: "OriGolds: Gilding Avarice",
    desc: "以《金源工艺》为基础，添加了一整套完整的龙后流程。数值爆炸的凝源镀金、数个 BOSS 和副本等你挑战。开肝吧，我的朋友！",
    cover: "img/origolds-ga.webp", banner: "img/origolds-ga-banner.webp",
    versions: { NeoForge: ["1.21.1"] },
  },

  // ---------- 原版小优化 ----------
  {
    id: "lets-start-together", type: "mod", modid: "lets_start_together", mcmod: 33345, status: "released", series: "原版小优化",
    name: "联机小厅", en: "Let's Start Together!",
    desc: "“我还没进来呢你们怎么开玩了”“没事儿，我们就砍点木头，你快点，不然天黑了”或许你和朋友们联机的时候总有个人网不太好，一时半会儿进不来。可进都进去了，要是不开玩……本模组是来解决这个问题的！等大家都进来再开始，就没有进度差的烦恼啦~再也不用因为怕干等导致的时间流逝了awa",
    cover: "img/lets-start-together.webp", repo: "Lets-Start-Together",
    versions: { Fabric: ["26.1.2", "26.3"], NeoForge: ["26.1.2", "26.3"] },
  },
  {
    id: "tridents", type: "mod", modid: "awesome_tridents", mcmod: 32170, status: "released", series: "原版小优化",
    name: "三叉戟强无敌", en: "Awesome Tridents",
    desc: "原版的三叉戟简直就是设计成功的武器的反面教材。逆天的获取难度，可爱的伤害，局限性极强的附魔……甚至还会因为手抖丢进虚空永远离你而去。\"为什么不让它有用点呢？\"你想道。于是你下载了本模组。希望它可以满足你对三叉戟的所有幻想！",
    cover: "img/tridents.webp", repo: "Awesome-Tridents",
    versions: { Fabric: ["1.21.1", "26.1.2", "26.2", "26.3"], NeoForge: ["1.21.1", "26.1.2", "26.2", "26.3"] },
  },
  {
    id: "uec", type: "mod", modid: "universal_elytra_chestplates", mcmod: 32695, status: "released", series: "原版小优化",
    name: "万能鞘翅胸甲", en: "Universal Elytra Chestplates",
    desc: "一双好的鞘翅需要学会自己粘在胸甲上，不管那是什么胸甲~",
    cover: "img/uec.webp", repo: "Universal-Elytra-Chestplates",
    versions: { Fabric: ["26.1.2", "26.3"], NeoForge: ["26.1.2", "26.3"] },
  },
  {
    id: "spears", type: "mod", modid: "awesome_spears", mcmod: 32337, status: "released", series: "原版小优化",
    name: "这长矛有力气", en: "Awesome Spears",
    desc: "突进附魔太爱吃饭了，它怎么吃得比我还多？突进长矛看起来是个很好的鞘翅起飞装置，但它居然不能在空中用？附了突进的长矛自带的这么好的加速手段，居然不能和右键的冲锋一起用？我长矛击退哪去了？为什么怪在我攻击范围里我戳不到它？明明我瞄着天，为什么还是只能横着冲？为什么我在水里冲不动？相信我，安装这个模组之后，以上的烦恼统统会烟消云散的。希望如此。",
    cover: "img/spears.webp", repo: "Awesome-Spears",
    versions: { Fabric: ["26.1.2", "26.3"], NeoForge: ["1.21.1", "26.1.2", "26.3"], Forge: ["1.20.1"] },
  },
  {
    id: "viltraedit", type: "mod", modid: "viltraedit", mcmod: 31901, status: "released", series: "原版小优化",
    name: "VTE 村民交易优化", en: "VilTraEdit",
    desc: "刷了一下午经验修补，下一只村民卖得更便宜？手残 A 到村民全村涨价？希望 VTE 可以帮到你！！",
    cover: "img/viltraedit.webp",
    versions: { Fabric: ["26.1.2", "26.3"], NeoForge: ["26.1.2", "26.3"] },
  },
  {
    id: "whats-next", type: "mod", modid: "whats_next", mcmod: 32570, status: "released", series: "原版小优化",
    name: "极简待办清单", en: "What's Next?",
    desc: "别再出门十分钟之后反复拷问自己出门是干啥来的了。记性不好的话，它应该能拯救你的方块人生（）",
    cover: "img/whats-next.webp",
    versions: { Fabric: ["26.1.2", "26.3"], NeoForge: ["26.1.2", "26.3"] },
  },
  {
    id: "trees", type: "mod", modid: "let_the_trees_grow", mcmod: 32072, status: "released", series: "原版小优化",
    name: "树苗，听话！", en: "Let the Trees Grow",
    desc: "帮助受够了树不爱长高的你，重拾种树的好心情。",
    cover: "img/trees.webp",
    versions: { Fabric: ["26.1.2", "26.3"], NeoForge: ["26.1.2", "26.3"] },
  },
  {
    id: "minecarts", type: "mod", modid: "controlled_minecarts", mcmod: 32261, status: "released", series: "原版小优化",
    name: "紧急制动！", en: "Controlled Minecarts",
    desc: "哦不！我的矿车，你怎么发车了！我还没有下车！！",
    cover: "img/minecarts.webp",
    versions: { Fabric: ["26.1.2", "26.2", "26.3"] },
  },
  {
    id: "shear", type: "mod", modid: "shear_them_all", mcmod: 32438, status: "released", series: "原版小优化",
    name: "自动剃毛", en: "Shear 'em All!",
    desc: "POV：你养了太多的羊，按右键剪毛按得中指疼，然后发现了这个模组。",
    cover: "img/shear.webp",
    versions: { Fabric: ["26.3"] },
  },
  {
    id: "essential-commands", type: "mod", modid: "essential_commands", status: "released", series: "原版小优化",
    name: "Essential Commands NeoForged",
    desc: "各种改善 Minecraft 体验的实用命令（tpa、home、back、warp）。Fabric 模组 Essential Commands（by John Paul R.）的非官方 NeoForge 移植版。",
    cover: "img/essential-commands.webp", repo: "Essential-Commands-NeoForged",
    versions: { NeoForge: ["1.21.1", "26.1.2", "26.3"] },
  },

  // ---------- 软件 ----------
  {
    id: "clock", type: "app", status: "released", series: "桌面小帮手",
    name: "小克桌面时钟", en: "Claude Desktop Clock",
    desc: "免费、高度可配置、低性能开销的 Windows 桌面时钟，画在桌面图标后面，不遮挡操作。",
    cover: "img/clock.webp", repo: "Claude-Desktop-Clock",
    platform: ["Windows"],
  },
  {
    id: "window-manager", type: "app", status: "released", series: "桌面小帮手",
    name: "小克窗口管理器", en: "Claude Window Manager",
    desc: "贴靠在一起铺满屏幕的窗口在 Alt+Tab 和 Win+Tab 里只显示成一个「组」；标题栏右键可快速置顶 / 取消置顶，无标题栏窗口可用 Win+Ctrl+T 切换置顶。",
    cover: "img/window-manager.webp", repo: "Claude-Window-Manager",
    platform: ["Windows"],
  },
  {
    id: "zerodime", type: "app", status: "dev", series: "神秘页游",
    name: "零维终焉", en: "ZeroDime",
    desc: "一个原创的几何风纵版射击。纯 JS + Canvas，所有音效都用 Web Audio 现场合成；首领音乐、立绘和剧情插画随游戏一起提供。",
    cover: "img/zerodime.webp",
    platform: ["浏览器"],
    links: [{ text: "源码", url: "https://github.com/LW-Arqiu1shz/ZeroDime" }],
  },

  // ---------- 插件 ----------
  {
    id: "playlist", type: "plugin", status: "released", series: "EchoMusic",
    name: "小克歌单优化器", en: "Claude Playlist Optimizer",
    desc: "EchoMusic 插件：现在小克会帮你更好地管理歌单和播放列表啦~随机播放更智能，列表管理更方便~",
    cover: "img/playlist.webp", repo: "Claude-Playlist-Optimizer",
    platform: ["EchoMusic"],
  },
  {
    id: "volume", type: "plugin", status: "released", series: "EchoMusic",
    name: "小克音量均衡器", en: "Claude Volume Leveler",
    desc: "EchoMusic 插件：小克会帮你实时调歌曲音量~ 柔和压缩 + 整首预听。",
    cover: "img/volume.webp", repo: "Claude-Volume-Leveler",
    platform: ["EchoMusic"],
  },
  {
    id: "downloader", type: "plugin", status: "released", series: "EchoMusic",
    name: "小克音乐下载器", en: "Claude Music Downloader",
    desc: "EchoMusic 插件：现在可以下载当前在听的歌啦~",
    cover: "img/downloader.webp", repo: "Claude-Music-Downloader",
    platform: ["EchoMusic"],
  },
];

/* 关于我 / 鸣谢（想改就改这里） */
const PROFILE = {
  name: "Arqiu-owo",
  github: "LW-Arqiu1shz",
  bio: "欢迎来到阿秋的小仓库~这里不限量供应各种好玩的或者不好玩的废品，欢迎捡起来看看。网络好的话，带走也可以喔✌️😋",
  // 鸣谢：AI 放第一排，人放第二排
  thanksAI: [
    { name: "Claude", role: "程序 · 项目管理" },
    { name: "DeepSeek", role: "程序 · 项目管理" },
    { name: "ChatGPT", role: "程序 · 美术" },
    { name: "AutoMods", role: "程序 · 美术" },
    { name: "Gemini", role: "美术 · 音乐" },
    { name: "豆包", role: "美术" },
  ],
  thanksPeople: [
    { name: "鱼某人bz", role: "开发启蒙" },
    { name: "有问题的红河", role: "开发启蒙" },
  ],
};
