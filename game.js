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
  { name:"晋吴决战", place:"建业", year:"280年", reward:600, enemies:10, boss:"孙皓" }
];
const levelOrdinals=["第一","第二","第三","第四","第五","第六","第七","第八","第九","第十","第十一","第十二","第十三","第十四","第十五","第十六","第十七","第十八","第十九","第二十","第二十一","第二十二","第二十三","第二十四"];

const gears = [
  { name:"青钢长枪", bonus:3, type:"武器" },
  { name:"白羽战袍", bonus:4, type:"护甲" },
  { name:"赤兔云靴", bonus:2, type:"鞋具" },
  { name:"丈八蛇矛", bonus:7, type:"武器" },
  { name:"诸葛木牛", bonus:5, type:"器械" }
];

const spriteFiles = {
  zhaoyun:"zhaoyun.svg",
  soldier:"cao-soldier.svg",
  officer:"cao-officer.svg"
};
let save = JSON.parse(localStorage.getItem("sanguoSave") || "null") || {
  gold: 160, selected:"zhaoyun", owned:["zhaoyun"], unlocked:0, completed:[], equipment:[]
};
let currentLevel = 0, heroX = 12, heroY = 78, heroHp = 220, enemies = [], battleRunning = false, keys = {};
let mainSkillReadyAt = 0, minorSkillReadyAt = 0, attackReadyAt = 0, lastFrameAt = 0;
let dashReadyAt = 0, dashUntil = 0, dashX = 0, dashY = 0;
let soundEnabled = save.soundEnabled !== false, audioContext = null, masterGain = null, musicGain = null, effectsGain = null;
let musicTimer = 0, lastHitSoundAt = 0;
const musicNodes = new Set();

const $ = id => document.getElementById(id);

