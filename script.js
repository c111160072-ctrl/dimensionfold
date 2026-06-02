const SITE_CONFIG = {
  filmTitle: "慢慢走的人",
  genre: "人生劇情片 / 家庭溫情 / 成長療癒",
  logline: "一個在城市裡迷失的男人，回到故鄉後，從父親留下的木箱裡重新理解愛與人生。",
  concept: "本片想拍的不是一個人如何成功，而是一個人如何承認自己累了，如何在失去之後重新理解愛。",
  audience: "面向 25 至 45 歲都市工作者、離鄉青年、中年轉折族群，以及喜愛家庭與人生題材的觀眾。",
  tagline: "人生不是只有撐下去一種活法。",
  heroImage: "assets/film-key-visual.svg",
  funding: {
    target: 8000000,
    raised: 3420000,
    pledgeOptions: [600, 1200, 3200, 8000],
  },
  budget: {
    total: 8000000,
    marketingPercent: 28,
    items: [
      { label: "拍攝製作", percent: 52, note: "主要場景、劇組、器材、演員與後期基礎製作" },
      { label: "電影行銷", percent: 28, note: "預告、社群投放、試映活動、媒體素材與口碑擴散" },
      { label: "平台營運", percent: 8, note: "籌資頁維護、支持者互動、金流與客服成本" },
      { label: "預備金", percent: 12, note: "天候、補拍、交通與不可預期支出" },
    ],
    marketingChannels: [
      { label: "社群廣告", percent: 38 },
      { label: "預告與短影音", percent: 24 },
      { label: "試映與口碑", percent: 20 },
      { label: "媒體公關", percent: 12 },
      { label: "海報物料", percent: 6 },
    ],
  },
  characters: [
    {
      id: "xiangyuan",
      name: "林向遠",
      note: "35歲，城市廣告企劃",
      opening: "我以前以為，只要一直往前走，就不會聽見自己心裡的聲音。",
      prompts: [
        { q: "你為什麼回故鄉？", a: "我原本只是回去看一個木箱。後來才發現，我真正不敢打開的是自己。" },
        { q: "你最想對父親說什麼？", a: "我想說，我其實一直在等他叫我慢一點。只是我們都太晚才學會開口。" },
        { q: "你現在想成為誰？", a: "我想成為一個不必靠忙碌證明自己存在的人。" },
      ],
    },
    {
      id: "alan",
      name: "阿蘭",
      note: "65歲，雜貨店老闆，也是母親",
      opening: "人留下來的東西，不一定值錢，但常常很重。",
      prompts: [
        { q: "你怎麼看向遠的離開？", a: "孩子要走，母親不能把門鎖起來。只是門口的燈，我一直替他留著。" },
        { q: "你最懂人生的哪件事？", a: "很多話沒說出口，日子也會過。可是能說的時候，還是要說。" },
        { q: "雜貨店對你是什麼？", a: "是生活。有人來買鹽，也有人來找一點被記得的感覺。" },
      ],
    },
    {
      id: "bochuan",
      name: "陳柏川",
      note: "35歲，高中老師",
      opening: "留下來不是沒去處，有時候是你知道自己想守住什麼。",
      prompts: [
        { q: "你羨慕城市生活嗎？", a: "偶爾會。但我更怕有一天很成功，卻說不出自己今天為什麼開心。" },
        { q: "你想提醒向遠什麼？", a: "人生不是考試，沒有人規定幾歲要交卷。" },
        { q: "你相信重新開始嗎？", a: "相信。只是重新開始不一定很大聲，也可能只是明天醒來，願意好好吃早餐。" },
      ],
    },
    {
      id: "xiaohe",
      name: "小禾",
      note: "17歲，高中生",
      opening: "我不知道以後要去哪，但我不想只是被答案推著走。",
      prompts: [
        { q: "你害怕長大嗎？", a: "怕。因為大人好像都很會忍，可是沒有人告訴我，忍到最後會變成什麼。" },
        { q: "你想成為什麼樣的人？", a: "我想成為一個即使不知道答案，也願意繼續生活的人。" },
        { q: "你從向遠身上看到什麼？", a: "我看到大人也會迷路。這讓我有一點放心。" },
      ],
    },
  ],
};

let raisedAmount = SITE_CONFIG.funding.raised;
let activeCharacter = SITE_CONFIG.characters[0];

const money = new Intl.NumberFormat("zh-TW", {
  style: "currency",
  currency: "TWD",
  maximumFractionDigits: 0,
});

