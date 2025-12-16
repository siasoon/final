// ============================================================
// DARK MODE TOGGLE
// ============================================================

function initTheme() {
  const themeBtn = document.getElementById('themeBtn');
  const savedTheme = localStorage.getItem('theme') || 'light';

  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeBtn.textContent = '☀️ Тема';
  }

  themeBtn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeBtn.textContent = isDark ? '☀️ Тема' : '🌙 Тема';
  });
}

// ============================================================
// CALCULATOR: Calories Burned
// ============================================================

const calorieData = {
  running: 10.5,
  cycling: 7.8,
  swimming: 8.5,
  gym: 6.5,
  yoga: 3.5,
  walking: 4.2,
};

function initCalculator() {
  const calcBtn = document.getElementById('calcBtn');
  const exercise = document.getElementById('exercise');
  const weight = document.getElementById('weight');
  const time = document.getElementById('time');
  const result = document.getElementById('calcResult');
  const caloriesValue = document.getElementById('caloriesValue');

  calcBtn.addEventListener('click', () => {
    const exerciseType = exercise.value;
    const weightValue = parseFloat(weight.value) || 0;
    const timeValue = parseFloat(time.value) || 0;

    if (!exerciseType || weightValue <= 0 || timeValue <= 0) {
      alert('Пожалуйста, заполните все поля корректно!');
      return;
    }

    const caloriesPerMin = calorieData[exerciseType];
    const totalCalories = Math.round(caloriesPerMin * weightValue * (timeValue / 60));

    caloriesValue.textContent = totalCalories;
    result.classList.remove('hidden');

    // Add to results table
    addResultToTable(exerciseType, timeValue, totalCalories);
  });
}

// ============================================================
// TIMER
// ============================================================

let timerInterval = null;
let timeRemaining = 0;

function initTimer() {
  const startBtn = document.getElementById('startBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const resetBtn = document.getElementById('resetBtn');
  const minutesInput = document.getElementById('timerMinutes');
  const secondsInput = document.getElementById('timerSeconds');
  const timerDisplay = document.getElementById('timerDisplay');
  const timerMsg = document.getElementById('timerMsg');

  function updateDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  startBtn.addEventListener('click', () => {
    const minutes = parseInt(minutesInput.value) || 0;
    const seconds = parseInt(secondsInput.value) || 0;

    if (minutes === 0 && seconds === 0) {
      alert('Введите время!');
      return;
    }

    timeRemaining = minutes * 60 + seconds;
    minutesInput.disabled = true;
    secondsInput.disabled = true;
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    timerMsg.textContent = '';

    timerInterval = setInterval(() => {
      timeRemaining--;
      updateDisplay();

      if (timeRemaining <= 0) {
        clearInterval(timerInterval);
        timerMsg.textContent = '✅ Время вышло!';
        timerMsg.style.color = 'var(--color-success)';
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        minutesInput.disabled = false;
        secondsInput.disabled = false;

        // Play sound effect (browser beep)
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.frequency.value = 800;
        gain.gain.setValueAtTime(0.3, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        osc.start(audioContext.currentTime);
        osc.stop(audioContext.currentTime + 0.5);
      }
    }, 1000);
  });

  pauseBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerMsg.textContent = '⏸️ Пауза';
    timerMsg.style.color = 'var(--color-warning)';
    startBtn.disabled = false;
    pauseBtn.disabled = true;
  });

  resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerMsg.textContent = '';
    timeRemaining = 0;
    minutesInput.value = '';
    secondsInput.value = '';
    minutesInput.disabled = false;
    secondsInput.disabled = false;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    updateDisplay();
  });

  updateDisplay();
}

// ============================================================
// RESULTS TABLE
// ============================================================

const resultsData = [
  { date: '2025-12-14', exercise: 'Бег (10 км/ч)', time: 30, calories: 315, status: 'Завершено' },
  { date: '2025-12-13', exercise: 'Велосипед (20 км/ч)', time: 45, calories: 351, status: 'Завершено' },
  { date: '2025-12-12', exercise: 'Плавание', time: 25, calories: 212, status: 'Завершено' },
  { date: '2025-12-11', exercise: 'Тренажерный зал', time: 60, calories: 390, status: 'Завершено' },
  { date: '2025-12-10', exercise: 'Йога', time: 30, calories: 105, status: 'Завершено' },
  { date: '2025-12-09', exercise: 'Ходьба (быстрая)', time: 45, calories: 189, status: 'Завершено' },
  { date: '2025-12-08', exercise: 'Бег (10 км/ч)', time: 20, calories: 210, status: 'Завершено' },
  { date: '2025-12-07', exercise: 'Велосипед (20 км/ч)', time: 35, calories: 273, status: 'Завершено' },
];

