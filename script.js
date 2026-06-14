const examDate = new Date("2026-06-22T00:00:00+08:00");
const today = new Date("2026-06-14T00:00:00+08:00");

const schedule = [
  {
    date: "6月14日",
    day: "第1天",
    title: "搭环境 + 语法基础",
    tasks: ["复盘第1-2章：运行方式、变量、注释、输入输出", "做单选15题、判断8题", "手写：摄氏/华氏转换、BMI计算"]
  },
  {
    date: "6月15日",
    day: "第2天",
    title: "基本数据类型",
    tasks: ["复盘第3章：数值、字符串、math库、运算符优先级", "做单选15题、填空2题", "手写：字符串统计、数字格式化输出"]
  },
  {
    date: "6月16日",
    day: "第3天",
    title: "分支与循环",
    tasks: ["复盘第4章：if、for、while、break、continue", "做判断10题、多选3题", "手写：求素数、累加求和、成绩等级"]
  },
  {
    date: "6月17日",
    day: "第4天",
    title: "函数与代码复用",
    tasks: ["复盘第5章：函数定义、参数、返回值、变量作用域", "做单选10题、填空2题", "手写：阶乘函数、最大公约数、递归求和"]
  },
  {
    date: "6月18日",
    day: "第5天",
    title: "列表、元组、字典",
    tasks: ["复盘第6章：序列操作、列表方法、字典增删改查", "做多选2题、判断10题", "手写：词频统计、学生成绩表"]
  },
  {
    date: "6月19日",
    day: "第6天",
    title: "文件与数据格式化",
    tasks: ["复盘第7章：open、read/write、with、CSV/JSON思路", "做填空3题、编程1题", "手写：读取成绩文件并求平均"]
  },
  {
    date: "6月20日",
    day: "第7天",
    title: "程序设计方法 + 科学计算",
    tasks: ["复盘第8-9章：模块化、pyinstaller、数据处理、可视化", "做编程2题", "整理错题：把原因写成一句话"]
  },
  {
    date: "6月21日",
    day: "第8天",
    title: "整卷模拟 + 查漏补缺",
    tasks: ["按2小时做一套模拟：单选30、多选5、判断20、填空5、编程3", "只复习错题和高频语法", "晚上轻量回顾，不再猛刷新题"]
  }
];

