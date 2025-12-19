// selection.js
const selectedState = {
  time: null,
  weather: null,
  mood: null
};

const cards = document.querySelectorAll(".selection-card");
const generateBtn = document.getElementById("generateBtn");

// 初始化進度指示器（初始狀態：全部未完成）
updateProgressIndicator();

// 點選卡片
cards.forEach(card => {
  card.addEventListener("click", () => {
    const type = card.dataset.type;
    const value = card.dataset.value;

    // 同類型只能選一個
    document
      .querySelectorAll(`.selection-card[data-type="${type}"]`)
      .forEach(c => c.classList.remove("active"));

    card.classList.add("active");
    selectedState[type] = value;

    // 保存選擇到 LocalStorage
    saveSelection();

    // 更新進度指示器
    updateProgressIndicator();

    // 檢查是否準備好
    checkReady();
  });
});

// 更新進度指示器
function updateProgressIndicator() {
  const steps = ['time', 'weather', 'mood'];
  steps.forEach(step => {
    const stepElement = document.querySelector(`.progress-step[data-step="${step}"]`);
    if (stepElement) {
      if (selectedState[step]) {
        stepElement.classList.add('completed');
      } else {
        stepElement.classList.remove('completed');
      }
    }
  });
}

// 確認是否三個都選了
function checkReady() {
  const ready = Object.values(selectedState).every(v => v !== null);
  generateBtn.disabled = !ready;
}

// 載入上次的選擇
function loadPreviousSelection() {
  const saved = localStorage.getItem('lastSelection');
  if (saved) {
    const options = JSON.parse(saved);
    Object.assign(selectedState, options);
    
    // 恢復視覺狀態
    Object.keys(selectedState).forEach(type => {
      const value = selectedState[type];
      if (value) {
        const card = document.querySelector(`[data-type="${type}"][data-value="${value}"]`);
        if (card) {
          card.classList.add("active");
        }
      }
    });
    
    // 更新進度指示器
    updateProgressIndicator();
    
    checkReady();
  }
}

// 保存選擇到 LocalStorage
function saveSelection() {
  localStorage.setItem('lastSelection', JSON.stringify(selectedState));
}

// 點擊產生建議
generateBtn.addEventListener("click", () => {
  const { time, weather, mood } = selectedState;

  const list = activities?.[time]?.[weather]?.[mood] ?? [];

  if (list.length === 0) {
    alert("今天先休息，什麼都不做也是一種選擇 🛌");
    return;
  }

  // 保存選擇
  saveSelection();

  // 跳轉到結果頁
  window.location.href = 'result.html';
});
