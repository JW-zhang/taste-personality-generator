const ratingLabels = ["很不喜欢", "不喜欢", "有点不喜欢", "一般", "喜欢", "很喜欢"];

const questions = [
  {
    id: "tomato",
    type: "食物偏好",
    title: "你对番茄的喜爱程度是？",
    kind: "food",
    tags: ["fresh"],
    followUp: {
      id: "tomato_egg",
      type: "食物追问",
      title: "你对番茄炒蛋的喜爱程度是？",
      kind: "food",
      tags: ["comfort", "soft"],
    },
  },
  {
    id: "scallion",
    type: "食物偏好",
    title: "你对葱的喜爱程度是？",
    kind: "food",
    tags: ["pungent", "fresh"],
    followUp: {
      id: "scallion_pancake",
      type: "食物追问",
      title: "如果是葱油饼，你的喜爱程度是？",
      kind: "food",
      tags: ["pungent", "comfort"],
    },
  },
  {
    id: "chive",
    type: "食物偏好",
    title: "你对韭菜的喜爱程度是？",
    kind: "food",
    tags: ["pungent"],
  },
  {
    id: "lettuce",
    type: "食物偏好",
    title: "你对生菜的喜爱程度是？",
    kind: "food",
    tags: ["fresh", "soft"],
  },
  {
    id: "houttuynia",
    type: "食物偏好",
    title: "你对折耳根的喜爱程度是？",
    kind: "food",
    tags: ["fermented", "adventure"],
    followUp: {
      id: "houttuynia_spicy",
      type: "食物追问",
      title: "如果是凉拌折耳根，你能接受几颗星？",
      kind: "food",
      tags: ["fermented", "spicy", "adventure"],
    },
  },
  {
    id: "cilantro",
    type: "食物偏好",
    title: "你对香菜的喜爱程度是？",
    kind: "food",
    tags: ["pungent", "fresh", "adventure"],
  },
  {
    id: "durian",
    type: "食物偏好",
    title: "你对榴莲的喜爱程度是？",
    kind: "food",
    tags: ["fermented", "sweet", "adventure"],
  },
  {
    id: "bitter_melon",
    type: "食物偏好",
    title: "你对苦瓜的喜爱程度是？",
    kind: "food",
    tags: ["bitter", "fresh"],
  },
  {
    id: "century_egg",
    type: "食物偏好",
    title: "你对皮蛋的喜爱程度是？",
    kind: "food",
    tags: ["fermented", "adventure"],
  },
  {
    id: "intestine",
    type: "食物偏好",
    title: "你对肥肠的喜爱程度是？",
    kind: "food",
    tags: ["fat", "adventure"],
  },
  {
    id: "okra",
    type: "食物偏好",
    title: "你对秋葵的喜爱程度是？",
    kind: "food",
    tags: ["slimy", "fresh"],
  },
  {
    id: "blue_cheese",
    type: "食物偏好",
    title: "你对蓝纹奶酪的喜爱程度是？",
    kind: "food",
    tags: ["fermented", "adventure"],
  },
  {
    id: "spicy",
    type: "口味偏好",
    title: "你对辣味的喜欢程度是？",
    kind: "flavor",
    tags: ["heat"],
  },
  {
    id: "sweet",
    type: "口味偏好",
    title: "你对甜味的喜欢程度是？",
    kind: "flavor",
    tags: ["sweet"],
  },
  {
    id: "salty",
    type: "口味偏好",
    title: "你对咸味的喜欢程度是？",
    kind: "flavor",
    tags: ["salt"],
  },
  {
    id: "numbing",
    type: "口味偏好",
    title: "你对麻味的喜欢程度是？",
    kind: "flavor",
    tags: ["heat"],
  },
  {
    id: "sour",
    type: "口味偏好",
    title: "你对酸味的喜欢程度是？",
    kind: "flavor",
    tags: ["bright"],
  },
  {
    id: "bitter",
    type: "口味偏好",
    title: "你对苦味的喜欢程度是？",
    kind: "flavor",
    tags: ["bitter"],
  },
  {
    id: "umami",
    type: "口味偏好",
    title: "你对鲜味的喜欢程度是？",
    kind: "flavor",
    tags: ["umami"],
  },
  {
    id: "smoky",
    type: "口味偏好",
    title: "你对烟熏味的喜欢程度是？",
    kind: "flavor",
    tags: ["smoky"],
  },
  {
    id: "fermented",
    type: "口味偏好",
    title: "你对发酵风味的喜欢程度是？",
    kind: "flavor",
    tags: ["fermented"],
  },
  {
    id: "garlic",
    type: "口味偏好",
    title: "你对蒜香的喜欢程度是？",
    kind: "flavor",
    tags: ["pungent"],
  },
  {
    id: "fatty",
    type: "口味偏好",
    title: "你对油脂丰腴感的喜欢程度是？",
    kind: "flavor",
    tags: ["fat"],
  },
  {
    id: "sweet_zongzi",
    type: "搭配接受度",
    title: "你对甜粽的接受程度是？",
    kind: "pairing",
    tags: ["sweet", "tradition"],
  },
  {
    id: "salty_tofu_pudding",
    type: "搭配接受度",
    title: "你对咸豆花的接受程度是？",
    kind: "pairing",
    tags: ["salt", "tradition"],
  },
  {
    id: "pineapple_pizza",
    type: "搭配接受度",
    title: "你对菠萝披萨的接受程度是？",
    kind: "pairing",
    tags: ["sweet", "salt", "adventure"],
  },
  {
    id: "mint_chocolate",
    type: "搭配接受度",
    title: "你对薄荷巧克力的接受程度是？",
    kind: "pairing",
    tags: ["bright", "sweet", "adventure"],
  },
  {
    id: "fries_icecream",
    type: "搭配接受度",
    title: "你对薯条蘸冰淇淋的接受程度是？",
    kind: "pairing",
    tags: ["sweet", "salt", "adventure"],
  },
  {
    id: "durian_pizza",
    type: "搭配接受度",
    title: "你对榴莲披萨的接受程度是？",
    kind: "pairing",
    tags: ["fermented", "sweet", "salt", "adventure"],
  },
  {
    id: "stinky_tofu_milk_tea",
    type: "搭配接受度",
    title: "你对臭豆腐配奶茶的接受程度是？",
    kind: "pairing",
    tags: ["fermented", "sweet", "adventure"],
  },
  {
    id: "hotpot_cake",
    type: "搭配接受度",
    title: "你对火锅里涮蛋糕的接受程度是？",
    kind: "pairing",
    tags: ["heat", "sweet", "adventure"],
  },
  {
    id: "soy_sauce_latte",
    type: "搭配接受度",
    title: "你对酱油拿铁的接受程度是？",
    kind: "pairing",
    tags: ["salt", "adventure"],
  },
  {
    id: "cilantro_lemon_tea",
    type: "搭配接受度",
    title: "你对香菜柠檬茶的接受程度是？",
    kind: "pairing",
    tags: ["pungent", "bright", "adventure"],
  },
];

