const heroes = [
  { id:"zhaoyun", name:"赵云", title:"常山赵子龙", char:"赵", price:0, hp:220, attack:24, speed:1.18, skill:"龙胆突刺", skillDesc:"挺枪冲阵，对一名敌人造成 2.2 倍伤害。", skillMode:"single", skillDamage:2.2, skillCd:8, minorSkill:"回马枪", minorSkillDesc:"迅速回身刺击，对近处敌人造成 1.15 倍伤害。", minorSkillDamage:1.15, minorRange:24, minorSkillCd:5 },
  { id:"zhugeliang", name:"诸葛亮", title:"卧龙先生", char:"亮", price:900, hp:170, attack:33, speed:1.02, skill:"八阵流火", skillDesc:"以火阵横扫战场，对所有敌人造成重创。", skillMode:"all", skillDamage:1.8, skillCd:10, minorSkill:"羽扇风刃", minorSkillDesc:"挥扇凝风，对近处一名敌人造成 1.25 倍伤害。", minorSkillDamage:1.25, minorRange:24, minorSkillCd:6 },
  { id:"guanyu", name:"关羽", title:"美髯公", char:"关", price:550, hp:270, attack:30, speed:.96, skill:"青龙偃月", skillDesc:"挥动青龙刀横扫近处敌军，对范围内敌人造成 1.9 倍伤害。", skillMode:"sweep", skillRange:34, skillLane:100, skillDamage:1.9, skillCd:9, minorSkill:"拖刀斩", minorSkillDesc:"蓄势斩击近处敌人，造成 1.45 倍伤害。", minorSkillDamage:1.45, minorRange:30, minorSkillCd:5 },
  { id:"zhangfei", name:"张飞", title:"燕人张翼德", char:"张", price:500, hp:300, attack:27, speed:.9, skill:"燕人怒喝", skillDesc:"怒喝震慑身边敌军，造成伤害并使其短暂停滞。", skillMode:"roar", skillRange:40, skillLane:115, stunDuration:1100, skillDamage:1.6, skillCd:10, minorSkill:"丈八突击", minorSkillDesc:"挺矛猛刺近处敌人，造成 1.4 倍伤害。", minorSkillDamage:1.4, minorRange:24, minorSkillCd:5 },
  { id:"liubei", name:"刘备", title:"昭烈皇帝", char:"备", price:750, hp:245, attack:28, speed:1.04, skill:"仁德号令", skillDesc:"振奋军心，恢复自身 35% 最大生命。", skillMode:"heal", skillDamage:0, skillCd:12, minorSkill:"双股剑", minorSkillDesc:"双剑交错斩击近处敌人，造成 1.35 倍伤害。", minorSkillDamage:1.35, minorRange:28, minorSkillCd:5 }
];

const levels = [
  { name:"长坂坡", place:"当阳", year:"208年", reward:80, enemies:3, boss:"曹军", story:"建安十三年（公元208年），曹操南下荆州。刘琮请降后，刘备率军民向江陵撤退，在当阳长坂遭曹军骑兵追及。乱军之中，赵云折返寻找刘备家眷，护送甘夫人与幼主刘禅脱险。如今你将扮演赵云，在长坂坡杀出一条生路。", historyNote:"史实与演义：史书记载赵云保护刘备家眷、怀抱刘禅脱险；《三国演义》进一步演绎为单骑救主、于曹军阵中奋战。关卡保留演义的英雄气概，同时以建安十三年荆州战局为背景。" },
  { name:"赤壁鏖兵", place:"乌林", year:"208年", reward:100, enemies:4, boss:"曹操" },
  { name:"南郡争夺", place:"江陵", year:"209年", reward:120, enemies:4, boss:"曹仁" },
  { name:"取荆南四郡", place:"荆南", year:"209年", reward:140, enemies:5, boss:"韩玄" },
  { name:"入蜀争先", place:"葭萌关", year:"212年", reward:160, enemies:5, boss:"杨怀" },
  { name:"雒城攻坚", place:"雒城", year:"213年", reward:180, enemies:6, boss:"张任" },
  { name:"成都之战", place:"成都", year:"214年", reward:200, enemies:6, boss:"刘璋" },
  { name:"汉中会战", place:"汉中", year:"217—219年", reward:220, enemies:6, boss:"夏侯渊" },
  { name:"定军山", place:"定军山", year:"219年", reward:240, enemies:7, boss:"夏侯渊" },
  { name:"襄樊之战", place:"樊城", year:"219年", reward:260, enemies:7, boss:"曹仁" },
  { name:"麦城突围", place:"麦城", year:"219年", reward:280, enemies:7, boss:"吕蒙" },
  { name:"夷陵之战", place:"猇亭", year:"221—222年", reward:300, enemies:8, boss:"陆逊" },
  { name:"七擒孟获", place:"南中", year:"225年", reward:320, enemies:8, boss:"孟获" },
  { name:"北伐出师", place:"汉中", year:"228年", reward:340, enemies:8, boss:"曹魏前锋" },
  { name:"街亭之战", place:"街亭", year:"228年", reward:360, enemies:8, boss:"张郃" },
  { name:"陈仓攻防", place:"陈仓", year:"228—229年", reward:380, enemies:8, boss:"郝昭" },
  { name:"武都阴平", place:"陇右", year:"229年", reward:400, enemies:8, boss:"郭淮" },
  { name:"祁山相持", place:"祁山", year:"231年", reward:420, enemies:9, boss:"司马懿" },
  { name:"五丈原", place:"渭水", year:"234年", reward:450, enemies:9, boss:"司马懿" },
  { name:"剑阁拒魏", place:"剑阁", year:"263年", reward:500, enemies:9, boss:"钟会" },
  { name:"绵竹鏖战", place:"绵竹", year:"263年", reward:520, enemies:9, boss:"邓艾" },
  { name:"钟会之乱", place:"成都", year:"264年", reward:540, enemies:9, boss:"钟会" },
  { name:"永安固守", place:"永安", year:"264年", reward:560, enemies:10, boss:"吴军先锋" },
  { name:"晋吴决战", place:"建业", year:"280年", reward:600, enemies:10, boss:"孙皓" },
  { name:"虎牢关", place:"虎牢关", year:"群雄试炼", reward:650, enemies:10, boss:"吕布" },
  { name:"官渡鏖战", place:"官渡", year:"群雄试炼", reward:680, enemies:11, boss:"袁绍" },
  { name:"长坂突围", place:"长坂坡", year:"群雄试炼", reward:710, enemies:11, boss:"曹操" },
  { name:"华容追击", place:"华容道", year:"群雄试炼", reward:740, enemies:12, boss:"曹操" },
  { name:"汉中争雄", place:"汉中", year:"群雄试炼", reward:770, enemies:12, boss:"夏侯渊" },
  { name:"麦城绝境", place:"麦城", year:"群雄试炼", reward:810, enemies:13, boss:"吕蒙" },
  { name:"夷陵烈火", place:"夷陵", year:"群雄试炼", reward:860, enemies:13, boss:"陆逊" },
  { name:"名将擂台", place:"演武场", year:"群雄试炼", reward:920, enemies:14, boss:"吕布" },
  { name:"汜水关争先", place:"汜水关", year:"群雄试炼", reward:940, enemies:10, boss:"华雄", troops:"西凉铁骑", formation:"frontline" },
  { name:"虎牢再会", place:"虎牢关", year:"群雄试炼", reward:960, enemies:11, boss:"吕布", troops:"并州狼骑", formation:"pincer" },
  { name:"界桥争锋", place:"界桥", year:"群雄试炼", reward:980, enemies:10, boss:"麹义", troops:"袁绍先登营" },
  { name:"徐州攻防", place:"徐州", year:"群雄试炼", reward:1000, enemies:11, boss:"曹仁", troops:"曹魏盾兵", formation:"pincer" },
  { name:"下邳决水", place:"下邳", year:"群雄试炼", reward:1020, enemies:12, boss:"吕布", troops:"陷阵营" },
  { name:"白马先登", place:"白马", year:"群雄试炼", reward:1040, enemies:11, boss:"颜良", troops:"河北精锐", formation:"frontline" },
  { name:"延津疾袭", place:"延津", year:"群雄试炼", reward:1060, enemies:12, boss:"文丑", troops:"河北骑兵", formation:"pincer" },
  { name:"乌巢夜火", place:"乌巢", year:"群雄试炼", reward:1080, enemies:12, boss:"淳于琼", troops:"袁军守粮队", formation:"rear" },
  { name:"仓亭追击", place:"仓亭", year:"群雄试炼", reward:1100, enemies:13, boss:"袁绍", troops:"河北大戟士" },
  { name:"黎阳争渡", place:"黎阳", year:"群雄试炼", reward:1120, enemies:12, boss:"袁谭", troops:"河北弓骑" },
  { name:"邺城攻坚", place:"邺城", year:"群雄试炼", reward:1140, enemies:13, boss:"审配", troops:"邺城守军", formation:"frontline" },
  { name:"官渡终局", place:"官渡", year:"群雄试炼", reward:1160, enemies:14, boss:"袁绍", troops:"河北精锐" },
  { name:"潼关铁骑", place:"潼关", year:"群雄试炼", reward:1180, enemies:12, boss:"马超", troops:"西凉铁骑", formation:"pincer" },
  { name:"渭南追猎", place:"渭南", year:"群雄试炼", reward:1200, enemies:13, boss:"曹操", troops:"虎豹骑" },
  { name:"合肥守城", place:"合肥", year:"群雄试炼", reward:1220, enemies:12, boss:"张辽", troops:"魏军精锐", formation:"frontline" },
  { name:"逍遥津之夜", place:"逍遥津", year:"群雄试炼", reward:1240, enemies:13, boss:"张辽", troops:"魏军突骑", formation:"pincer" },
  { name:"濡须水战", place:"濡须口", year:"群雄试炼", reward:1260, enemies:13, boss:"孙权", troops:"东吴水军", formation:"rear" },
  { name:"石亭设伏", place:"石亭", year:"群雄试炼", reward:1280, enemies:14, boss:"陆逊", troops:"东吴伏兵", formation:"pincer" },
  { name:"江陵争夺", place:"江陵", year:"群雄试炼", reward:1300, enemies:12, boss:"曹真", troops:"魏军重甲" },
  { name:"夷道鏖战", place:"夷道", year:"群雄试炼", reward:1320, enemies:13, boss:"朱然", troops:"东吴刀盾手", formation:"frontline" },
  { name:"永安烽烟", place:"永安", year:"群雄试炼", reward:1340, enemies:13, boss:"陆抗", troops:"东吴精锐" },
  { name:"南中平叛", place:"南中", year:"群雄试炼", reward:1360, enemies:14, boss:"孟获", troops:"南中藤甲兵", formation:"pincer" },
  { name:"祁山再出", place:"祁山", year:"群雄试炼", reward:1380, enemies:13, boss:"司马懿", troops:"魏军山地营" },
  { name:"卤城奇袭", place:"卤城", year:"群雄试炼", reward:1400, enemies:14, boss:"张郃", troops:"魏军先锋", formation:"frontline" },
  { name:"木门道伏击", place:"木门道", year:"群雄试炼", reward:1420, enemies:14, boss:"张郃", troops:"魏军伏兵", formation:"pincer" },
  { name:"陈仓夜袭", place:"陈仓", year:"群雄试炼", reward:1440, enemies:13, boss:"郝昭", troops:"陈仓守军", formation:"rear" },
  { name:"剑阁前哨", place:"剑阁", year:"群雄试炼", reward:1460, enemies:14, boss:"钟会", troops:"魏军攻城营", formation:"rear" },
  { name:"阴平绝径", place:"阴平", year:"群雄试炼", reward:1480, enemies:14, boss:"邓艾", troops:"魏军奇袭队", formation:"pincer" },
  { name:"绵竹死守", place:"绵竹", year:"群雄试炼", reward:1500, enemies:14, boss:"诸葛瞻", troops:"蜀汉守军", formation:"frontline" },
  { name:"成都终章", place:"成都", year:"群雄试炼", reward:1520, enemies:14, boss:"姜维", troops:"蜀汉精锐" },
  { name:"晋吴争锋", place:"长江", year:"群雄试炼", reward:1540, enemies:14, boss:"孙皓", troops:"晋军水师", formation:"pincer" },
  { name:"天下归一", place:"建业", year:"群雄试炼", reward:1560, enemies:14, boss:"司马炎", troops:"天下联军", formation:"frontline" }
];
function levelOrdinal(index) {
  const number = index + 1;
  const digits = ["零","一","二","三","四","五","六","七","八","九"];
  if (number <= 10) return number === 10 ? "第十" : `第${digits[number]}`;
  if (number < 20) return `第十${digits[number % 10]}`;
  return `第${digits[Math.floor(number / 10)]}十${number % 10 ? digits[number % 10] : ""}`;
}

