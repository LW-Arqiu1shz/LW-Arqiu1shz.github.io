/* 四个 WIKI 共用：游戏里工作台样子的合成表、物品格子、悬停提示。配合 /mc/mc.css，图标在 /mc/icons/<命名空间>/<id>.png。
 *
 * 用法一：<div class="recipe" data-name="名字" data-r="a,b,c|d,e,f|g,h,i" data-out="产物 ×2" data-note="备注"></div>
 *   data-r = 有序（行用 | 隔开）；data-l = 无序；data-smoke = 烟熏炉；data-r 只有一行 3 格 = 锻造台（模板,底材,材料）。
 * 用法二：MC.RECIPES 里登记好配方，<div class="recipe" data-id="配方名"></div>。
 * 格子的写法：
 *   物品 id（不带前缀 = 原版，s: 焚于烈日之下，o: 金源工艺，ar: 古金极锻，ia: 工业时代）或中文名都行；
 *   a/b/c = 每秒轮换；#燃料 这种 = 一组物品轮换（见 TAGS）；「显示名=写法」= 悬停时显示这个名字；末尾「 ×2」= 数量。
 * 链接：原版 → 中文 Minecraft Wiki；模组物品 → 各自 WIKI（见 WIKI / PAGE）。改了 WIKI 文件夹名要改这里的 WIKI。 */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const NS = { s: "solapocalypsis", o: "origolds", ar: "origolds_ar", ia: "origolds_ia" };
  const MOD = { minecraft: "Minecraft", solapocalypsis: "焚于烈日之下", origolds: "金源工艺", origolds_ar: "金源工艺：古金极锻", origolds_ia: "金源工艺：工业时代" };
  /* 各模组 WIKI 的文件夹（网址区分大小写） */
  const WIKI = { solapocalypsis: "/Solapocalypsis/", origolds: "/OriGolds/", origolds_ar: "/OriGolds-Ancient-Reforge/", origolds_ia: "/OriGolds-Industrialized-Age/" };
  const full = id => { const i = id.indexOf(":"); if (i < 0) return "minecraft:" + id; const a = id.slice(0, i); return (NS[a] || a) + ":" + id.slice(i + 1); };

  /* 名字：id → [名字, 中文 Minecraft Wiki 页面名（和名字一样就省略）, "g" = 自带附魔光效] */
  const RAW = {
/*NAMES*/
    "acacia_planks": "金合欢木板",
    "amethyst_shard": "紫水晶碎片",
    "armor_stand": "盔甲架",
    "arrow": "箭",
    "bamboo": "竹子",
    "bamboo_planks": "竹板",
    "barrel": "木桶",
    "birch_planks": "白桦木板",
    "black_dye": "黑色染料",
    "black_stained_glass": "黑色染色玻璃",
    "blackstone": "黑石",
    "blaze_powder": "烈焰粉",
    "blaze_rod": "烈焰棒",
    "blue_dye": "蓝色染料",
    "blue_stained_glass": "蓝色染色玻璃",
    "bow": "弓",
    "brown_dye": "棕色染料",
    "brown_stained_glass": "棕色染色玻璃",
    "bucket": "铁桶",
    "bundle": "收纳袋",
    "cauldron": "炼药锅",
    "charcoal": "木炭",
    "cherry_planks": "樱花木板",
    "chest": "箱子",
    "clay": "黏土",
    "clock": "时钟",
    "coal": "煤炭",
    "coal_block": "煤炭块",
    "coarse_dirt": "砂土",
    "cobbled_deepslate": "深板岩圆石",
    "cobblestone": "圆石",
    "composter": "堆肥桶",
    "copper_axe": "铜斧",
    "copper_bars": "铜栏杆",
    "copper_pickaxe": "铜镐",
    "crafting_table": "工作台",
    "crimson_planks": "绯红木板",
    "crossbow": "弩",
    "cyan_dye": "青色染料",
    "cyan_stained_glass": "青色染色玻璃",
    "dark_oak_planks": "深色橡木木板",
    "diamond": "钻石",
    "diamond_axe": "钻石斧",
    "diamond_block": "钻石块",
    "diamond_chestplate": "钻石胸甲",
    "diamond_pickaxe": "钻石镐",
    "dirt": "泥土",
    "dispenser": "发射器",
    "dragon_head": "龙首",
    "dried_kelp_block": "干海带块",
    "emerald": "绿宝石",
    "emerald_block": "绿宝石块",
    "enchanted_golden_apple": ["附魔金苹果", "", "g"],
    "enchanting_table": "附魔台",
    "end_stone": "末地石",
    "ender_eye": "末影之眼",
    "ender_pearl": "末影珍珠",
    "experience_bottle": ["附魔之瓶", "", "g"],
    "exposed_copper_bars": "斑驳的铜栏杆",
    "firework_rocket": "烟花火箭",
    "fishing_rod": "钓鱼竿",
    "furnace": "熔炉",
    "glass": "玻璃",
    "glow_berries": "发光浆果",
    "glow_lichen": "发光地衣",
    "gold_block": "金块",
    "gold_ingot": "金锭",
    "golden_apple": "金苹果",
    "golden_axe": "金斧",
    "golden_helmet": "金头盔",
    "golden_pickaxe": "金镐",
    "golden_sword": "金剑",
    "grass_block": "草方块",
    "gravel": "沙砾",
    "gray_dye": "灰色染料",
    "gray_stained_glass": "灰色染色玻璃",
    "green_dye": "绿色染料",
    "green_stained_glass": "绿色染色玻璃",
    "grindstone": "砂轮",
    "gunpowder": "火药",
    "heavy_weighted_pressure_plate": "重质测重压力板",
    "hopper": "漏斗",
    "iron_axe": "铁斧",
    "iron_bars": "铁栏杆",
    "iron_block": "铁块",
    "iron_boots": "铁靴子",
    "iron_chain": ["铁链", "锁链"],
    "iron_ingot": "铁锭",
    "iron_nugget": "铁粒",
    "iron_pickaxe": "铁镐",
    "jukebox": "唱片机",
    "jungle_planks": "丛林木板",
    "lapis_block": "青金石块",
    "lava_bucket": "熔岩桶",
    "leather": "皮革",
    "lever": "拉杆",
    "light_blue_dye": "淡蓝色染料",
    "light_blue_stained_glass": "淡蓝色染色玻璃",
    "light_gray_dye": "淡灰色染料",
    "light_gray_stained_glass": "淡灰色染色玻璃",
    "light_weighted_pressure_plate": "轻质测重压力板",
    "lime_dye": "黄绿色染料",
    "lime_stained_glass": "黄绿色染色玻璃",
    "lingering_potion": "滞留药水",
    "lodestone": "磁石",
    "mace": "重锤",
    "magenta_dye": "品红色染料",
    "magenta_stained_glass": "品红色染色玻璃",
    "mangrove_planks": "红树木板",
    "mud": "泥巴",
    "mycelium": "菌丝体",
    "nether_star": ["下界之星", "", "g"],
    "netherite_axe": "下界合金斧",
    "netherite_ingot": "下界合金锭",
    "netherite_leggings": "下界合金护腿",
    "netherite_pickaxe": "下界合金镐",
    "netherite_scrap": "下界合金碎片",
    "oak_log": "橡木原木",
    "oak_planks": "橡木木板",
    "obsidian": "黑曜石",
    "orange_dye": "橙色染料",
    "orange_stained_glass": "橙色染色玻璃",
    "oxidized_copper_bars": "氧化的铜栏杆",
    "pale_oak_planks": "苍白橡木木板",
    "pink_dye": "粉红色染料",
    "pink_stained_glass": "粉红色染色玻璃",
    "piston": "活塞",
    "podzol": "灰化土",
    "potion": ["药水", "药水"],
    "prismarine_crystals": "海晶砂粒",
    "prismarine_shard": "海晶碎片",
    "purple_dye": "紫色染料",
    "purple_stained_glass": "紫色染色玻璃",
    "quartz": "下界石英",
    "red_dye": "红色染料",
    "red_sand": "红沙",
    "red_stained_glass": "红色染色玻璃",
    "redstone": "红石粉",
    "redstone_block": "红石块",
    "rooted_dirt": "缠根泥土",
    "rotten_flesh": "腐肉",
    "sand": "沙子",
    "smithing_table": "锻造台",
    "soul_sand": "灵魂沙",
    "soul_soil": "灵魂土",
    "spectral_arrow": "光灵箭",
    "splash_potion": "喷溅药水",
    "spruce_planks": "云杉木板",
    "stick": "木棍",
    "stone_axe": "石斧",
    "stone_pickaxe": "石镐",
    "stonecutter": "切石机",
    "suspicious_gravel": "可疑的沙砾",
    "suspicious_sand": "可疑的沙子",
    "target": "标靶",
    "tipped_arrow": "药箭",
    "totem_of_undying": "不死图腾",
    "trapped_chest": "陷阱箱",
    "trident": "三叉戟",
    "warped_planks": "诡异木板",
    "waxed_copper_bars": "涂蜡的铜栏杆",
    "waxed_exposed_copper_bars": "涂蜡的斑驳铜栏杆",
    "waxed_oxidized_copper_bars": "涂蜡的氧化铜栏杆",
    "waxed_weathered_copper_bars": "涂蜡的锈蚀铜栏杆",
    "weathered_copper_bars": "锈蚀的铜栏杆",
    "white_dye": "白色染料",
    "white_stained_glass": "白色染色玻璃",
    "white_wool": "白色羊毛",
    "wooden_axe": "木斧",
    "wooden_pickaxe": "木镐",
    "yellow_dye": "黄色染料",
    "yellow_stained_glass": "黄色染色玻璃",
    "origolds:compound_origold_coatboard": "复合金源镀板",
    "origolds:compound_origold_mold": "复合金源铸模",
    "origolds:magigold_core": "魔金之核",
    "origolds:origold_coatboard": "金源镀板",
    "origolds:origold_coating_smithing_template": "金镀锻造模板",
    "origolds:origold_mold": "金源铸模",
    "origolds:polyfusive_origold_coatboard": "聚融金源镀板",
    "origolds:polyfusive_origold_mold": "聚融金源铸模",
    "origolds_ar:assassin_medallion": "刺客勋章",
    "origolds_ar:beast_rune": "野兽符文",
    "origolds_ar:broken_origold_part": "破损金源部件",
    "origolds_ar:eternal_lingering_potion": "永恒滞留药水",
    "origolds_ar:eternal_potion": ["永恒药水", "", "g"],
    "origolds_ar:eternal_splash_potion": "永恒喷溅药水",
    "origolds_ar:evernight_ascension_emblem": "永夜擢升之证",
    "origolds_ar:finis_pearl": "终末之影珍珠",
    "origolds_ar:grapnel_ballista": "钩爪弩炮",
    "origolds_ar:greed_rune": "贪婪符文",
    "origolds_ar:moonwalker_medallion": "月亮行者勋章",
    "origolds_ar:origold_assembly_station": "金源装配站",
    "origolds_ar:origold_remote_switch": "金源无线遥控开关",
    "origolds_ar:origold_wireless_connector": "金源无线连接装置",
    "origolds_ar:otherworld_purse": "异界行囊",
    "origolds_ar:reaping_rune": "收割符文",
    "origolds_ar:self_circulating_bottle": "自循环附魔之瓶",
    "origolds_ar:shadow_medallion": "暗影勋章",
    "origolds_ar:siphon_rune": "虹吸符文",
    "origolds_ar:specter_medallion": "幽灵勋章",
    "origolds_ar:swiftness_rune": "迅影符文",
    "origolds_ar:totem_of_resurrection": "复苏图腾",
    "origolds_ar:unvolunteer_dummy": "测伤不愿者",
    "origolds_ar:void_quiver": "虚空箭袋",
    "origolds_ar:volunteer_dummy": "测伤志愿者",
    "origolds_ia:circular_sawblade": "圆锯刃片",
    "origolds_ia:clay_generator": "黏土发生器",
    "origolds_ia:fire_origold_energia_generator": "火驱金源能量发生器",
    "origolds_ia:gravel_generator": "沙砾发生器",
    "origolds_ia:magic_origold_energia_generator": "魔驱金源能量发生器",
    "origolds_ia:obsidian_generator": "黑曜石发生器",
    "origolds_ia:origold_blower": "金源鼓风机",
    "origolds_ia:origold_chrysopoeia_station": "金源炼金站",
    "origolds_ia:origold_driller": "金源采掘模块",
    "origolds_ia:origold_energia_capacitor": "金源蓄能电容",
    "origolds_ia:origold_gear": "金源齿轮",
    "origolds_ia:origold_gravity_cassette": "金源引力匣",
    "origolds_ia:origold_hyperfurnace": "金源超级熔炉",
    "origolds_ia:origold_hyperhopper": "金源超级漏斗",
    "origolds_ia:origold_kela_machine": "金源坷垃机",
    "origolds_ia:origold_logger": "金源伐木模块",
    "origolds_ia:origold_mech_crafter": "金源自动合成机",
    "origolds_ia:origold_mech_enchanter": "金源自动附魔机",
    "origolds_ia:origold_placer": "金源放置器",
    "origolds_ia:origold_pulverizer": "金源粉碎机",
    "origolds_ia:origold_redstone_pulse_clock": "金源红石脉冲钟",
    "origolds_ia:origold_sawblade_mount": "金源圆锯刃槽",
    "origolds_ia:origold_sifter": "金源筛洗机",
    "origolds_ia:origold_void_drawer": "金源虚空抽屉",
    "origolds_ia:origold_voiding_station": "金源销毁站",
    "origolds_ia:rainbow_mark": "虹彩印记",
    "origolds_ia:resource_generator_core": "资源发生器核心",
    "origolds_ia:shiny_chunk": "闪亮碎块",
    "origolds_ia:shiny_crumb": "闪亮碎粒",
    "origolds_ia:shiny_shard": "闪亮碎片",
    "origolds_ia:volunteer_watcher": "挂机志愿者",
    "origolds_ia:water_origold_energia_generator": "水驱金源能量发生器",
    "origolds_ia:wind_origold_energia_generator": "风驱金源能量发生器",
  };
  /* 金源物品在 WIKI 里的位置：id → 网址#章节 */
  const PAGE = {
/*PAGE*/
    "origolds:compound_origold_coatboard": "/OriGolds/items.html#molds",
    "origolds:compound_origold_mold": "/OriGolds/items.html#molds",
    "origolds:magigold_core": "/OriGolds/items.html#core",
    "origolds:origold_coatboard": "/OriGolds/items.html#molds",
    "origolds:origold_coating_smithing_template": "/OriGolds/items.html#core",
    "origolds:origold_mold": "/OriGolds/items.html#molds",
    "origolds:polyfusive_origold_coatboard": "/OriGolds/items.html#molds",
    "origolds:polyfusive_origold_mold": "/OriGolds/items.html#molds",
    "origolds_ar:assassin_medallion": "/OriGolds-Ancient-Reforge/items.html#medallions",
    "origolds_ar:beast_rune": "/OriGolds-Ancient-Reforge/items.html#runes",
    "origolds_ar:broken_origold_part": "/OriGolds-Ancient-Reforge/items.html#infusion",
    "origolds_ar:eternal_potion": "/OriGolds-Ancient-Reforge/items.html#eternal",
    "origolds_ar:evernight_ascension_emblem": "/OriGolds-Ancient-Reforge/items.html#runes",
    "origolds_ar:finis_pearl": "/OriGolds-Ancient-Reforge/items.html#others",
    "origolds_ar:grapnel_ballista": "/OriGolds-Ancient-Reforge/items.html#grapnel",
    "origolds_ar:greed_rune": "/OriGolds-Ancient-Reforge/items.html#runes",
    "origolds_ar:moonwalker_medallion": "/OriGolds-Ancient-Reforge/items.html#medallions",
    "origolds_ar:origold_assembly_station": "/OriGolds-Ancient-Reforge/items.html#infusion",
    "origolds_ar:origold_remote_switch": "/OriGolds-Ancient-Reforge/items.html#wireless",
    "origolds_ar:origold_wireless_connector": "/OriGolds-Ancient-Reforge/items.html#wireless",
    "origolds_ar:otherworld_purse": "/OriGolds-Ancient-Reforge/items.html#purse",
    "origolds_ar:reaping_rune": "/OriGolds-Ancient-Reforge/items.html#runes",
    "origolds_ar:self_circulating_bottle": "/OriGolds-Ancient-Reforge/items.html#others",
    "origolds_ar:shadow_medallion": "/OriGolds-Ancient-Reforge/items.html#medallions",
    "origolds_ar:siphon_rune": "/OriGolds-Ancient-Reforge/items.html#runes",
    "origolds_ar:specter_medallion": "/OriGolds-Ancient-Reforge/items.html#medallions",
    "origolds_ar:swiftness_rune": "/OriGolds-Ancient-Reforge/items.html#runes",
    "origolds_ar:totem_of_resurrection": "/OriGolds-Ancient-Reforge/items.html#others",
    "origolds_ar:void_quiver": "/OriGolds-Ancient-Reforge/items.html#quiver",
    "origolds_ar:volunteer_dummy": "/OriGolds-Ancient-Reforge/items.html#dummy",
    "origolds_ia:circular_sawblade": "/OriGolds-Industrialized-Age/items.html#mobfarm",
    "origolds_ia:clay_generator": "/OriGolds-Industrialized-Age/items.html#resource",
    "origolds_ia:fire_origold_energia_generator": "/OriGolds-Industrialized-Age/items.html#power",
    "origolds_ia:gravel_generator": "/OriGolds-Industrialized-Age/items.html#resource",
    "origolds_ia:magic_origold_energia_generator": "/OriGolds-Industrialized-Age/items.html#power",
    "origolds_ia:obsidian_generator": "/OriGolds-Industrialized-Age/items.html#resource",
    "origolds_ia:origold_blower": "/OriGolds-Industrialized-Age/items.html#redstone",
    "origolds_ia:origold_chrysopoeia_station": "/OriGolds-Industrialized-Age/items.html#process",
    "origolds_ia:origold_driller": "/OriGolds-Industrialized-Age/items.html#gather",
    "origolds_ia:origold_energia_capacitor": "/OriGolds-Industrialized-Age/items.html#power",
    "origolds_ia:origold_gear": "/OriGolds-Industrialized-Age/items.html#materials",
    "origolds_ia:origold_gravity_cassette": "/OriGolds-Industrialized-Age/items.html#storage",
    "origolds_ia:origold_hyperfurnace": "/OriGolds-Industrialized-Age/items.html#workshop",
    "origolds_ia:origold_hyperhopper": "/OriGolds-Industrialized-Age/items.html#storage",
    "origolds_ia:origold_kela_machine": "/OriGolds-Industrialized-Age/items.html#gather",
    "origolds_ia:origold_logger": "/OriGolds-Industrialized-Age/items.html#gather",
    "origolds_ia:origold_mech_crafter": "/OriGolds-Industrialized-Age/items.html#workshop",
    "origolds_ia:origold_mech_enchanter": "/OriGolds-Industrialized-Age/items.html#workshop",
    "origolds_ia:origold_placer": "/OriGolds-Industrialized-Age/items.html#redstone",
    "origolds_ia:origold_pulverizer": "/OriGolds-Industrialized-Age/items.html#process",
    "origolds_ia:origold_redstone_pulse_clock": "/OriGolds-Industrialized-Age/items.html#redstone",
    "origolds_ia:origold_sawblade_mount": "/OriGolds-Industrialized-Age/items.html#mobfarm",
    "origolds_ia:origold_sifter": "/OriGolds-Industrialized-Age/items.html#process",
    "origolds_ia:origold_void_drawer": "/OriGolds-Industrialized-Age/items.html#storage",
    "origolds_ia:origold_voiding_station": "/OriGolds-Industrialized-Age/items.html#storage",
    "origolds_ia:rainbow_mark": "/OriGolds-Industrialized-Age/items.html#rainbowitem",
    "origolds_ia:resource_generator_core": "/OriGolds-Industrialized-Age/items.html#materials",
    "origolds_ia:volunteer_watcher": "/OriGolds-Industrialized-Age/items.html#mobfarm",
    "origolds_ia:water_origold_energia_generator": "/OriGolds-Industrialized-Age/items.html#power",
    "origolds_ia:wind_origold_energia_generator": "/OriGolds-Industrialized-Age/items.html#power",
  };
  /* 一组物品轮换：#名字 → [悬停时的名字（空 = 各自的名字）, 物品…] */
  const TAGS = {
    "燃料": ["", "coal", "charcoal", "coal_block", "lava_bucket", "blaze_rod", "dried_kelp_block", "oak_log", "oak_planks", "stick", "bamboo"],
    "灵魂沙底座": ["", "sand", "red_sand", "gravel", "dirt", "coarse_dirt", "rooted_dirt", "podzol", "mycelium", "grass_block", "mud", "suspicious_sand", "suspicious_gravel"],
    "灵魂沙或灵魂土": ["", "soul_sand", "soul_soil"],
    "木板": ["", ...["oak", "spruce", "birch", "jungle", "acacia", "dark_oak", "mangrove", "cherry", "pale_oak", "bamboo", "crimson", "warped"].map(w => w + "_planks")],
    "染料": ["", ...["white", "light_gray", "gray", "black", "brown", "red", "orange", "yellow", "lime", "green", "cyan", "light_blue", "blue", "purple", "magenta", "pink"].map(c => c + "_dye")],
    "玻璃": ["", "glass", ...["white", "light_gray", "gray", "black", "brown", "red", "orange", "yellow", "lime", "green", "cyan", "light_blue", "blue", "purple", "magenta", "pink"].map(c => c + "_stained_glass")],
    "镐": ["", ...["wooden", "stone", "copper", "iron", "golden", "diamond", "netherite"].map(m => m + "_pickaxe")],
    "斧": ["", ...["wooden", "stone", "copper", "iron", "golden", "diamond", "netherite"].map(m => m + "_axe")],
    "药水": ["", "potion", "splash_potion", "lingering_potion"],
    "栏杆": ["", "iron_bars", "copper_bars", "exposed_copper_bars", "weathered_copper_bars", "oxidized_copper_bars", "waxed_copper_bars", "waxed_exposed_copper_bars", "waxed_weathered_copper_bars", "waxed_oxidized_copper_bars"],
    "箱子": ["", "chest", "trapped_chest", "barrel"],
    "箭": ["", "arrow", "spectral_arrow", "tipped_arrow", "firework_rocket"],
    "圆石": ["", "cobblestone", "cobbled_deepslate", "blackstone"],
    "装备": ["装备", "golden_sword", "iron_pickaxe", "diamond_axe", "bow", "crossbow", "golden_helmet", "diamond_chestplate", "netherite_leggings", "iron_boots", "trident", "mace"],
  };
  /* 页面上的叫法和游戏里的名字不一样的：叫法 → id */
  const ALIAS = {
    "红石": "redstone", "黏土块": "clay", "桶": "bucket", "水瓶": "potion", "轻质压力板": "light_weighted_pressure_plate",
    "重质压力板": "heavy_weighted_pressure_plate", "风驱发生器": "ia:wind_origold_energia_generator",
    "水驱发生器": "ia:water_origold_energia_generator", "火驱发生器": "ia:fire_origold_energia_generator",
  };
  const byName = {};
  Object.entries(ALIAS).forEach(([a, id]) => { byName[a] = id; });
  const NAMES = {};
  const add = names => { Object.entries(names).forEach(([k, v]) => { const id = full(k); NAMES[id] = Array.isArray(v) ? v : [v]; byName[NAMES[id][0]] ??= id; }); };
  add(RAW);

  /* 一个物品：{id, ns, path, name, mod, glint, icon, href} */
  const item = (x, label) => {
    const id = full(byName[x] || x), [ns, path] = [id.slice(0, id.indexOf(":")), id.slice(id.indexOf(":") + 1)];
    const v = NAMES[id] || [];
    let href = "";
    if (ns === "minecraft") href = "https://zh.minecraft.wiki/w/" + encodeURIComponent(v[1] || v[0] || path);
    else if (MC.pageOf && MC.pageOf(id)) href = MC.pageOf(id);
    else if (PAGE[id]) href = PAGE[id];
    return { id, ns, path, name: label || v[0] || path, mod: MOD[ns] || ns, glint: v[2] === "g", icon: `/mc/icons/${ns}/${path}.png`, href, known: !!v[0] };
  };

  /* 一个格子的写法 → {list: [物品…], count, text}。text = 认不出来时显示的字 */
  const parse = spec => {
    if (Array.isArray(spec)) return { list: spec.filter(Boolean).map(x => item(x)), count: 0 };
    let s = String(spec || "").trim(), count = 0, label = "";
    const m = s.match(/\s*[×x]\s*(\d+)$/); if (m) { count = +m[1]; s = s.slice(0, m.index); }
    if (s.includes("=")) [label, s] = s.split("=");
    if (!s) return { list: [], count };
    const list = [];
    for (const a of s.split("/")) {
      if (a[0] === "#" && TAGS[a.slice(1)]) { const [l, ...ids] = TAGS[a.slice(1)]; ids.forEach(x => list.push(item(x, label || l))); }
      else if (byName[a] || NAMES[full(a)]) list.push(item(a, label));
      else return { list: [], count, text: label || s };
    }
    return { list, count };
  };

  const slot = (spec, big, pin) => {
    const c = parse(spec); let list = c.list;
    const cls = `slot${big ? " big" : ""}`;
    if (c.text) return `<span class="${cls}"><span class="it txt" data-n="${esc(c.text)}">${esc(c.text)}</span></span>`;
    if (list.length > 1 && pin >= 0 && pin < list.length) list = [list[pin]];
    const inner = list.map((it, k) => {
      const a = `data-n="${esc(it.name)}" data-m="${esc(it.mod)}"`;
      const img = `<img src="${it.icon}" alt="${esc(it.name)}" loading="lazy" onerror="MC.noIcon(this)">${it.glint ? `<i class="gl" style="--ic:url(${it.icon})"></i>` : ""}`;
      const k2 = `it${list.length > 1 ? " cyc" + (k ? "" : " on") : ""}`;
      return it.href ? `<a class="${k2}" href="${it.href}"${it.ns === "minecraft" ? ' target="_blank" rel="noopener"' : ""} ${a}>${img}</a>`
                     : `<span class="${k2}" ${a}>${img}</span>`;
    }).join("");
    return `<span class="${cls}">${inner}${c.count > 1 ? `<b class="cnt">${c.count}</b>` : ""}</span>`;
  };

  /* 配方 → HTML。rc = {r: 9 格 | l: 无序 | smoke: 原料 | smith: [模板, 底材, 材料], out, name, note}；
   * pinId：物品页上「某种颜色」这类轮换只显示这个物品对应的那一个 */
  const RECIPES = {};
  const recipeHTML = (rc, pinId) => {
    if (typeof rc === "string") rc = RECIPES[rc];
    if (!rc) return "";
    let pin = -1;
    if (pinId) [rc.out, ...(rc.r || rc.l || [])].forEach(c => { if (Array.isArray(c) && pin < 0) pin = c.findIndex(x => full(x) === full(pinId)); });
    const sl = (c, big) => slot(c, big, pin);
    const out0 = parse(rc.out).list[0];
    const name = rc.name || (out0 ? out0.name : String(rc.out));
    let left, tag = "";
    if (rc.smoke) { left = `<span class="furn">${sl(rc.smoke)}<span class="fire"></span>${sl("#燃料")}</span>`; tag = "烟熏炉"; }
    else if (rc.smith) { left = `<span class="smith">${rc.smith.map(c => sl(c)).join("")}</span>`; tag = "锻造台"; }
    else {
      const cells = rc.r || rc.l.concat(Array(Math.max(0, 9 - rc.l.length)).fill(""));
      left = `<span class="grid">${cells.map(c => sl(c)).join("")}</span>`;
      if (rc.l) tag = "无序";
    }
    return `<div class="name">${esc(name)}${tag ? `<span class="tag">${tag}</span>` : ""}</div>
      <div class="mc">${left}<span class="arr"></span>${sl(rc.out, true)}</div>`
      + (rc.note ? `<div class="note">${esc(rc.note)}</div>` : "");
  };
  /* 页面里写在属性上的配方 */
  const fromAttrs = d => {
    const rc = { out: d.out, name: d.name, note: d.note };
    if (d.smoke) rc.smoke = d.smoke;
    else if (d.l) rc.l = d.l.split(",");
    else if (d.r) { const rows = d.r.split("|").map(r => r.split(",")); if (rows.length === 1 && rows[0].length === 3) rc.smith = rows[0]; else rc.r = rows.flat(); }
    return rc;
  };
  const render = (root = document) => root.querySelectorAll(".recipe").forEach(r => {
    if (r.dataset.done) return;
    const d = r.dataset;
    r.innerHTML = d.id ? recipeHTML(d.id, d.pin) : (d.r || d.l || d.smoke) ? recipeHTML(fromAttrs(d)) : r.innerHTML;
    r.dataset.done = 1;
  });

  /* 轮换：每秒换一个，同一页面上一起换 */
  let tick = 0;
  setInterval(() => {
    tick++;
    document.querySelectorAll(".slot").forEach(s => {
      const c = s.querySelectorAll(".cyc"); if (c.length) c.forEach((e, k) => e.classList.toggle("on", k === tick % c.length));
    });
    if (tipSlot && tip.style.display === "block") { const on = tipSlot.querySelector(".it.on"); if (on) showTip(on); }
  }, 1000);

  /* 悬停提示：物品名 + 所属模组（像游戏里那样） */
  const tip = document.createElement("div"); tip.className = "mctip";
  const ready = () => { document.body.appendChild(tip); render(); };
  /* 鼠标停在轮换的格子上时，提示跟着换（见上面的 setInterval） */
  let tipSlot = null;
  const showTip = t => { tip.innerHTML = esc(t.dataset.n) + (t.dataset.m ? `<small>${esc(t.dataset.m)}</small>` : ""); tip.style.display = "block"; };
  addEventListener("pointerover", e => {
    const t = e.target.closest && e.target.closest(".slot .it.on[data-n], .slot .it:not(.cyc)[data-n]");
    if (!t || e.pointerType === "touch") { tip.style.display = "none"; tipSlot = null; return; }
    tipSlot = t.closest(".slot"); showTip(t);
  });
  addEventListener("scroll", () => { tip.style.display = "none"; tipSlot = null; }, { passive: true });
  addEventListener("pointermove", e => {
    if (tip.style.display !== "block") return;
    const x = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 6);
    tip.style.left = x + "px"; tip.style.top = (e.clientY - tip.offsetHeight - 10 < 0 ? e.clientY + 18 : e.clientY - tip.offsetHeight - 10) + "px";
  });

  /* 图标缺了的物品：格子里写名字 */
  const noIcon = img => { const p = img.parentNode; p.classList.add("txt"); p.textContent = img.alt; };
  /* 标题下面的「上次更改」：页面里写 <meta name="updated" content="UTC 时间">（由 阿秋官网\更新WIKI修改时间.py 填）。
     日期按看的人电脑上的时区显示；「几天前」按真实过了多久算，和时区无关。 */
  const updated = () => {
    const m = document.querySelector('meta[name="updated"]'), h = document.querySelector("main h1, main [data-title]");  /* 标题不是 h1 的，给它加 data-title */
    if (!m || !h || document.querySelector(".updated")) return;
    const t = new Date(m.content); if (isNaN(t)) return;
    const p = n => String(n).padStart(2, "0");
    const days = Math.max(0, Math.floor((Date.now() - t) / 864e5));
    h.insertAdjacentHTML("afterend", `<div class="updated">上次更改 ${t.getFullYear()}/${p(t.getMonth() + 1)}/${p(t.getDate())} (${days}天前)</div>`);
  };

  /* 顶栏搜索框：MC.search(输入框, [{href, name}…] 要搜的页面, 额外条目 [{t, href, icon, sub}…] 或返回它的函数)
     第一次点进输入框时才去读那几页的 <section>；按 / 键也能跳到输入框。 */
  const search = (input, pages, extra) => {
    const box = document.createElement("div"); box.className = "search-res"; box.hidden = true;
    input.parentNode.appendChild(box);
    let index = null, hits = [], sel = 0;
    const load = () => index || (index = Promise.all(pages.map(p => fetch(p.href).then(r => r.text()).then(t => {
      const doc = new DOMParser().parseFromString(t, "text/html"), out = [];
      doc.querySelectorAll("main section[id]").forEach(s => {
        const h2 = s.querySelector("h2"), title = s.dataset.t || (h2 ? h2.textContent.replace(/^\s*\d+\s*/, "") : s.id);
        out.push({ t: title, sub: p.name, href: `${p.href}#${s.id}`, body: s.textContent.replace(/\s+/g, " ") });
        s.querySelectorAll("h3").forEach((h, k) => out.push({ t: h.textContent.trim(), sub: `${p.name} · ${title}`, href: `${p.href}#${h.id || s.id + "-" + (k + 1)}`, body: "" }));
      });
      return out;
    }).catch(() => []))).then(a => [].concat((typeof extra === "function" ? extra() : extra) || [], ...a)));
    const snip = (b, q) => { const i = b.toLowerCase().indexOf(q); if (i < 0) return ""; const s = Math.max(0, i - 18);
      return (s ? "…" : "") + esc(b.slice(s, i)) + "<mark>" + esc(b.slice(i, i + q.length)) + "</mark>" + esc(b.slice(i + q.length, i + q.length + 30)) + "…"; };
    const show = () => {
      box.innerHTML = hits.length ? hits.map((h, k) => `<a href="${h.href}"${k === sel ? ' class="on"' : ""}>${h.icon ? `<img src="${h.icon}" alt="">` : ""}<span><b>${esc(h.t)}</b><small>${esc(h.sub || "")}</small>${h.s ? `<em>${h.s}</em>` : ""}</span></a>`).join("")
        : `<div class="none">没有找到</div>`;
      box.hidden = false;
    };
    const run = async () => {
      const q = input.value.trim().toLowerCase(); if (!q) { box.hidden = true; return; }
      const all = await load(); if (input.value.trim().toLowerCase() !== q) return;
      hits = all.map(e => { const t = e.t.toLowerCase();
        const r = t === q ? 4 : t.startsWith(q) ? 3 : t.includes(q) ? 2 : (e.body || "").toLowerCase().includes(q) ? 1 : 0;
        return r && { ...e, r, s: r === 1 ? snip(e.body, q) : "" }; }).filter(Boolean).sort((a, b) => b.r - a.r).slice(0, 12);
      sel = 0; show();
    };
    input.addEventListener("focus", () => { load(); if (input.value.trim()) run(); });
    input.addEventListener("input", run);
    input.addEventListener("keydown", e => {
      if (e.key === "Escape") { box.hidden = true; input.blur(); }
      else if (!box.hidden && hits.length && (e.key === "ArrowDown" || e.key === "ArrowUp")) { e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : hits.length - 1)) % hits.length; show(); }
      else if (e.key === "Enter" && hits[sel]) { box.hidden = true; location.href = hits[sel].href; }
    });
    box.addEventListener("click", () => { box.hidden = true; input.blur(); });
    addEventListener("pointerdown", e => { if (!input.parentNode.contains(e.target)) box.hidden = true; });
    addEventListener("keydown", e => { if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); } });
  };

  const MC = window.MC = { noIcon, NS, MOD, WIKI, NAMES, TAGS, RECIPES, full, add, item, parse, slot, recipeHTML, render, search, pageOf: null };
  const start = () => { ready(); updated(); };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", start); else start();
})();
