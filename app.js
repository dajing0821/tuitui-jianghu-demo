const STORAGE_KEY = "tuitui_jianghu_demo_v1";

const heroes = [
  { id: "song-yun", name: "宋云", faction: "梁山", rarity: "SSR", sign: "云", color: "#b7433b", image: "./assets/heroes/hero-00.png", desc: "赤胆拳锋，聚义厅的第一面旗。" },
  { id: "lin-qing", name: "林青", faction: "梁山", rarity: "SR", sign: "青", color: "#247b79", image: "./assets/heroes/hero-01.png", desc: "雪夜枪影，擅长破阵和连击。" },
  { id: "luo-yan", name: "洛雁", faction: "江湖", rarity: "SR", sign: "雁", color: "#7261a3", image: "./assets/heroes/hero-02.png", desc: "轻功如信风，能点亮隐秘支线。" },
  { id: "qiu-tang", name: "秋棠", faction: "奇门", rarity: "R", sign: "棠", color: "#4f7d4e", image: "./assets/heroes/hero-03.png", desc: "机关匣随身，宝箱收益提升。" },
  { id: "wu-jiu", name: "乌九", faction: "异兽", rarity: "R", sign: "九", color: "#242424", image: "./assets/heroes/hero-04.png", desc: "兽纹少年，掉落口特写的人气王。" },
  { id: "zhao-ling", name: "赵令", faction: "朝廷", rarity: "SSR", sign: "令", color: "#d9a641", image: "./assets/heroes/hero-05.png", desc: "金令巡司，限定赛季卡面可升阶。" },
  { id: "mei-shuo", name: "梅朔", faction: "江湖", rarity: "R", sign: "朔", color: "#6f7f90", image: "./assets/heroes/hero-06.png", desc: "北地刀客，重复卡可化为侠义值。" },
  { id: "tan-xia", name: "唐夏", faction: "奇门", rarity: "SR", sign: "夏", color: "#c36b43", image: "./assets/heroes/hero-07.png", desc: "爆竹弩手，触发球奖励额外结算。" },
  { id: "yan-chi", name: "燕池", faction: "梁山", rarity: "R", sign: "燕", color: "#3f6b5c", image: "./assets/heroes/hero-08.png", desc: "短刃快手，梁山羁绊的关键拼图。" },
  { id: "bai-lu", name: "白鹿", faction: "异兽", rarity: "SSR", sign: "鹿", color: "#8c6fb5", image: "./assets/heroes/hero-09.png", desc: "异兽岭守望者，赛季剧情核心角色。" },
  { id: "shen-yue", name: "沈月", faction: "朝廷", rarity: "R", sign: "月", color: "#57718c", image: "./assets/heroes/hero-10.png", desc: "银甲夜巡，阵营令牌收集加速。" },
  { id: "chi-sang", name: "赤桑", faction: "江湖", rarity: "SR", sign: "桑", color: "#9d3e35", image: "./assets/heroes/hero-11.png", desc: "酒旗客栈老板，解锁江湖传闻。" },
];

const dropTypes = [
  { key: "coin", label: "普通金币", color: "gold", icon: "币", weight: 44 },
  { key: "token", label: "英雄令", color: "red", icon: "令", weight: 18 },
  { key: "chest", label: "宝箱币", color: "teal", icon: "箱", weight: 15 },
  { key: "faction", label: "阵营令牌", color: "violet", icon: "阵", weight: 14 },
  { key: "rare", label: "稀有大币", color: "black", icon: "稀", weight: 6 },
  { key: "chain", label: "连锁球", color: "teal", icon: "连", weight: 3 },
];

const starterCollection = heroes.map((hero) => hero.id);

const defaultState = {
  balance: 36,
  dailyBonus: 3,
  jianghuCoins: 1280,
  heroTokens: 2,
  chivalry: 64,
  push: 42,
  collected: starterCollection,
  log: [
    "系统：梁山聚义机已校准，直播信号稳定。",
    "掉落：英雄令进入奖励口，已发放开卡机会。",
    "开卡：获得新侠客「乌九」。",
  ],
};