const gears = [
  { name:"青钢长枪", bonus:3, type:"武器", image:"gear-qinggang-spear.svg" },
  { name:"白羽战袍", bonus:4, type:"护甲", image:"gear-white-feather-armor.svg" },
  { name:"赤兔云靴", bonus:2, type:"鞋具", image:"gear-redhare-boots.svg" },
  { name:"丈八蛇矛", bonus:7, type:"武器", image:"gear-serpent-spear.svg" },
  { name:"诸葛木牛", bonus:5, type:"器械", image:"gear-wooden-ox.svg" }
];
const gearImages = Object.fromEntries(gears.map(gear => [gear.name, gear.image]));

const spriteFiles = {
  zhaoyun:"zhaoyun.svg",
  zhugeliang:"zhugeliang.svg",
  liubei:"liubei.svg",
  zhangfei:"zhangfei.svg",
  guanyu:"guanyu.svg",
  soldier:"cao-soldier.svg",
  officer:"cao-officer.svg"
};
const SAVE_STORAGE_KEY = "sanguoSave";
const SAVE_BACKUP_FORMAT = "sanguo-chibi-fire-save";
const SAVE_SCHEMA_VERSION = 2;
function defaultSaveData() {
  return {
    version:SAVE_SCHEMA_VERSION,
    gold:160,
    selected:"zhaoyun",
    owned:["zhaoyun"],
    party:["zhaoyun"],
    unlocked:0,
    completed:[],
    equipment:[],
    soundEnabled:true
  };
}
function normalizeSaveData(candidate) {
  if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) {
    throw new Error("存档内容不是有效对象");
  }
  const result = defaultSaveData();
  const knownHeroIds = new Set(heroes.map(hero => hero.id));
  const validTypes = new Set(["武器", "护甲", "鞋具", "器械"]);
  const issues = [];

  if (Number.isSafeInteger(candidate.gold) && candidate.gold >= 0 && candidate.gold <= 1000000000) {
    result.gold = candidate.gold;
  } else if (candidate.gold !== undefined) {
    issues.push("金币数据无效，已恢复默认值");
  }
  if (typeof candidate.selected === "string" && knownHeroIds.has(candidate.selected)) {
    result.selected = candidate.selected;
  } else if (candidate.selected !== undefined) {
    issues.push("主将数据无效，已恢复默认武将");
  }
  if (Array.isArray(candidate.owned)) {
    result.owned = [...new Set(candidate.owned.filter(id => typeof id === "string" && knownHeroIds.has(id)))];
    if (result.owned.length !== candidate.owned.length) issues.push("已过滤无效武将记录");
  } else if (candidate.owned !== undefined) {
    issues.push("武将列表无效，已恢复默认队伍");
  }
  if (!result.owned.length) result.owned = ["zhaoyun"];
  if (!result.owned.includes(result.selected)) result.selected = result.owned[0];

  if (Number.isSafeInteger(candidate.unlocked) && candidate.unlocked >= 0 && candidate.unlocked < levels.length) {
    result.unlocked = candidate.unlocked;
  } else if (candidate.unlocked !== undefined) {
    issues.push("关卡进度无效，已恢复到安全范围");
  }
  if (Array.isArray(candidate.completed)) {
    result.completed = [...new Set(candidate.completed.filter(index =>
      Number.isSafeInteger(index) && index >= 0 && index < levels.length
    ))];
    if (result.completed.length !== candidate.completed.length) issues.push("已过滤无效通关记录");
  } else if (candidate.completed !== undefined) {
    issues.push("通关列表无效，已恢复为空");
  }
  if (Array.isArray(candidate.party)) {
    result.party = [...new Set(candidate.party.filter(id => typeof id === "string" && result.owned.includes(id)))].slice(0, 3);
    if (result.party.length !== candidate.party.length) issues.push("已过滤无效编队记录");
  } else if (candidate.party !== undefined) {
    issues.push("编队数据无效，已恢复默认编队");
  } else {
    result.party = [result.selected, ...result.owned.filter(id => id !== result.selected).slice(0, 2)];
  }
  if (!result.party.length) result.party = [result.selected];
  if (!result.party.includes(result.selected)) result.selected = result.party[0];
  if (typeof candidate.soundEnabled === "boolean") {
    result.soundEnabled = candidate.soundEnabled;
  } else if (candidate.soundEnabled !== undefined) {
    issues.push("音频设置无效，已恢复默认设置");
  }
  if (Array.isArray(candidate.equipment)) {
    const seenIds = new Set();
    result.equipment = candidate.equipment.slice(0, 500).reduce((items, item, index) => {
      if (!item || typeof item !== "object" || Array.isArray(item) ||
          typeof item.name !== "string" || !item.name.trim() ||
          !validTypes.has(item.type) || !Number.isFinite(item.bonus) ||
          item.bonus < 0 || item.bonus > 1000) {
        issues.push("已过滤无效装备记录");
        return items;
      }
      const baseId = typeof item.id === "string" && item.id.trim()
        ? item.id.slice(0, 80)
        : `gear-${index + 1}-${Number.isSafeInteger(item.level) ? item.level : index + 1}`;
      let id = baseId, suffix = 1;
      while (seenIds.has(id)) id = `${baseId}-${suffix++}`;
      seenIds.add(id);
      const level = Number.isSafeInteger(item.level) && item.level > 0 && item.level <= levels.length
        ? item.level : 0;
      if (item.equipped !== undefined && typeof item.equipped !== "boolean") {
        issues.push("装备状态无效，已默认穿戴");
      }
      items.push({
        id,
        name:item.name.trim().slice(0, 80),
        type:item.type,
        bonus:item.bonus,
        level,
        equipped:item.equipped !== false,
        image:gearImages[item.name] || "gear-placeholder.svg"
      });
      if (item.image && item.image !== (gearImages[item.name] || "gear-placeholder.svg")) {
        issues.push("装备图片路径已安全修正");
      }
      return items;
    }, []);
    if (candidate.equipment.length > 500) issues.push("已限制异常装备数量");
  } else if (candidate.equipment !== undefined) {
    issues.push("装备列表无效，已恢复为空");
  }
  if (candidate.version !== SAVE_SCHEMA_VERSION) issues.push("已兼容并升级旧版存档");
  result.version = SAVE_SCHEMA_VERSION;
  return { save:result, issues:[...new Set(issues)] };
}
function preserveRecoverySave(raw) {
  try {
    localStorage.setItem(`${SAVE_STORAGE_KEY}.recovery`, raw);
    return true;
  } catch {
    return false;
  }
}
function readInitialSave() {
  let raw;
  try {
    raw = localStorage.getItem(SAVE_STORAGE_KEY);
  } catch {
    return { save:defaultSaveData(), issues:["无法读取本机存储；本次进度仅保留在内存中"], persistNeeded:false };
  }
  if (!raw) return { save:defaultSaveData(), issues:[], persistNeeded:false };
  try {
    const normalized = normalizeSaveData(JSON.parse(raw));
    if (normalized.issues.length) {
      const preserved = preserveRecoverySave(raw);
      if (!preserved) normalized.issues.push("无法创建原存档恢复副本");
      return { ...normalized, persistNeeded:preserved };
    }
    return { ...normalized, persistNeeded:false };
  } catch {
    const preserved = preserveRecoverySave(raw);
    return {
      save:defaultSaveData(),
      issues:[preserved
        ? "本机存档损坏，已保留损坏副本并载入新存档"
        : "本机存档损坏，无法备份原数据；已载入新存档，请立即导出备份"],
      persistNeeded:preserved
    };
  }
}
const loadedSave = readInitialSave();
let save = loadedSave.save;
let saveStatusMessage = loadedSave.issues.join("；");
let currentLevel = 0, heroX = 12, heroY = 78, heroHp = 220, enemies = [], battleRunning = false, keys = {};
let battlePaused = false, battlePausedAt = null, battleTimeOffset = 0, battleFrameId = 0, battleFinishPending = false;
let battleCountdownActive = false, battleCountdownPaused = false, battleCountdownTimer = 0;
let battleCountdownStep = 0, battleCountdownRemaining = 700, battleCountdownDeadline = 0;
let mainSkillReadyAt = 0, minorSkillReadyAt = 0, attackReadyAt = 0, lastFrameAt = 0;
let lastCooldownRefreshAt = 0, lastCooldownDisplay = "";
let dashReadyAt = 0, dashUntil = 0, dashX = 0, dashY = 0;
let partyActors = [], partySwitchReadyAt = 0;
let soundEnabled = save.soundEnabled !== false, audioContext = null, masterGain = null, musicGain = null, effectsGain = null;
let musicTimer = 0, lastHitSoundAt = 0, musicNoiseBuffer = null, musicPhraseIndex = 0;
let audioSuspendedForVisibility = false;
const musicNodes = new Set();

const $ = id => document.getElementById(id);

