const roleProfiles = {
  swe: {
    title: "Software Engineer",
    focus: ["technical storytelling", "system design vocabulary", "project trade-offs"],
    prompts: [
      "Explain a challenging bug you fixed and how you isolated the root cause.",
      "Describe a time you made a technical trade-off under deadline pressure.",
      "Walk me through a system you designed for reliability and scale.",
    ],
  },
  pm: {
    title: "Product Manager",
    focus: ["product sense", "metrics", "cross-functional leadership"],
    prompts: [
      "Tell me about a product decision you made with incomplete data.",
      "How would you define success for a new onboarding flow?",
      "Describe a time you aligned engineering, design, and business stakeholders.",
    ],
  },
  data: {
    title: "Data Analyst",
    focus: ["metric definition", "business insight", "experiment reading"],
    prompts: [
      "Tell me about an analysis that changed a business decision.",
      "How would you investigate a sudden drop in conversion?",
      "Explain an experiment result to a non-technical stakeholder.",
    ],
  },
  marketing: {
    title: "Marketing",
    focus: ["campaign narrative", "audience insight", "performance review"],
    prompts: [
      "Tell me about a campaign that exceeded expectations.",
      "How do you localize a message for a new market?",
      "Describe a time you changed strategy based on performance data.",
    ],
  },
};

const questionBank = [
  {
    type: "behavioral",
    company: "Amazon / Meta",
    question: "Tell me about a time you disagreed with your manager.",
    angle: "Use STAR, but make the decision logic and final learning explicit.",
  },
  {
    type: "behavioral",
    company: "Google / Apple",
    question: "Tell me about yourself.",
    angle: "Open with a one-line professional identity, then connect two proof points to the role.",
  },
  {
    type: "role",
    company: "Microsoft / ByteDance",
    question: "What is the most technically complex project you have owned?",
    angle: "Name the constraint, your contribution, and a measurable result.",
  },
  {
    type: "case",
    company: "Google / Meta",
    question: "How would you improve activation for a new user journey?",
    angle: "Clarify goal, segment users, propose metrics, then prioritize experiments.",
  },
  {
    type: "role",
    company: "Amazon / Netflix",
    question: "How do you handle ambiguity when requirements keep changing?",
    angle: "Show communication cadence, risk control, and how you protect delivery quality.",
  },
];

const shadowPrompts = [
  {
    tag: "Behavioral",
    text: "I led a cross-functional project where we reduced onboarding time by thirty percent.",
    feedback: "重点咬清 cross-functional 和 reduced，句尾不要下坠太快。",
  },
  {
    tag: "Technical",
    text: "The main trade-off was between latency, implementation complexity, and long-term maintainability.",
    feedback: "between 后面三项要保持均匀节奏，maintainability 可以分成四拍。",
  },
  {
    tag: "Culture",
    text: "When priorities changed, I aligned the team around the user impact and the business constraint.",
    feedback: "aligned the team around 要连读，但 user impact 需要重音突出。",
  },
];

const gameOptions = [
  { text: "I take full responsibility for the outcome.", correct: true },
  { text: "I am very responsible to the result.", correct: false },
  { text: "I responsible for everything happened.", correct: false },
  { text: "The result is responsible by me.", correct: false },
];

const elements = {
  daysLeft: document.getElementById("daysLeft"),
  roleSelect: document.getElementById("roleSelect"),
  educationInput: document.getElementById("educationInput"),
  experienceSelect: document.getElementById("experienceSelect"),
  buildPlanButton: document.getElementById("buildPlanButton"),
  planList: document.getElementById("planList"),
  readinessChip: document.getElementById("readinessChip"),
  readinessScore: document.getElementById("readinessScore"),
  progressBar: document.getElementById("progressBar"),
  xpScore: document.getElementById("xpScore"),
  targetSentence: document.getElementById("targetSentence"),
  promptTag: document.getElementById("promptTag"),
  playSampleButton: document.getElementById("playSampleButton"),
  recordButton: document.getElementById("recordButton"),
  nextPromptButton: document.getElementById("nextPromptButton"),
  pronunciationScore: document.getElementById("pronunciationScore"),
  meterTitle: document.getElementById("meterTitle"),
  meterFeedback: document.getElementById("meterFeedback"),
  bankFilter: document.getElementById("bankFilter"),
  questionList: document.getElementById("questionList"),
  gameBoard: document.getElementById("gameBoard"),
  checkAnswerButton: document.getElementById("checkAnswerButton"),
};

const state = {
  promptIndex: 0,
  selectedGameOption: null,
  xp: 88,
};

function getReadiness() {
  const days = Number(elements.daysLeft.value);
  const experience = Number(elements.experienceSelect.value);
  const timeScore = Math.min(days * 5, 38);
  const experienceScore = Math.min(experience * 4 + 16, 34);
  const profileScore = elements.educationInput.value.trim().length > 8 ? 18 : 10;
  return Math.min(timeScore + experienceScore + profileScore, 96);
}