function bindContent() {
  document.querySelectorAll("[data-bind]").forEach((element) => {
    const key = element.dataset.bind;
    if (SITE_CONFIG[key]) element.textContent = SITE_CONFIG[key];
  });

  document.querySelectorAll("[data-bind-src]").forEach((element) => {
    const key = element.dataset.bindSrc;
    if (SITE_CONFIG[key]) element.setAttribute("src", SITE_CONFIG[key]);
  });
}

function renderFunding() {
  const target = SITE_CONFIG.funding.target;
  const percent = Math.min(100, Math.round((raisedAmount / target) * 100));

  document.getElementById("raisedAmount").textContent = money.format(raisedAmount);
  document.getElementById("targetAmount").textContent = money.format(target);
  document.getElementById("fundingPercent").textContent = `${percent}%`;
  document.getElementById("progressBar").style.width = `${percent}%`;
}

function renderPledgeButtons() {
  const container = document.getElementById("pledgeButtons");
  container.innerHTML = "";

  SITE_CONFIG.funding.pledgeOptions.forEach((amount, index) => {
    const button = document.createElement("button");
    button.className = index === 1 ? "primary" : "";
    button.type = "button";
    button.textContent = `支持 ${money.format(amount)}`;
    button.addEventListener("click", () => {
      raisedAmount += amount;
      renderFunding();
      appendMessage("viewer", "觀眾", `我想支持 ${money.format(amount)}，讓這部片被更多人看見。`);
      appendMessage("role", activeCharacter.name, "謝謝你。每一次支持，都像替這段故事多留了一盞燈。");
    });
    container.appendChild(button);
  });
}

function renderBudget() {
  const budgetList = document.getElementById("budgetList");
  budgetList.innerHTML = "";

  SITE_CONFIG.budget.items.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<b>${item.percent}%</b><span><strong>${item.label}</strong><br>${item.note}</span>`;
    budgetList.appendChild(li);
  });

  const marketingBudget = SITE_CONFIG.budget.total * (SITE_CONFIG.budget.marketingPercent / 100);
  document.getElementById("marketingPercent").textContent = `${SITE_CONFIG.budget.marketingPercent}%`;
  document.getElementById("marketingSummary").textContent =
    `總預算 ${money.format(SITE_CONFIG.budget.total)}，其中電影行銷預算占 ${SITE_CONFIG.budget.marketingPercent}%，金額為 ${money.format(marketingBudget)}。行銷重點放在預告短影音、社群議題擴散、試映口碑與支持者再傳播。`;

  const channelList = document.getElementById("channelList");
  channelList.innerHTML = "";
  SITE_CONFIG.budget.marketingChannels.forEach((channel) => {
    const row = document.createElement("div");
    row.className = "channel";
    row.innerHTML = `
      <strong>${channel.label}</strong>
      <span class="channel-meter" style="--w: ${channel.percent}%"><span></span></span>
      <span>${channel.percent}%</span>
    `;
    channelList.appendChild(row);
  });
}

function renderCharacters() {
  const tabs = document.getElementById("characterTabs");
  tabs.innerHTML = "";

  SITE_CONFIG.characters.forEach((character) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = character.name;
    button.className = character.id === activeCharacter.id ? "active" : "";
    button.addEventListener("click", () => selectCharacter(character.id));
    tabs.appendChild(button);
  });

  renderDialogue();
}

function selectCharacter(id) {
  activeCharacter = SITE_CONFIG.characters.find((character) => character.id === id) || SITE_CONFIG.characters[0];
  renderCharacters();
}

function renderDialogue() {
  document.getElementById("activeRole").textContent = activeCharacter.name;
  document.getElementById("activeRoleNote").textContent = activeCharacter.note;

  const messageWindow = document.getElementById("messageWindow");
  messageWindow.innerHTML = "";
  appendMessage("role", activeCharacter.name, activeCharacter.opening);

  const promptButtons = document.getElementById("promptButtons");
  promptButtons.innerHTML = "";

  activeCharacter.prompts.forEach((prompt) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = prompt.q;
    button.addEventListener("click", () => {
      appendMessage("viewer", "觀眾", prompt.q);
      appendMessage("role", activeCharacter.name, prompt.a);
    });
    promptButtons.appendChild(button);
  });
}

function appendMessage(type, speaker, text) {
  const messageWindow = document.getElementById("messageWindow");
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.innerHTML = `<small>${speaker}</small>${text}`;
  messageWindow.appendChild(message);
  messageWindow.scrollTop = messageWindow.scrollHeight;
}

bindContent();
renderFunding();
renderPledgeButtons();
renderBudget();
renderCharacters();