const dimensionMeta = {
  H: {
    name: "烈口",
    desc: "偏爱辣、麻、咸、蒜香和烟熏，餐桌像开着高功率电台。",
  },
  C: {
    name: "清口",
    desc: "更喜欢轻盈、干净、可控的味道，舌头像一张刚擦好的白板。",
  },
  M: {
    name: "混搭",
    desc: "愿意给奇怪组合一次机会，看到边界就想拿筷子戳一下。",
  },
  O: {
    name: "正统",
    desc: "相信食物有它该待的位置，奇怪搭配需要先递交申请。",
  },
  W: {
    name: "野菌",
    desc: "对发酵、气味、苦味和黏滑质地不太退缩，能在怪味里辨认层次。",
  },
  P: {
    name: "白瓷",
    desc: "更看重舒适和确定性，陌生气味靠近时会礼貌后退半步。",
  },
  F: {
    name: "酥软",
    desc: "偏爱甜、脂香、奶香和熟悉的安慰感，味觉自带小毯子。",
  },
  B: {
    name: "锋利",
    desc: "更喜欢酸、苦、鲜、辛香的轮廓，入口要有骨架和棱角。",
  },
};

const fallbackNames = {
  HMOF: "夜市焦糖消防栓",
  HMOB: "椒盐避雷针",
  HMWF: "过期的鲱鱼罐头",
  HMWB: "酸辣沼泽探险家",
  HOWF: "蒜香防空洞",
  HOWB: "芥末秩序检察官",
  HOPF: "老派麻辣算盘",
  HOPB: "黑胡椒石板路",
  CMWF: "奶油蘑菇宇航员",
  CMWB: "柠檬发酵标本柜",
  CMPF: "冰淇淋蘸薯条诗人",
  CMPB: "青柠玻璃弹珠",
  COWF: "白粥里的蓝纹奶酪",
  COWB: "薄荷皮蛋显微镜",
  COPF: "温吞豆腐被子",
  COPB: "清汤苦瓜修道士",
};