const elements = {
  coinBalance: document.getElementById("coinBalance"),
  dailyBonus: document.getElementById("dailyBonus"),
  jianghuCoins: document.getElementById("jianghuCoins"),
  heroTokens: document.getElementById("heroTokens"),
  chivalry: document.getElementById("chivalry"),
  viewerCount: document.getElementById("viewerCount"),
  coinField: document.getElementById("coinField"),
  newCoin: document.getElementById("newCoin"),
  pusher: document.getElementById("pusher"),
  dropFlash: document.getElementById("dropFlash"),
  machineCaption: document.getElementById("machineCaption"),
  cameraLabel: document.getElementById("cameraLabel"),
  pushMeter: document.getElementById("pushMeter"),
  dropLog: document.getElementById("dropLog"),
  cardGrid: document.getElementById("cardGrid"),
  collectionText: document.getElementById("collectionText"),
  collectionBar: document.getElementById("collectionBar"),
  lineupBoard: document.getElementById("lineupBoard"),
  bondChip: document.getElementById("bondChip"),
  insertCoinButton: document.getElementById("insertCoinButton"),
  burstButton: document.getElementById("burstButton"),
  bonusButton: document.getElementById("bonusButton"),
  openCardButton: document.getElementById("openCardButton"),
  cameraButtons: document.querySelectorAll("[data-camera]"),
  cardModal: document.getElementById("cardModal"),
  modalHeroCard: document.getElementById("modalHeroCard"),
  modalHeroName: document.getElementById("modalHeroName"),
  modalHeroDesc: document.getElementById("modalHeroDesc"),
};

let state = loadState();
let tableTokens = [];

