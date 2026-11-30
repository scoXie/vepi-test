// ============================================================
// 1. ВОПРОСЫ
// ============================================================
// scale: it | economics | law | management | psychology | medicine | engineering | creative

const questions = [
  // --- IT и данные (4) ---
  { scale: "it", text: "Мне нравится разбираться, как устроены программы и алгоритмы.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "it", text: "Я готов часами искать ошибку в коде или схеме, пока не найду причину.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "it", text: "Мне интересно работать с данными: собирать, анализировать, находить закономерности.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "it", text: "Идея автоматизировать рутинную работу с помощью программы кажется мне привлекательной.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },

  // --- Экономика и финансы (4) ---
  { scale: "economics", text: "Мне нравится работать с числами, таблицами и расчётами.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "economics", text: "Я замечаю, когда в отчёте или смете что-то не сходится.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "economics", text: "Мне интересно, как устроены финансы компании и откуда берётся прибыль.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "economics", text: "Я готов нести ответственность за точность цифр и документов.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },

  // --- Право и безопасность (4) ---
  { scale: "law", text: "Мне интересно разбираться в законах, правилах и регламентах.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "law", text: "Я готов отстаивать свою точку зрения, опираясь на факты и нормы.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "law", text: "Мне важно, чтобы всё было по справедливости и по закону.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "law", text: "Мне нравится проверять документы на соответствие правилам.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },

  // --- Управление и бизнес (4) ---
  { scale: "management", text: "Мне нравится организовывать людей и распределять задачи.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "management", text: "Я готов брать ответственность за результат команды.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "management", text: "Мне интересно придумывать, как улучшить процесс или продукт.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "management", text: "Я умею убеждать людей и вести их за собой.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },

  // --- Психология и образование (4) ---
  { scale: "psychology", text: "Мне нравится помогать людям разбираться в их проблемах.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "psychology", text: "Я умею слушать и сопереживать, не перебивая.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "psychology", text: "Мне интересно, как люди принимают решения и почему ведут себя так или иначе.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "psychology", text: "Мне нравится объяснять сложное простыми словами.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },

  // --- Медицина и здоровье (3) ---
  { scale: "medicine", text: "Мне интересно, как устроен человеческий организм.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "medicine", text: "Я готов помогать людям, даже если это требует терпения и выдержки.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "medicine", text: "Мне не страшно работать с биологическими материалами и медицинской техникой.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },

  // --- Инженерия и технологии (4) ---
  { scale: "engineering", text: "Мне нравится разбираться, как устроены механизмы и машины.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "engineering", text: "Я готов чертить, конструировать и собирать что-то своими руками.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "engineering", text: "Мне интересно, как работают энергетические и производственные системы.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "engineering", text: "Мне нравится решать задачи, где нужно учитывать физику и технические ограничения.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },

  // --- Творчество и коммуникации (3) ---
  { scale: "creative", text: "Мне нравится придумывать визуальные образы, тексты или истории.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "creative", text: "Я готов выступать публично и доносить идеи до аудитории.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
  { scale: "creative", text: "Мне интересно, как устроены реклама, медиа и коммуникации.", options: ["Совсем нет", "Скорее нет", "Скорее да", "Определённо да"] },
];

// ============================================================
// 2. НАПРАВЛЕНИЯ
// ============================================================
const programs = [
  // IT и данные
  { scale: "it", institute: true,  name: "Прикладная информатика", url: "https://vepi.ru/" },
  { scale: "it", institute: false, name: "Фундаментальная информатика и ИТ", url: "" },
  { scale: "it", institute: false, name: "Data Science / Анализ данных", url: "" },

  // Экономика и финансы
  { scale: "economics", institute: true,  name: "Экономика", url: "https://vepi.ru/" },
  { scale: "economics", institute: true,  name: "Экономическая безопасность", url: "https://vepi.ru/" },
  { scale: "economics", institute: false, name: "Финансы и кредит", url: "" },

  // Право и безопасность
  { scale: "law", institute: true,  name: "Юриспруденция", url: "https://vepi.ru/" },
  { scale: "law", institute: true,  name: "Судебная и прокурорская деятельность", url: "https://vepi.ru/" },
  { scale: "law", institute: true,  name: "Таможенное дело", url: "https://vepi.ru/" },
  { scale: "law", institute: false, name: "Правоохранительная деятельность", url: "" },

  // Управление и бизнес
  { scale: "management", institute: true,  name: "Менеджмент", url: "https://vepi.ru/" },
  { scale: "management", institute: true,  name: "Инноватика", url: "https://vepi.ru/" },
  { scale: "management", institute: false, name: "Бизнес-информатика", url: "" },

  // Психология и образование
  { scale: "psychology", institute: true,  name: "Психология", url: "https://vepi.ru/" },
  { scale: "psychology", institute: true,  name: "Психолого-педагогическое образование", url: "https://vepi.ru/" },
  { scale: "psychology", institute: false, name: "Педагогическое образование", url: "" },

  // Медицина и здоровье (в ВЭПИ нет)
  { scale: "medicine", institute: false, name: "Лечебное дело", url: "" },
  { scale: "medicine", institute: false, name: "Сестринское дело", url: "" },
  { scale: "medicine", institute: false, name: "Физическая культура и спорт", url: "" },

  // Инженерия и технологии (в ВЭПИ нет)
  { scale: "engineering", institute: false, name: "Машиностроение", url: "" },
  { scale: "engineering", institute: false, name: "Электроэнергетика и электротехника", url: "" },
  { scale: "engineering", institute: false, name: "Строительство", url: "" },

  // Творчество и коммуникации (в ВЭПИ нет)
  { scale: "creative", institute: false, name: "Дизайн", url: "" },
  { scale: "creative", institute: false, name: "Журналистика", url: "" },
  { scale: "creative", institute: false, name: "Реклама и связи с общественностью", url: "" },
];

// ============================================================
// 3. СОСТОЯНИЕ
// ============================================================
let currentIndex = 0;
let answers = [];

// ============================================================
// 4. ЭЛЕМЕНТЫ
// ============================================================
const screenStart    = document.getElementById("screen-start");
const screenQuestion = document.getElementById("screen-question");
const screenResult   = document.getElementById("screen-result");
const screenAbout    = document.getElementById("screen-about");

const startBtn   = document.getElementById("startBtn");
const backBtn    = document.getElementById("backBtn");
const nextBtn    = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const backToStartBtn = document.getElementById("backToStartBtn");

const navTest  = document.getElementById("navTest");
const navAbout = document.getElementById("navAbout");

const questionText     = document.getElementById("questionText");
const answersContainer = document.getElementById("answersContainer");
const progressFill     = document.getElementById("progressFill");
const currentNum       = document.getElementById("currentNum");
const resultBox        = document.getElementById("resultBox");

// ============================================================
// 5. ФУНКЦИИ
// ============================================================

function showScreen(screen) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
}

// Управление меню в сайдбаре
function setActiveNav(el) {
  document.querySelectorAll(".side-nav-item").forEach(i => i.classList.remove("active"));
  el.classList.add("active");
}

function startTest() {
  currentIndex = 0;
  answers = new Array(questions.length).fill(null);
  showScreen(screenQuestion);
  setActiveNav(navTest);
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentIndex];

  // счётчик и прогресс
  currentNum.textContent = String(currentIndex + 1).padStart(2, "0");
  progressFill.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;

  // текст вопроса
  questionText.textContent = q.text;

  // варианты
  answersContainer.innerHTML = "";
  q.options.forEach((option, i) => {
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.textContent = option;
    if (answers[currentIndex] === i) btn.classList.add("selected");

    btn.addEventListener("click", () => {
      answers[currentIndex] = i;
      document.querySelectorAll(".answer").forEach(el => el.classList.remove("selected"));
      btn.classList.add("selected");
      nextBtn.disabled = false;
    });

    answersContainer.appendChild(btn);
  });

  // кнопки
  backBtn.disabled = currentIndex === 0;
  nextBtn.disabled = answers[currentIndex] === null;
  nextBtn.textContent = currentIndex === questions.length - 1 ? "Показать результат" : "Далее";
}

