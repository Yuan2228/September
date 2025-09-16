// 主應用程式邏輯
class TarotApp {
    constructor() {
        this.currentPhase = 1;
        this.selectedCard = null;
        this.guidanceMessages = [
            "請你找一個獨自的空間，靜下心來",
            "想著你遇到的問題", 
            "然後",
            "邀請你的指導靈給你一些指引訊息"
        ];
        this.currentMessageIndex = 0;
        
        this.init();
    }
    
    init() {
        this.startGuidancePhase();
    }
    
    // 第一階段：引導畫面
    startGuidancePhase() {
        this.showPhase('guidance-phase');
        this.displayGuidanceMessages();
    }
    
    displayGuidanceMessages() {
        const guidanceText = document.getElementById('guidance-text');
        
        const showMessage = (index) => {
            if (index >= this.guidanceMessages.length) {
                // 所有訊息顯示完畢，延遲後進入洗牌階段
                setTimeout(() => {
                    this.startShufflePhase();
                }, 2000);
                return;
            }
            
            guidanceText.textContent = this.guidanceMessages[index];
            guidanceText.classList.add('show');
            
            setTimeout(() => {
                guidanceText.classList.remove('show');
                setTimeout(() => {
                    showMessage(index + 1);
                }, 800);
            }, 3000);
        };
        
        showMessage(0);
    }
    
    // 第二階段：洗牌動畫
    startShufflePhase() {
        this.showPhase('shuffle-phase');
        
        // 3-5秒後進入選牌階段
        setTimeout(() => {
            this.startSelectionPhase();
        }, 4000);
    }
    
    // 第三階段：選牌介面
    startSelectionPhase() {
        this.showPhase('selection-phase');
        this.generateCardGrid();
    }
    
    // 生成78張牌的網格
    generateCardGrid() {
        const cardsGrid = document.getElementById('cards-grid');
        cardsGrid.innerHTML = ''; // 清空現有內容
        
        // 生成78張牌
        for (let i = 0; i < 78; i++) {
            const cardElement = document.createElement('div');
            cardElement.className = 'card';
            cardElement.dataset.cardIndex = i;
            
            cardElement.innerHTML = `
                <div class="card-back"></div>
                <div class="card-front"></div>
            `;
            
            // 添加點擊事件
            cardElement.addEventListener('click', () => {
                this.selectCard(i, cardElement);
            });
            
            // 添加懸停效果
            cardElement.addEventListener('mouseenter', () => {
                this.playHoverSound();
            });
            
            cardsGrid.appendChild(cardElement);
            
            // 為每張牌添加延遲動畫效果
            setTimeout(() => {
                cardElement.style.opacity = '1';
                cardElement.style.transform = 'translateY(0)';
            }, i * 20);
        }
    }
    
    // 選擇牌卡
    selectCard(cardIndex, cardElement) {
        // 禁用所有卡片的點擊
        const allCards = document.querySelectorAll('.card');
        allCards.forEach(card => {
            card.style.pointerEvents = 'none';
        });
        
        // 獲取隨機塔羅牌
        this.selectedCard = getRandomCard();
        
        // 添加選中效果
        cardElement.classList.add('selected');
        
        // 延遲後進入翻牌階段
        setTimeout(() => {
            this.startRevealPhase(cardElement);
        }, 1000);
    }
    
    // 第四階段：牌面翻開與解析
    startRevealPhase(cardElement) {
        this.showPhase('reveal-phase');
        
        // 設置選中的牌
        const selectedCardElement = document.getElementById('selected-card');
        const cardImage = document.getElementById('card-image');
        const cardName = document.getElementById('card-name');
        const cardPosition = document.getElementById('card-position');
        const cardInterpretation = document.getElementById('card-interpretation');
        
        // 翻牌動畫
        setTimeout(() => {
            selectedCardElement.classList.add('flipped');
            
            // 設置牌面內容
            cardName.textContent = this.selectedCard.name;
            cardPosition.textContent = this.selectedCard.position;
            cardInterpretation.textContent = this.selectedCard.currentInterpretation;
            
            // 如果有牌面圖片，可以在這裡設置
            // cardImage.src = `images/${this.selectedCard.id}.jpg`;
            
        }, 500);
    }
    
    // 顯示指定階段
    showPhase(phaseId) {
        // 隱藏所有階段
        const phases = document.querySelectorAll('.phase');
        phases.forEach(phase => {
            phase.classList.remove('active');
        });
        
        // 顯示指定階段
        const targetPhase = document.getElementById(phaseId);
        if (targetPhase) {
            targetPhase.classList.add('active');
        }
    }
    
    // 播放懸停音效（可選）
    playHoverSound() {
        // 這裡可以添加音效播放邏輯
        // const audio = new Audio('sounds/hover.mp3');
        // audio.play();
    }
    
    // 重新開始占卜
    restart() {
        this.currentPhase = 1;
        this.selectedCard = null;
        this.currentMessageIndex = 0;
        
        // 重置所有元素狀態
        const guidanceText = document.getElementById('guidance-text');
        const selectedCard = document.getElementById('selected-card');
        
        guidanceText.classList.remove('show');
        selectedCard.classList.remove('flipped');
        
        // 重新開始
        this.startGuidancePhase();
    }
}

// 重新開始占卜的全域函數
function restartReading() {
    if (window.tarotApp) {
        window.tarotApp.restart();
    }
}

// 當DOM載入完成後初始化應用程式
document.addEventListener('DOMContentLoaded', () => {
    window.tarotApp = new TarotApp();
});

// 添加鍵盤支援
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        restartReading();
    }
});

// 防止右鍵菜單（增加神秘感）
document.addEventListener('contextmenu', (event) => {
    event.preventDefault();
});

// 添加全螢幕支援
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

// F11 鍵切換全螢幕
document.addEventListener('keydown', (event) => {
    if (event.key === 'F11') {
        event.preventDefault();
        toggleFullscreen();
    }
});