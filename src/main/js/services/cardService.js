// 塔羅牌服務 - 處理牌卡相關邏輯

class CardService {
    constructor() {
        this.allCards = [];
        this.initializeCards();
    }
    
    // 初始化所有牌卡
    initializeCards() {
        // 如果tarotCards.js已載入，使用其中的數據
        if (typeof getAllTarotCards === 'function') {
            this.allCards = getAllTarotCards();
        } else {
            // 備用：最小化的塔羅牌數據
            this.allCards = this.getFallbackCards();
        }
    }
    
    // 備用塔羅牌數據（當主要數據檔案未載入時使用）
    getFallbackCards() {
        return [
            {
                id: 0,
                name: "愚者",
                type: "major",
                upright: {
                    keywords: ["新開始", "冒險", "天真"],
                    interpretation: "愚者代表新的開始和無限的可能性。現在是時候踏出舒適圈，勇敢地追求你的夢想。"
                },
                reversed: {
                    keywords: ["魯莽", "愚蠢", "風險"],
                    interpretation: "逆位的愚者提醒你在行動前需要更多思考，避免衝動的決定。"
                }
            },
            {
                id: 21,
                name: "世界",
                type: "major",
                upright: {
                    keywords: ["完成", "成就", "圓滿"],
                    interpretation: "世界代表一個重要階段的完成和目標的達成。慶祝你的成功，準備迎接新的挑戰。"
                },
                reversed: {
                    keywords: ["未完成", "延遲", "缺乏成就感"],
                    interpretation: "逆位世界暗示目標尚未達成，檢視還需要什麼來完成你的計劃。"
                }
            }
        ];
    }
    
    // 獲取隨機牌卡
    getRandomCard() {
        if (this.allCards.length === 0) {
            return null;
        }
        
        const randomIndex = Math.floor(Math.random() * this.allCards.length);
        const card = this.allCards[randomIndex];
        
        // 隨機決定正位或逆位
        const isReversed = Math.random() < 0.5;
        
        return this.formatCard(card, isReversed);
    }
    
    // 根據ID獲取特定牌卡
    getCardById(id, isReversed = false) {
        const card = this.allCards.find(c => c.id === id);
        if (!card) return null;
        
        return this.formatCard(card, isReversed);
    }
    
    // 獲取特定類型的牌卡
    getCardsByType(type) {
        return this.allCards.filter(card => card.type === type);
    }
    
    // 獲取特定花色的牌卡
    getCardsBySuit(suit) {
        return this.allCards.filter(card => card.suit === suit);
    }
    
    // 格式化牌卡數據
    formatCard(card, isReversed) {
        const orientation = isReversed ? 'reversed' : 'upright';
        const orientationData = card[orientation];
        
        return {
            ...card,
            isReversed: isReversed,
            position: isReversed ? "逆位" : "正位",
            currentKeywords: orientationData.keywords,
            currentInterpretation: orientationData.interpretation,
            keywordString: orientationData.keywords.join(', ')
        };
    }
    
    // 進行三牌占卜
    getThreeCardReading() {
        const cards = [];
        const usedIndices = new Set();
        
        while (cards.length < 3) {
            const randomIndex = Math.floor(Math.random() * this.allCards.length);
            if (!usedIndices.has(randomIndex)) {
                usedIndices.add(randomIndex);
                const card = this.allCards[randomIndex];
                const isReversed = Math.random() < 0.5;
                cards.push(this.formatCard(card, isReversed));
            }
        }
        
        return {
            past: cards[0],
            present: cards[1],
            future: cards[2]
        };
    }
    
    // 進行凱爾特十字占卜
    getCelticCrossReading() {
        const cards = [];
        const usedIndices = new Set();
        
        while (cards.length < 10) {
            const randomIndex = Math.floor(Math.random() * this.allCards.length);
            if (!usedIndices.has(randomIndex)) {
                usedIndices.add(randomIndex);
                const card = this.allCards[randomIndex];
                const isReversed = Math.random() < 0.5;
                cards.push(this.formatCard(card, isReversed));
            }
        }
        
        return {
            present: cards[0],
            challenge: cards[1],
            distantPast: cards[2],
            recentPast: cards[3],
            possibleOutcome: cards[4],
            nearFuture: cards[5],
            yourApproach: cards[6],
            externalInfluences: cards[7],
            hopesAndFears: cards[8],
            finalOutcome: cards[9]
        };
    }
    
    // 搜尋牌卡
    searchCards(query) {
        const lowerQuery = query.toLowerCase();
        return this.allCards.filter(card => 
            card.name.toLowerCase().includes(lowerQuery) ||
            card.englishName.toLowerCase().includes(lowerQuery) ||
            card.upright.keywords.some(keyword => 
                keyword.toLowerCase().includes(lowerQuery)
            ) ||
            card.reversed.keywords.some(keyword => 
                keyword.toLowerCase().includes(lowerQuery)
            )
        );
    }
    
    // 獲取每日一牌
    getDailyCard(date = new Date()) {
        // 使用日期作為種子來確保同一天獲得相同的牌
        const seed = date.getFullYear() * 10000 + 
                    (date.getMonth() + 1) * 100 + 
                    date.getDate();
        
        // 簡單的偽隨機數生成器
        const random = (seed * 9301 + 49297) % 233280 / 233280;
        const index = Math.floor(random * this.allCards.length);
        const card = this.allCards[index];
        
        // 日期偶數為正位，奇數為逆位
        const isReversed = seed % 2 === 1;
        
        return this.formatCard(card, isReversed);
    }
    
    // 驗證牌組完整性
    validateDeck() {
        const validation = {
            isValid: true,
            totalCards: this.allCards.length,
            majorArcana: this.getCardsByType('major').length,
            minorArcana: this.getCardsByType('minor').length,
            errors: []
        };
        
        // 檢查總數
        if (validation.totalCards !== 78) {
            validation.isValid = false;
            validation.errors.push(`牌組總數不正確：${validation.totalCards}/78`);
        }
        
        // 檢查大阿爾卡納
        if (validation.majorArcana !== 22) {
            validation.isValid = false;
            validation.errors.push(`大阿爾卡納數量不正確：${validation.majorArcana}/22`);
        }
        
        // 檢查小阿爾卡納
        if (validation.minorArcana !== 56) {
            validation.isValid = false;
            validation.errors.push(`小阿爾卡納數量不正確：${validation.minorArcana}/56`);
        }
        
        return validation;
    }
    
    // 獲取牌組統計
    getDeckStats() {
        const stats = {
            total: this.allCards.length,
            majorArcana: this.getCardsByType('major').length,
            minorArcana: this.getCardsByType('minor').length,
            suits: {}
        };
        
        // 統計各花色
        const suits = ['wands', 'cups', 'swords', 'pentacles'];
        suits.forEach(suit => {
            stats.suits[suit] = this.getCardsBySuit(suit).length;
        });
        
        return stats;
    }
}

// 創建全域服務實例
let cardService;

// 初始化服務
function initializeCardService() {
    cardService = new CardService();
    return cardService;
}

// 獲取服務實例
function getCardService() {
    if (!cardService) {
        cardService = initializeCardService();
    }
    return cardService;
}

// 便利函數
function getRandomCard() {
    return getCardService().getRandomCard();
}

function getDailyCard() {
    return getCardService().getDailyCard();
}

function getThreeCardReading() {
    return getCardService().getThreeCardReading();
}

// 導出供其他模組使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        CardService, 
        initializeCardService, 
        getCardService, 
        getRandomCard, 
        getDailyCard, 
        getThreeCardReading 
    };
}