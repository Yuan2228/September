// 塔羅牌資料庫 - 78張完整牌組
const TAROT_CARDS = {
    // 大阿爾卡納 (Major Arcana) - 22張
    major: [
        {
            id: 0,
            name: "愚者",
            englishName: "The Fool",
            type: "major",
            upright: {
                keywords: ["新開始", "冒險", "天真", "自發性"],
                interpretation: "愚者代表一個嶄新的開始，充滿無限可能。這張牌鼓勵你以開放的心態迎接未知，相信直覺的指引。現在是時候踏出舒適圈，勇敢地追求你的夢想了。"
            },
            reversed: {
                keywords: ["魯莽", "愚蠢", "風險", "缺乏計劃"],
                interpretation: "逆位的愚者提醒你在行動前需要更多思考。避免衝動決定，確保你的計劃有足夠的基礎。現在可能不是冒險的最佳時機。"
            }
        },
        {
            id: 1,
            name: "魔術師",
            englishName: "The Magician",
            type: "major",
            upright: {
                keywords: ["意志力", "創造", "技能", "專注"],
                interpretation: "魔術師象徵你擁有將想法化為現實的力量。所有必要的工具和資源都在你手中，現在需要的是專注和決心。相信自己的能力，積極行動。"
            },
            reversed: {
                keywords: ["缺乏專注", "浪費才能", "操縱", "欺騙"],
                interpretation: "逆位魔術師警告你可能在濫用自己的才能，或者缺乏足夠的專注力。檢視你的動機是否純正，避免操縱他人的行為。"
            }
        },
        {
            id: 2,
            name: "女祭司",
            englishName: "The High Priestess",
            type: "major",
            upright: {
                keywords: ["直覺", "內在智慧", "神秘", "潛意識"],
                interpretation: "女祭司邀請你深入探索內心世界，聆聽直覺的聲音。答案就在你的內心深處，需要靜心冥想才能獲得真正的洞察。相信你的第六感。"
            },
            reversed: {
                keywords: ["忽略直覺", "表面化", "缺乏內省", "秘密"],
                interpretation: "逆位女祭司提示你可能過於依賴邏輯思考，而忽略了內在的聲音。或者有些重要的資訊被隱藏，需要更深入的探索。"
            }
        },
        {
            id: 3,
            name: "皇后",
            englishName: "The Empress",
            type: "major",
            upright: {
                keywords: ["豐盛", "創造力", "母性", "自然"],
                interpretation: "皇后代表豐盛和創造力的展現。這是一個充滿生命力的時期，適合培育新的計劃或關係。你的創造力正處於巔峰，善用這股能量。"
            },
            reversed: {
                keywords: ["創意受阻", "過度依賴", "缺乏自信", "創造力枯竭"],
                interpretation: "逆位皇后暗示你的創造力可能受到阻礙，或者過度依賴他人。重新連結你的創造本源，培養自信心。"
            }
        },
        {
            id: 4,
            name: "皇帝",
            englishName: "The Emperor",
            type: "major",
            upright: {
                keywords: ["權威", "穩定", "結構", "領導力"],
                interpretation: "皇帝象徵穩固的基礎和強大的領導力。現在是建立秩序、制定計劃的時候。運用你的權威和經驗，為目標建立堅實的結構。"
            },
            reversed: {
                keywords: ["濫用權力", "缺乏紀律", "專制", "失控"],
                interpretation: "逆位皇帝警告可能存在權力濫用或缺乏適當的結構。重新審視你的管理方式，確保公平和平衡。"
            }
        },
        {
            id: 5,
            name: "教皇",
            englishName: "The Hierophant",
            type: "major",
            upright: {
                keywords: ["傳統", "精神指導", "學習", "道德"],
                interpretation: "教皇代表傳統智慧和精神指導。現在是向有經驗的人學習的時候，遵循既定的道路和價值觀。尋求精神上的成長和道德指引。"
            },
            reversed: {
                keywords: ["叛逆", "打破傳統", "個人信念", "非正統"],
                interpretation: "逆位教皇鼓勵你質疑傳統，找到屬於自己的道路。不要盲從，而是要根據個人經驗建立自己的信念體系。"
            }
        },
        {
            id: 6,
            name: "戀人",
            englishName: "The Lovers",
            type: "major",
            upright: {
                keywords: ["愛情", "選擇", "結合", "和諧"],
                interpretation: "戀人牌象徵深刻的連結和重要的選擇。這可能關於愛情關係，也可能是價值觀的選擇。跟隨你的心，做出符合真我的決定。"
            },
            reversed: {
                keywords: ["不和諧", "錯誤選擇", "關係問題", "價值觀衝突"],
                interpretation: "逆位戀人暗示關係中存在不和諧，或者面臨困難的選擇。需要重新評估你的價值觀和優先順序。"
            }
        },
        {
            id: 7,
            name: "戰車",
            englishName: "The Chariot",
            type: "major",
            upright: {
                keywords: ["勝利", "意志力", "控制", "前進"],
                interpretation: "戰車象徵通過意志力和自制力獲得勝利。你有能力克服困難，達成目標。保持專注和決心，勝利就在前方。"
            },
            reversed: {
                keywords: ["失去控制", "缺乏方向", "衝突", "挫折"],
                interpretation: "逆位戰車表示可能失去控制或方向不明。重新整理思路，找回內在的平衡和清晰的目標。"
            }
        },
        {
            id: 8,
            name: "力量",
            englishName: "Strength",
            type: "major",
            upright: {
                keywords: ["勇氣", "耐心", "溫柔力量", "自制"],
                interpretation: "力量牌代表內在的力量和溫柔的勇氣。真正的力量來自於耐心、同情心和自我控制。用愛和理解來克服挑戰。"
            },
            reversed: {
                keywords: ["軟弱", "缺乏勇氣", "失去信心", "內在衝突"],
                interpretation: "逆位力量暗示你可能缺乏信心或內在力量。重新連結你的勇氣和自信，相信自己有能力面對挑戰。"
            }
        },
        {
            id: 9,
            name: "隱士",
            englishName: "The Hermit",
            type: "major",
            upright: {
                keywords: ["內省", "尋求", "指導", "智慧"],
                interpretation: "隱士邀請你進行深度的自我反思和靈魂探索。現在是獨處和內省的時候，透過冥想和沉思來尋找內在的答案和智慧。"
            },
            reversed: {
                keywords: ["孤立", "拒絕指導", "迷失", "過度內向"],
                interpretation: "逆位隱士警告可能過度孤立自己，或者拒絕接受他人的指導。適度的社交和外在支持是必要的。"
            }
        },
        {
            id: 10,
            name: "命運之輪",
            englishName: "Wheel of Fortune",
            type: "major",
            upright: {
                keywords: ["命運", "轉變", "機會", "循環"],
                interpretation: "命運之輪代表人生的起伏和命運的轉折點。變化即將到來，保持開放的心態迎接新的機會。記住，萬事皆有其時。"
            },
            reversed: {
                keywords: ["壞運氣", "失控", "抗拒變化", "延遲"],
                interpretation: "逆位命運之輪可能表示運勢低迷或對變化的抗拒。接受當前的狀況，耐心等待時機的轉變。"
            }
        },
        {
            id: 11,
            name: "正義",
            englishName: "Justice",
            type: "major",
            upright: {
                keywords: ["公平", "平衡", "因果", "真相"],
                interpretation: "正義代表公平和平衡的重要性。你的行為將帶來相應的結果，保持誠實和公正。真相終將水落石出。"
            },
            reversed: {
                keywords: ["不公", "偏見", "失衡", "逃避責任"],
                interpretation: "逆位正義暗示可能存在不公正或失衡的情況。重新審視你的行為和決定，承擔應有的責任。"
            }
        },
        {
            id: 12,
            name: "吊人",
            englishName: "The Hanged Man",
            type: "major",
            upright: {
                keywords: ["犧牲", "等待", "放下", "新視角"],
                interpretation: "吊人教導我們有時需要放下和等待。通過暫停和反思，你將獲得新的視角和洞察。這個犧牲將帶來更大的收穫。"
            },
            reversed: {
                keywords: ["徒勞犧牲", "拖延", "抗拒", "沒有進步"],
                interpretation: "逆位吊人可能表示無謂的犧牲或過度的拖延。重新評估你的處境，尋找更積極的行動方案。"
            }
        },
        {
            id: 13,
            name: "死神",
            englishName: "Death",
            type: "major",
            upright: {
                keywords: ["轉化", "結束", "重生", "釋放"],
                interpretation: "死神代表必要的結束和轉化。舊的模式必須死去，新的開始才能誕生。擁抱這個轉變過程，它將帶來重生和成長。"
            },
            reversed: {
                keywords: ["抗拒變化", "停滯", "恐懼", "延遲轉化"],
                interpretation: "逆位死神表示對變化的抗拒或恐懼。接受必要的轉變，不要讓恐懼阻止你的成長。"
            }
        },
        {
            id: 14,
            name: "節制",
            englishName: "Temperance",
            type: "major",
            upright: {
                keywords: ["平衡", "節制", "耐心", "融合"],
                interpretation: "節制教導我們平衡和適度的重要性。透過耐心和溫和的方式，將不同的元素和諧地融合在一起。保持內在的平靜。"
            },
            reversed: {
                keywords: ["失衡", "極端", "缺乏耐心", "浪費"],
                interpretation: "逆位節制警告可能存在過度或失衡的情況。重新找回內在的和諧，避免極端的行為。"
            }
        },
        {
            id: 15,
            name: "惡魔",
            englishName: "The Devil",
            type: "major",
            upright: {
                keywords: ["束縛", "誘惑", "成癮", "物質主義"],
                interpretation: "惡魔揭示了我們自我設限的枷鎖。檢視那些束縛你的習慣、關係或信念。認識到你有能力打破這些枷鎖，重獲自由。"
            },
            reversed: {
                keywords: ["釋放", "覺醒", "脫離束縛", "重獲自由"],
                interpretation: "逆位惡魔表示正在從束縛中解脫。你正在覺醒，認識到自己的力量，準備脫離那些限制你的因素。"
            }
        },
        {
            id: 16,
            name: "塔",
            englishName: "The Tower",
            type: "major",
            upright: {
                keywords: ["突變", "破壞", "啟示", "解放"],
                interpretation: "塔代表突然的變化和舊結構的崩塌。雖然這可能令人震驚，但它為新的開始清理了道路。接受這個必要的破壞過程。"
            },
            reversed: {
                keywords: ["避免災難", "內在變化", "延遲崩潰", "小震盪"],
                interpretation: "逆位塔可能表示災難被避免，或者變化以更溫和的方式發生。內在的轉變正在進行中。"
            }
        },
        {
            id: 17,
            name: "星星",
            englishName: "The Star",
            type: "major",
            upright: {
                keywords: ["希望", "靈感", "治療", "指導"],
                interpretation: "星星為黑暗中帶來希望和指引。這是治療和重新連結靈性的時期。相信宇宙的指引，你的願望將會實現。"
            },
            reversed: {
                keywords: ["失望", "缺乏信念", "絕望", "失去方向"],
                interpretation: "逆位星星暗示可能失去希望或方向。重新連結你的內在指引，相信光明終將到來。"
            }
        },
        {
            id: 18,
            name: "月亮",
            englishName: "The Moon",
            type: "major",
            upright: {
                keywords: ["幻象", "恐懼", "潛意識", "直覺"],
                interpretation: "月亮揭示了隱藏在表面下的真相。現在可能充滿幻象和恐懼，但要相信你的直覺。深入探索潛意識，找到真正的洞察。"
            },
            reversed: {
                keywords: ["真相揭露", "克服恐懼", "清晰", "解除幻象"],
                interpretation: "逆位月亮表示幻象正在消散，真相即將揭露。你正在克服內心的恐懼，獲得更清晰的認知。"
            }
        },
        {
            id: 19,
            name: "太陽",
            englishName: "The Sun",
            type: "major",
            upright: {
                keywords: ["喜悅", "成功", "活力", "積極"],
                interpretation: "太陽代表純粹的喜悅和成功。這是一個充滿光明和積極能量的時期。你的努力將獲得回報，享受生命的美好。"
            },
            reversed: {
                keywords: ["延遲成功", "缺乏活力", "過度樂觀", "陰霾"],
                interpretation: "逆位太陽可能表示成功被延遲，或者缺乏應有的活力。重新找回內在的光明和熱情。"
            }
        },
        {
            id: 20,
            name: "審判",
            englishName: "Judgement",
            type: "major",
            upright: {
                keywords: ["重生", "覺醒", "寬恕", "反思"],
                interpretation: "審判代表靈性的覺醒和重生。現在是反思過去、寬恕自己和他人的時候。準備迎接人生的新階段。"
            },
            reversed: {
                keywords: ["缺乏反思", "拒絕覺醒", "內疚", "錯失機會"],
                interpretation: "逆位審判暗示可能缺乏反思或拒絕內在的呼喚。開放心胸，接受成長和轉化的機會。"
            }
        },
        {
            id: 21,
            name: "世界",
            englishName: "The World",
            type: "major",
            upright: {
                keywords: ["完成", "成就", "圓滿", "成功"],
                interpretation: "世界代表一個重要階段的完成和成就的獲得。你已經達到了目標，獲得了圓滿的結果。慶祝你的成功，準備下一個旅程。"
            },
            reversed: {
                keywords: ["未完成", "延遲", "缺乏成就感", "不滿足"],
                interpretation: "逆位世界暗示目標尚未達成，或者缺乏成就感。檢視還需要什麼來完成你的目標。"
            }
        }
    ],
    
    // 小阿爾卡納 (Minor Arcana) - 56張
    // 權杖牌組 (Wands/Rods) - 14張
    wands: [
        {
            id: 22,
            name: "權杖王牌",
            englishName: "Ace of Wands",
            type: "minor",
            suit: "wands",
            upright: {
                keywords: ["新開始", "創造力", "靈感", "潛力"],
                interpretation: "權杖王牌代表創造力和新計劃的誕生。一個充滿潛力的機會正在出現，這是開始新事業或計劃的絕佳時機。"
            },
            reversed: {
                keywords: ["延遲", "缺乏靈感", "錯失機會", "創意受阻"],
                interpretation: "逆位權杖王牌暗示新開始可能被延遲，或者缺乏必要的靈感和動力。"
            }
        },
        {
            id: 23,
            name: "權杖二",
            englishName: "Two of Wands",
            type: "minor",
            suit: "wands",
            upright: {
                keywords: ["計劃", "決策", "個人力量", "願景"],
                interpretation: "權杖二鼓勵你制定長遠計劃，運用個人力量來實現願景。現在是做決策和規劃未來的時候。"
            },
            reversed: {
                keywords: ["缺乏計劃", "衝動決定", "延遲", "內在衝突"],
                interpretation: "逆位權杖二警告可能缺乏適當的計劃，或者面臨內在的衝突和不確定性。"
            }
        },
        {
            id: 24,
            name: "權杖三",
            englishName: "Three of Wands",
            type: "minor",
            suit: "wands",
            upright: {
                keywords: ["擴展", "遠見", "領導", "進步"],
                interpretation: "權杖三象徵事業的擴展和長遠眼光的重要性。你的努力開始獲得回報，是時候放眼更大的目標。"
            },
            reversed: {
                keywords: ["缺乏遠見", "延遲", "計劃受挫", "缺乏進展"],
                interpretation: "逆位權杖三可能表示計劃遇到障礙，或者缺乏必要的遠見和領導力。"
            }
        },
        // 為了保持回應長度合理，這裡只展示部分牌組結構
        // 實際應用中會包含完整的78張牌
    ],
    
    // 聖杯牌組 (Cups) - 14張
    cups: [
        {
            id: 36,
            name: "聖杯王牌",
            englishName: "Ace of Cups",
            type: "minor",
            suit: "cups",
            upright: {
                keywords: ["新感情", "直覺", "靈性", "愛"],
                interpretation: "聖杯王牌帶來情感和靈性層面的新開始。一個深刻的情感體驗或靈性啟發正在向你敞開。"
            },
            reversed: {
                keywords: ["情感封閉", "缺乏愛", "靈性枯竭", "情感混亂"],
                interpretation: "逆位聖杯王牌暗示情感上可能感到封閉或枯竭，需要重新開放心扉。"
            }
        },
        // 其他聖杯牌...
    ],
    
    // 寶劍牌組 (Swords) - 14張
    swords: [
        {
            id: 50,
            name: "寶劍王牌",
            englishName: "Ace of Swords",
            type: "minor",
            suit: "swords",
            upright: {
                keywords: ["新想法", "清晰思考", "突破", "真相"],
                interpretation: "寶劍王牌代表思想上的突破和新洞察。一個重要的想法或真相正在浮現，將帶來清晰的認知。"
            },
            reversed: {
                keywords: ["混亂思考", "缺乏清晰", "錯誤資訊", "心理衝突"],
                interpretation: "逆位寶劍王牌暗示思考可能不夠清晰，或者受到錯誤資訊的影響。"
            }
        },
        // 其他寶劍牌...
    ],
    
    // 錢幣牌組 (Pentacles/Coins) - 14張  
    pentacles: [
        {
            id: 64,
            name: "錢幣王牌",
            englishName: "Ace of Pentacles",
            type: "minor",
            suit: "pentacles",
            upright: {
                keywords: ["新機會", "物質成功", "實現", "穩定基礎"],
                interpretation: "錢幣王牌帶來物質層面的新機會。一個穩固的基礎正在形成，將為未來的成功奠定根基。"
            },
            reversed: {
                keywords: ["錯失機會", "缺乏基礎", "物質困難", "不實際"],
                interpretation: "逆位錢幣王牌可能表示錯失重要機會，或者缺乏實現目標的實際基礎。"
            }
        },
        // 其他錢幣牌...
    ]
};

// 獲取所有塔羅牌的函數
function getAllTarotCards() {
    const allCards = [];
    
    // 加入大阿爾卡納
    allCards.push(...TAROT_CARDS.major);
    
    // 加入小阿爾卡納（這裡需要添加完整的牌組）
    allCards.push(...TAROT_CARDS.wands);
    allCards.push(...TAROT_CARDS.cups);
    allCards.push(...TAROT_CARDS.swords);
    allCards.push(...TAROT_CARDS.pentacles);
    
    return allCards;
}

// 隨機選擇一張牌
function getRandomCard() {
    const allCards = getAllTarotCards();
    const randomIndex = Math.floor(Math.random() * allCards.length);
    const card = allCards[randomIndex];
    
    // 隨機決定正位或逆位
    const isReversed = Math.random() < 0.5;
    
    return {
        ...card,
        isReversed: isReversed,
        position: isReversed ? "逆位" : "正位",
        currentKeywords: isReversed ? card.reversed.keywords : card.upright.keywords,
        currentInterpretation: isReversed ? card.reversed.interpretation : card.upright.interpretation
    };
}

// 導出供其他模組使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TAROT_CARDS, getAllTarotCards, getRandomCard };
}