const questionBank = {
  single: [
    {
      q: "下列哪个变量名在 Python 中是合法的？",
      options: ["2score", "class", "student_name", "total-score"],
      answer: ["C"],
      explain: "变量名不能以数字开头，不能使用关键字，不能包含减号。student_name 合法。"
    },
    {
      q: "表达式 3 ** 2 // 2 的结果是？",
      options: ["4", "4.5", "5", "9"],
      answer: ["A"],
      explain: "先算幂运算 3 ** 2 得 9，再整除 2，结果为 4。"
    },
    {
      q: "input() 函数返回的数据类型是？",
      options: ["int", "float", "str", "list"],
      answer: ["C"],
      explain: "input() 无论输入数字还是文字，默认返回字符串。"
    },
    {
      q: "下列哪个语句可以导入 math 模块？",
      options: ["include math", "import math", "using math", "load math"],
      answer: ["B"],
      explain: "Python 中导入模块常用 import math。"
    },
    {
      q: "执行 len('Python程序') 的结果是？",
      options: ["6", "8", "9", "报错"],
      answer: ["B"],
      explain: "Python 按字符计数，Python 有6个字符，程序有2个汉字，共8。"
    },
    {
      q: "列表 a = [1, 2, 3]，执行 a.append(4) 后 a 为？",
      options: ["[1, 2, 3]", "[1, 2, 3, 4]", "[4, 1, 2, 3]", "None"],
      answer: ["B"],
      explain: "append 在列表末尾追加元素，会直接修改原列表。"
    },
    {
      q: "下列关于字典的说法正确的是？",
      options: ["字典用下标位置访问元素", "字典由键值对组成", "字典键必须是列表", "字典不能修改"],
      answer: ["B"],
      explain: "字典由 key:value 键值对组成，通过键访问值。"
    },
    {
      q: "打开文件并在文件末尾追加内容，应使用的模式是？",
      options: ["r", "w", "a", "x"],
      answer: ["C"],
      explain: "a 表示追加写入，w 会覆盖原文件，r 是读取。"
    }
  ],
  multi: [
    {
      q: "下列哪些属于 Python 的组合数据类型？",
      options: ["列表 list", "字典 dict", "字符串 str", "元组 tuple"],
      answer: ["A", "B", "D"],
      explain: "列表、元组、字典常作为组合数据类型考查；字符串通常归入基本数据类型中的字符串类型。"
    },
    {
      q: "关于函数，下列说法正确的有？",
      options: ["函数可以有返回值", "函数必须有参数", "return 会结束函数执行", "函数有助于代码复用"],
      answer: ["A", "C", "D"],
      explain: "函数可以无参数；return 返回结果并结束函数；函数能提升复用性。"
    },
    {
      q: "下列哪些语句可能用于循环控制？",
      options: ["break", "continue", "else", "pass"],
      answer: ["A", "B", "C"],
      explain: "break 和 continue 直接控制循环；循环可带 else。pass 是空语句，不专门控制循环流程。"
    },
    {
      q: "关于文件操作，下列说法正确的有？",
      options: ["with open(...) 可以自动关闭文件", "read() 用于读取内容", "w 模式一定保留原内容", "文件路径可以使用字符串表示"],
      answer: ["A", "B", "D"],
      explain: "w 模式会覆盖原内容；with、read、字符串路径都是常见考点。"
    },
    {
      q: "下列哪些表达式结果为 True？",
      options: ["3 > 2 and 5 > 4", "not False", "3 == '3'", "10 % 2 == 0"],
      answer: ["A", "B", "D"],
      explain: "数字3和字符串'3'类型不同，3 == '3' 为 False。"
    }
  ],
  judge: [
    {
      q: "Python 程序的缩进会影响程序结构。",
      answer: ["T"],
      explain: "正确。Python 使用缩进表示代码块。"
    },
    {
      q: "列表和字符串都支持索引访问。",
      answer: ["T"],
      explain: "正确。二者都属于序列，可以用索引取元素。"
    },
    {
      q: "局部变量可以在函数外部直接访问。",
      answer: ["F"],
      explain: "错误。局部变量只在函数内部有效。"
    },
    {
      q: "while 循环条件一直为 True 时，程序一定会自动停止。",
      answer: ["F"],
      explain: "错误。如果没有 break 或外部中断，可能形成死循环。"
    },
    {
      q: "字典中的键必须唯一。",
      answer: ["T"],
      explain: "正确。同一个键只能对应一个当前值。"
    },
    {
      q: "使用 open('a.txt', 'r') 打开不存在的文件会自动创建文件。",
      answer: ["F"],
      explain: "错误。r 模式读取不存在文件会报错；w/a 等写入模式可能创建。"
    },
    {
      q: "Python 中 def 用于定义函数。",
      answer: ["T"],
      explain: "正确。函数定义格式为 def 函数名(...):。"
    },
    {
      q: "break 只能跳出当前所在的一层循环。",
      answer: ["T"],
      explain: "正确。嵌套循环中 break 只结束最内层当前循环。"
    }
  ],
  blank: [
    {
      q: "若要输出变量 x 的类型，应使用内置函数 ____。",
      answer: ["type"],
      explain: "type(x) 可以查看变量 x 的数据类型。"
    },
    {
      q: "列表 nums = [1, 2, 3]，获取最后一个元素可写 nums[____]。",
      answer: ["-1"],
      explain: "Python 支持负索引，-1 表示最后一个元素。"
    },
    {
      q: "定义函数时使用关键字 ____。",
      answer: ["def"],
      explain: "def 是 define 的缩写，用于函数定义。"
    },
    {
      q: "打开文件后推荐使用 ____ 语句管理上下文，避免忘记关闭文件。",
      answer: ["with"],
      explain: "with open(...) as f: 可以在代码块结束后自动关闭文件。"
    },
    {
      q: "将字符串 '123' 转换为整数，应使用 ____('123')。",
      answer: ["int"],
      explain: "int('123') 得到整数 123。"
    }
  ],
  code: [
    {
      q: "编写函数 is_even(n)，判断整数 n 是否为偶数，是偶数返回 True，否则返回 False。",
      sample: "is_even(8) -> True\nis_even(7) -> False",
      answer: ["def is_even(n):\n    return n % 2 == 0"],
      explain: "要点：使用取余运算 n % 2；函数必须返回布尔值，不只是 print。"
    },
    {
      q: "输入一个成绩 score，输出等级：90及以上为A，80-89为B，60-79为C，60以下为D。",
      sample: "输入：85\n输出：B",
      answer: ["score = int(input())\nif score >= 90:\n    print('A')\nelif score >= 80:\n    print('B')\nelif score >= 60:\n    print('C')\nelse:\n    print('D')"],
      explain: "要点：分支顺序从高到低；elif 避免重复判断；注意冒号和缩进。"
    },
    {
      q: "给定列表 nums = [3, 5, 2, 8, 1]，不用内置 sum，使用循环求列表元素之和。",
      sample: "输出：19",
      answer: ["nums = [3, 5, 2, 8, 1]\ntotal = 0\nfor n in nums:\n    total += n\nprint(total)"],
      explain: "要点：先设置累加变量 total，再通过 for 循环逐个累加。"
    },
    {
      q: "编写程序统计字符串 s = 'banana' 中每个字符出现的次数，结果保存到字典中并输出。",
      sample: "可能输出：{'b': 1, 'a': 3, 'n': 2}",
      answer: ["s = 'banana'\ncount = {}\nfor ch in s:\n    count[ch] = count.get(ch, 0) + 1\nprint(count)"],
      explain: "要点：字典的键是字符，值是次数；get(ch, 0) 可处理第一次出现的字符。"
    },
    {
      q: "用 with open 读取 data.txt 的全部内容并输出。只写核心代码。",
      sample: "文件内容是什么，就输出什么。",
      answer: ["with open('data.txt', 'r', encoding='utf-8') as f:\n    text = f.read()\nprint(text)"],
      explain: "要点：open 的 r 模式表示读取；encoding 可避免中文乱码；with 自动关闭文件。"
    }
  ]
};