function initTable() {
  renderTable();
  const addRowBtn = document.getElementById('addRowBtn');
  const deleteSelectedBtn = document.getElementById('deleteSelectedBtn');
  const clearTableBtn = document.getElementById('clearTableBtn');
  const selectAllCheckbox = document.getElementById('selectAll');

  addRowBtn.addEventListener('click', () => {
    const newRow = {
      date: new Date().toISOString().split('T')[0],
      exercise: 'Новое упражнение',
      time: 30,
      calories: 0,
      status: 'В процессе',
    };
    resultsData.push(newRow);
    renderTable();
    showTableMsg('✅ Результат добавлен!');
  });

  deleteSelectedBtn.addEventListener('click', () => {
    const selectedRows = document.querySelectorAll('.table__body tr.selected');
    if (selectedRows.length === 0) {
      alert('Выберите строки для удаления!');
      return;
    }
    const indicesToDelete = [];
    selectedRows.forEach((row) => {
      indicesToDelete.push(parseInt(row.dataset.index));
    });
    resultsData.splice(...indicesToDelete.sort((a, b) => b - a).reduce((acc, idx) => {
      acc[0] = idx;
      return acc;
    }, [0, 1]));

    // Proper deletion
    indicesToDelete.sort((a, b) => b - a).forEach((idx) => {
      resultsData.splice(idx, 1);
    });

    renderTable();
    showTableMsg('🗑️ Выбранные строки удалены!');
  });

  clearTableBtn.addEventListener('click', () => {
    if (confirm('Вы уверены? Это очистит всю таблицу!')) {
      resultsData.length = 0;
      renderTable();
      showTableMsg('🧹 Таблица очищена!');
    }
  });

  selectAllCheckbox.addEventListener('change', (e) => {
    document.querySelectorAll('.table__body input[type="checkbox"]').forEach((cb) => {
      cb.checked = e.target.checked;
      const row = cb.closest('tr');
      if (e.target.checked) {
        row.classList.add('selected');
      } else {
        row.classList.remove('selected');
      }
    });
  });
}

function renderTable() {
  const tableBody = document.getElementById('tableBody');
  tableBody.innerHTML = '';

  resultsData.forEach((row, idx) => {
    const tr = document.createElement('tr');
    tr.dataset.index = idx;

    const isCompleted = row.status === 'Завершено';
    if (isCompleted) {
      tr.classList.add('completed');
    }

    tr.innerHTML = `
      <td class="table__cell">
        <input type="checkbox" class="row-checkbox" />
      </td>
      <td class="table__cell">${row.date}</td>
      <td class="table__cell">${row.exercise}</td>
      <td class="table__cell">${row.time}</td>
      <td class="table__cell">${row.calories}</td>
      <td class="table__cell">${row.status}</td>
    `;

    const checkbox = tr.querySelector('input[type="checkbox"]');
    checkbox.addEventListener('change', (e) => {
      if (e.target.checked) {
        tr.classList.add('selected');
      } else {
        tr.classList.remove('selected');
      }
    });

    tableBody.appendChild(tr);
  });
}

function addResultToTable(exercise, time, calories) {
  resultsData.push({
    date: new Date().toISOString().split('T')[0],
    exercise: exercise,
    time: time,
    calories: calories,
    status: 'Завершено',
  });
  renderTable();
}

function showTableMsg(msg) {
  const tableMsg = document.getElementById('tableMsg');
  tableMsg.textContent = msg;
  setTimeout(() => {
    tableMsg.textContent = '';
  }, 3000);
}

// ============================================================
// FEEDBACK FORM
// ============================================================

const feedbacksData = [
  {
    name: 'Мария',
    email: 'maria@example.com',
    message: 'Отличное приложение! Очень помогает отслеживать тренировки.',
  },
  {
    name: 'Иван',
    email: 'ivan@example.com',
    message: 'Удобный интерфейс, но хотелось бы больше упражнений в калькуляторе.',
  },
];

function initFeedback() {
  const feedbackForm = document.getElementById('feedbackForm');
  const feedbackMsg = document.getElementById('feedbackMsg');

  feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('feedbackName').value.trim();
    const email = document.getElementById('feedbackEmail').value.trim();
    const message = document.getElementById('feedbackMessage').value.trim();
    const agree = document.getElementById('feedbackAgree').checked;

    if (!name || !email || !message || !agree) {
      alert('Пожалуйста, заполните все поля!');
      return;
    }

    feedbacksData.push({ name, email, message });
    renderFeedback();
    feedbackForm.reset();

    feedbackMsg.textContent = '✅ Спасибо за ваше мнение!';
    feedbackMsg.style.color = 'var(--color-success)';

    setTimeout(() => {
      feedbackMsg.textContent = '';
    }, 3000);
  });

  renderFeedback();
}

function renderFeedback() {
  const feedbackList = document.getElementById('feedbackList');
  feedbackList.innerHTML = '';

  feedbacksData.forEach((fb) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${fb.name}</strong>
      <span class="muted">${fb.email}</span>
      <p>${fb.message}</p>
    `;
    feedbackList.appendChild(li);
  });
}

// ============================================================
// INIT ALL
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initCalculator();
  initTimer();
  initTable();
  initFeedback();
});