function updateSaveStatus(message) {
  if (message !== undefined) saveStatusMessage = message;
  const status = $("saveStatus");
  if (!status) return;
  status.textContent = saveStatusMessage;
  status.hidden = !saveStatusMessage;
}
function persist() {
  save.version = SAVE_SCHEMA_VERSION;
  try {
    localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(save));
    if (saveStatusMessage.includes("仅保留在内存中")) updateSaveStatus("");
    return true;
  } catch {
    updateSaveStatus("无法写入本机存储；请导出存档备份并检查设备空间");
    return false;
  }
}
if (loadedSave.issues.length) updateSaveStatus();
if (loadedSave.persistNeeded) persist();
let pendingImportedSave = null, importReader = null, modalReturnFocus = null, screenReturnFocus = null;
function openAccessibleModal(modal, initialFocus) {
  modalReturnFocus = document.activeElement;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  initialFocus.focus();
}
function closeAccessibleModal(modal, restoreFocus) {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (restoreFocus && modalReturnFocus && modalReturnFocus.isConnected) modalReturnFocus.focus();
  modalReturnFocus = null;
}
function trapModalFocus(event) {
  const modal = document.querySelector(".modal.open");
  const pauseMenu = $("battlePauseMenu");
  const container = modal || (!pauseMenu.hidden ? pauseMenu : null);
  if (!container) return;
  const focusable = [...container.querySelectorAll("button:not(:disabled),[href],input:not(:disabled),[tabindex]:not([tabindex='-1'])")]
    .filter(element => !element.hidden && element.getClientRects().length);
  if (event.key === "Escape" && modal === $("saveImportModal")) {
    event.preventDefault();
    closeSaveImport(true);
    return;
  }
  if (event.key !== "Tab" || !focusable.length) return;
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (!container.contains(document.activeElement)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  } else if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
document.addEventListener("keydown", trapModalFocus, true);

function exportSave() {
  const backup = {
    format:SAVE_BACKUP_FORMAT,
    version:SAVE_SCHEMA_VERSION,
    exportedAt:new Date().toISOString(),
    save
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type:"application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `sanguo-chibi-fire-save-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  updateSaveStatus("存档备份已导出为 JSON 文件");
}
function closeSaveImport(restoreFocus) {
  if (importReader && importReader.readyState === FileReader.LOADING) importReader.abort();
  importReader = null;
  pendingImportedSave = null;
  $("saveImportFile").value = "";
  closeAccessibleModal($("saveImportModal"), restoreFocus);
}
function loadSaveImportFile(file) {
  pendingImportedSave = null;
  $("confirmSaveImport").disabled = true;
  $("saveImportProgressBar").value = 0;
  $("saveImportPreview").hidden = true;
  $("saveImportWarning").hidden = true;
  $("saveImportProgress").textContent = "正在读取存档文件…";
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    $("saveImportProgress").textContent = "文件超过 2 MB，未导入存档";
    return;
  }
  importReader = new FileReader();
  importReader.onprogress = event => {
    if (!event.lengthComputable) return;
    const percent = Math.round(event.loaded / event.total * 100);
    $("saveImportProgressBar").value = percent;
    $("saveImportProgress").textContent = `正在读取存档… ${percent}%`;
  };
  importReader.onerror = () => {
    importReader = null;
    $("saveImportProgress").textContent = "无法读取该文件，请选择有效的 JSON 存档";
  };
  importReader.onabort = () => { importReader = null; };
  importReader.onload = event => {
    importReader = null;
    $("saveImportProgressBar").value = 100;
    try {
      const parsed = JSON.parse(String(event.target.result || ""));
      const candidate = parsed && parsed.format === SAVE_BACKUP_FORMAT ? parsed.save : parsed;
      const fields = ["gold", "selected", "owned", "party", "unlocked", "completed", "equipment", "soundEnabled"];
      if (!candidate || typeof candidate !== "object" ||
          !fields.some(field => Object.prototype.hasOwnProperty.call(candidate, field))) {
        throw new Error("存档中没有可识别的游戏数据");
      }
      const normalized = normalizeSaveData(candidate);
      pendingImportedSave = normalized.save;
      $("saveImportProgress").textContent = "读取完成。请确认是否用此备份替换本机存档。";
      $("saveImportPreview").textContent =
        `备份内容：${normalized.save.gold} 金币 · 已推进至第 ${normalized.save.unlocked + 1} 关 · ` +
        `已通关 ${normalized.save.completed.length} 关 · ${normalized.save.owned.length} 名武将 · ` +
        `${normalized.save.equipment.length} 件装备`;
      $("saveImportPreview").hidden = false;
      if (normalized.issues.length) {
        $("saveImportWarning").textContent = normalized.issues.join("；");
        $("saveImportWarning").hidden = false;
      }
      $("confirmSaveImport").disabled = false;
      $("confirmSaveImport").focus();
    } catch (error) {
      $("saveImportProgress").textContent = `存档无效：${error.message}`;
    }
  };
  importReader.readAsText(file);
}
function confirmSaveImport() {
  if (!pendingImportedSave) return;
  save = pendingImportedSave;
  soundEnabled = save.soundEnabled;
  const savedLocally = persist();
  if (audioContext && audioContext.state === "running") {
    masterGain.gain.setTargetAtTime(soundEnabled ? .72 : 0, audioContext.currentTime, .04);
    if (!soundEnabled) stopAudio();
  }
  renderAudioToggle();
  renderMap();
  closeSaveImport(false);
  updateSaveStatus(savedLocally
    ? "存档已导入并保存到本机设备"
    : "存档已载入当前会话，但无法写入本机存储；请导出备份");
  focusCurrentLevel();
}
function gearTotals() {
  const totals = { weapon:0, armor:0, shoes:0, device:0 };
  save.equipment.forEach(item => {
    if (!item || item.equipped === false || !Number.isFinite(Number(item.bonus))) return;
    const key = item.type === "武器" ? "weapon"
      : item.type === "护甲" ? "armor"
      : item.type === "鞋具" ? "shoes"
      : item.type === "器械" ? "device" : null;
    if (key) totals[key] += Number(item.bonus);
  });
  return totals;
}
function combatStats(hero) {
  const gear = gearTotals();
  return {
    maxHp: hero.hp + gear.armor * 3,
    attack: hero.attack + gear.weapon * .65,
    speed: hero.speed * (1 + gear.shoes * .012),
    skillDamage: 1 + gear.device * .02,
    cooldownFactor: Math.max(.7, 1 - gear.device * .008),
    damageReduction: Math.min(.3, gear.armor * .004)
  };
}
function skillCooldownMs(hero, minor) {
  return hero[minor ? "minorSkillCd" : "skillCd"] * combatStats(hero).cooldownFactor * 1000;
}
function gearEffect(gear) {
  if (gear.type === "武器") return `攻击 +${(gear.bonus * .65).toFixed(1)}`;
  if (gear.type === "护甲") return `生命上限 +${gear.bonus * 3}，受到伤害 -${(gear.bonus * .4).toFixed(1)}%`;
  if (gear.type === "鞋具") return `移动速度 +${(gear.bonus * 1.2).toFixed(1)}%`;
  return `技能伤害 +${(gear.bonus * 2).toFixed(1)}%，技能冷却 -${(gear.bonus * .8).toFixed(1)}%`;
}
function gearImage(gear) {
  return gear.image || gearImages[gear.name] || "gear-placeholder.svg";
}
function renderGearSummary() {
  const totals = gearTotals();
  const equippedCount = save.equipment.filter(item => item && item.equipped !== false).length;
  const effects = [];
  if (totals.weapon) effects.push(`攻击 +${(totals.weapon * .65).toFixed(1)}`);
  if (totals.armor) effects.push(`生命 +${totals.armor * 3}`);
  if (totals.shoes) effects.push(`速度 +${(totals.shoes * 1.2).toFixed(1)}%`);
  if (totals.device) effects.push(`技能 +${(totals.device * 2).toFixed(1)}%`);
  $("gearRoster").textContent = save.equipment.length
    ? `已装备 ${equippedCount}/${save.equipment.length} 件${effects.length ? ` · ${effects.join(" · ")}` : " · 当前无属性加成"}`
    : "军备尚未收集，首通关卡可获装备";
}
function renderEquipment() {
  const items = save.equipment
    .map((item, index) => ({ item, index }))
    .filter(entry => entry.item && typeof entry.item === "object")
    .sort((a, b) => (Number(b.item.level) || 0) - (Number(a.item.level) || 0) || b.index - a.index);
  const equippedCount = items.filter(({ item }) => item.equipped !== false).length;
  const totals = gearTotals();
  const effects = [];
  if (totals.weapon) effects.push(`攻击 +${(totals.weapon * .65).toFixed(1)}`);
  if (totals.armor) effects.push(`生命上限 +${totals.armor * 3}`);
  if (totals.armor) effects.push(`伤害减免 ${(totals.armor * .4).toFixed(1)}%`);
  if (totals.shoes) effects.push(`移速 +${(totals.shoes * 1.2).toFixed(1)}%`);
  if (totals.device) effects.push(`技能伤害 +${(totals.device * 2).toFixed(1)}%`);
  if (totals.device) effects.push(`技能冷却 -${(totals.device * .8).toFixed(1)}%`);
  $("equipmentCount").textContent = `已装备 ${equippedCount} / ${items.length} 件`;
  $("equipmentBonuses").textContent = effects.length
    ? `当前生效：${effects.join(" · ")}`
    : "当前没有装备属性加成";
  const list = $("equipmentList");
  list.replaceChildren();
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "equipment-empty";
    empty.textContent = "军备库尚空。首次通关战役即可获得装备。";
    list.appendChild(empty);
    return;
  }
  items.forEach(({ item }) => {
    const card = document.createElement("article");
    card.className = `equipment-card${item.equipped === false ? "" : " equipped"}`;
    const heading = document.createElement("div");
    heading.className = "equipment-card-heading";
    const name = document.createElement("h3");
    name.textContent = item.name || "无名军备";
    const art = document.createElement("img");
    art.className = "equipment-art";
    art.src = gearImage(item);
    art.alt = `${item.name || "无名军备"}图鉴`;
    art.loading = "lazy";
    art.decoding = "async";
    const type = document.createElement("span");
    type.className = "equipment-type";
    type.textContent = item.type || "未知";
    heading.append(name, type);
    const source = document.createElement("p");
    source.className = "equipment-source";
    source.textContent = Number(item.level) > 0 ? `第 ${item.level} 关战利品` : "战役战利品";
    const effect = document.createElement("p");
    effect.className = "equipment-effect";
    effect.textContent = gearEffect(item);
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = item.equipped === false ? "ink-button" : "primary-button";
    toggle.textContent = item.equipped === false ? "装备" : "卸下";
    toggle.setAttribute("aria-pressed", String(item.equipped !== false));
    toggle.onclick = () => toggleEquipment(item.id);
    card.append(art, heading, source, effect, toggle);
    list.appendChild(card);
  });
}
function toggleEquipment(id) {
  const item = save.equipment.find(gear => gear && gear.id === id);
  if (!item) return;
  item.equipped = item.equipped === false;
  persist();
  renderEquipment();
  renderGearSummary();
}
function battleNow() {
  const wallNow = battlePausedAt === null ? Date.now() : battlePausedAt;
  return wallNow - battleTimeOffset;
}
const battleCountdownSteps = ["3", "2", "1", "开始！"];
function showBattleCountdownStep() {
  if (!battleCountdownActive || battlePaused || !$("battleScreen").classList.contains("active")) return;
  const number = $("battleCountdownNumber");
  number.textContent = battleCountdownSteps[battleCountdownStep];
  number.classList.toggle("is-start", battleCountdownStep === battleCountdownSteps.length - 1);
  number.classList.remove("countdown-pop");
  void number.offsetWidth;
  number.classList.add("countdown-pop");
  battleCountdownDeadline = Date.now() + battleCountdownRemaining;
  battleCountdownTimer = window.setTimeout(advanceBattleCountdown, battleCountdownRemaining);
}
function advanceBattleCountdown() {
  battleCountdownTimer = 0;
  if (!battleCountdownActive || battlePaused) return;
  if (battleCountdownStep < battleCountdownSteps.length - 1) {
    battleCountdownStep++;
    battleCountdownRemaining = 700;
    showBattleCountdownStep();
    return;
  }
  battleCountdownActive = false;
  battleCountdownPaused = false;
  $("battleCountdown").hidden = true;
  $("battleCountdown").setAttribute("aria-hidden", "true");
  $("arena").classList.remove("battle-counting");
  $("battlePauseButton").hidden = false;
  battleRunning = true;
  const startAt = battleNow();
  let follower = 0;
  partyActors.forEach(actor => {
    if (actor.hero.id === save.selected) return;
    follower++;
    actor.attackReadyAt = startAt + 700 + follower * 350;
    actor.skillReadyAt = startAt + 2800 + follower * 1500;
  });
  enemies.forEach((enemy, index) => {
    enemy.nextAttackAt = startAt + 700 + index * 320;
  });
  lastFrameAt = startAt;
  keys = {};
  renderPartyHud();
  renderAbilityCooldowns(true);
  battleFrameId = requestAnimationFrame(gameLoop);
}
function startBattleCountdown() {
  battleCountdownActive = true;
  battleCountdownPaused = false;
  battleCountdownStep = 0;
  battleCountdownRemaining = 700;
  $("battleCountdown").hidden = false;
  $("battleCountdown").setAttribute("aria-hidden", "false");
  $("battlePauseButton").hidden = true;
  $("arena").classList.add("battle-counting");
  showBattleCountdownStep();
}
function setBattlePaused(paused, automatic) {
  if ((!battleRunning && !battleCountdownActive) || paused === battlePaused) return;
  if (paused) {
    battlePaused = true;
    battlePausedAt = Date.now();
    if (battleCountdownActive) {
      battleCountdownPaused = true;
      battleCountdownRemaining = Math.max(0, battleCountdownDeadline - Date.now());
      clearTimeout(battleCountdownTimer);
      battleCountdownTimer = 0;
    }
    cancelAnimationFrame(battleFrameId);
    battleFrameId = 0;
    keys = {};
    $("arena").classList.add("battle-paused");
    $("battlePauseMenu").hidden = false;
    $("battlePauseMenu").setAttribute("aria-hidden", "false");
    $("battlePauseButton").setAttribute("aria-expanded", "true");
    if (!automatic) $("resumeBattleButton").focus();
    renderPartyHud();
    return;
  }
  battleTimeOffset += Date.now() - battlePausedAt;
  battlePausedAt = null;
  battlePaused = false;
  $("arena").classList.remove("battle-paused");
  $("battlePauseMenu").hidden = true;
  $("battlePauseMenu").setAttribute("aria-hidden", "true");
  $("battlePauseButton").setAttribute("aria-expanded", "false");
  if (!automatic) $("battlePauseButton").focus();
  resumeBackgroundAudio();
  if (battleCountdownActive) {
    battleCountdownPaused = false;
    $("battleCountdown").hidden = false;
    $("battleCountdown").setAttribute("aria-hidden", "false");
    $("battlePauseButton").hidden = true;
    showBattleCountdownStep();
    return;
  }
  renderPartyHud();
  if (battleFinishPending) {
    battleFinishPending = false;
    finishBattle(true);
    return;
  }
  lastFrameAt = battleNow();
  battleFrameId = requestAnimationFrame(gameLoop);
}
function leaveBattle() {
  if ($("resultModal").classList.contains("open")) closeAccessibleModal($("resultModal"), false);
  if (battleCountdownTimer) {
    clearTimeout(battleCountdownTimer);
    battleCountdownTimer = 0;
  }
  battleCountdownActive = false;
  battleCountdownPaused = false;
  battleCountdownRemaining = 700;
  cancelAnimationFrame(battleFrameId);
  battleFrameId = 0;
  battleRunning = false;
  battlePaused = false;
  battlePausedAt = null;
  battleFinishPending = false;
  keys = {};
  $("arena").classList.remove("battle-paused");
  $("battlePauseMenu").hidden = true;
  $("battlePauseMenu").setAttribute("aria-hidden", "true");
  $("battlePauseButton").setAttribute("aria-expanded", "false");
  $("battleCountdown").hidden = true;
  $("battleCountdown").setAttribute("aria-hidden", "true");
  $("arena").classList.remove("battle-counting");
  $("effectsLayer").replaceChildren();
  $("damageLayer").replaceChildren();
  $("enemyLayer").replaceChildren();
  $("allyLayer").replaceChildren();
  $("heroUnit").classList.remove("walking", "facing-left", "dashing", "take-hit", "swinging", "thrusting", "skill-thrust");
  $("arena").classList.remove("player-hit", "skill-flash");
  renderMap();
  showScreen("mapScreen");
  focusCurrentLevel();
}
function selectedHero() { return heroes.find(h => h.id === save.selected) || heroes[0]; }
function normalizeParty() {
  let changed = false;
  if (!Array.isArray(save.owned)) {
    save.owned = ["zhaoyun"];
    changed = true;
  }
  const owned = [...new Set(save.owned.filter(id => heroes.some(hero => hero.id === id)))];
  if (!owned.length) owned.push("zhaoyun");
  if (!Array.isArray(save.party)) {
    const leader = owned.includes(save.selected) ? save.selected : owned[0];
    save.party = [leader, ...owned.filter(id => id !== leader).slice(0, 2)];
    changed = true;
  } else {
    const party = [...new Set(save.party.filter(id => owned.includes(id)))].slice(0, 3);
    if (!party.length) party.push(owned[0]);
    if (party.length !== save.party.length || party.some((id, index) => id !== save.party[index])) changed = true;
    save.party = party;
  }
  if (!save.party.includes(save.selected)) {
    save.selected = save.party[0];
    changed = true;
  }
  if (changed) persist();
  return save.party;
}
function activePartyActor() {
  return partyActors.find(actor => actor.hero.id === save.selected) || partyActors[0];
}
function renderAudioToggle() {
  const button = $("audioToggle");
  if (!(window.AudioContext || window.webkitAudioContext)) {
    button.disabled = true;
    button.title = "此浏览器不支持网页音频";
  }
  button.textContent = soundEnabled ? "♫ 战乐开启" : "♫ 战乐关闭";
  button.classList.toggle("muted", !soundEnabled);
  button.setAttribute("aria-pressed", String(soundEnabled));
}
function createAudioContext() {
  if (audioContext) return true;
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    $("audioToggle").disabled = true;
    $("audioToggle").title = "此浏览器不支持网页音频";
    return false;
  }
  audioContext = new AudioContextConstructor();
  masterGain = audioContext.createGain();
  musicGain = audioContext.createGain();
  effectsGain = audioContext.createGain();
  const noiseLength = Math.floor(audioContext.sampleRate * .35);
  musicNoiseBuffer = audioContext.createBuffer(1, noiseLength, audioContext.sampleRate);
  const noiseChannel = musicNoiseBuffer.getChannelData(0);
  for (let i = 0; i < noiseLength; i++) noiseChannel[i] = (Math.random() * 2 - 1) * (1 - i / noiseLength);
  masterGain.gain.value = soundEnabled ? .72 : 0;
  musicGain.gain.value = .52;
  effectsGain.gain.value = .8;
  musicGain.connect(masterGain);
  effectsGain.connect(masterGain);
  masterGain.connect(audioContext.destination);
  return true;
}
function addMusicTone(frequency, start, duration, volume, type) {
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  oscillator.connect(envelope);
  envelope.connect(musicGain);
  envelope.gain.setValueAtTime(.0001, start);
  envelope.gain.exponentialRampToValueAtTime(volume, start + .025);
  envelope.gain.exponentialRampToValueAtTime(.0001, start + duration);
  oscillator.onended = () => musicNodes.delete(oscillator);
  musicNodes.add(oscillator);
  oscillator.start(start);
  oscillator.stop(start + duration + .04);
}
function addMusicHorn(frequency, start, duration, volume) {
  const filter = audioContext.createBiquadFilter();
  const envelope = audioContext.createGain();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(780, start);
  filter.frequency.linearRampToValueAtTime(1250, start + .12);
  filter.frequency.linearRampToValueAtTime(680, start + duration);
  envelope.gain.setValueAtTime(.0001, start);
  envelope.gain.linearRampToValueAtTime(volume, start + .09);
  envelope.gain.setValueAtTime(volume * .78, start + duration * .72);
  envelope.gain.exponentialRampToValueAtTime(.0001, start + duration);
  filter.connect(envelope);
  envelope.connect(musicGain);
  [0, -7].forEach(detune => {
    const oscillator = audioContext.createOscillator();
    oscillator.type = "sawtooth";
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.detune.setValueAtTime(detune, start);
    oscillator.connect(filter);
    oscillator.onended = () => musicNodes.delete(oscillator);
    musicNodes.add(oscillator);
    oscillator.start(start);
    oscillator.stop(start + duration + .04);
  });
}
function addWarDrum(start, accent) {
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(accent ? 105 : 76, start);
  oscillator.frequency.exponentialRampToValueAtTime(accent ? 42 : 38, start + .24);
  envelope.gain.setValueAtTime(.0001, start);
  envelope.gain.exponentialRampToValueAtTime(accent ? .2 : .105, start + .012);
  envelope.gain.exponentialRampToValueAtTime(.0001, start + .3);
  oscillator.connect(envelope);
  envelope.connect(musicGain);
  oscillator.onended = () => musicNodes.delete(oscillator);
  musicNodes.add(oscillator);
  oscillator.start(start);
  oscillator.stop(start + .34);

  const noise = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const noiseEnvelope = audioContext.createGain();
  noise.buffer = musicNoiseBuffer;
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(accent ? 420 : 260, start);
  noiseEnvelope.gain.setValueAtTime(.0001, start);
  noiseEnvelope.gain.exponentialRampToValueAtTime(accent ? .065 : .032, start + .008);
  noiseEnvelope.gain.exponentialRampToValueAtTime(.0001, start + .17);
  noise.connect(filter);
  filter.connect(noiseEnvelope);
  noiseEnvelope.connect(musicGain);
  noise.onended = () => musicNodes.delete(noise);
  musicNodes.add(noise);
  noise.start(start);
  noise.stop(start + .2);
}
function addWarSnare(start, accent) {
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(accent ? 205 : 170, start);
  oscillator.frequency.exponentialRampToValueAtTime(92, start + .13);
  envelope.gain.setValueAtTime(.0001, start);
  envelope.gain.exponentialRampToValueAtTime(accent ? .09 : .055, start + .006);
  envelope.gain.exponentialRampToValueAtTime(.0001, start + .18);
  oscillator.connect(envelope);
  envelope.connect(musicGain);
  oscillator.onended = () => musicNodes.delete(oscillator);
  musicNodes.add(oscillator);
  oscillator.start(start);
  oscillator.stop(start + .2);

  const noise = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const noiseEnvelope = audioContext.createGain();
  noise.buffer = musicNoiseBuffer;
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(accent ? 1250 : 980, start);
  filter.Q.setValueAtTime(.7, start);
  noiseEnvelope.gain.setValueAtTime(.0001, start);
  noiseEnvelope.gain.exponentialRampToValueAtTime(accent ? .075 : .048, start + .004);
  noiseEnvelope.gain.exponentialRampToValueAtTime(.0001, start + .14);
  noise.connect(filter);
  filter.connect(noiseEnvelope);
  noiseEnvelope.connect(musicGain);
  noise.onended = () => musicNodes.delete(noise);
  musicNodes.add(noise);
  noise.start(start);
  noise.stop(start + .17);
}
function addWarGong(start) {
  [[196, .032], [293.66, .018], [392, .01], [587.33, .006]].forEach(([frequency, volume]) => {
    addMusicTone(frequency, start, 2.2, volume, "sine");
  });
}
function scheduleMusicPhrase() {
  if (!soundEnabled || !audioContext) return;
  const start = audioContext.currentTime + .08;
  const beat = .625;
  const phraseSeconds = beat * 16;
  const bassRoots = [73.42, 65.41, 58.27, 55];
  const chordRoots = [146.83, 130.81, 116.54, 110];
  for (let bar = 0; bar < 4; bar++) {
    const barStart = start + bar * beat * 4;
    const root = chordRoots[bar];
    addMusicHorn(root, barStart, 1.8, .018);
    addMusicHorn(root * 1.5, barStart, 1.65, .014);
    for (let count = 0; count < 4; count++) {
      const at = barStart + count * beat;
      addMusicTone(bassRoots[bar] * (count % 2 ? 1.5 : 1), at, .43, .052, "triangle");
      addWarDrum(at, count === 0 || count === 2);
      if (count === 1 || count === 3) addWarSnare(at, count === 3);
    }
  }
  const melody = [
    [0, 587.33, .46], [.75, 440, .29], [1.5, 523.25, .36], [2, 587.33, .48], [3, 523.25, .3],
    [4, 698.46, .45], [5, 587.33, .32], [6, 523.25, .38], [7, 440, .38],
    [8, 392, .36], [9, 440, .32], [10, 523.25, .38], [11, 587.33, .48],
    [12, 523.25, .34], [13, 440, .34], [14, 392, .38], [15, 587.33, .62]
  ];
  melody.forEach(([position, note, volume]) => {
    addMusicHorn(note, start + position * beat, position === 15 ? .58 : .43, volume * .075);
  });
  if (musicPhraseIndex % 2 === 0) addWarGong(start);
  musicPhraseIndex++;
  musicTimer = window.setTimeout(() => {
    musicTimer = 0;
    scheduleMusicPhrase();
  }, phraseSeconds * 1000);
}
function ensureAudio() {
  if (!soundEnabled || !createAudioContext()) return false;
  if (audioContext.state === "suspended") resumeBackgroundAudio();
  if (!musicTimer) scheduleMusicPhrase();
  return true;
}
function resumeBackgroundAudio() {
  if (!soundEnabled || !audioContext || audioContext.state !== "suspended") return;
  audioContext.resume().then(() => {
    audioSuspendedForVisibility = false;
  }).catch(() => {
    updateSaveStatus("浏览器暂未恢复音频；点击战乐按钮后可重新开启");
  });
}
function suspendAudioForBackground() {
  if (!audioContext || audioContext.state !== "running") return;
  audioSuspendedForVisibility = true;
  audioContext.suspend().catch(() => {
    updateSaveStatus("浏览器未能暂停后台音频");
  });
}
function stopAudio() {
  if (musicTimer) {
    clearTimeout(musicTimer);
    musicTimer = 0;
  }
  if (!audioContext) return;
  const now = audioContext.currentTime;
  masterGain.gain.setTargetAtTime(0, now, .035);
  musicNodes.forEach(node => node.stop());
  musicNodes.clear();
}
function playTone(startFrequency, endFrequency, type, duration, volume) {
  const start = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(startFrequency, start);
  oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
  envelope.gain.setValueAtTime(.0001, start);
  envelope.gain.exponentialRampToValueAtTime(volume, start + .012);
  envelope.gain.exponentialRampToValueAtTime(.0001, start + duration);
  oscillator.connect(envelope);
  envelope.connect(effectsGain);
  oscillator.start(start);
  oscillator.stop(start + duration + .02);
}
function playImpactNoise() {
  const length = Math.floor(audioContext.sampleRate * .1);
  const buffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) channel[i] = (Math.random() * 2 - 1) * (1 - i / length);
  const noise = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const envelope = audioContext.createGain();
  noise.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.value = 1100;
  filter.Q.value = .7;
  envelope.gain.setValueAtTime(.0001, audioContext.currentTime);
  envelope.gain.exponentialRampToValueAtTime(.055, audioContext.currentTime + .006);
  envelope.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + .09);
  noise.connect(filter);
  filter.connect(envelope);
  envelope.connect(effectsGain);
  noise.start();
  noise.stop(audioContext.currentTime + .11);
}
function playSoundEffect(kind) {
  if (!soundEnabled || !ensureAudio()) return;
  if (kind === "hit") {
    const now = performance.now();
    if (lastHitSoundAt && now - lastHitSoundAt < 70) return;
    lastHitSoundAt = now;
  }
  const patterns = {
    swing: [[540, 230, "sawtooth", .14, .025]],
    hit: [[180, 72, "square", .11, .045]],
    hurt: [[105, 58, "sawtooth", .2, .045]],
    skill: [[220, 660, "triangle", .32, .035], [440, 880, "sine", .24, .018]],
    dash: [[380, 125, "triangle", .17, .022]],
    roar: [[92, 48, "sawtooth", .28, .04]],
    heal: [[440, 660, "sine", .3, .035], [587, 880, "sine", .38, .022]],
    victory: [[392, 587, "triangle", .28, .03], [523, 784, "sine", .4, .02]],
    defeat: [[260, 440, "triangle", .28, .032], [390, 590, "sine", .4, .018]]
  };
  (patterns[kind] || []).forEach(tone => playTone(...tone));
  if (kind === "hit") playImpactNoise();
}
function toggleAudio() {
  soundEnabled = !soundEnabled;
  save.soundEnabled = soundEnabled;
  persist();
  if (soundEnabled) {
    if (createAudioContext()) {
      masterGain.gain.setTargetAtTime(.72, audioContext.currentTime, .04);
      if (audioContext.state === "suspended") resumeBackgroundAudio();
      scheduleMusicPhrase();
    }
  } else {
    stopAudio();
  }
  renderAudioToggle();
}
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $(id).classList.add("active");
}
function renderWallet() { $("gold").textContent = save.gold; }