let currentType = "single";
let currentIndex = 0;
let checked = false;
let score = 0;
let total = 0;
let wrongQuestions = JSON.parse(localStorage.getItem("pythonWrongQuestions") || "[]");

const typeNames = {
  single: "单选题",
  multi: "多选题",
  judge: "判断题",
  blank: "填空题",
  code: "简答/编程题",
  wrong: "错题本"
};

const typeScores = {
  single: 1,
  multi: 2,
  judge: 1,
  blank: 2,
  code: 10,
  wrong: 0
};

function init() {
  renderCountdown();
  renderSchedule();
  bindEvents();
  renderQuestion();
}

function renderCountdown() {
  const diff = Math.ceil((examDate - today) / (1000 * 60 * 60 * 24));
  document.querySelector("#daysLeft").textContent = diff;
  document.querySelector("#todayTask").textContent = schedule[0].tasks.join("；");
}

function renderSchedule() {
  const box = document.querySelector("#schedule");
  box.innerHTML = schedule.map((item, index) => `
    <article class="day-card ${index === 0 ? "today" : ""}">
      <div class="date"><span>${item.date}</span><strong>${item.day}</strong></div>
      <h3>${item.title}</h3>
      <ul>${item.tasks.map(task => `<li>${task}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function bindEvents() {
  document.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(item => item.classList.remove("active"));
      btn.classList.add("active");
      currentType = btn.dataset.type;
      currentIndex = 0;
      checked = false;
      score = 0;
      total = 0;
      renderQuestion();
    });
  });

  document.querySelector("#checkBtn").addEventListener("click", checkAnswer);
  document.querySelector("#nextBtn").addEventListener("click", nextQuestion);
  document.querySelector("#resetBtn").addEventListener("click", () => {
    currentIndex = 0;
    checked = false;
    score = 0;
    total = 0;
    renderQuestion();
  });
}

function getActiveBank() {
  if (currentType === "wrong") {
    return wrongQuestions;
  }
  return questionBank[currentType];
}

