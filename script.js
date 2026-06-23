const questions = [
  {
    text: '日本の国鳥は何ですか？',
    choices: ['ツル', 'スズメ', 'キジ', 'タンチョウ'],
    correct: 2,
  },
  {
    text: '世界で最も面積が大きい国はどこですか？',
    choices: ['カナダ', 'ロシア', 'アメリカ合衆国', '中国'],
    correct: 1,
  },
  {
    text: '日本で最も長い川はどれですか？',
    choices: ['利根川', '木曽川', '荒川', '信濃川'],
    correct: 3,
  },
  {
    text: '元素記号「Au」が表す元素は何ですか？',
    choices: ['銀', '銅', '金', '鉄'],
    correct: 2,
  },
  {
    text: '「モナ・リザ」を描いた画家は誰ですか？',
    choices: ['ミケランジェロ', 'レオナルド・ダ・ヴィンチ', 'ラファエロ', 'ボッティチェリ'],
    correct: 1,
  },
];

const TOTAL = questions.length;

let currentIndex = 0;
let score = 0;

const quizScreen   = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const progressBar  = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const questionText = document.getElementById('question-text');
const choicesEl    = document.getElementById('choices');
const feedbackEl   = document.getElementById('feedback');
const btnNext      = document.getElementById('btn-next');
const scoreValue   = document.getElementById('score-value');
const scoreMessage = document.getElementById('score-message');
const btnRetry     = document.getElementById('btn-retry');

function loadQuestion() {
  const q = questions[currentIndex];

  // プログレス更新
  const progress = ((currentIndex + 1) / TOTAL) * 100;
  progressBar.style.width = `${progress}%`;
  progressText.textContent = `問題 ${currentIndex + 1} / ${TOTAL}`;

  // 問題文
  questionText.textContent = q.text;

  // 選択肢
  choicesEl.innerHTML = '';
  q.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.addEventListener('click', () => handleAnswer(i));
    choicesEl.appendChild(btn);
  });

  // フィードバックをリセット
  feedbackEl.textContent = '';
  feedbackEl.className = 'feedback';
  btnNext.hidden = true;
}

function handleAnswer(selectedIndex) {
  const q = questions[currentIndex];
  const buttons = choicesEl.querySelectorAll('.choice-btn');

  // 全ボタンを無効化
  buttons.forEach(btn => (btn.disabled = true));

  if (selectedIndex === q.correct) {
    score++;
    buttons[selectedIndex].classList.add('correct');
    feedbackEl.textContent = '⭕ 正解！';
    feedbackEl.className = 'feedback show correct';
  } else {
    buttons[selectedIndex].classList.add('wrong');
    buttons[q.correct].classList.add('correct');
    feedbackEl.textContent = `❌ 不正解。正解は「${q.choices[q.correct]}」です。`;
    feedbackEl.className = 'feedback show wrong';
  }

  // 最終問題は「結果を見る」に変える
  btnNext.textContent = currentIndex === TOTAL - 1 ? '結果を見る' : '次の問題 →';
  btnNext.hidden = false;
}

function showResult() {
  quizScreen.hidden = true;
  resultScreen.hidden = false;

  scoreValue.textContent = `${TOTAL}問中 ${score}問正解`;

  if (score === TOTAL) {
    scoreMessage.textContent = '完璧です！素晴らしい！';
  } else if (score >= 4) {
    scoreMessage.textContent = 'よくできました！あと少し！';
  } else if (score >= 3) {
    scoreMessage.textContent = 'まずまずの結果です。復習してみましょう。';
  } else {
    scoreMessage.textContent = 'もう一度挑戦してみましょう！';
  }
}

btnNext.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex < TOTAL) {
    loadQuestion();
  } else {
    showResult();
  }
});

btnRetry.addEventListener('click', () => {
  currentIndex = 0;
  score = 0;
  resultScreen.hidden = true;
  quizScreen.hidden = false;
  loadQuestion();
});

// 初期ロード
loadQuestion();