function buildPlan() {
  const days = Number(elements.daysLeft.value);
  const role = roleProfiles[elements.roleSelect.value];
  const readiness = getReadiness();
  const sprint = days <= 1 ? "急救冲刺" : days <= 3 ? "三日强化" : "稳定进阶";
  const minutes = days <= 1 ? 45 : days <= 3 ? 35 : 25;

  const items = [
    {
      title: `${sprint}: ${role.title} 高频自我介绍`,
      meta: `${minutes} min · 录 3 遍 · 改掉中式直译`,
    },
    {
      title: `岗位表达: ${role.focus[0]}`,
      meta: `准备 2 个英文故事，补充 result metric 和 trade-off`,
    },
    {
      title: `跟读: ${role.prompts[0]}`,
      meta: `目标相似度 90+，先慢速再恢复面试语速`,
    },
  ];

  elements.planList.innerHTML = items
    .map(
      (item, index) => `
        <article class="plan-item">
          <span>${index + 1}</span>
          <div>
            <strong>${item.title}</strong>
            <small>${item.meta}</small>
          </div>
        </article>
      `,
    )
    .join("");

  elements.readinessScore.textContent = `${readiness}%`;
  elements.progressBar.style.width = `${readiness}%`;
  elements.readinessChip.textContent = readiness >= 80 ? "接近就绪" : readiness >= 60 ? "需要强化" : "优先救急";
}

function renderQuestionBank() {
  const filter = elements.bankFilter.value;
  const questions = filter === "all" ? questionBank : questionBank.filter((item) => item.type === filter);

  elements.questionList.innerHTML = questions
    .map(
      (item) => `
        <article class="question-card">
          <div>
            <span>${item.company}</span>
            <strong>${item.question}</strong>
          </div>
          <p>${item.angle}</p>
        </article>
      `,
    )
    .join("");
}

function renderShadowPrompt() {
  const prompt = shadowPrompts[state.promptIndex];
  elements.promptTag.textContent = prompt.tag;
  elements.targetSentence.textContent = prompt.text;
  elements.meterFeedback.textContent = prompt.feedback;
}

function speakSample() {
  if (!("speechSynthesis" in window)) {
    elements.meterFeedback.textContent = "当前浏览器不支持语音合成，可以先手动朗读这句。";
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(elements.targetSentence.textContent);
  utterance.lang = "en-US";
  utterance.rate = 0.88;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function scoreTranscript(transcript) {
  const targetWords = elements.targetSentence.textContent.toLowerCase().replace(/[^a-z\s]/g, "").split(/\s+/);
  const spokenWords = transcript.toLowerCase().replace(/[^a-z\s]/g, "").split(/\s+/);
  const matched = targetWords.filter((word) => spokenWords.includes(word)).length;
  const coverage = matched / targetWords.length;
  return Math.round(62 + coverage * 38);
}

function startRecording() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!Recognition) {
    const fallbackScore = Math.floor(76 + Math.random() * 17);
    updatePronunciation(fallbackScore);
    elements.meterFeedback.textContent = "当前浏览器不支持语音识别，已先用模拟评分展示流程。";
    return;
  }

  const recognition = new Recognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  elements.recordButton.textContent = "聆听中...";
  recognition.start();

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    updatePronunciation(scoreTranscript(transcript));
    elements.meterFeedback.textContent = `识别到: "${transcript}"。继续对齐重音、停顿和结尾语调。`;
  };

  recognition.onerror = () => {
    updatePronunciation(78);
    elements.meterFeedback.textContent = "没有稳定识别到语音，建议靠近麦克风并放慢第一遍。";
  };

  recognition.onend = () => {
    elements.recordButton.textContent = "开始跟读";
  };
}

function updatePronunciation(score) {
  elements.pronunciationScore.textContent = score;
  elements.meterTitle.textContent = score >= 90 ? "几乎一致" : score >= 82 ? "接近 native rhythm" : "还需要拆句";
  state.xp += score >= 90 ? 18 : 10;
  elements.xpScore.textContent = state.xp;
}

function renderGame() {
  elements.gameBoard.innerHTML = `
    <p class="game-question">选择最自然的英文表达</p>
    ${gameOptions
      .map(
        (option, index) => `
          <button class="answer-option" type="button" data-index="${index}">
            ${option.text}
          </button>
        `,
      )
      .join("")}
  `;
}

function checkAnswer() {
  if (state.selectedGameOption === null) {
    return;
  }

  const buttons = document.querySelectorAll(".answer-option");
  buttons.forEach((button, index) => {
    const option = gameOptions[index];
    button.classList.toggle("correct", option.correct);
    button.classList.toggle("wrong", index === state.selectedGameOption && !option.correct);
  });

  if (gameOptions[state.selectedGameOption].correct) {
    state.xp += 12;
    elements.xpScore.textContent = state.xp;
    elements.checkAnswerButton.textContent = "答对了 +12 XP";
  } else {
    elements.checkAnswerButton.textContent = "再看一次正确表达";
  }
}

document.querySelectorAll(".segmented button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".segmented button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

elements.buildPlanButton.addEventListener("click", buildPlan);
elements.roleSelect.addEventListener("change", buildPlan);
elements.daysLeft.addEventListener("change", buildPlan);
elements.experienceSelect.addEventListener("change", buildPlan);
elements.educationInput.addEventListener("input", buildPlan);
elements.bankFilter.addEventListener("change", renderQuestionBank);
elements.playSampleButton.addEventListener("click", speakSample);
elements.recordButton.addEventListener("click", startRecording);
elements.nextPromptButton.addEventListener("click", () => {
  state.promptIndex = (state.promptIndex + 1) % shadowPrompts.length;
  renderShadowPrompt();
});

elements.gameBoard.addEventListener("click", (event) => {
  const option = event.target.closest(".answer-option");
  if (!option) {
    return;
  }

  state.selectedGameOption = Number(option.dataset.index);
  document.querySelectorAll(".answer-option").forEach((button) => button.classList.remove("selected", "correct", "wrong"));
  option.classList.add("selected");
  elements.checkAnswerButton.textContent = "提交答案";
});

elements.checkAnswerButton.addEventListener("click", checkAnswer);

buildPlan();
renderQuestionBank();
renderShadowPrompt();
renderGame();