function persist() { localStorage.setItem("sanguoSave", JSON.stringify(save)); }
function selectedHero() { return heroes.find(h => h.id === save.selected) || heroes[0]; }
function renderAudioToggle() {
  const button = $("audioToggle");
  if (!(window.AudioContext || window.webkitAudioContext)) {
    button.disabled = true;
    button.title = "此浏览器不支持网页音频";
  }
  button.textContent = soundEnabled ? "♫ 声音开启" : "♫ 声音关闭";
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
function scheduleMusicPhrase() {
  if (!soundEnabled || !audioContext) return;
  const start = audioContext.currentTime + .08;
  const phraseSeconds = 4.7;
  addMusicTone(73.42, start, phraseSeconds, .035, "sine");
  addMusicTone(110, start, phraseSeconds, .014, "triangle");
  const melody = [293.66, 392, 440, 523.25, 440, 392, 349.23, 293.66];
  const beats = [0, .48, .98, 1.48, 2.12, 2.62, 3.12, 3.62];
  melody.forEach((note, i) => {
    const at = start + beats[i];
    addMusicTone(note, at, .5, .038, "triangle");
    if (i === 0 || i === 4) addMusicTone(note * 2, at + .015, .24, .009, "sine");
  });
  musicTimer = window.setTimeout(() => {
    musicTimer = 0;
    scheduleMusicPhrase();
  }, phraseSeconds * 1000);
}
function ensureAudio() {
  if (!soundEnabled || !createAudioContext()) return false;
  if (audioContext.state === "suspended") audioContext.resume();
  if (!musicTimer) scheduleMusicPhrase();
  return true;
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
      if (audioContext.state === "suspended") audioContext.resume();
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
  renderWallet();
  const map = $("levelMap");
  map.innerHTML = "";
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

function updateSelectedCard() {
  const h = selectedHero();
  $("selectedPortrait").textContent = h.char;
  $("selectedPortrait").dataset.hero = h.id;
  $("selectedName").textContent = h.name;
  $("selectedTitle").textContent = h.title;
  $("heroStats").innerHTML = [
    ["生命", h.hp, h.hp/220*100],
    ["攻击", h.attack, h.attack/33*100],
    ["速度", (h.speed*100|0)+"%", h.speed/1.18*100]
  ].map(s => `<div class="stat"><span>${s[0]}</span><div class="stat-bar"><i style="width:${Math.min(s[2],100)}%"></i></div><strong>${typeof s[1]==="number" ? s[1] : s[1]}</strong></div>`).join("");
}

function renderHeroes() {
  $("heroCards").innerHTML = heroes.map(h => {
    const owned = save.owned.includes(h.id);
    const stats = `
      <div class="hero-stats">
        <div class="stat"><span>生命</span><div class="stat-bar"><i style="width:${h.hp/220*100}%"></i></div><strong>${h.hp}</strong></div>
        <div class="stat"><span>攻击</span><div class="stat-bar"><i style="width:${h.attack/33*100}%"></i></div><strong>${h.attack}</strong></div>
        <div class="stat"><span>技能</span><div class="stat-bar"><i style="width:${h.speed/1.18*100}%"></i></div><strong>${h.speed}</strong></div>
      </div>`;
    return `<article class="hero-card ${owned?"owned":""}">
      <div class="portrait" data-hero="${h.id}">${h.char}</div>
      <div>
        <span class="eyebrow">${owned?"已招募":"未招募"}</span>
        <h3>${h.name}</h3>
        <p>${h.title}</p>
        ${stats}
        <p class="skill-copy"><strong>主技能：${h.skill}（冷却${h.skillCd}秒）</strong><br>${h.skillDesc}</p>
        <p class="skill-copy"><strong>小技能：${h.minorSkill}（冷却${h.minorSkillCd}秒）</strong><br>${h.minorSkillDesc}</p>
        <button class="buy-button ${owned?"ink-button":"primary-button"}" data-hero="${h.id}">
          ${owned?(save.selected===h.id?"正在出战":"选择武将"):`招募・${h.price} 金币`}
        </button>
      </div>
    </article>`;
  }).join("");
  document.querySelectorAll("[data-hero]").forEach(btn => btn.onclick = () => chooseHero(btn.dataset.hero));
}

function chooseHero(id) {
  const h = heroes.find(x => x.id===id);
  if (!save.owned.includes(id)) {
    if (save.gold < h.price) { alert("金币不足，继续完成关卡获取赏金！"); return; }
    save.gold -= h.price; save.owned.push(id);
  }
  save.selected = id; persist(); renderWallet(); renderHeroes(); updateSelectedCard();
}

function startBattle() {
  const sprites = spriteFiles;
  showScreen("battleScreen");
  const h = selectedHero(), level = levels[currentLevel];
  heroX = 12; heroY = 78; heroHp = h.hp;
  arenaWidth = $("arena").clientWidth;
  $("battleLevel").textContent = levelOrdinals[currentLevel]+"关";
  $("battleName").textContent = level.name;
  $("rewardGold").textContent = level.reward;
  $("heroUnitName").textContent = h.name;
  $("mainSkillName").textContent=h.skill;
  $("minorSkillName").textContent=h.minorSkill;
  $("skillButton").title=`${h.skill}・冷却 ${h.skillCd} 秒`;
  $("minorSkillButton").title=`${h.minorSkill}・冷却 ${h.minorSkillCd} 秒`;
  const heroBody=$("heroUnit").querySelector(".unit-body");
  heroBody.classList.toggle("hero-glyph",h.id!=="zhaoyun");
  heroBody.dataset.hero=h.id;
  if(h.id==="zhaoyun")heroBody.innerHTML=`<img class="hero-model" src="${sprites.zhaoyun}" alt="赵云骑白马、银甲持枪原创人物模型">`;
  else heroBody.innerHTML=`<span class="hero-glyph-mark">${h.char}</span>`;
  $("heroUnit").style.left = heroX+"%";
  $("heroUnit").style.bottom = heroY+"px";
  $("heroUnit").classList.remove("facing-left");
  updateHeroHealth();
  createEnemies(sprites);
  battleRunning=true;
  lastFrameAt=0;
  attackReadyAt=0;
  dashReadyAt=0;
  dashUntil=0;
  $("heroUnit").classList.remove("dashing");
  mainSkillReadyAt=0;
  minorSkillReadyAt=0;
  renderAbilityCooldowns();
  requestAnimationFrame(gameLoop);
}

function createEnemies(sprites) {
  $("enemyLayer").innerHTML="";
  enemies=[];
  const level=levels[currentLevel];
  for(let i=0;i<level.enemies;i++){
    const el=document.createElement("div");
    const boss=i===level.enemies-1;
    const columns=Math.ceil(level.enemies/2);
    const row=level.enemies<=3?0:Math.floor(i/columns);
    const x=level.enemies<=3?57+i*14:56+(i%columns)*(29/Math.max(columns-1,1));
    const y=78+row*42+(i%2)*10;
    el.className="unit enemy-unit "+(boss?"boss":(i%3===0?"strong":""));
    el.style.left=x+"%";
    el.style.bottom=y+"px";
    el.style.setProperty("--depth-scale",String(Math.max(.78,1-(y-70)*.0011)));
    el.style.zIndex=String(Math.round(40-y*.08));
    const enemyName=boss?(currentLevel===0?"曹军校尉":level.boss):"曹军士卒";
    const model=boss?sprites.officer:sprites.soldier;
    el.innerHTML=`<div class="health"><span></span></div><div class="unit-name">${enemyName}</div><div class="unit-body"><img class="enemy-model" src="${model}" alt="${enemyName}"></div>`;
    $("enemyLayer").appendChild(el);
    const hp=(48+currentLevel*9)*(boss?2.2:(i%3===0?1.25:1));
    enemies.push({
      el,hp,maxHp:hp,x,y,alive:true,
      boss,strong:!boss&&i%3===0,
      nextAttackAt:Date.now()+700+i*320,
      windupUntil:0,
      stunnedUntil:0,
      orbitX:Math.cos(i/level.enemies*Math.PI*2)*12,
      laneOffset:Math.sin(i/level.enemies*Math.PI*2)*60
    });
  }
}

function updateHeroHealth(){
  const h=selectedHero();
  $("heroHealth").style.width=Math.max(0,heroHp/h.hp*100)+"%";
}

function gameLoop(){
  if(!battleRunning)return;
  const now=Date.now();
  const delta=Math.min(now-(lastFrameAt||now),40);
  lastFrameAt=now;
  const h=selectedHero();
  const frameScale=delta/16.67;
  if(now<dashUntil){
    if(dashX<0)$("heroUnit").classList.add("facing-left");
    else if(dashX>0)$("heroUnit").classList.remove("facing-left");
    heroX=Math.max(3,Math.min(90,heroX+dashX*.045*delta));
    heroY+=dashY*.45*delta;
  }else{
    if(keys.a&&!keys.d)$("heroUnit").classList.add("facing-left");
    else if(keys.d&&!keys.a)$("heroUnit").classList.remove("facing-left");
    if(keys.a)heroX=Math.max(3,heroX-h.speed*.42*frameScale);
    if(keys.d)heroX=Math.min(90,heroX+h.speed*.42*frameScale);
    if(keys.w)heroY+=h.speed*1.8*frameScale;
    if(keys.s)heroY-=h.speed*1.8*frameScale;
  }
  heroY=Math.max(68,Math.min($("arena").clientHeight*.42,heroY));
  $("heroUnit").style.left=heroX+"%";
  $("heroUnit").style.bottom=heroY+"px";
  $("heroUnit").style.setProperty("--depth-scale",String(Math.max(.78,1-(heroY-70)*.0011)));
  $("heroUnit").style.zIndex=String(Math.round(40-heroY*.08));
  renderAbilityCooldowns();

  enemies.forEach(e=>{
    if(!e.alive)return;
    updateEnemy(e,now,delta);
  });
  requestAnimationFrame(gameLoop);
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
  const dx=heroX-enemy.x;
  const targetY=Math.max(68,Math.min($("arena").clientHeight*.42,heroY+enemy.laneOffset));
  const lane=enemy.y-targetY;
  if(enemy.windupUntil){
    if(now<enemy.windupUntil)return;
    enemy.windupUntil=0;
    enemy.el.classList.remove("winding-up");
    enemy.nextAttackAt=now+1450;
    if(now<dashUntil){
      showDamageNumber("闪避",heroX+5,heroY+158,"dodge");
    }else if(Math.abs(heroX-enemy.x)<18&&Math.abs(heroY-enemy.y)<78){
      const damage=(7+currentLevel*.55)*(enemy.boss?1.8:enemy.strong?1.3:1);
      heroHp=Math.max(0,heroHp-damage);
      playHeroHurt();
      updateHeroHealth();
      showDamageNumber("-"+Math.round(damage),heroX+5,heroY+158,"player-damage");
      if(heroHp<=0)finishBattle(false);
    }else{
      showDamageNumber("闪避",heroX+5,heroY+158,"dodge");
    }
    return;
  }

  if(now>=enemy.nextAttackAt&&Math.abs(dx)<20&&Math.abs(lane)<82){
    enemy.windupUntil=now+(enemy.boss?780:620);
    enemy.el.classList.add("winding-up");
    return;
  }

  const moveX=0.009*delta*(enemy.boss?1.1:1);
  const desiredX=Math.max(3,Math.min(90,heroX+enemy.orbitX));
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
  if(!battleRunning||Date.now()<attackReadyAt)return;
  attackReadyAt=Date.now()+280;
  const h=selectedHero();
  const result=nearestEnemy();
  playHeroAttack("swinging");
  playSoundEffect("swing");
  const target=result && result.distance<16 ? result.enemy : null;
  spawnSlashEffect(target,"quick");
  if(target){
    damageEnemy(target,h.attack,"normal");
  }
}

function mainSkill(){
  if(!battleRunning||Date.now()<mainSkillReadyAt)return;
  const h=selectedHero();
  if(h.skillMode==="heal"&&heroHp>=h.hp){
    showDamageNumber("气血充盈",heroX+5,heroY+158,"heal");
    return;
  }
  mainSkillReadyAt=Date.now()+h.skillCd*1000;
  playHeroAttack(h.id==="guanyu"?"swinging":"skill-thrust");
  playSoundEffect(h.skillMode==="heal"?"heal":h.skillMode==="roar"?"roar":"skill");
  pulseArena();
  if(h.skillMode==="single"){
    const result=nearestEnemy();
    spawnSlashEffect(result?result.enemy:null,"special");
    if(result){damageEnemy(result.enemy,h.attack*h.skillDamage,"main");}
  }else if(h.skillMode==="all"){
    enemies.forEach(e=>{if(e.alive){spawnSkillRing(e);damageEnemy(e,h.attack*h.skillDamage,"main");}});
  }else if(h.skillMode==="sweep"||h.skillMode==="roar"){
    const now=Date.now();
    enemies.forEach(e=>{
      if(!e.alive||Math.abs(e.x-heroX)>h.skillRange||Math.abs(e.y-heroY)>h.skillLane)return;
      spawnSlashEffect(e,h.skillMode==="sweep"?"special":"quick");
      if(h.skillMode==="roar"){
        spawnSkillRing(e);
        e.stunnedUntil=now+h.stunDuration;
        e.el.classList.add("stunned");
        showDamageNumber("震慑",e.x,e.y+178,"dodge");
      }
      damageEnemy(e,h.attack*h.skillDamage,"main");
    });
  }else if(h.skillMode==="heal"){
    const healed=Math.min(h.hp-heroHp,Math.round(h.hp*.35));
    heroHp+=healed;
    updateHeroHealth();
    showDamageNumber("+"+healed,heroX+5,heroY+158,"heal");
  }
}

function minorSkill(){
  if(!battleRunning||Date.now()<minorSkillReadyAt)return;
  const h=selectedHero();
  minorSkillReadyAt=Date.now()+h.minorSkillCd*1000;
  playHeroAttack("swinging");
  playSoundEffect("swing");
  const result=nearestEnemy();
  const target=result && result.distance<(h.minorRange||24) ? result.enemy : null;
  spawnSlashEffect(target,"quick");
  if(target)damageEnemy(target,h.attack*h.minorSkillDamage,"minor");
}

function dash(){
  if(!battleRunning||Date.now()<dashReadyAt)return;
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
  const now=Date.now();
  dashUntil=now+220;
  dashReadyAt=now+3200;
  playSoundEffect("dash");
  $("heroUnit").classList.add("dashing");
  setTimeout(()=>$("heroUnit").classList.remove("dashing"),240);
  renderAbilityCooldowns();
}

function renderAbilityCooldowns(){
  const now=Date.now();
  const main=Math.max(0,Math.ceil((mainSkillReadyAt-now)/1000));
  const minor=Math.max(0,Math.ceil((minorSkillReadyAt-now)/1000));
  const dodge=Math.max(0,Math.ceil((dashReadyAt-now)/1000));
  $("mainSkillCooldown").textContent=main?`${main}秒`:"就绪";
  $("minorSkillCooldown").textContent=minor?`${minor}秒`:"就绪";
  $("dashCooldown").textContent=dodge?`${dodge}秒`:"就绪";
  $("skillButton").classList.toggle("cooling",main>0);
  $("minorSkillButton").classList.toggle("cooling",minor>0);
  $("dashButton").classList.toggle("cooling",dodge>0);
  $("skillButton").classList.toggle("ready",main===0);
  $("minorSkillButton").classList.toggle("ready",minor===0);
  $("dashButton").classList.toggle("ready",dodge===0);
}

function playHeroAttack(animationClass){
  const hero=$("heroUnit");
  hero.classList.remove("swinging","thrusting","skill-thrust");
  void hero.offsetWidth;
  hero.classList.add(animationClass);
  setTimeout(()=>hero.classList.remove(animationClass),animationClass==="skill-thrust"?420:320);
}

function playHeroHurt(){
  const hero=$("heroUnit");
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

function spawnSlashEffect(enemy,variant){
  const effect=document.createElement("div");
  effect.className=`battle-effect slash-effect ${variant==="special"?"special":"quick"}`;
  if(enemy&&enemy.x<heroX)effect.classList.add("facing-left");
  effect.style.left=`${enemy?enemy.x:Math.min(heroX+12,92)}%`;
  effect.style.bottom=`${(enemy?enemy.y:heroY)+112}px`;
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

function damageEnemy(enemy,amount,variant){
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
  showDamageNumber("-"+Math.round(amount),enemy.x,enemy.y+150);
  enemy.el.querySelector(".health span").style.width=Math.max(0,enemy.hp/enemy.maxHp*100)+"%";
  if(enemy.hp<=0){
    enemy.alive=false;
    playSoundEffect("defeat");
    enemy.el.animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(35px)"}],{duration:300}).onfinish=()=>enemy.el.remove();
  }
  if(enemies.every(e=>!e.alive))setTimeout(()=>finishBattle(true),350);
}

function finishBattle(won){
  if(!battleRunning)return;
  battleRunning=false;
  playSoundEffect(won?"victory":"defeat");
  if(won){
    if(!save.completed.includes(currentLevel)){
      save.completed.push(currentLevel); save.gold+=levels[currentLevel].reward;
      if(currentLevel===save.unlocked && save.unlocked<levels.length-1)save.unlocked++;
      const gear=gears[currentLevel%gears.length];
      save.equipment.push({...gear,level:currentLevel+1});
    }
    persist();
    $("resultMark").textContent="胜";
    $("resultKicker").textContent="关卡完成";
    $("resultTitle").textContent=levels[currentLevel].name+"已破";
    $("lootBox").innerHTML=`<strong>获得金币　◆ ${levels[currentLevel].reward}</strong><br><span>装备　${gears[currentLevel%gears.length].name}　＋${gears[currentLevel%gears.length].bonus}</span>`;
    $("nextLevel").style.display=currentLevel<levels.length-1?"block":"none";
  }else{
    $("resultMark").textContent="败";
    $("resultKicker").textContent="战局未定";
    $("resultTitle").textContent="再整军势";
    $("lootBox").innerHTML="<strong>损兵后可重新挑战本关</strong>";
    $("nextLevel").style.display="none";
  }
  $("resultModal").classList.add("open");
  $("resultModal").setAttribute("aria-hidden","false");
}

$("openHeroes").onclick=()=>{renderHeroes();showScreen("heroScreen");};
$("audioToggle").onclick=toggleAudio;
$("closeHeroes").onclick=()=>{renderMap();showScreen("mapScreen");};
$("leaveBattle").onclick=()=>{$("resultModal").classList.remove("open");battleRunning=false;renderMap();showScreen("mapScreen");};
$("attackButton").onclick=attack;
$("skillButton").onclick=mainSkill;
$("minorSkillButton").onclick=minorSkill;
$("dashButton").onclick=dash;
$("arena").addEventListener("mousedown",event=>{
  if(event.button!==0||event.target.closest(".controls-panel"))return;
  event.preventDefault();
  attack();
});
$("resultMap").onclick=()=>{$("resultModal").classList.remove("open");renderMap();showScreen("mapScreen");};
$("nextLevel").onclick=()=>{$("resultModal").classList.remove("open");currentLevel=Math.min(currentLevel+1,levels.length-1);startBattle();};
document.querySelectorAll("[data-move]").forEach(button=>{
  const key=button.dataset.move;
  const begin=e=>{e.preventDefault();keys[key]=true;};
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
  const key=e.key.toLowerCase();
  keys[key]=true;
  if(key==="q")mainSkill();
  if(key==="e")minorSkill();
  if(e.code==="Space"&&battleRunning){e.preventDefault();dash();}
});
window.addEventListener("keyup",e=>{keys[e.key.toLowerCase()]=false;});
window.addEventListener("blur",()=>{keys={};});

renderAudioToggle();
renderMap();