function loadState() {
  try {
    const savedState = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    return {
      ...defaultState,
      ...savedState,
      collected: Array.from(new Set([...starterCollection, ...(savedState.collected || [])])),
    };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function weightedDrop() {
  const total = dropTypes.reduce((sum, item) => sum + item.weight, 0);
  let roll = Math.random() * total;
  for (const item of dropTypes) {
    roll -= item.weight;
    if (roll <= 0) return item;
  }
  return dropTypes[0];
}

function createTableTokens() {
  tableTokens = Array.from({ length: 38 }, (_, index) => {
    const special = index % 9 === 0 ? dropTypes[(index / 9 + 1) % dropTypes.length] : dropTypes[0];
    return {
      id: `token-${index}`,
      type: special,
      x: randomBetween(8, 92),
      y: randomBetween(18, 86),
      size: special.key === "rare" ? 42 : randomBetween(25, 34),
      rot: `${Math.round(randomBetween(-35, 35))}deg`,
    };
  });
}

function renderTableTokens() {
  elements.coinField.innerHTML = tableTokens
    .map(
      (token) => `
        <div class="table-token ${token.type.color}" data-token-id="${token.id}" style="left:${token.x}%;top:${token.y}%;--size:${token.size}px;--rot:${token.rot}">
          ${token.type.icon}
        </div>
      `
    )
    .join("");
}

function renderState() {
  elements.coinBalance.textContent = state.balance;
  elements.dailyBonus.textContent = `${state.dailyBonus}/3`;
  elements.jianghuCoins.textContent = state.jianghuCoins;
  elements.heroTokens.textContent = state.heroTokens;
  elements.chivalry.textContent = state.chivalry;
  elements.pushMeter.style.width = `${Math.min(100, state.push)}%`;
  renderLog();
  renderCollection();
  renderLineup();
  saveState();
}

function renderLog() {
  elements.dropLog.innerHTML = state.log
    .slice(0, 8)
    .map((item) => {
      const [title, body] = item.split("：");
      return `<div class="log-item"><strong>${title || "记录"}</strong><span>${body || item}</span></div>`;
    })
    .join("");
}

function renderCollection() {
  const count = state.collected.length;
  elements.collectionText.textContent = `已收集 ${count}/108`;
  elements.collectionBar.style.width = `${(count / 108) * 100}%`;

  elements.cardGrid.innerHTML = heroes
    .map((hero) => {
      const owned = state.collected.includes(hero.id);
      return `
        <article class="hero-card ${owned ? "" : "locked"}">
          <div class="hero-portrait" style="background:${owned ? hero.color : "#7b7b73"}">
            ${owned ? `<img src="${hero.image}" alt="${hero.name}原创动漫卡面" />` : `<span>?</span>`}
          </div>
          <div>
            <strong>${owned ? hero.name : "未获得侠客"}</strong>
            <span>${owned ? hero.faction : "等待英雄令开卡"}</span>
            <b class="rarity">${owned ? hero.rarity : "LOCK"}</b>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderLineup() {
  const ownedHeroes = heroes.filter((hero) => state.collected.includes(hero.id));
  const liangshanCount = ownedHeroes.filter((hero) => hero.faction === "梁山").length;
  elements.bondChip.textContent = `梁山 ${liangshanCount}/6`;
  elements.lineupBoard.innerHTML = Array.from({ length: 6 }, (_, index) => {
    const hero = ownedHeroes[index];
    if (!hero) return `<div class="lineup-slot"><span>空位</span><small>继续开卡补阵容</small></div>`;
    return `<div class="lineup-slot"><img src="${hero.image}" alt="${hero.name}头像" /><strong>${hero.name}</strong><small>${hero.faction} · ${hero.rarity}</small></div>`;
  }).join("");
}

function addLog(message) {
  state.log.unshift(message);
  state.log = state.log.slice(0, 16);
}

function animateCoin() {
  elements.newCoin.classList.remove("falling");
  void elements.newCoin.offsetWidth;
  elements.newCoin.classList.add("falling");
}

function nudgeTokens() {
  tableTokens = tableTokens.map((token) => ({
    ...token,
    y: Math.min(104, token.y + randomBetween(2, 8)),
    x: Math.max(6, Math.min(94, token.x + randomBetween(-4, 4))),
    rot: `${Math.round(randomBetween(-60, 60))}deg`,
  }));
  renderTableTokens();
}

function triggerDrop(type) {
  const candidates = tableTokens.filter((token) => token.y > 72);
  const target = candidates[Math.floor(Math.random() * candidates.length)] || tableTokens[Math.floor(Math.random() * tableTokens.length)];
  if (target) {
    const element = document.querySelector(`[data-token-id="${target.id}"]`);
    if (element) element.classList.add("dropped");
    tableTokens = tableTokens.filter((token) => token.id !== target.id);
    setTimeout(() => {
      tableTokens.push({
        id: `token-${Date.now()}`,
        type: Math.random() > 0.72 ? weightedDrop() : dropTypes[0],
        x: randomBetween(12, 88),
        y: randomBetween(14, 34),
        size: randomBetween(25, 34),
        rot: `${Math.round(randomBetween(-35, 35))}deg`,
      });
      renderTableTokens();
    }, 320);
  }

  elements.dropFlash.classList.remove("active");
  void elements.dropFlash.offsetWidth;
  elements.dropFlash.classList.add("active");
  resolveReward(type);
}

function resolveReward(type) {
  if (type.key === "coin") {
    const amount = Math.floor(randomBetween(30, 90));
    state.jianghuCoins += amount;
    addLog(`掉落：普通金币 +${amount} 江湖币，经验已结算。`);
  }

  if (type.key === "token") {
    state.heroTokens += 1;
    addLog("掉落：英雄令进入奖励口，获得 1 次开卡机会。");
  }

  if (type.key === "chest") {
    const amount = Math.floor(randomBetween(80, 180));
    state.jianghuCoins += amount;
    state.chivalry += 6;
    addLog(`宝箱：开出 ${amount} 江湖币与 6 点侠义值。`);
  }

  if (type.key === "faction") {
    state.chivalry += 12;
    addLog("阵营：梁山令牌触发，羁绊进度与侠义值提升。");
  }

  if (type.key === "rare") {
    state.heroTokens += 2;
    addLog("稀有：大币落袋，获得高级卡包机会 x2。");
  }

  if (type.key === "chain") {
    state.balance += 2;
    elements.pusher.classList.add("fast");
    setTimeout(() => elements.pusher.classList.remove("fast"), 2800);
    addLog("连锁：触发全场加币，返还 2 枚推推币并加速推板。");
  }

  elements.machineCaption.textContent = `${type.label}已被实体奖励口识别，App 奖励同步到账。`;
  renderState();
}

function insertCoin() {
  if (state.balance <= 0) {
    elements.machineCaption.textContent = "推推币不足，可以领取今日补给。";
    return;
  }

  state.balance -= 1;
  state.push = Math.min(100, state.push + randomBetween(8, 18));
  animateCoin();
  nudgeTokens();
  addLog("投币：真实投币器落下一枚实体币，推板完成一次推动。");

  const shouldDrop = state.push >= 92 || Math.random() > 0.58;
  if (shouldDrop) {
    const drop = weightedDrop();
    state.push = Math.max(18, state.push - randomBetween(34, 58));
    setTimeout(() => triggerDrop(drop), 560);
  } else {
    elements.machineCaption.textContent = "币堆向前移动，奖励口还差一点点。";
  }

  renderState();
}

function burstInsert() {
  let count = 0;
  const timer = setInterval(() => {
    insertCoin();
    count += 1;
    if (count >= 3 || state.balance <= 0) clearInterval(timer);
  }, 520);
}

function claimBonus() {
  if (state.dailyBonus <= 0) {
    elements.machineCaption.textContent = "今日补给已领完，明天再来。";
    return;
  }
  state.dailyBonus -= 1;
  state.balance += 5;
  addLog("补给：领取 5 枚推推币，继续冲临门一脚。");
  renderState();
}

function openCard() {
  if (state.heroTokens <= 0) {
    elements.machineCaption.textContent = "英雄令不足，先去机台推落奖励标记。";
    return;
  }

  state.heroTokens -= 1;
  const unowned = heroes.filter((hero) => !state.collected.includes(hero.id));
  const pool = unowned.length ? unowned : heroes;
  const hero = pool[Math.floor(Math.random() * pool.length)];

  if (state.collected.includes(hero.id)) {
    state.chivalry += hero.rarity === "SSR" ? 36 : 18;
    addLog(`开卡：重复获得「${hero.name}」，已转化为侠义值。`);
  } else {
    state.collected.push(hero.id);
    addLog(`开卡：获得新侠客「${hero.name}」，图鉴进度提升。`);
  }

  showHeroModal(hero);
  renderState();
}

function showHeroModal(hero) {
  elements.modalHeroCard.innerHTML = `<img src="${hero.image}" alt="${hero.name}原创动漫卡面" />`;
  elements.modalHeroCard.style.background = hero.color;
  elements.modalHeroName.textContent = `${hero.name} · ${hero.rarity}`;
  elements.modalHeroDesc.textContent = `${hero.faction}阵营｜${hero.desc}`;
  elements.cardModal.hidden = false;
}

function setupEvents() {
  elements.insertCoinButton.addEventListener("click", insertCoin);
  elements.burstButton.addEventListener("click", burstInsert);
  elements.bonusButton.addEventListener("click", claimBonus);
  elements.openCardButton.addEventListener("click", openCard);

  elements.cameraButtons.forEach((button) => {
    button.addEventListener("click", () => {
      elements.cameraButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const labels = {
        top: "高清俯视镜头",
        front: "正面全景镜头",
        drop: "掉落口特写镜头",
      };
      elements.cameraLabel.textContent = labels[button.dataset.camera];
      elements.machineCaption.textContent = `${labels[button.dataset.camera]}已切换，直播视角同步更新。`;
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((element) => {
    element.addEventListener("click", () => {
      elements.cardModal.hidden = true;
    });
  });
}

function tickViewers() {
  const base = 2418 + Math.floor(randomBetween(-28, 48));
  elements.viewerCount.textContent = base.toLocaleString("zh-CN");
}

function init() {
  createTableTokens();
  renderTableTokens();
  renderState();
  setupEvents();
  setInterval(tickViewers, 2600);
}

init();