function renderQuestion() {
  const bank = getActiveBank();
  const typeLabel = document.querySelector("#typeLabel");
  const title = document.querySelector("#questionTitle");
  const card = document.querySelector("#questionCard");

  typeLabel.textContent = typeNames[currentType];
  title.textContent = bank.length ? `第${currentIndex + 1}题 / 共${bank.length}题` : "暂无题目";
  updateScore();

  if (!bank.length) {
    card.innerHTML = `<p class="question-text">这里还没有题目。做错题后会自动加入错题本。</p>`;
    return;
  }

  const item = bank[currentIndex];
  const questionType = item.sourceType || currentType;
  let html = `<p class="question-text">${item.q}</p>`;

  if (questionType === "single" || questionType === "multi") {
    const inputType = questionType === "single" ? "radio" : "checkbox";
    html += `<div class="options">${item.options.map((option, idx) => {
      const letter = String.fromCharCode(65 + idx);
      return `<label class="option"><input type="${inputType}" name="answer" value="${letter}"><span>${letter}. ${option}</span></label>`;
    }).join("")}</div>`;
  } else if (questionType === "judge") {
    html += `
      <div class="options">
        <label class="option"><input type="radio" name="answer" value="T"><span>正确</span></label>
        <label class="option"><input type="radio" name="answer" value="F"><span>错误</span></label>
      </div>`;
  } else if (questionType === "blank") {
    html += `<input class="answer-input" id="blankAnswer" placeholder="在这里输入答案，例如：def">`;
  } else {
    html += `${item.sample ? `<pre>${escapeHtml(item.sample)}</pre>` : ""}<textarea id="codeAnswer" placeholder="在这里写思路或代码。提交后会显示参考答案和得分要点。"></textarea>`;
  }

  card.innerHTML = html;
}

function getUserAnswer(questionType) {
  if (questionType === "single" || questionType === "multi" || questionType === "judge") {
    return Array.from(document.querySelectorAll("input[name='answer']:checked")).map(input => input.value).sort();
  }
  if (questionType === "blank") {
    return [document.querySelector("#blankAnswer")?.value.trim()];
  }
  return [document.querySelector("#codeAnswer")?.value.trim()];
}

function checkAnswer() {
  const bank = getActiveBank();
  if (!bank.length || checked) return;

  const item = bank[currentIndex];
  const questionType = item.sourceType || currentType;
  const userAnswer = getUserAnswer(questionType);
  const rightAnswer = [...item.answer].map(String).sort();
  let correct = false;

  if (questionType === "code") {
    correct = userAnswer[0].length >= 20;
  } else if (questionType === "blank") {
    correct = rightAnswer.some(ans => ans.toLowerCase() === (userAnswer[0] || "").toLowerCase());
  } else {
    correct = JSON.stringify(userAnswer) === JSON.stringify(rightAnswer);
  }

  checked = true;
  total += typeScores[questionType] || 0;
  if (correct) {
    score += typeScores[questionType] || 0;
  } else {
    addWrongQuestion(item, questionType);
  }

  showFeedback(item, questionType, userAnswer, correct);
  updateScore();
}

function showFeedback(item, questionType, userAnswer, correct) {
  const card = document.querySelector("#questionCard");
  const answerText = questionType === "judge"
    ? item.answer.map(value => value === "T" ? "正确" : "错误").join("、")
    : item.answer.join("、");
  const feedback = document.createElement("div");
  feedback.className = `feedback ${correct ? "correct" : "wrong"}`;
  feedback.innerHTML = `
    <strong>${correct ? "答对了" : "需要回看"}</strong>
    <p>你的答案：${escapeHtml(userAnswer.filter(Boolean).join("、") || "未作答")}</p>
    <p>参考答案：${questionType === "code" ? `<pre>${escapeHtml(item.answer[0])}</pre>` : escapeHtml(answerText)}</p>
    <p>解析：${item.explain}</p>
  `;
  card.appendChild(feedback);
}

function nextQuestion() {
  const bank = getActiveBank();
  if (!bank.length) return;
  currentIndex = (currentIndex + 1) % bank.length;
  checked = false;
  renderQuestion();
}

function updateScore() {
  document.querySelector("#scoreText").textContent = `${score} / ${total}`;
}

function addWrongQuestion(item, questionType) {
  const exists = wrongQuestions.some(q => q.q === item.q);
  if (!exists) {
    wrongQuestions.push({ ...item, sourceType: questionType });
    localStorage.setItem("pythonWrongQuestions", JSON.stringify(wrongQuestions));
  }
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

init();