function renderMap() {
  normalizeParty();
  renderWallet();
  const map = $("levelMap");
  map.innerHTML = "";
  const rowCount = Math.ceil(levels.length / 4);
  map.style.gridTemplateRows = `repeat(${rowCount}, minmax(54px, 1fr))`;
  map.classList.toggle("extended", rowCount > 6);
  $("campaignLevelCount").textContent = `三国战役・${levels.length}关`;
  $("campaignProgress").textContent = `已通关 ${save.completed.length} / ${levels.length} 关 · 当前推进至第 ${save.unlocked + 1} 关`;
  renderGearSummary();
  levels.forEach((level,i) => {
    const b = document.createElement("button");
    b.className = "level-node";
    if (i <= save.unlocked) b.classList.add("unlocked");
    if (i === save.unlocked) b.classList.add("current");
    if (save.completed.includes(i)) b.classList.add("completed");
    const row=Math.floor(i/4),offset=i%4;
    b.style.gridColumn=String(row%2===0?offset+1:4-offset);
    b.style.gridRow=String(row+1);
    b.disabled = i > save.unlocked;
    b.title=`${level.name} · ${level.year} · ${level.place}`;
    b.setAttribute("aria-label", `第 ${i + 1} 关：${level.name}，${level.year}，${level.place}${save.completed.includes(i) ? "，已通关" : i === save.unlocked ? "，当前关卡" : i < save.unlocked ? "，已解锁" : "，未解锁"}`);
    if (i === save.unlocked) b.setAttribute("aria-current", "step");
    b.innerHTML = `<div><strong>${i+1}</strong><span>${level.year}<br>${level.name}</span></div>`;
    b.onclick = () => {
      if(i>save.unlocked)return;
      currentLevel=i;
      startBattle();
    };
    map.appendChild(b);
  });
  updateSelectedCard();
}
function focusCurrentLevel() {
  const target = $("levelMap").querySelector(".level-node.current") || $("levelMap").querySelector(".level-node.unlocked");
  if (target) target.focus();
}

