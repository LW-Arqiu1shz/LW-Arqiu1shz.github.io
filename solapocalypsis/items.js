/* 物品、配方、物品页的数据。
 * 物品 id：不带前缀 = 原版（minecraft:），s: = 本模组（solapocalypsis:），o: = 金源工艺，ar: = 古金极锻。
 * 图标在 icons/<命名空间>/<id>.png（用游戏贴图渲染，128×128）。
 * 链接：原版 → 中文 Minecraft Wiki；本模组 → item.html?id=…；金源工艺系列暂时没有 wiki，不跳转。 */
(() => {
  const NS = { s: "solapocalypsis", o: "origolds", ar: "origolds_ar" };
  const MOD = { minecraft: "Minecraft", solapocalypsis: "焚于烈日之下", origolds: "金源工艺", origolds_ar: "金源工艺：古金极锻" };
  const full = id => { const [a, b] = id.includes(":") ? id.split(":") : ["minecraft", id]; return [NS[a] || a, b]; };

  /* 名字。原版的第二项是 wiki 页面名（和名字一样时省略）；g = 物品自带附魔光效 */
  const NAMES = {
    emerald: "绿宝石", diamond: "钻石", ender_pearl: "末影珍珠", ender_eye: "末影之眼", blaze_powder: "烈焰粉",
    amethyst_shard: "紫水晶碎片", sand: "沙子", soul_sand: "灵魂沙", iron_nugget: "铁粒", iron_ingot: "铁锭",
    prismarine_shard: "海晶碎片", prismarine_crystals: "海晶砂粒", gold_block: "金块", glow_berries: "发光浆果",
    diamond_block: "钻石块", glow_lichen: "发光地衣", iron_chain: ["铁链", "锁链"], netherite_ingot: "下界合金锭",
    netherite_scrap: "下界合金碎片", netherite_block: "下界合金块", redstone_block: "红石块", lapis_block: "青金石块",
    golden_apple: "金苹果", enchanted_golden_apple: ["附魔金苹果", "附魔金苹果", "g"], potion: ["任意药水", "药水"],
    totem_of_undying: "不死图腾", gold_ingot: "金锭", emerald_block: "绿宝石块", glass: "玻璃", lodestone: "磁石",
    nether_star: ["下界之星", "下界之星", "g"], jukebox: "唱片机", obsidian: "黑曜石", rotten_flesh: "腐肉",
    leather: "皮革", smoker: "烟熏炉",
    "o:magigold_core": "魔金之核", "ar:eternal_potion": ["永恒药水", "", "g"], "ar:totem_of_resurrection": "复苏图腾",
    "s:sunburn_remedy": "晒伤宝", "s:sunblock_king": "耐晒王", "s:crimson_pendant": "血红吊坠",
    "s:loot_bag": "战利品袋", "s:precious_loot_bag": "珍贵战利品袋", "s:blaze_stash": "烈焰人的私房钱",
    "s:iridescent_pole": "无色虹彩磁极", "s:sdpc_key": "太阳磁扰动相位共轭密钥",
    "s:unfinished_polar_core": "未完成的磁极核心", "s:polar_core": "磁极核心",
    "s:old_observatory_terminal": "老旧的观测站终端", "s:observer_voice_log": "观测员私人语音记录",
  };

  /* 八种颜色：[id 后缀, 字, 名, 颜色, 放在哪里转变, 怎么充能, 充能随什么变快] */
  const COLORS = [
    ["red", "红", "血色", "#d33", "血月期间放在主世界", "在它 40 格内杀精英和首领精英怪", "血月"],
    ["orange", "橙", "炎阳", "#f08a24", "白天放在露天的红沙上", "太阳照着它时，待在它 16 格内（记得吃耐晒王）", "太阳"],
    ["yellow", "黄", "烈焰", "#e8c21c", "放在下界", "它会吸收周围 8 格内的岩浆源，吸够 8 格", "太阳"],
    ["green", "绿", "生机", "#4caf50", "放在主世界 Y≥64、能种树苗的方块（泥土、草方块等）上", "对它用大量骨粉施肥（白天效率翻倍），施完肥再等它长好", "太阳"],
    ["cyan", "青", "流水", "#26b5c4", "放在滴水石块上", "放到滴水石锥下面，接住滴下来的水", "太阳"],
    ["blue", "蓝", "魔能", "#3d6fe0", "放在铁砧上", "在它 16 格内花经验；或者空手潜行右键直接喂经验（效率翻倍）", "血月"],
    ["purple", "紫", "共鸣", "#9b4fd6", "放在末地 Y0~4 的哭泣黑曜石上", "对它用紫水晶碎片调频，调好后再等它共鸣", "血月"],
    ["pink", "粉", "希望", "#f28ab8", "不用放：和下界之星一起合成", "合成出来就是满的", ""],
  ];
  COLORS.forEach(([c, z, n]) => {
    NAMES["s:iridescent_pole_" + c] = `虹彩磁极 · ${z}-「${n}」`;
    NAMES["s:iridescent_pole_beacon_" + c] = `虹彩磁极信标 · ${z}`;
  });
  const POLES = COLORS.map(c => "s:iridescent_pole_" + c[0]);
  const BEACONS = COLORS.map(c => "s:iridescent_pole_beacon_" + c[0]);

  /* 配方。r = 有序（9 格，"" 是空格），l = 无序，smoke = 烟熏炉；格子里放数组会轮流显示 */
  const _ = "";
  const RECIPES = {
    ender_pearl: { r: [_, "emerald", _, "emerald", "diamond", "emerald", _, "emerald", _], out: "ender_pearl" },
    ender_eye: { l: ["ender_pearl", "blaze_powder"], out: "ender_eye", vanilla: 1 },
    soul_sand: { l: ["amethyst_shard", "sand"], out: "soul_sand" },
    leather: { smoke: "rotten_flesh", out: "leather" },
    prismarine_shard: { l: ["iron_nugget", "iron_ingot", "iron_ingot"], out: "prismarine_shard" },
    prismarine_crystals: { l: ["iron_nugget", "iron_nugget", "iron_ingot"], out: "prismarine_crystals" },
    sunburn_remedy: { r: ["iron_nugget", "gold_block", "iron_nugget", "iron_nugget", "glow_berries", "iron_nugget", "iron_nugget", "iron_nugget", "iron_nugget"], out: "s:sunburn_remedy" },
    sunblock_king: { r: ["iron_nugget", "diamond_block", "iron_nugget", "iron_nugget", "glow_lichen", "iron_nugget", "iron_nugget", "iron_nugget", "iron_nugget"], out: "s:sunblock_king" },
    crimson_pendant: { r: ["iron_chain", "iron_chain", "iron_chain", "netherite_ingot", "redstone_block", "netherite_ingot", _, "netherite_ingot", _], out: "s:crimson_pendant" },
    crimson_pendant_repair: { l: ["s:crimson_pendant", "netherite_scrap", "netherite_scrap"], out: "s:crimson_pendant", name: "修复血红吊坠", note: "每个下界合金碎片补 1 点耐久，可以一次放好几个" },
    magigold_core: { r: [_, "gold_block", _, "gold_block", "lapis_block", "gold_block", _, "gold_block", _], out: "o:magigold_core" },
    enchanted_golden_apple: { l: ["golden_apple", "o:magigold_core"], out: "enchanted_golden_apple" },
    eternal_potion: { r: [_, "o:magigold_core", _, "o:magigold_core", "potion", "o:magigold_core", _, "o:magigold_core", _], out: "ar:eternal_potion" },
    totem_of_resurrection: { r: [_, "o:magigold_core", _, "o:magigold_core", "totem_of_undying", "o:magigold_core", _, "o:magigold_core", _], out: "ar:totem_of_resurrection" },
    totem_of_undying: { r: ["gold_ingot", "gold_block", "gold_ingot", "emerald", "emerald_block", "emerald", _, "emerald", _], out: "totem_of_undying" },
    iridescent_pole: { r: [_, "glass", _, "glass", "lodestone", "glass", _, "glass", _], out: "s:iridescent_pole", note: "第 10 夜以后才能合成" },
    iridescent_pole_pink: { l: ["s:iridescent_pole", "nether_star"], out: "s:iridescent_pole_pink" },
    sdpc_key: { r: ["s:iridescent_pole", "s:iridescent_pole", "s:iridescent_pole", "s:iridescent_pole", "jukebox", "s:iridescent_pole", "s:iridescent_pole", "s:iridescent_pole", "s:iridescent_pole"], out: "s:sdpc_key", note: "8 种颜色都集齐过才能合成" },
    iridescent_pole_beacon: { r: ["glass", "glass", "glass", "glass", POLES, "glass", "obsidian", "obsidian", "obsidian"], out: BEACONS, name: "虹彩磁极信标", note: "中间放哪种颜色的磁极，就做出哪种颜色的信标" },
  };

  /* 本模组物品页。group 决定左栏分组；sec / flow 是机制页和流程页的锚点 */
  const PAGES = {
    "s:sunburn_remedy": { group: "生存", sec: "sun", desc: "吃一个，马上补回被太阳晒掉的生命上限。",
      facts: [["补回", "5 点生命上限（正在被晒时 4 点）"], ["冷却", "30 秒；不被晒时快 3 倍，10 秒"]],
      use: ["被晒掉的生命上限躲开太阳也会自己慢慢回来，晒伤宝是急用的。"] },
    "s:sunblock_king": { group: "生存", sec: "sun", desc: "防晒霜。吃了以后 5 分钟有「防晒」效果，出远门前吃一个。",
      facts: [["持续", "5 分钟"], ["冷却", "1 秒"]],
      use: ["烧灼等级降 2 级。", "生命上限最多掉到 6 点。", "防晒霜是易燃的：真着了烈阳之炎，伤害会翻倍。"] },
    "s:crimson_pendant": { group: "血月", sec: "night", desc: "晚上用能召唤血月，血月时用能召唤首领精英怪。想多刷战利品时用。",
      facts: [["耐久", "12 点，用完不会坏"], ["修复", "和下界合金碎片一起放进工作台"]],
      use: ["只能在烈日主世界的夜晚用。", "普通的夜晚用：要满耐久，用掉 12 点，今晚变成血月。", "血月时用：用掉 6 点，在你脚下召唤一个随机的首领精英怪。"] },
    "s:loot_bag": { group: "血月", sec: "night", desc: "血月的精英怪掉的袋子，右键打开。",
      get: ["打死血月的精英怪。"],
      use: ["3 种不同的矿石，各 2 个（煤、铜、铁最常见，金、钻石、绿宝石少见）。", "2 个下界石英矿。", "5–10 点经验。", "附魔之瓶：经历过的血月越多给得越多，第 20 夜以后最多，每袋 8–12 个。"] },
    "s:precious_loot_bag": { group: "血月", sec: "night", desc: "首领精英怪掉的袋子，右键打开，东西比普通的战利品袋好得多。",
      get: ["打死首领精英怪（第 15 夜起的血月才有）。"],
      use: ["4–6 个远古残骸。", "2–3 本满级附魔书，其中一本一定是经验修补。", "1 个下界合金升级锻造模板，1–2 个盔甲纹饰锻造模板。", "1–2 种树苗。", "5 种不同的矿石各 12 个（钻石、绿宝石最常见），外加 12 个下界石英矿。", "1 个动物或村民的刷怪蛋。", "50–100 点经验。"] },
    "s:blaze_stash": { group: "下界", sec: "world", flow: "nether", desc: "烈焰人的私房钱。药水的材料都从这里来。",
      get: ["玩家打死的每个烈焰人都会掉一个。"],
      use: ["2–3 个地狱疣、6–9 个玻璃瓶、2–3 个萤石粉。", "另外 6–9 个酿造材料，3–5 种：红石、火药、糖、蜘蛛眼、岩浆膏、烈焰粉、恶魂之泪、幻翼膜、旋风棒、龙息等。"] },
    "s:iridescent_pole": { group: "虹彩磁极", sec: "poles", flow: "poles", desc: "还没有颜色的磁极。放到对应的地方，它会变成那种颜色。",
      use: ["放下以后，看脚下和周围满足哪种颜色的条件，就转变成哪种颜色；哪种都不满足就不变。", "和下界之星合成，直接得到粉色磁极。", "8 个无色磁极加 1 个唱片机能合成密钥（8 种颜色都集齐过以后）。"] },
    "s:sdpc_key": { group: "通关", sec: "raid", flow: "raid", desc: "太阳磁扰动相位共轭密钥，用来开启异变突袭。",
      use: ["对着下界合金块用，得到未完成的磁极核心。"] },
    "s:unfinished_polar_core": { group: "通关", sec: "raid", flow: "raid", desc: "异变突袭从这里开始。",
      get: ["把密钥用在下界合金块上。"],
      use: ["白天对它按住 Shift + 右键 3 秒，开启异变突袭。", "入夜前打完所有波次和首领，它就变成磁极核心。入夜还没打完就失败，可以第二天再来。"] },
    "s:polar_core": { group: "通关", sec: "beacon", flow: "beacon", desc: "磁极灯塔的中心。",
      get: ["打赢异变突袭，未完成的磁极核心会变成它。"],
      use: ["在它周围摆好 8 座满级的虹彩磁极信标（8 个方向，颜色顺序随意）。", "白天对它按住 Shift + 右键 3 秒，启动磁极灯塔。"] },
    "s:old_observatory_terminal": { group: "剧情", flow: "day1", desc: "观测站里留下的老终端，被埋在基地的碎石堆下面。",
      get: ["第一天在基地里挖开碎石堆找到它。"],
      use: ["右键屏幕顶上的电源键开机，它会打印出观测员私人语音记录。", "之后几个特别的夜晚，它还会再打印东西出来。"] },
    "s:observer_voice_log": { group: "剧情", flow: "day1", desc: "老旧的观测站终端打印出来的记录，老师留给你的话。",
      get: ["第一天打开终端以后打印出来。"],
      use: ["右键阅读。读完它，再读一读桌上的任意一份报告。"] },
  };
  COLORS.forEach(([c, z, n, hex, where, how, faster]) => {
    PAGES["s:iridescent_pole_" + c] = { group: "虹彩磁极", sec: "poles", flow: "poles", color: hex,
      desc: c === "pink" ? "8 种虹彩磁极之一。和别的颜色不一样，它是直接合成出来的。" : `8 种虹彩磁极之一。无色虹彩磁极放对了地方，就会变成${z}色。`,
      facts: [["转变", where], ["充能", how]].concat(faster ? [["变快", faster === "血月" ? "经历过的血月越多，充得越快" : "太阳越强，充得越快"]] : []),
      use: ["充满以后，用它合成同色的虹彩磁极信标。", "8 种颜色都集齐过，才能合成密钥。"] };
    PAGES["s:iridescent_pole_beacon_" + c] = { group: "磁极信标", sec: "beacon", flow: "beacon", color: hex,
      desc: `${z}色的虹彩磁极信标。8 种颜色各一座，围着磁极核心摆好，才能点亮磁极灯塔。`,
      use: ["下面铺满 4 层信标底座（金块、铁块、钻石块、绿宝石块、下界合金块都行），光柱要能直通天空。", "8 座可以共用底座，总共 300 块左右就够。", "放在磁极核心周围 16 格内的 8 个方向，高低差不超过 4 格。"] };
  });

  const item = id => {
    const [ns, path] = full(id);
    const key = ns === "minecraft" ? path : Object.keys(NS).find(k => NS[k] === ns) + ":" + path;
    const v = NAMES[key]; const arr = Array.isArray(v) ? v : [v];
    const page = PAGES[key];
    return {
      id: ns + ":" + path, key, ns, path, name: arr[0] || path, mod: MOD[ns] || ns, glint: arr[2] === "g",
      icon: `icons/${ns}/${path}.png`,
      href: ns === "minecraft" ? "https://zh.minecraft.wiki/w/" + encodeURIComponent(arr[1] || arr[0])
        : page ? "item.html?id=" + path : "",
      page,
    };
  };
  window.SOLA = { NAMES, RECIPES, PAGES, COLORS, item, full };
})();
