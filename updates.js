/*
 * ===== 更新公告 =====
 * 新的写在最上面。每一条：
 *   date     日期，比如 "2026-11-19"（模组以 MC百科 上传时间为准）
 *   work     作品的 id（和 works.js 里的一样），会自动显示作品名、归到对应分区
 *   type     不对应某个作品时才写："mod" / "app" / "plugin" / "other"
 *   title    不对应某个作品时的标题
 *   version  版本号（可以不写）
 *   items    更新内容，一条一行
 */
const UPDATES = [
  { date: "2026-12-01", work: "window-manager", version: "1.1.1", items: [
    "修复 Alt+Tab 切到 WPS、Office 后松开 Alt 会亮出它们的快捷键提示",
    "标题栏右键不再误换 Snipaste 贴图等软件自己的菜单，只替换系统自带的那个",
    "调整托盘菜单和使用说明里的几处提示文字",
  ]},
  { date: "2026-11-30", work: "window-manager", version: "1.1.0", items: [
    "新增「以管理员身份运行」：在管理员权限的程序（比如一些游戏）里 Alt+Tab、置顶也能用，开机自启不会每次弹 UAC",
    "Win+Tab 和任务栏的「任务视图」按钮也打开小克的界面，分组窗口只显示一次",
    "Alt+Tab 打开更快",
    "修复在一些游戏里 Alt+Tab 后切换界面卡在屏幕上不消失",
  ]},
  { date: "2026-11-30", work: "origolds", version: "1.1.4", items: [
    "加入长矛适配（仅 26.1.2 / 26.3）",
    "修复部分附魔 / 效果在特定情况未能提供「基础攻击力加成」的问题",
    "烟花火箭爆炸伤害改为根据弩面板计算；调整多重射击附魔和烟花箭相关效果",
    "修复部分 JEI 配方不显示的问题",
    "现在不同玩家、不同类型的伤害分别计算无敌帧",
  ]},
  { date: "2026-11-30", work: "origolds-ar", version: "1.3.2", items: [
    "修复虚空烟花火箭箭袋无法供弩、钩爪弩炮发射的问题；修复钩爪弩炮钩取位置异常的问题",
    "虚空箭袋的提示框会显示箭袋内弹药的信息；装有烟花的虚空箭袋可以对着方块右键燃放烟花",
    "弓、弩取用箭矢和烟花统一按副手、异界行囊、快捷栏、背包的顺序",
    "调整灵魂沙配方；加入「测伤不愿者」作为彩蛋",
    "需要金源工艺 1.1.4 或更高版本",
  ]},
  { date: "2026-11-30", work: "origolds-ar", version: "1.3.1", items: [
    "新增附魔之瓶、不死图腾、灵魂沙的合成配方",
    "获得第一个金锭后解锁本模组全部配方，可在配方书中查看",
    "修复贪婪符文无视掉落条件（例如会导致僵尸一直掉落唱片）的问题",
  ]},
  { date: "2026-11-30", work: "origolds-ia", version: "1.1.2", items: [
    "金源自动附魔机可以在结果处预览展示附魔结果",
  ]},
  { date: "2026-11-30", work: "origolds-ia", version: "1.1.1", items: [
    "修复大量机器的显示异常 bug",
    "修复虹彩印记无法显示为正常方块附加层的 bug（仅 26.1.2 / 26.3）",
  ]},
  { date: "2026-11-29", work: "origolds-assembled", version: "1.0.0", items: [
    "首个版本：内嵌金源工艺 1.1.4、古金极锻 1.3.2、工业时代 1.1.2，装这一个就够了",
    "支持 1.21.1、26.1.2、26.3 NeoForge",
    "在 GitHub 开源",
  ]},
  { date: "2026-11-29", work: "playlist", version: "1.1.1", items: [
    "换上新图标~",
    "简介改成「现在小克会帮你更好地管理歌单和播放列表啦~ 随机播放更智能，列表管理更方便~」",
    "在 GitHub 开源",
  ]},
  { date: "2026-11-29", work: "window-manager", version: "1.0.0", items: [
    "首个版本：Alt+Tab 里贴靠在一起的窗口只显示成一个「组」，选中会把整组一起带到前面",
    "标题栏右键只弹出「置顶 / 取消置顶」，Shift+右键保留原来的系统菜单",
    "没有标题栏的软件：Win+Ctrl+T 切换置顶，托盘菜单里也能选窗口置顶",
    "在 GitHub 开源",
  ]},
  { date: "2026-11-29", work: "essential-commands", version: "0.42.0", items: [
    "首个版本：把 John Paul R. 的 Essential Commands 0.42.0 移植到 26.1.2 NeoForge",
    "不支持权限模组（只按 OP 等级），MOTD 只支持常用的几个占位符",
    "在 GitHub 开源（原仓库的 fork）",
  ]},
  { date: "2026-11-27", work: "playlist", version: "1.1.0", items: [
    "列表管理弹窗重做：样子和原来的「添加到」一样，上面是播放队列、下面是歌单，可多选",
    "修复弹窗背景几乎透明、看不清的问题",
    "歌单内容有缓存，打开不用等；歌单被改过才重新向服务器确认，右上角可以手动刷新",
  ]},
  { date: "2026-11-27", work: "playlist", version: "1.0.0", items: [
    "第一个版本~ 播放栏的「添加到」变成「列表管理」：绿色 = 还不在，红色 = 已经在里面，点一下加入或移出",
    "随机起播：随机播放模式下点歌单页的「播放」，会随机挑一首开始",
    "防重复随机：放过的歌要再放完一定数量的别的歌才会再被选中（25% / 50% / 75% / 全部）",
  ]},
  { date: "2026-11-27", work: "clock", version: "1.3.3", items: [
    "修复：时钟生效后壁纸往上移了一点（「填充」裁切位置改成和 Windows 一样）",
  ]},
  { date: "2026-11-26", work: "origolds-ar", version: "1.3.0", items: [
    "加入异界行囊",
    "刺客勋章的合成配方改为使用火药",
    "补上自循环附魔之瓶的物品提示",
  ]},
  { date: "2026-11-26", work: "origolds-ia", version: "1.1.0", items: [
    "加入金源齿轮，所有金源机器的合成配方改为使用金源齿轮",
    "风驱金源能量发生器新增皮革配方，修正其物品提示",
    "调整金源蓄能电容、火驱 / 魔驱金源能量发生器的合成配方",
    "沙砾、黏土、黑曜石发生器改为逐级升级合成",
  ]},
  { date: "2026-11-24", work: "enplotify", version: "1.0.0", items: [
    "首个版本：黑屏逐字的剧情模式、边玩边说的剧情台词、任务进度页",
    "海报、报纸、文档、黑板、白板、打印机、终端、显示器等可以在生存中合成使用",
    "在 GitHub 开源",
  ]},
  { date: "2026-11-24", work: "lets-start-together", version: "1.0.0", items: [
    "首个版本：多人世界先进联机小厅，大家到齐后由房主点「开始游戏」一起进入世界，等待时世界时间不走",
    "支持 26.1.2、26.3 的 Fabric 和 NeoForge",
    "在 GitHub 开源",
  ]},
  { date: "2026-11-21", work: "spears", version: "1.2.0", items: [
    "加入配置选项，现在可以自由开关模组的每个功能",
    "模组列表中的名称和简介现在会跟随游戏语言切换",
    "在 GitHub 开源",
  ]},
  { date: "2026-11-20", work: "uec", version: "1.0.1", items: [
    "修复在非 NeoForge 服务器上无法正常进入服务器的问题（仅 NeoForge 版本）",
    "添加双语适配",
    "在 GitHub 开源",
  ]},
  { date: "2026-11-18", work: "tridents", version: "1.2.0", items: [
    "新增 26.2 Fabric、26.2 NeoForge 版本",
  ]},
  { date: "2026-11-17", work: "clock", version: "1.3.2", items: [
    "修复：调低不透明度时文字被阴影染黑",
    "关于页面和托盘菜单显示版本号",
  ]},
  { date: "2026-11-17", work: "clock", version: "1.3.1", items: [
    "字号单位可选磅 / 像素",
    "「全屏预览编辑」：以当时的桌面截图为背景",
    "搜索框：拼音正常大小，提示改为「搜索城市或时区」",
    "修复异常换行和空格",
    "更新默认配置",
  ]},
  { date: "2026-11-17", work: "clock", version: "1.3.0", items: [
    "设置界面改成 Win11 风格",
    "托盘左键打开设置，右键菜单",
    "字号按磅计算，可直接输入",
    "修复 exe 和设置窗口图标",
    "设置窗口打开提速到约 0.4 秒",
  ]},
  { date: "2026-11-17", work: "clock", version: "1.2.1", items: [
    "修复 Win10 上壁纸变黑",
  ]},
  { date: "2026-11-17", work: "clock", version: "1.2.0", items: [
    "设置窗口：所有选项都能直接改，时区搜索，拖动选位置",
    "「关于」页面",
  ]},
  { date: "2026-11-17", work: "clock", version: "1.1.2", items: [
    "修复开启后无法更换壁纸",
  ]},
  { date: "2026-11-17", work: "clock", version: "1.1.1", items: [
    "定名「小克桌面时钟 / Claude Desktop Clock」，新图标",
    "托盘菜单，作者署名",
    "修复关闭脚本无效",
  ]},
  { date: "2026-11-17", work: "clock", version: "1.1.0", items: [
    "不再写入磁盘，降低性能开销",
  ]},
  { date: "2026-11-17", work: "volume", version: "1.2.0", items: [
    "柔和压缩：超出范围的部分只拉回一部分，大声段落不再被一刀切",
    "整首预听：提前 1～2 秒调音量；网慢 / 卡顿时只用实时模式",
    "兼容所有换歌模式，新歌开头立刻接上",
    "设置面板：滑块可见、数值可直接输入",
  ]},
  { date: "2026-11-17", work: "volume", version: "1.1.0", items: [
    "实时监视页重做：按歌曲播放位置画图，暂停、拖进度条都对得上，滚动顺滑",
    "标题栏「更多应用」里加了入口，均衡器关着时也能打开监视页看响度",
    "播放栏图标换成小天平，不再和「音质」按钮撞图标",
    "不再去开关 EchoMusic 自带的「音量均衡」，两者可以共存",
  ]},
  { date: "2026-11-17", work: "volume", version: "1.0.0", items: [
    "第一个版本~ 实时测量歌曲响度，把音量保持在你设定的范围里",
    "配合小克音乐下载器，可以下载音量均衡版 FLAC",
  ]},
  { date: "2026-11-17", work: "downloader", version: "1.2.3", items: [
    "设置改为实时保存，去掉了「保存」按钮",
    "在 GitHub 开源",
  ]},
  { date: "2026-11-17", work: "downloader", version: "1.2.2", items: [
    "修复文件名变成「歌手 - 歌名 - 歌手」的问题（三种命名格式都修好了）",
  ]},
  { date: "2026-11-17", work: "downloader", version: "1.2.1", items: [
    "下载记录不再只保留最近 10 条",
    "新增「清除下载记录」按钮，点了会先确认，只清记录不删文件",
    "两栏标题改为「下载中 (N)」「已完成 (N)」",
  ]},
  { date: "2026-11-17", work: "downloader", version: "1.2.0", items: [
    "配合「小克音量均衡器」可以下载音量均衡版（FLAC），也可以原版、均衡版一起下",
  ]},
  { date: "2026-11-17", work: "origolds", version: "1.1.3", items: [
    "优化模组性能表现和双语适配",
    "修复一些在异常条件下会导致游戏崩溃或不稳定的 bug",
    "添加配置界面",
  ]},
  { date: "2026-11-17", work: "origolds-ar", version: "1.2.2", items: [
    "优化模组性能表现和双语适配",
    "修复大量在特定异常条件下会导致游戏崩溃、卡死、数据丢失的问题",
    "修复与月亮行者勋章、永恒药水、钩爪弩炮相关的 bug",
  ]},
  { date: "2026-11-17", work: "origolds-ia", version: "1.0.2", items: [
    "优化模组性能表现和双语适配",
    "修复一些显示问题与金源圆锯刃槽伤害问题（26.1.2 / 26.3）",
    "修复金源自动合成机中物品合成配方的问题",
  ]},
  { date: "2026-11-17", work: "origolds-ia", version: "1.0.1", items: [
    "修复挂机志愿者的数据存储问题，现在数据相同的挂机志愿者可以正常堆叠",
  ]},
  { date: "2026-11-17", work: "spears", version: "1.1.0", items: [
    "新增 1.20.1 Forge、1.21.1 NeoForge 版本",
  ]},
  { date: "2026-11-16", work: "clock", version: "1.0.1", items: [
    "修复配置不生效",
    "修复切换虚拟桌面时时钟消失、壁纸被统一",
  ]},
  { date: "2026-11-16", work: "clock", version: "1.0.0", items: [
    "首个版本：桌面图标后面的壁纸时钟，中国时间居中显示，开机自启",
  ]},
  { date: "2026-11-16", work: "downloader", version: "1.1.2", items: [
    "换上新图标~",
    "作者加上 Arqiu-owo",
  ]},
  { date: "2026-11-16", work: "downloader", version: "1.1.1", items: [
    "修复「打开保存文件夹」点了确认后没反应的问题",
  ]},
  { date: "2026-11-16", work: "downloader", version: "1.1.0", items: [
    "改名「小克音乐下载器」",
    "新增「下载队列」页面，默认固定在顶栏：查看进度、取消下载、查看下载记录、打开保存文件夹",
    "文件默认命名改为「歌名 - 歌手」",
  ]},
  { date: "2026-11-15", work: "downloader", version: "1.0.0", items: [
    "第一个版本~ 右键歌曲或点播放栏按钮就能下载，音质最高支持 Hi-Res",
    "尽量不给账号添麻烦：下载正在播放的歌直接复用播放地址，排队下载、每次请求间隔几秒，每天有下载上限",
  ]},
  { date: "2026-11-10", work: "tridents", version: "1.2.0", items: [
    "加入配置选项，现在可以自由开关模组的每个功能",
    "模组菜单里的名称和描述会随语言切换",
  ]},
  { date: "2026-11-08", work: "uec", version: "1.0.0", items: ["加入基础功能"] },
  { date: "2026-11-06", work: "whats-next", version: "1.0.0", items: ["加入基础功能"] },
  { date: "2026-11-06", work: "origolds", version: "1.1.2", items: [
    "重绘聚融金源铸模的贴图",
    "略微调整复合金源铸模、聚融金源镀板的贴图",
  ]},
  { date: "2026-11-06", work: "origolds-ar", version: "1.2.1", items: [
    "略微修改月亮行者勋章的贴图，补上获取它的成就",
    "修复语言文件中成就描述英文翻译错误的问题",
    "修复测伤志愿者的物品提示不显示的问题（仅 26.1.2 / 26.3）",
  ]},
  { date: "2026-11-05", work: "tridents", version: "1.1.2", items: [
    "新增 26.1.2 NeoForge、26.3 NeoForge 版本",
  ]},
  { date: "2026-11-05", work: "minecarts", version: "1.0.0", items: [
    "新增 26.1.2、26.2 Fabric 版本",
  ]},
  { date: "2026-11-04", work: "origolds", version: "1.1.1", items: ["新增 26.3 NeoForge 版本"] },
  { date: "2026-11-04", work: "origolds-ar", version: "1.2.0", items: ["新增 26.3 NeoForge 版本"] },
  { date: "2026-11-04", work: "origolds-ia", version: "1.0.0", items: ["新增 26.3 NeoForge 版本"] },
  { date: "2026-11-02", work: "origolds-ia", version: "1.0.0", items: ["新增 26.1.2 NeoForge 版本"] },
  { date: "2026-11-02", work: "viltraedit", version: "1.1.0", items: [
    "新增 26.1.2 Fabric、26.1.2 NeoForge、26.3 NeoForge 版本",
  ]},
  { date: "2026-11-02", work: "shear", version: "1.0.0", items: ["加入基础功能"] },
  { date: "2026-11-01", work: "trees", version: "1.0.0", items: ["新增 26.1.2 Fabric 版本"] },
  { date: "2026-10-30", work: "origolds", version: "1.1.1", items: ["新增 26.1.2 NeoForge 版本"] },
  { date: "2026-10-30", work: "origolds-ar", version: "1.2.0", items: ["新增 26.1.2 NeoForge 版本"] },
  { date: "2026-10-30", work: "tridents", version: "1.1.2", items: [
    "修复仅服务端安装时，客户端玩家手持三叉戟蓄力仍会对自身造成减速的 bug",
    "新增 26.1.2、26.2 Fabric 版本",
  ]},
  { date: "2026-10-30", work: "spears", version: "1.1.0", items: [
    "长矛冲锋状态击中目标不会再导致停止奔跑",
    "新增 26.1.2 Fabric、26.1.2 NeoForge、26.3 NeoForge 版本",
  ]},
  { date: "2026-10-30", work: "spears", version: "1.0.0", items: ["加入基础功能"] },
  { date: "2026-10-28", work: "minecarts", version: "1.0.0", items: ["加入基础功能"] },
  { date: "2026-10-26", work: "tridents", version: "1.1.1", items: [
    "优化激流手感",
    "修复激流冲刺后会重置玩家速度的 bug",
  ]},
  { date: "2026-10-25", work: "tridents", version: "1.1.0", items: ["加入激流相关改动"] },
  { date: "2026-10-25", work: "tridents", version: "1.0.0", items: ["加入基础功能"] },
  { date: "2026-10-21", work: "trees", version: "1.0.0", items: ["加入基础功能"] },
  { date: "2026-10-20", work: "origolds-ia", version: "1.0.0", items: [
    "加入所有机器",
    "加入两种无线系统",
  ]},
  { date: "2026-10-18", work: "viltraedit", version: "1.1.0", items: [
    "加入村民自回血等额外功能",
    "修复 1.0.0 版本一些功能未能正常生效的问题",
  ]},
  { date: "2026-10-18", work: "viltraedit", version: "1.0.0", items: ["加入村民交易平衡和仇恨不为负功能"] },
  { date: "2026-10-16", work: "origolds", version: "1.1.1", items: [
    "适配附属模组《源金渴望》《古金极锻》的 action bar 接口",
  ]},
  { date: "2026-10-16", work: "origolds-ar", version: "1.2.0", items: [
    "加入无线红石道具与系统",
    "添加与附属模组《工业时代》的接口适配",
  ]},
  { date: "2026-09-23", work: "origolds", version: "1.1.0", items: [
    "附魔、药水效果改为基础加成",
    "更改远程武器暴击机制",
  ]},
  { date: "2026-09-23", work: "origolds-ar", version: "1.1.0", items: ["加入大量装备"] },
  { date: "2026-09-05", work: "origolds", version: "1.0.0", items: [
    "加入原版金装备重做",
    "加入镀金系统",
  ]},
  { date: "2026-09-05", work: "origolds-ar", version: "1.0.0", items: ["加入赋源系统"] },
];