function updateSelectedCard() {
  const party = normalizeParty();
  const h = selectedHero();
  const stats = combatStats(h);
  $("selectedPortrait").innerHTML = `<img src="${spriteFiles[h.id]}" alt="${h.name}人物画像">`;
  $("selectedPortrait").dataset.hero = h.id;
  $("selectedName").textContent = h.name;
  $("selectedTitle").textContent = h.title;
  $("heroStats").innerHTML = [
    ["生命", Math.round(stats.maxHp), Math.min(100,stats.maxHp/360*100)],
    ["攻击", Math.round(stats.attack), Math.min(100,stats.attack/45*100)],
    ["速度", (stats.speed*100|0)+"%", Math.min(100,stats.speed/1.3*100)]
  ].map(s => `<div class="stat"><span>${s[0]}</span><div class="stat-bar"><i style="width:${Math.min(s[2],100)}%"></i></div><strong>${typeof s[1]==="number" ? s[1] : s[1]}</strong></div>`).join("");
  $("partyRoster").textContent = `出战 ${party.length}/3：${party.map(id => heroes.find(hero => hero.id === id).name).join("、")}`;
}

function renderHeroes() {
  const party = normalizeParty();
  $("heroPartyCount").textContent = `当前队伍 ${party.length}/3 · 战场可切换操控武将`;
  $("heroCards").innerHTML = heroes.map(h => {
    const owned = save.owned.includes(h.id);
    const inParty = party.includes(h.id);
    const isLeader = save.selected === h.id;
    const effective = combatStats(h);
    const stats = `
      <div class="hero-stats">
        <div class="stat"><span>生命</span><div class="stat-bar"><i style="width:${Math.min(100,effective.maxHp/360*100)}%"></i></div><strong>${Math.round(effective.maxHp)}</strong></div>
        <div class="stat"><span>攻击</span><div class="stat-bar"><i style="width:${Math.min(100,effective.attack/45*100)}%"></i></div><strong>${Math.round(effective.attack)}</strong></div>
        <div class="stat"><span>速度</span><div class="stat-bar"><i style="width:${Math.min(100,effective.speed/1.3*100)}%"></i></div><strong>${Math.round(effective.speed*100)}%</strong></div>
      </div>`;
    return `<article class="hero-card ${owned?"owned":""} ${inParty?"in-party":""}">
      <div class="portrait" data-hero="${h.id}"><img src="${spriteFiles[h.id]}" alt="${h.name}人物画像"></div>
      <div>
        <span class="eyebrow">${inParty?(isLeader?"当前主将":"出战队员"):owned?"已招募":"未招募"}</span>
        <h3>${h.name}</h3>
        <p>${h.title}</p>
        ${stats}
        <p class="skill-copy"><strong>主技能：${h.skill}（冷却${(skillCooldownMs(h, false)/1000).toFixed(1)}秒）</strong><br>${h.skillDesc}</p>
        <p class="skill-copy"><strong>小技能：${h.minorSkill}（冷却${(skillCooldownMs(h, true)/1000).toFixed(1)}秒）</strong><br>${h.minorSkillDesc}</p>
        <div class="hero-actions">
          <button class="buy-button ${owned?"ink-button":"primary-button"}" data-hero="${h.id}" ${owned&&!inParty?"disabled":""}>
            ${owned?(inParty?(isLeader?"当前主将":"设为主将"):"尚未编队"):`招募・${h.price} 金币`}
          </button>
          ${owned?`<button class="party-toggle ink-button" data-party-toggle="${h.id}" ${!inParty&&party.length>=3||inParty&&party.length===1?"disabled":""}>${inParty?(party.length===1?"保留主将":"撤出队伍"):party.length<3?"编入队伍":"队伍已满"}</button>`:""}
        </div>
      </div>
    </article>`;
  }).join("");
  document.querySelectorAll(".buy-button[data-hero]").forEach(btn => btn.onclick = () => chooseHero(btn.dataset.hero));
  document.querySelectorAll("[data-party-toggle]").forEach(btn => btn.onclick = () => togglePartyMember(btn.dataset.partyToggle));
}

function chooseHero(id) {
  const h = heroes.find(x => x.id===id);
  const party = normalizeParty();
  if (!save.owned.includes(id)) {
    if (save.gold < h.price) { alert("金币不足，继续完成关卡获取赏金！"); return; }
    save.gold -= h.price; save.owned.push(id);
    if (party.length < 3) {
      party.push(id);
      save.selected = id;
    }
  } else if (!party.includes(id)) {
    return;
  } else {
    save.selected = id;
  }
  persist(); renderWallet(); renderHeroes(); updateSelectedCard();
}

function togglePartyMember(id) {
  const party = normalizeParty();
  if (!save.owned.includes(id)) return;
  if (party.includes(id)) {
    if (party.length === 1) return;
    save.party = party.filter(member => member !== id);
    if (save.selected === id) save.selected = save.party[0];
  } else {
    if (party.length >= 3) return;
    save.party.push(id);
  }
  persist();
  renderHeroes();
  updateSelectedCard();
}

function startBattle() {
  cancelAnimationFrame(battleFrameId);
  battleFrameId = 0;
  $("effectsLayer").replaceChildren();
  $("damageLayer").replaceChildren();
  $("enemyLayer").replaceChildren();
  $("allyLayer").replaceChildren();
  $("arena").classList.remove("player-hit", "skill-flash");
  $("heroUnit").classList.remove("walking", "facing-left", "dashing", "take-hit", "swinging", "thrusting", "skill-thrust");
  const sprites = spriteFiles;
  showScreen("battleScreen");
  if (battleCountdownTimer) clearTimeout(battleCountdownTimer);
  battleCountdownTimer = 0;
  battleCountdownActive = false;
  battleCountdownPaused = false;
  battleCountdownRemaining = 700;
  battleRunning = false;
  keys = {};
  const party = normalizeParty();
  battlePaused = false;
  battlePausedAt = null;
  battleTimeOffset = 0;
  battleFinishPending = false;
  $("battlePauseMenu").hidden = true;
  $("battlePauseMenu").setAttribute("aria-hidden", "true");
  $("battlePauseButton").setAttribute("aria-expanded", "false");
  $("battlePauseButton").hidden = true;
  $("battleCountdown").hidden = true;
  $("battleCountdown").setAttribute("aria-hidden", "true");
  $("arena").classList.remove("battle-counting");
  $("arena").classList.remove("battle-paused");
  const level = levels[currentLevel];
  heroX = 12; heroY = 78;
  arenaWidth = $("arena").clientWidth;
  $("battleLevel").textContent=levelOrdinal(currentLevel)+"关";
  $("battleName").textContent = level.name;
  $("battleLocation").textContent = `${level.year} · ${level.place}`;
  $("battleProgress").textContent = `战役进度 ${save.completed.length} / ${levels.length}`;
  $("rewardGold").textContent = level.reward;
  partyActors = party.map(id => {
    const hero = heroes.find(member => member.id === id);
    return {
      hero,
      hp: combatStats(hero).maxHp,
      x: heroX, y: heroY, el: null,
      attackReadyAt: 0, skillReadyAt: 0,
      mainSkillReadyAt: 0, minorSkillReadyAt: 0
    };
  });
  partySwitchReadyAt = 0;
  let follower = 0;
  partyActors.forEach(actor => {
    if (actor.hero.id === save.selected) return;
    follower++;
    actor.x = Math.max(3, Math.min(90, heroX + (follower === 1 ? -12 : 12)));
    actor.y = Math.max(68, Math.min($("arena").clientHeight * .42, heroY + (follower === 1 ? 52 : -44)));
    actor.attackReadyAt = battleNow() + 700 + follower * 350;
    actor.skillReadyAt = battleNow() + 2800 + follower * 1500;
  });
  const active = activePartyActor();
  heroX = active.x; heroY = active.y; heroHp = active.hp;
  renderActiveHero(active);
  $("allyLayer").innerHTML = "";
  partyActors.filter(actor => actor !== active).forEach(createAllyActorElement);
  updateHeroHealth();
  $("mainSkillName").textContent=active.hero.skill;
  $("minorSkillName").textContent=active.hero.minorSkill;
  $("skillButton").title=`${active.hero.skill}・冷却 ${(skillCooldownMs(active.hero, false)/1000).toFixed(1)} 秒`;
  $("minorSkillButton").title=`${active.hero.minorSkill}・冷却 ${(skillCooldownMs(active.hero, true)/1000).toFixed(1)} 秒`;
  createEnemies(sprites);
  battleRunning=false;
  lastFrameAt=0;
  attackReadyAt=0;
  dashReadyAt=0;
  dashUntil=0;
  $("heroUnit").classList.remove("dashing");
  mainSkillReadyAt=0;
  minorSkillReadyAt=0;
  lastCooldownRefreshAt=0;
  lastCooldownDisplay="";
  renderPartyHud(true);
  renderAbilityCooldowns(true);
  startBattleCountdown();
  $("leaveBattle").focus();
}