function goNext() {
  if (answers[currentIndex] === null) return;
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    showResult();
  }
}

function goBack() {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
}

function showResult() {
  // сччет сумм по шщкалам
  const scores = {};
  questions.forEach((q, i) => {
    if (!scores[q.scale]) scores[q.scale] = 0;
    scores[q.scale] += answers[i];
  });

  // находим шкалу с макс
  let bestScale = null;
  let bestScore = -1;
  for (const scale in scores) {
    if (scores[scale] > bestScore) {
      bestScore = scores[scale];
      bestScale = scale;
    }
  }

  const matched = programs.filter(p => p.scale === bestScale);
  const inInstitute = matched.filter(p => p.institute);
  const outside = matched.filter(p => !p.institute);

  resultBox.innerHTML = "";

  // --- Блок 1: направления ВЭПИ ---
  if (inInstitute.length > 0) {
    const h3 = document.createElement("h3");
    h3.textContent = "В ВЭПИ есть подходящие направления:";
    resultBox.appendChild(h3);

    inInstitute.forEach(p => {
      const wrap = document.createElement("div");
      wrap.className = "result-item";

      const name = document.createElement("div");
      name.className = "result-item-name";
      name.textContent = p.name;

      const link = document.createElement("a");
      link.className = "btn-primary";
      link.href = p.url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Перейти на страницу направления";

      wrap.appendChild(name);
      wrap.appendChild(link);
      resultBox.appendChild(wrap);
    });
  }

  // --- Блок 2: направления вне ВЭПИ (если есть) ---
  if (outside.length > 0) {
    const h3 = document.createElement("h3");
    h3.textContent = inInstitute.length > 0
      ? "Также вам стоит рассмотреть:"
      : "В ВЭПИ этого направления нет, но вам стоит рассмотреть:";
    if (inInstitute.length > 0) h3.style.marginTop = "24px";
    resultBox.appendChild(h3);

    const list = document.createElement("ul");
    list.className = "outside-list";
    outside.forEach(p => {
      const li = document.createElement("li");
      li.textContent = p.name;
      list.appendChild(li);
    });
    resultBox.appendChild(list);
  }

  // Если нет
  if (matched.length === 0) {
    resultBox.textContent = "Не удалось подобрать направление. Попробуйте пройти тест ещё раз.";
  }

  showScreen(screenResult);
}

// ============================================================
// 6. СОБЫТИЯ
// ============================================================
startBtn.addEventListener("click", startTest);
nextBtn.addEventListener("click", goNext);
backBtn.addEventListener("click", goBack);
restartBtn.addEventListener("click", () => {
  showScreen(screenStart);
  setActiveNav(navTest);
});

// Навигация по сайдбару
navTest.addEventListener("click", () => {
  showScreen(screenStart);
  setActiveNav(navTest);
});

navAbout.addEventListener("click", () => {
  showScreen(screenAbout);
  setActiveNav(navAbout);
});

backToStartBtn.addEventListener("click", () => {
  showScreen(screenStart);
  setActiveNav(navTest);
});