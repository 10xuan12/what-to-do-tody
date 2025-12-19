// 結果頁邏輯
// 活動資料從 activities.js 載入

// 隨機鼓勵語句
const encouragingMessages = [
    "今天也要好好過！",
    "讓每一天都充滿意義",
    "生活就是要這樣享受！",
    "你值得擁有美好的一天",
    "放輕鬆，享受當下吧！",
    "今天會是很棒的一天！",
    "給自己一個美好的時光",
    "好好照顧自己，享受生活！"
];

document.addEventListener('DOMContentLoaded', function() {
    const resultContent = document.getElementById('resultContent');
    const anotherBtn = document.getElementById('anotherBtn');

    // 顯示載入動畫
    showLoadingAnimation();

    // 載入活動資料並顯示結果
    setTimeout(() => {
        loadActivitiesAndDisplay();
    }, 800);

    // 再給我一個按鈕
    anotherBtn.addEventListener('click', function() {
        showLoadingAnimation();
        setTimeout(() => {
            loadActivitiesAndDisplay();
        }, 800);
    });

    function loadActivitiesAndDisplay() {
        try {
            // 活動資料已直接嵌入，無需 fetch

            // 從 LocalStorage 讀取選擇
            const saved = localStorage.getItem('lastSelection');
            if (!saved) {
                resultContent.innerHTML = '<p class="text-danger">請先選擇你的狀態！</p>';
                return;
            }

            const options = JSON.parse(saved);
            const { time, weather, mood } = options;

            // 獲取對應的活動列表
            const activityList = activities[time][weather][mood];

            if (!activityList || activityList.length === 0) {
                resultContent.innerHTML = '<p class="text-danger">找不到適合的活動！</p>';
                return;
            }

            // 隨機選擇 3-5 個活動
            const numActivities = Math.min(Math.floor(Math.random() * 3) + 3, activityList.length);
            const selectedActivities = shuffleArray([...activityList]).slice(0, numActivities);
            
            // 將活動物件轉換為文字（用於顯示和收藏）
            const selectedActivityTexts = selectedActivities.map(activity => activity.text || activity);

            // 生成建議標題
            const suggestions = {
                'weekday': { 'sunny': { 'tired': '輕鬆的一天', 'normal': '充實的工作日', 'lazy': '放鬆模式' },
                            'rainy': { 'tired': '安靜的午後', 'normal': '室內活動日', 'lazy': '耍廢時光' } },
                'weekend': { 'sunny': { 'tired': '悠閒週末', 'normal': '活力滿滿', 'lazy': '懶洋洋的一天' },
                            'rainy': { 'tired': '療癒週末', 'normal': '豐富週末', 'lazy': '廢到笑' } }
            };

            const icons = {
                'weekday': { 'sunny': { 'tired': 'bi-emoji-smile', 'normal': 'bi-lightning-charge-fill', 'lazy': 'bi-house-door-fill' },
                            'rainy': { 'tired': 'bi-cup-hot-fill', 'normal': 'bi-film', 'lazy': 'bi-moon-stars-fill' } },
                'weekend': { 'sunny': { 'tired': 'bi-cloud-sun-fill', 'normal': 'bi-lightning-charge-fill', 'lazy': 'bi-tree-fill' },
                            'rainy': { 'tired': 'bi-palette-fill', 'normal': 'bi-bullseye', 'lazy': 'bi-pizza' } }
            };

            const title = suggestions[time][weather][mood];
            const iconClass = icons[time][weather][mood];
            const randomMessage = encouragingMessages[Math.floor(Math.random() * encouragingMessages.length)];

            // 載入收藏列表
            const favorites = JSON.parse(localStorage.getItem('favoriteActivities') || '[]');

            // 顯示結果
            let html = `
                <div class="suggestion-card fade-in">
                    <div class="suggestion-header">
                        <div class="suggestion-icon bounce-in"><i class="bi ${iconClass}"></i></div>
                        <div class="title-group">
                            <h2>${title}</h2>
                            <p class="encouraging-message">${randomMessage}</p>
                        </div>
                    </div>
                    <ul class="activity-list">
            `;

            selectedActivities.forEach((activityObj, index) => {
                // 支援新格式（物件）和舊格式（字串）
                const activityText = activityObj.text || activityObj;
                const isFavorite = favorites.includes(activityText);
                html += `
                    <li class="activity-item slide-in" style="animation-delay: ${index * 0.1}s">
                        <i class="bi bi-check-circle-fill activity-icon"></i>
                        <span class="activity-text">${activityText}</span>
                        <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-activity="${activityText}" title="${isFavorite ? '取消收藏' : '收藏'}">
                            <i class="bi ${isFavorite ? 'bi-heart-fill' : 'bi-heart'}"></i>
                        </button>
                    </li>
                `;
            });

            html += `
                    </ul>
                    <div class="share-section mt-4">
                        <button class="btn btn-outline-secondary btn-sm share-btn" data-title="${title}">
                            <i class="bi bi-share me-2"></i>分享這個建議
                        </button>
                    </div>
                </div>
            `;

            resultContent.innerHTML = html;

            // 綁定收藏按鈕事件
            bindFavoriteButtons();
            
            // 綁定分享按鈕事件
            bindShareButtons();

        } catch (error) {
            console.error('載入活動資料失敗:', error);
            resultContent.innerHTML = '<p class="text-danger">載入資料時發生錯誤，請重新整理頁面。</p>';
        }
    }

    // 顯示載入動畫
    function showLoadingAnimation() {
        resultContent.innerHTML = `
            <div class="loading-container">
                <div class="loading-spinner"></div>
                <p class="loading-text">正在為你準備建議...</p>
            </div>
        `;
    }

    // 綁定收藏按鈕事件
    function bindFavoriteButtons() {
        document.querySelectorAll('.favorite-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const activity = this.dataset.activity;
                let favorites = JSON.parse(localStorage.getItem('favoriteActivities') || '[]');
                
                if (favorites.includes(activity)) {
                    favorites = favorites.filter(f => f !== activity);
                    this.classList.remove('active');
                    this.querySelector('i').classList.remove('bi-heart-fill');
                    this.querySelector('i').classList.add('bi-heart');
                    this.title = '收藏';
                } else {
                    favorites.push(activity);
                    this.classList.add('active');
                    this.querySelector('i').classList.remove('bi-heart');
                    this.querySelector('i').classList.add('bi-heart-fill');
                    this.title = '取消收藏';
                }
                
                localStorage.setItem('favoriteActivities', JSON.stringify(favorites));
                
                // 添加動畫效果
                this.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            });
        });
    }

    // 綁定分享按鈕事件
    function bindShareButtons() {
        document.querySelectorAll('.share-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const title = this.dataset.title;
                const activityTexts = Array.from(document.querySelectorAll('.activity-text')).map(el => el.textContent).join('\n');
                const shareText = `${title}\n\n推薦活動：\n${activityTexts}\n\n來自「今天要幹嘛？」`;
                
                if (navigator.share) {
                    navigator.share({
                        title: '今天要幹嘛？',
                        text: shareText,
                        url: window.location.href
                    }).catch(err => console.log('分享失敗:', err));
                } else {
                    // 複製到剪貼簿
                    navigator.clipboard.writeText(shareText).then(() => {
                        const originalText = this.innerHTML;
                        this.innerHTML = '<i class="bi bi-check me-2"></i>已複製！';
                        this.classList.add('btn-success');
                        this.classList.remove('btn-outline-secondary');
                        setTimeout(() => {
                            this.innerHTML = originalText;
                            this.classList.remove('btn-success');
                            this.classList.add('btn-outline-secondary');
                        }, 2000);
                    });
                }
            });
        });
    }

    // 隨機打亂陣列
    function shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }
});