function renderActorAppearance(element, hero) {
  const body = element.querySelector(".unit-body");
  body.classList.remove("hero-glyph");
  body.dataset.hero = hero.id;
  if (hero.id === "zhaoyun") {
    body.innerHTML = `<svg class="hero-model zhaoyun-model" viewBox="0 0 320 300" role="img" aria-label="${hero.name}银甲骑白马"><use href="zhaoyun.svg#zhaoyun-model"></use></svg>`;
  } else {
    body.innerHTML = `<img class="hero-model" src="${spriteFiles[hero.id]}" alt="${hero.name}人物模型">`;
  }
  element.querySelector(".unit-name").textContent = hero.name;
}

function renderActiveHero(actor) {
  const stats = combatStats(actor.hero);
  const element = $("heroUnit");
  element.className = "hero-unit unit";
  element.style.left = actor.x + "%";
  element.style.bottom = actor.y + "px";
  renderActorAppearance(element, actor.hero);
  $("heroUnitName").textContent = actor.hero.name;
  $("heroHealth").style.width = Math.max(0, actor.hp / stats.maxHp * 100) + "%";
  $("mainSkillName").textContent = actor.hero.skill;
  $("minorSkillName").textContent = actor.hero.minorSkill;
  $("skillButton").title = `${actor.hero.skill}・冷却 ${(skillCooldownMs(actor.hero, false)/1000).toFixed(1)} 秒`;
  $("minorSkillButton").title = `${actor.hero.minorSkill}・冷却 ${(skillCooldownMs(actor.hero, true)/1000).toFixed(1)} 秒`;
}

function createAllyActorElement(actor) {
  const element = document.createElement("div");
  element.className = "unit hero-unit ally-unit";
  element.innerHTML = `<div class="health"><span></span></div><div class="unit-name"></div><div class="unit-body"></div><span class="hero-sword" aria-hidden="true"><i></i></span>`;
  renderActorAppearance(element, actor.hero);
  actor.el = element;
  $("allyLayer").appendChild(element);
  updateAllyElement(actor);
  return element;
}

function updateAllyElement(actor) {
  if (!actor.el) return;
  actor.el.style.left = actor.x + "%";
  actor.el.style.bottom = actor.y + "px";
  actor.el.style.setProperty("--depth-scale", String(Math.max(.78, 1 - (actor.y - 70) * .0011)));
  actor.el.style.zIndex = String(Math.round(40 - actor.y * .08));
  actor.el.querySelector(".health span").style.width = Math.max(0, actor.hp / combatStats(actor.hero).maxHp * 100) + "%";
  actor.el.classList.toggle("defeated", actor.hp <= 0);
}

function renderPartyHud(force) {
  const slots = $("partySwitchSlots");
  const ids = partyActors.map(actor => actor.hero.id).join(",");
  if (force || slots.dataset.partyIds !== ids) {
    slots.dataset.partyIds = ids;
    slots.innerHTML = partyActors.map((actor, index) =>
      `<button class="party-slot" type="button" data-party-slot="${index}" aria-label="${actor.hero.name}，数字键 ${index + 1} 切换">
        <kbd>${index + 1}</kbd><strong>${actor.hero.name}</strong><span class="party-health"><i></i></span><small></small>
      </button>`
    ).join("");
    slots.querySelectorAll("[data-party-slot]").forEach(button => {
      button.onclick = () => switchPartyMember(Number(button.dataset.partySlot));
    });
  }
  const now = battleNow();
  const cooldown = Math.max(0, Math.ceil((partySwitchReadyAt - now) / 1000));
  partyActors.forEach((actor, index) => {
    const button = slots.querySelector(`[data-party-slot="${index}"]`);
    button.classList.toggle("active", actor.hero.id === save.selected);
    button.setAttribute("aria-pressed", String(actor.hero.id === save.selected));
    button.disabled = !battleRunning || battlePaused || actor.hero.id === save.selected || actor.hp <= 0 || partySwitchReadyAt > now;
    button.querySelector(".party-health i").style.width = Math.max(0, actor.hp / combatStats(actor.hero).maxHp * 100) + "%";
    button.querySelector("small").textContent = actor.hp <= 0 ? "阵亡" : actor.hero.id === save.selected ? "玩家操控" : cooldown ? `AI托管 · ${cooldown}秒后` : "AI托管 · 可切换";
  });
  $("partySwitchStatus").textContent = cooldown
    ? `切换冷却 ${cooldown} 秒`
    : partyActors.length > 1 ? "点击武将或按 1–3 切换 · 冷却 5 秒" : "招募武将后可组成三人小队";
}

function switchPartyMember(index, automatic) {
  const target = partyActors[index];
  const outgoing = activePartyActor();
  const now = battleNow();
  if (!battleRunning || battlePaused || !target || target === outgoing || target.hp <= 0) return;
  if (!automatic && partySwitchReadyAt > now) return;
  outgoing.x = heroX; outgoing.y = heroY; outgoing.hp = heroHp;
  outgoing.attackReadyAt = attackReadyAt;
  outgoing.mainSkillReadyAt = mainSkillReadyAt;
  outgoing.minorSkillReadyAt = minorSkillReadyAt;
  outgoing.skillReadyAt = mainSkillReadyAt;
  createAllyActorElement(outgoing);
  if (outgoing.hp <= 0) outgoing.el.classList.add("defeated");
  if (target.el) target.el.remove();
  target.el = null;
  save.selected = target.hero.id;
  heroX = target.x; heroY = target.y; heroHp = target.hp;
  attackReadyAt = target.attackReadyAt;
  mainSkillReadyAt = Math.max(target.mainSkillReadyAt, target.skillReadyAt);
  minorSkillReadyAt = target.minorSkillReadyAt;
  dashUntil = 0;
  $("heroUnit").classList.remove("dashing");
  renderActiveHero(target);
  updateHeroHealth();
  partySwitchReadyAt = now + 5000;
  persist();
  renderPartyHud();
  showDamageNumber(`上阵：${target.hero.name}`, heroX, heroY + 150, "heal");
  renderAbilityCooldowns();
}

function createEnemies(sprites) {
  $("enemyLayer").innerHTML="";
  enemies=[];
  const level=levels[currentLevel];
  for(let i=0;i<level.enemies;i++){
    const el=document.createElement("div");
    const boss=i===level.enemies-1;
    const role=boss?"commander":i%4===1?"shield":i%3===0?"elite":"lancer";
    const columns=Math.ceil(level.enemies/2);
    const row=level.enemies<=3?0:Math.floor(i/columns);
    const flank=level.formation==="pincer"&&i%2===1;
    const x=level.enemies<=3?57+i*14
      :level.formation==="pincer"
        ?(flank?6+Math.floor(i/2)*8:58+Math.floor(i/2)*5)
        :level.formation==="frontline"
          ?45+(i%columns)*(42/Math.max(columns-1,1))
          :56+(i%columns)*(29/Math.max(columns-1,1));
    const y=78+row*42+(i%2)*10+(level.formation==="rear"?35:0);
    el.className="unit enemy-unit "+(boss?"boss":(i%3===0?"strong":""));
    el.style.left=x+"%";
    el.style.bottom=y+"px";
    el.style.setProperty("--depth-scale",String(Math.max(.78,1-(y-70)*.0011)));
    el.style.zIndex=String(Math.round(40-y*.08));
    const enemyName=boss?(currentLevel===0?"曹军校尉":level.boss):(level.troops||"曹军士卒");
    const model=boss?sprites.officer:sprites.soldier;
    el.innerHTML=`<div class="health"><span></span></div><div class="unit-name">${enemyName}</div><div class="unit-body"><img class="enemy-model" src="${model}" alt="${enemyName}"></div>`;
    $("enemyLayer").appendChild(el);
    const scaledLevel=Math.min(currentLevel,31)+Math.max(0,currentLevel-31)*.5;
    const hp=(48+scaledLevel*9)*(boss?2.2:(i%3===0?1.25:1));
    enemies.push({
      el,hp,maxHp:hp,x,y,alive:true,
      boss,role,strong:!boss&&i%3===0,
      nextAttackAt:battleNow()+700+i*320,
      windupUntil:0,
      stunnedUntil:0,
      orbitX:Math.cos(i/level.enemies*Math.PI*2)*12,
      laneOffset:Math.sin(i/level.enemies*Math.PI*2)*60
    });
  }
}

function updateHeroHealth(){
  $("heroHealth").style.width=Math.max(0,heroHp/combatStats(selectedHero()).maxHp*100)+"%";
}

function gameLoop(){
  if(!battleRunning)return;
  if(battlePaused)return;
  const now=battleNow();
  const delta=Math.min(now-(lastFrameAt||now),40);
  lastFrameAt=now;
  const h=selectedHero();
  const stats=combatStats(h);
  const frameScale=delta/16.67;
  const previousX=heroX,previousY=heroY;
  if(now<dashUntil){
    if(dashX<0)$("heroUnit").classList.add("facing-left");
    else if(dashX>0)$("heroUnit").classList.remove("facing-left");
    heroX=Math.max(3,Math.min(90,heroX+dashX*.045*delta));
    heroY+=dashY*.45*delta;
  }else{
    const moveX = Number(Boolean(keys.d)) - Number(Boolean(keys.a));
    const moveY = Number(Boolean(keys.w)) - Number(Boolean(keys.s));
    const diagonalScale = moveX && moveY ? Math.SQRT1_2 : 1;
    if(keys.a&&!keys.d)$("heroUnit").classList.add("facing-left");
    else if(keys.d&&!keys.a)$("heroUnit").classList.remove("facing-left");
    if(keys.a)heroX=Math.max(3,heroX-stats.speed*.42*frameScale*diagonalScale);
    if(keys.d)heroX=Math.min(90,heroX+stats.speed*.42*frameScale*diagonalScale);
    if(keys.w)heroY+=stats.speed*1.8*frameScale*diagonalScale;
    if(keys.s)heroY-=stats.speed*1.8*frameScale*diagonalScale;
  }
  heroY=Math.max(68,Math.min($("arena").clientHeight*.42,heroY));
  $("heroUnit").classList.toggle("walking",h.id==="zhaoyun"&&(Math.abs(heroX-previousX)+Math.abs(heroY-previousY)>.01));
  $("heroUnit").style.left=heroX+"%";
  $("heroUnit").style.bottom=heroY+"px";
  $("heroUnit").style.setProperty("--depth-scale",String(Math.max(.78,1-(heroY-70)*.0011)));
  $("heroUnit").style.zIndex=String(Math.round(40-heroY*.08));
  syncActivePartyActor();
  partyActors.forEach(actor => {
    if (actor.hero.id !== save.selected) updateAllyActor(actor, now, delta);
  });
  renderAbilityCooldowns();

  enemies.forEach(e=>{
    if(!e.alive)return;
    updateEnemy(e,now,delta);
  });
  battleFrameId=requestAnimationFrame(gameLoop);
}

function syncActivePartyActor() {
  const actor = activePartyActor();
  if (!actor) return;
  actor.x = heroX; actor.y = heroY; actor.hp = heroHp;
  actor.attackReadyAt = attackReadyAt;
  actor.mainSkillReadyAt = mainSkillReadyAt;
  actor.minorSkillReadyAt = minorSkillReadyAt;
  actor.skillReadyAt = mainSkillReadyAt;
}