const state = {
  flow: [],
  index: 0,
  answers: {},
};

const introPanel = document.querySelector("#introPanel");
const quizPanel = document.querySelector("#quizPanel");
const resultPanel = document.querySelector("#resultPanel");
const startBtn = document.querySelector("#startBtn");
const restartBtn = document.querySelector("#restartBtn");
const backBtn = document.querySelector("#backBtn");
const nextBtn = document.querySelector("#nextBtn");
const questionType = document.querySelector("#questionType");
const questionTitle = document.querySelector("#questionTitle");
const counter = document.querySelector("#counter");
const progressBar = document.querySelector("#progressBar");
const ratingGrid = document.querySelector("#ratingGrid");
const resultName = document.querySelector("#resultName");
const resultCode = document.querySelector("#resultCode");
const resultDesc = document.querySelector("#resultDesc");
const dimensionGrid = document.querySelector("#dimensionGrid");

function startQuiz() {
  state.flow = [...questions];
  state.index = 0;
  state.answers = {};
  introPanel.classList.add("is-hidden");
  resultPanel.classList.add("is-hidden");
  quizPanel.classList.remove("is-hidden");
  renderQuestion();
}

function restartQuiz() {
  resultPanel.classList.add("is-hidden");
  introPanel.classList.remove("is-hidden");
}

function renderQuestion() {
  const current = state.flow[state.index];
  const selected = state.answers[current.id];
  questionType.textContent = current.type;
  questionTitle.textContent = current.title;
  counter.textContent = `${state.index + 1}/${state.flow.length}`;
  progressBar.style.width = `${((state.index + 1) / state.flow.length) * 100}%`;
  backBtn.disabled = state.index === 0;
  nextBtn.disabled = selected === undefined;
  nextBtn.textContent = state.index === state.flow.length - 1 ? "生成结果" : "下一题";

  ratingGrid.innerHTML = "";
  for (let score = 0; score <= 5; score += 1) {
    const button = document.createElement("button");
    const stars = score
      ? Array.from({ length: score }, () => "<span aria-hidden=\"true\">★</span>").join("")
      : "0";
    button.className = "rating-option";
    button.type = "button";
    button.dataset.score = String(score);
    button.setAttribute("aria-label", `${score}星，${ratingLabels[score]}`);
    if (score === selected) {
      button.classList.add("is-selected");
    }
    button.innerHTML = `
      <span class="stars">${stars}</span>
      <span class="score">${score} 星</span>
      <span class="label">${ratingLabels[score]}</span>
    `;
    ratingGrid.appendChild(button);
  }
}

function answerCurrent(score) {
  const current = state.flow[state.index];
  state.answers[current.id] = score;
  syncFollowUp(current, score);
  renderQuestion();
}

function syncFollowUp(question, score) {
  if (!question.followUp) {
    return;
  }

  const existingIndex = state.flow.findIndex((item) => item.id === question.followUp.id);
  const shouldAsk = score === 0;

  if (shouldAsk && existingIndex === -1) {
    state.flow.splice(state.index + 1, 0, question.followUp);
  }

  if (!shouldAsk && existingIndex !== -1) {
    state.flow.splice(existingIndex, 1);
    delete state.answers[question.followUp.id];
    if (state.index >= existingIndex) {
      state.index = Math.max(0, state.index - 1);
    }
  }
}