function nearestPartyTarget(enemy) {
  let nearest = null, distance = Infinity;
  partyActors.forEach(actor => {
    if (actor.hp <= 0) return;
    const x = actor.hero.id === save.selected ? heroX : actor.x;
    const y = actor.hero.id === save.selected ? heroY : actor.y;
    const d = Math.hypot((x - enemy.x) * 4, y - enemy.y);
    if (d < distance) {
      distance = d;
      nearest = { actor, x, y };
    }
  });
  return nearest;
}

function nearestEnemyForActor(actor) {
  let nearest = null, distance = Infinity;
  enemies.forEach(enemy => {
    if (!enemy.alive) return;
    const d = Math.hypot((enemy.x - actor.x) * 4, enemy.y - actor.y);
    if (d < distance) {
      distance = d;
      nearest = { enemy, distance: d };
    }
  });
  return nearest;
}

function useAllySkill(actor, target, now) {
  const hero = actor.hero;
  const stats = combatStats(hero);
  if (hero.skillMode === "heal") {
    if (actor.hp >= stats.maxHp * .72) return false;
    const healed = Math.min(stats.maxHp - actor.hp, Math.round(stats.maxHp * .35));
    actor.hp += healed;
    actor.skillReadyAt = now + skillCooldownMs(hero, false);
    updateAllyElement(actor);
    renderPartyHud();
    showDamageNumber("+" + healed, actor.x, actor.y + 150, "heal");
    playSoundEffect("heal");
    return true;
  }
  let targets = [];
  if (hero.skillMode === "all") targets = enemies.filter(enemy => enemy.alive);
  else if (hero.skillMode === "single") targets = target ? [target.enemy] : [];
  else if (hero.skillMode === "sweep" || hero.skillMode === "roar") {
    targets = enemies.filter(enemy => enemy.alive &&
      Math.abs(enemy.x - actor.x) <= hero.skillRange &&
      Math.abs(enemy.y - actor.y) <= hero.skillLane);
  }
  if (!targets.length) return false;
  actor.skillReadyAt = now + skillCooldownMs(hero, false);
  playHeroAttack(hero.skillMode === "sweep" ? "swinging" : "skill-thrust", actor.el);
  playSoundEffect(hero.skillMode === "roar" ? "roar" : "skill");
  targets.forEach(enemy => {
    spawnSlashEffect(enemy, hero.skillMode === "sweep" ? "special" : "quick", actor);
    if (hero.skillMode === "roar") {
      spawnSkillRing(enemy);
      enemy.stunnedUntil = now + hero.stunDuration;
      enemy.el.classList.add("stunned");
    }
    damageEnemy(enemy, stats.attack * hero.skillDamage * stats.skillDamage * .32, "main", actor);
  });
  return true;
}

function updateAllyActor(actor, now, delta) {
  if (actor.hp <= 0 || !actor.el) return;
  const result = nearestEnemyForActor(actor);
  if (!result) return;
  const previousX = actor.x, previousY = actor.y;
  const target = result.enemy;
  const dx = target.x - actor.x;
  const dy = target.y - actor.y;
  const destinationX = target.x + (dx < 0 ? 11 : -11);
  const destinationY = target.y;
  const stats = combatStats(actor.hero);
  const speed = .018 * stats.speed * delta;
  if (Math.abs(destinationX - actor.x) > 1) {
    actor.x += Math.sign(destinationX - actor.x) * Math.min(Math.abs(destinationX - actor.x), speed);
  }
  if (Math.abs(destinationY - actor.y) > 12) {
    actor.y += Math.sign(destinationY - actor.y) * Math.min(Math.abs(destinationY - actor.y), .055 * delta);
  }
  actor.x = Math.max(3, Math.min(90, actor.x));
  actor.y = Math.max(68, Math.min($("arena").clientHeight * .42, actor.y));
  actor.el.classList.toggle("walking", actor.hero.id === "zhaoyun" && (Math.abs(actor.x - previousX) + Math.abs(actor.y - previousY) > .01));
  actor.el.classList.toggle("facing-left", dx < 0);
  actor.el.style.setProperty("--facing", dx < 0 ? "-1" : "1");
  updateAllyElement(actor);

  const closeEnough = Math.abs(dx) < 18 && Math.abs(dy) < 78;
  if (now >= actor.skillReadyAt && useAllySkill(actor, result, now)) return;
  if (closeEnough && now >= actor.attackReadyAt) {
    actor.attackReadyAt = now + 1500;
    playHeroAttack("swinging", actor.el);
    spawnSlashEffect(target, "quick", actor);
    damageEnemy(target, stats.attack * .32, "normal", actor);
  }
}

function damagePartyActor(actor, amount) {
  const stats = combatStats(actor.hero);
  const actualDamage = amount * (1 - stats.damageReduction);
  actor.hp = Math.max(0, actor.hp - actualDamage);
  const isActive = actor.hero.id === save.selected;
  if (isActive) {
    heroHp = actor.hp;
    updateHeroHealth();
  } else {
    updateAllyElement(actor);
  }
  renderPartyHud();
  playHeroHurt(isActive ? $("heroUnit") : actor.el);
  showDamageNumber("-" + Math.round(actualDamage), actor.x, actor.y + 158, stats.damageReduction ? "player-guard" : "player-damage");
  if (actor.hp > 0) return;
  if (!isActive) return;
  const replacement = partyActors.find(member => member !== actor && member.hp > 0);
  if (replacement) switchPartyMember(partyActors.indexOf(replacement), true);
  else finishBattle(false);
}

function updateEnemy(enemy,now,delta){
  if(enemy.stunnedUntil>now){
    enemy.el.classList.add("stunned");
    if(enemy.windupUntil){
      enemy.windupUntil=0;
      enemy.el.classList.remove("winding-up");
    }
    return;
  }
  enemy.el.classList.remove("stunned");
  const target=nearestPartyTarget(enemy);
  if(!target)return;
  const dx=target.x-enemy.x;
  const targetY=Math.max(68,Math.min($("arena").clientHeight*.42,target.y+enemy.laneOffset));
  const lane=enemy.y-targetY;
  if(enemy.windupUntil){
    if(now<enemy.windupUntil)return;
    enemy.windupUntil=0;
    enemy.el.classList.remove("winding-up");
    enemy.nextAttackAt=now+1450;
    if(target.actor.hero.id===save.selected&&now<dashUntil){
      showDamageNumber("闪避",target.x+5,target.y+158,"dodge");
    }else if(Math.abs(target.x-enemy.x)<18&&Math.abs(target.y-enemy.y)<78){
      const scaledLevel=Math.min(currentLevel,31)+Math.max(0,currentLevel-31)*.5;
      const damage=(7+scaledLevel*.55)*(enemy.boss?1.8:enemy.strong?1.3:1);
      damagePartyActor(target.actor,damage);
    }else{
      showDamageNumber("闪避",target.x+5,target.y+158,"dodge");
    }
    return;
  }

  if(now>=enemy.nextAttackAt&&Math.abs(dx)<20&&Math.abs(lane)<82){
    enemy.windupUntil=now+(enemy.boss?780:620);
    enemy.el.classList.add("winding-up");
    return;
  }

  const moveX=0.009*delta*(enemy.boss?1.1:1);
  const desiredX=Math.max(3,Math.min(90,target.x+enemy.orbitX));
  const gap=desiredX-enemy.x;
  if(Math.abs(gap)>1.2)enemy.x+=Math.sign(gap)*Math.min(Math.abs(gap),moveX);
  const moveY=0.085*delta;
  if(Math.abs(targetY-enemy.y)>8)enemy.y+=Math.sign(targetY-enemy.y)*Math.min(Math.abs(targetY-enemy.y),moveY);
  enemy.el.style.left=enemy.x+"%";
  enemy.el.style.bottom=enemy.y+"px";
  enemy.el.style.setProperty("--depth-scale",String(Math.max(.78,1-(enemy.y-70)*.0011)));
  enemy.el.style.zIndex=String(Math.round(40-enemy.y*.08));
}

function showDamageNumber(text,x,y,variant){
  const damage=document.createElement("div");
  damage.className=`damage ${variant||""}`;
  damage.textContent=text;
  damage.style.left=x+"%";
  damage.style.bottom=y+"px";
  $("damageLayer").appendChild(damage);
  setTimeout(()=>damage.remove(),700);
}

function nearestEnemy(){
  let nearest=null,dist=999;
  enemies.forEach(e=>{
    if(!e.alive)return;
    if(Math.abs(e.y-heroY)>78)return;
    const d=Math.abs(e.x-heroX);
    if(d<dist){dist=d;nearest=e;}
  });
  return nearest?{enemy:nearest,distance:dist}:null;
}

function attack(){
  if(!battleRunning||battlePaused||battleNow()<attackReadyAt)return;
  attackReadyAt=battleNow()+280;
  const h=selectedHero();
  const stats=combatStats(h);
  const result=nearestEnemy();
  playHeroAttack("swinging");
  playSoundEffect("swing");
  const target=result && result.distance<16 ? result.enemy : null;
  spawnSlashEffect(target,"quick");
  if(target){
    damageEnemy(target,stats.attack,"normal");
  }
}

function mainSkill(){
  if(!battleRunning||battlePaused||battleNow()<mainSkillReadyAt)return;
  const h=selectedHero();
  const stats=combatStats(h);
  if(h.skillMode==="heal"&&heroHp>=stats.maxHp){
    showDamageNumber("气血充盈",heroX+5,heroY+158,"heal");
    return;
  }
  mainSkillReadyAt=battleNow()+skillCooldownMs(h, false);
  playHeroAttack(h.id==="guanyu"?"swinging":"skill-thrust");
  playSoundEffect(h.skillMode==="heal"?"heal":h.skillMode==="roar"?"roar":"skill");
  pulseArena();
  if(h.skillMode==="single"){
    const result=nearestEnemy();
    spawnSlashEffect(result?result.enemy:null,"special");
    if(result){damageEnemy(result.enemy,stats.attack*h.skillDamage*stats.skillDamage,"main");}
  }else if(h.skillMode==="all"){
    enemies.forEach(e=>{if(e.alive){spawnSkillRing(e);damageEnemy(e,stats.attack*h.skillDamage*stats.skillDamage,"main");}});
  }else if(h.skillMode==="sweep"||h.skillMode==="roar"){
    const now=battleNow();
    enemies.forEach(e=>{
      if(!e.alive||Math.abs(e.x-heroX)>h.skillRange||Math.abs(e.y-heroY)>h.skillLane)return;
      spawnSlashEffect(e,h.skillMode==="sweep"?"special":"quick");
      if(h.skillMode==="roar"){
        spawnSkillRing(e);
        e.stunnedUntil=now+h.stunDuration;
        e.el.classList.add("stunned");
        showDamageNumber("震慑",e.x,e.y+178,"dodge");
      }
      damageEnemy(e,stats.attack*h.skillDamage*stats.skillDamage,"main");
    });
  }else if(h.skillMode==="heal"){
    const healed=Math.min(stats.maxHp-heroHp,Math.round(stats.maxHp*.35));
    heroHp+=healed;
    updateHeroHealth();
    renderPartyHud();
    showDamageNumber("+"+healed,heroX+5,heroY+158,"heal");
  }
}

function minorSkill(){
  if(!battleRunning||battlePaused||battleNow()<minorSkillReadyAt)return;
  const h=selectedHero();
  const stats=combatStats(h);
  minorSkillReadyAt=battleNow()+skillCooldownMs(h, true);
  playHeroAttack("swinging");
  playSoundEffect("swing");
  const result=nearestEnemy();
  const target=result && result.distance<(h.minorRange||24) ? result.enemy : null;
  spawnSlashEffect(target,"quick");
  if(target)damageEnemy(target,stats.attack*h.minorSkillDamage*stats.skillDamage,"minor");
}

function dash(){
  if(!battleRunning||battlePaused||battleNow()<dashReadyAt)return;
  let x=(keys.d?1:0)-(keys.a?1:0);
  let y=(keys.w?1:0)-(keys.s?1:0);
  if(x===0&&y===0){
    const target=nearestEnemy();
    if(target){
      const direction=target.distance<24?-1:1;
      x=(target.enemy.x-heroX)*direction;
      y=(target.enemy.y-heroY)*direction/10;
    }else{
      x=1;
    }
  }
  if(heroX<=3.5&&x<0)x=-x;
  if(heroX>=89&&x>0)x=-x;
  if(heroY<=70&&y<0)y=-y;
  if(heroY>=$("arena").clientHeight*.42-2&&y>0)y=-y;
  const length=Math.hypot(x,y)||1;
  dashX=x/length;
  dashY=y/length;
  const now=battleNow();
  dashUntil=now+220;
  dashReadyAt=now+3200;
  playSoundEffect("dash");
  $("heroUnit").classList.add("dashing");
  setTimeout(()=>$("heroUnit").classList.remove("dashing"),240);
  renderAbilityCooldowns();
}

function renderAbilityCooldowns(force){
  const now=battleNow();
  if(!force&&now-lastCooldownRefreshAt<250)return;
  lastCooldownRefreshAt=now;
  const main=Math.max(0,Math.ceil((mainSkillReadyAt-now)/1000));
  const minor=Math.max(0,Math.ceil((minorSkillReadyAt-now)/1000));
  const dodge=Math.max(0,Math.ceil((dashReadyAt-now)/1000));
  const switchCooldown=Math.max(0,Math.ceil((partySwitchReadyAt-now)/1000));
  const display=[main,minor,dodge,switchCooldown,save.selected].join(":");
  if(display===lastCooldownDisplay)return;
  lastCooldownDisplay=display;
  $("mainSkillCooldown").textContent=main?`${main}秒`:"就绪";
  $("minorSkillCooldown").textContent=minor?`${minor}秒`:"就绪";
  $("dashCooldown").textContent=dodge?`${dodge}秒`:"就绪";
  $("skillButton").classList.toggle("cooling",main>0);
  $("minorSkillButton").classList.toggle("cooling",minor>0);
  $("dashButton").classList.toggle("cooling",dodge>0);
  $("skillButton").classList.toggle("ready",main===0);
  $("minorSkillButton").classList.toggle("ready",minor===0);
  $("dashButton").classList.toggle("ready",dodge===0);
  const active = activePartyActor();
  if (active) {
    active.attackReadyAt = attackReadyAt;
    active.mainSkillReadyAt = mainSkillReadyAt;
    active.minorSkillReadyAt = minorSkillReadyAt;
    active.skillReadyAt = mainSkillReadyAt;
  }
  renderPartyHud();
}

function playHeroAttack(animationClass,element){
  const hero=element||$("heroUnit");
  hero.classList.remove("swinging","thrusting","skill-thrust");
  void hero.offsetWidth;
  hero.classList.add(animationClass);
  setTimeout(()=>hero.classList.remove(animationClass),animationClass==="skill-thrust"?420:320);
}

function playHeroHurt(element){
  const hero=element||$("heroUnit");
  hero.classList.remove("take-hit");
  void hero.offsetWidth;
  hero.classList.add("take-hit");
  setTimeout(()=>hero.classList.remove("take-hit"),260);
  pulseArena("hurt");
  playSoundEffect("hurt");
}

function pulseArena(kind){
  const arena=$("arena");
  const className=kind==="hurt"?"player-hit":"skill-flash";
  arena.classList.remove(className);
  void arena.offsetWidth;
  arena.classList.add(className);
  setTimeout(()=>arena.classList.remove(className),kind==="hurt"?220:450);
}

function spawnSlashEffect(enemy,variant,attacker){
  const sourceX=attacker?attacker.x:heroX;
  const sourceY=attacker?attacker.y:heroY;
  const effect=document.createElement("div");
  effect.className=`battle-effect slash-effect ${variant==="special"?"special":"quick"}`;
  if(enemy&&enemy.x<sourceX)effect.classList.add("facing-left");
  effect.style.left=`${enemy?enemy.x:Math.min(sourceX+12,92)}%`;
  effect.style.bottom=`${(enemy?enemy.y:sourceY)+112}px`;
  $("effectsLayer").appendChild(effect);
  setTimeout(()=>effect.remove(),400);
}

function spawnSkillRing(enemy){
  const effect=document.createElement("div");
  effect.className="battle-effect skill-ring";
  effect.style.left=`${enemy.x-5}%`;
  effect.style.bottom=`${enemy.y+95}px`;
  $("effectsLayer").appendChild(effect);
  setTimeout(()=>effect.remove(),650);
}

function spawnHitParticles(enemy,variant){
  const count=variant==="main"?8:5;
  for(let i=0;i<count;i++){
    const angle=(Math.PI*2*i/count)+Math.random()*.35;
    const distance=14+Math.random()*22;
    const particle=document.createElement("div");
    particle.className=`battle-effect hit-particle ${variant||""}`;
    particle.style.left=enemy.x+"%";
    particle.style.bottom=(enemy.y+120)+"px";
    particle.style.setProperty("--dx",Math.cos(angle)*distance+"px");
    particle.style.setProperty("--dy",Math.sin(angle)*distance+"px");
    $("effectsLayer").appendChild(particle);
    setTimeout(()=>particle.remove(),420);
  }
}

function damageEnemy(enemy,amount,variant,attacker){
  if(!enemy.alive)return;
  enemy.hp-=amount;
  playSoundEffect("hit");
  spawnHitParticles(enemy,variant);
  const spark=document.createElement("div");
  spark.className=`battle-effect hit-spark ${variant||"normal"}`;
  spark.style.left=`${enemy.x}%`;
  spark.style.bottom=`${enemy.y+125}px`;
  $("effectsLayer").appendChild(spark);
  setTimeout(()=>spark.remove(),420);
  enemy.el.classList.remove("take-hit");
  void enemy.el.offsetWidth;
  enemy.el.classList.add("take-hit");
  setTimeout(()=>enemy.el.classList.remove("take-hit"),220);
  showDamageNumber("-"+Math.round(amount),enemy.x,enemy.y+150,attacker?"ally-damage":"");
  enemy.el.querySelector(".health span").style.width=Math.max(0,enemy.hp/enemy.maxHp*100)+"%";
  if(enemy.hp<=0){
    enemy.alive=false;
    playSoundEffect("defeat");
    enemy.el.animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(35px)"}],{duration:300}).onfinish=()=>enemy.el.remove();
  }
  if(enemies.every(e=>!e.alive))setTimeout(()=>{
    if(!battleRunning)return;
    if(battlePaused)battleFinishPending=true;
    else finishBattle(true);
  },350);
}

function finishBattle(won){
  if(!battleRunning)return;
  battleRunning=false;
  playSoundEffect(won?"victory":"defeat");
  if(won){
    const firstClear=!save.completed.includes(currentLevel);
    let rewardGear=null;
    if(firstClear){
      save.completed.push(currentLevel); save.gold+=levels[currentLevel].reward;
      if(currentLevel===save.unlocked && save.unlocked<levels.length-1)save.unlocked++;
      rewardGear={
        ...gears[currentLevel%gears.length],
        id:`gear-${save.equipment.length+1}-${currentLevel+1}`,
        equipped:true,
        level:currentLevel+1
      };
      save.equipment.push(rewardGear);
    }
    persist();
    $("resultMark").textContent="胜";
    $("resultKicker").textContent=firstClear?"首通奖励":"关卡完成";
    $("resultTitle").textContent=levels[currentLevel].name+"已破";
    $("lootBox").innerHTML=firstClear
      ? `<strong>获得金币　◆ ${levels[currentLevel].reward}</strong><br><span>装备　${rewardGear.name}　＋${rewardGear.bonus}</span><br><span class="gear-effect">${gearEffect(rewardGear)}</span>`
      : "<strong>本关已领取首通赏金与装备</strong><br><span>再次挑战可磨练阵容，但不会重复获得首通奖励。</span>";
    $("nextLevel").style.display=currentLevel<levels.length-1?"block":"none";
  }else{
    $("resultMark").textContent="败";
    $("resultKicker").textContent="战局未定";
    $("resultTitle").textContent="再整军势";
    $("lootBox").innerHTML="<strong>损兵后可重新挑战本关</strong>";
    $("nextLevel").style.display="none";
  }
  openAccessibleModal($("resultModal"),won&&currentLevel<levels.length-1?$("nextLevel"):$("resultMap"));
}

$("openHeroes").onclick=()=>{screenReturnFocus=$("openHeroes");renderHeroes();showScreen("heroScreen");$("closeHeroes").focus();};
$("openEquipment").onclick=()=>{screenReturnFocus=$("openEquipment");renderEquipment();showScreen("equipmentScreen");$("closeEquipment").focus();};
$("audioToggle").onclick=toggleAudio;
$("closeHeroes").onclick=()=>{renderMap();showScreen("mapScreen");if(screenReturnFocus)screenReturnFocus.focus();};
$("closeEquipment").onclick=()=>{renderMap();showScreen("mapScreen");if(screenReturnFocus)screenReturnFocus.focus();};
$("saveImportFile").addEventListener("change",event=>{
  openAccessibleModal($("saveImportModal"),$("cancelSaveImport"));
  loadSaveImportFile(event.target.files && event.target.files[0]);
});
$("cancelSaveImport").onclick=()=>closeSaveImport(true);
$("confirmSaveImport").onclick=confirmSaveImport;
$("leaveBattle").onclick=leaveBattle;
$("battlePauseButton").onclick=()=>setBattlePaused(!battlePaused);
$("resumeBattleButton").onclick=()=>setBattlePaused(false);
$("exitPausedBattleButton").onclick=leaveBattle;
$("attackButton").onclick=attack;
$("skillButton").onclick=mainSkill;
$("minorSkillButton").onclick=minorSkill;
$("dashButton").onclick=dash;
$("arena").addEventListener("mousedown",event=>{
  if(event.button!==0||event.target.closest(".controls-panel,.party-hud,.battle-pause-button,.battle-pause-overlay,.battle-countdown,.battle-hud"))return;
  event.preventDefault();
  attack();
});
$("resultMap").onclick=()=>{
  closeAccessibleModal($("resultModal"),false);
  renderMap();
  showScreen("mapScreen");
  focusCurrentLevel();
};
$("nextLevel").onclick=()=>{
  closeAccessibleModal($("resultModal"),false);
  currentLevel=Math.min(currentLevel+1,levels.length-1);
  startBattle();
};
document.querySelectorAll("[data-move]").forEach(button=>{
  const key=button.dataset.move;
  const begin=e=>{e.preventDefault();if(battleRunning&&!battlePaused)keys[key]=true;};
  const end=e=>{e.preventDefault();keys[key]=false;};
  button.addEventListener("pointerdown",begin);
  button.addEventListener("pointerup",end);
  button.addEventListener("pointercancel",end);
  button.addEventListener("pointerleave",end);
});
document.addEventListener("pointerdown",event=>{
  if(!event.target.closest("#audioToggle"))ensureAudio();
},{capture:true,once:true});
window.addEventListener("keydown",e=>{
  ensureAudio();
  if(e.key==="Escape"&&(battleRunning||battleCountdownActive)){
    e.preventDefault();
    setBattlePaused(!battlePaused);
    return;
  }
  const isEditingTarget=e.target instanceof Element&&e.target.closest("input,textarea,select,[contenteditable='true']");
  if(!battleRunning||battlePaused||document.querySelector(".modal.open")||
      !$("battlePauseMenu").hidden||isEditingTarget)return;
  const keyMap={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d"};
  const key=keyMap[e.key]||e.key.toLowerCase();
  if(["w","a","s","d","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(key)||e.code==="Space")e.preventDefault();
  keys[key]=true;
  if(!e.repeat&&key==="q")mainSkill();
  if(!e.repeat&&key==="e")minorSkill();
  if(!e.repeat&&/^[1-3]$/.test(e.key))switchPartyMember(Number(e.key)-1);
  if(!e.repeat&&e.code==="Space"&&battleRunning)dash();
});
window.addEventListener("keyup",e=>{
  const keyMap={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d"};
  keys[keyMap[e.key]||e.key.toLowerCase()]=false;
});
window.addEventListener("blur",()=>{keys={};});
document.addEventListener("visibilitychange",()=>{
  if(document.hidden){
    keys={};
    if(battleRunning||battleCountdownActive)setBattlePaused(true,true);
    suspendAudioForBackground();
  }else if(!battlePaused&&audioSuspendedForVisibility){
    resumeBackgroundAudio();
  }
});

renderAudioToggle();
renderMap();