function goNext() {
  if (state.index === state.flow.length - 1) {
    showResult();
    return;
  }
  state.index += 1;
  renderQuestion();
}

function goBack() {
  if (state.index === 0) {
    return;
  }
  state.index -= 1;
  renderQuestion();
}

function average(items) {
  if (!items.length) {
    return 0;
  }
  return items.reduce((sum, item) => sum + item, 0) / items.length;
}

function scoresBy(predicate) {
  return state.flow
    .filter((question) => predicate(question) && state.answers[question.id] !== undefined)
    .map((question) => state.answers[question.id]);
}

function getDimensionCode() {
  const intenseScore = average(
    scoresBy((question) =>
      question.tags.some((tag) => ["heat", "salt", "smoky", "pungent"].includes(tag)),
    ),
  );
  const pairingScore = average(scoresBy((question) => question.kind === "pairing"));
  const weirdScore = average(
    scoresBy((question) =>
      question.tags.some((tag) => ["fermented", "bitter", "slimy", "adventure"].includes(tag)),
    ),
  );
  const comfortScore = average(
    scoresBy((question) =>
      question.tags.some((tag) => ["sweet", "fat", "comfort", "soft"].includes(tag)),
    ),
  );
  const brightScore = average(
    scoresBy((question) =>
      question.tags.some((tag) => ["bright", "bitter", "umami", "pungent"].includes(tag)),
    ),
  );

  const code = [
    intenseScore >= 3.25 ? "H" : "C",
    pairingScore >= 3.2 ? "M" : "O",
    weirdScore >= 2.85 ? "W" : "P",
    comfortScore >= brightScore ? "F" : "B",
  ].join("");

  return {
    code,
    scores: {
      intenseScore,
      pairingScore,
      weirdScore,
      comfortScore,
      brightScore,
    },
  };
}

function buildDescription(code, scores) {
  const [intensity, pairing, weirdness, texture] = code;
  const name = fallbackNames[code] || "未知风味标本";
  const intensityLine =
    intensity === "H"
      ? "你不是在吃饭，你是在给味蕾点火、通电、盖章。"
      : "你对味道的音量很挑剔，清楚、舒展、别吵，是你餐桌上的基本礼貌。";
  const pairingLine =
    pairing === "M"
      ? "只要逻辑够疯，你就愿意先尝一口再审判。"
      : "你尊重食物的户口本，甜的、咸的、热的、冷的最好各回各家。";
  const weirdLine =
    weirdness === "W"
      ? "发酵、苦味和怪气味在别人那里是警报，在你这里是隐藏关卡。"
      : "你能欣赏复杂，但不喜欢被一口味道当场绑架。";
  const textureLine =
    texture === "F"
      ? "甜、脂香和熟悉感会降低你的防御，让你短暂变成一块被黄油说服的人。"
      : "你偏爱有棱角的味道，酸、苦、鲜、辛像一排小刀，切得清楚才痛快。";

  return {
    name,
    text: `${intensityLine}${pairingLine}${weirdLine}${textureLine} 综合来看，你的味觉人格是“${name}”：表面像正常人点菜，内心其实有一套秘密风味刑法，谁能上桌、谁该流放，你心里清楚得很。`,
    scores,
  };
}

function showResult() {
  const { code, scores } = getDimensionCode();
  const result = buildDescription(code, scores);
  quizPanel.classList.add("is-hidden");
  resultPanel.classList.remove("is-hidden");
  resultName.textContent = result.name;
  resultCode.textContent = code;
  resultDesc.textContent = result.text;
  renderDimensions(code);
}

function renderDimensions(code) {
  dimensionGrid.innerHTML = "";
  for (const letter of code) {
    const meta = dimensionMeta[letter];
    const card = document.createElement("article");
    card.className = "dimension-card";
    card.innerHTML = `<strong>${letter} · ${meta.name}</strong><span>${meta.desc}</span>`;
    dimensionGrid.appendChild(card);
  }
}

ratingGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".rating-option");
  if (!button) {
    return;
  }
  answerCurrent(Number(button.dataset.score));
});

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz);
nextBtn.addEventListener("click", goNext);
backBtn.addEventListener("click", goBack);
