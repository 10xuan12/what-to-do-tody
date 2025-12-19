// activities.js
const activities = {
  weekday: {
    sunny: {
      tired: [
        {
          text: "午休去外面曬太陽 10 分鐘重開機",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["療癒", "放空"],
            time: "short",
            indoor: false
          }
        },
        {
          text: "買杯冰美式坐在路邊發呆",
          tags: {
            energy: "low",
            social: "alone",
            budget: "low",
            mood: ["放空", "療癒"],
            time: "short",
            indoor: false
          }
        },
        {
          text: "戴耳機聽 emo歌 走回家",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["療癒", "放空"],
            time: "medium",
            indoor: false
          }
        },
        {
          text: "去便利商店慢慢選零食",
          tags: {
            energy: "low",
            social: "alone",
            budget: "low",
            mood: ["療癒", "放空"],
            time: "short",
            indoor: true
          }
        },
        {
          text: "坐捷運多搭一站再走回來",
          tags: {
            energy: "low",
            social: "alone",
            budget: "low",
            mood: ["放空", "療癒"],
            time: "medium",
            indoor: false
          }
        },
        {
          text: "拍天空，什麼都不想",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["療癒", "放空"],
            time: "short",
            indoor: false
          }
        }
      ],
      normal: [
        {
          text: "下班後來一場快閃運動（30 分鐘就好）",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "free",
            mood: ["活力", "充實"],
            time: "short",
            indoor: false
          }
        },
        {
          text: "試著走一條平常不會走的路回家",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "free",
            mood: ["探索", "新鮮"],
            time: "medium",
            indoor: false
          }
        },
        {
          text: "跟朋友來個平日小聚（不超過 2 小時）",
          tags: {
            energy: "medium",
            social: "with_others",
            budget: "low",
            mood: ["社交", "放鬆"],
            time: "medium",
            indoor: true
          }
        },
        {
          text: "找一間新開的手搖店踩點",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "low",
            mood: ["探索", "新鮮"],
            time: "short",
            indoor: false
          }
        },
        {
          text: "邊散步邊錄語音備忘錄整理想法",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "free",
            mood: ["思考", "充實"],
            time: "medium",
            indoor: false
          }
        },
        {
          text: "去逛生活用品店假裝在提升生活品質",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "low",
            mood: ["放鬆", "療癒"],
            time: "medium",
            indoor: true
          }
        }
      ],
      lazy: [
        {
          text: "回家直接躺平滑手機",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "看重播也沒關係的綜藝",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放鬆", "耍廢"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "用外送 APP 看一小時不下單",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "medium",
            indoor: true
          }
        },
        {
          text: "一邊滑手機一邊放空",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "直接提早睡，人生先 skip 今天",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "療癒"],
            time: "long",
            indoor: true
          }
        }
      ]
    },
    rainy: {
      tired: [
        {
          text: "聽雨聲＋閉眼 15 分鐘",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["療癒", "放空"],
            time: "short",
            indoor: true
          }
        },
        {
          text: "泡腳順便滑手機",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["療癒", "放鬆"],
            time: "medium",
            indoor: true
          }
        },
        {
          text: "點杯熱飲坐在窗邊",
          tags: {
            energy: "low",
            social: "alone",
            budget: "low",
            mood: ["療癒", "放空"],
            time: "medium",
            indoor: true
          }
        },
        {
          text: "把燈調暗，今天低能量模式",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["療癒", "放空"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "寫幾句沒邏輯的隨手筆記",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["思考", "療癒"],
            time: "short",
            indoor: true
          }
        }
      ],
      normal: [
        {
          text: "找一間雨天很適合的咖啡廳",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "low",
            mood: ["放鬆", "療癒"],
            time: "medium",
            indoor: true
          }
        },
        {
          text: "室內運動＋回家洗熱水澡",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "low",
            mood: ["活力", "充實"],
            time: "medium",
            indoor: true
          }
        },
        {
          text: "約朋友聊天但不聊正事",
          tags: {
            energy: "medium",
            social: "with_others",
            budget: "low",
            mood: ["社交", "放鬆"],
            time: "medium",
            indoor: true
          }
        },
        {
          text: "逛室內市集或商場",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "low",
            mood: ["探索", "放鬆"],
            time: "medium",
            indoor: true
          }
        },
        {
          text: "雨天慢慢走，假裝很有生活感",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "free",
            mood: ["放鬆", "療癒"],
            time: "medium",
            indoor: false
          }
        }
      ],
      lazy: [
        {
          text: "整天穿睡衣",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "把手機音量開很小滑",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "開著劇但其實沒在看",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "今天只完成『活著』這個 KPI",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: true
          }
        }
      ]
    }
  },
  weekend: {
    sunny: {
      tired: [
        {
          text: "去海邊坐著看浪發呆",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["療癒", "放空"],
            time: "long",
            indoor: false
          }
        },
        {
          text: "找個有樹蔭的地方坐一下午",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["療癒", "放空"],
            time: "long",
            indoor: false
          }
        },
        {
          text: "慢慢走完一條河濱步道",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["療癒", "放空"],
            time: "medium",
            indoor: false
          }
        },
        {
          text: "去郊區咖啡廳遠端放空",
          tags: {
            energy: "low",
            social: "alone",
            budget: "low",
            mood: ["療癒", "放空"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "看天空變色看到日落",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["療癒", "放空"],
            time: "long",
            indoor: false
          }
        }
      ],
      normal: [
        {
          text: "安排一個半日小行程",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "low",
            mood: ["探索", "充實"],
            time: "long",
            indoor: false
          }
        },
        {
          text: "跟朋友來場主題式 outing（只為吃某樣東西）",
          tags: {
            energy: "medium",
            social: "with_others",
            budget: "medium",
            mood: ["社交", "探索"],
            time: "medium",
            indoor: false
          }
        },
        {
          text: "去拍照＋吃甜點",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "low",
            mood: ["探索", "療癒"],
            time: "medium",
            indoor: false
          }
        },
        {
          text: "逛市集順便買點沒必要的東西",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "low",
            mood: ["探索", "放鬆"],
            time: "medium",
            indoor: false
          }
        },
        {
          text: "做一件『平常沒時間做的事』",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "low",
            mood: ["充實", "新鮮"],
            time: "medium",
            indoor: false
          }
        },
        {
          text: "週末限定早起然後中午補眠",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "free",
            mood: ["放鬆", "療癒"],
            time: "long",
            indoor: true
          }
        }
      ],
      lazy: [
        {
          text: "睡醒看天氣再決定要不要出門",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "開車亂繞但不下車",
          tags: {
            energy: "low",
            social: "alone",
            budget: "low",
            mood: ["放空", "療癒"],
            time: "medium",
            indoor: false
          }
        },
        {
          text: "坐在戶外但一直滑手機",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: false
          }
        },
        {
          text: "去超商坐很久",
          tags: {
            energy: "low",
            social: "alone",
            budget: "low",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "假日但心情像請假",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: true
          }
        }
      ]
    },
    rainy: {
      tired: [
        {
          text: "慢慢煮一頓不趕時間的飯",
          tags: {
            energy: "low",
            social: "alone",
            budget: "low",
            mood: ["療癒", "充實"],
            time: "medium",
            indoor: true
          }
        },
        {
          text: "整理房間整理到一半就休息",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["療癒", "放空"],
            time: "medium",
            indoor: true
          }
        },
        {
          text: "點香氛＋播老歌",
          tags: {
            energy: "low",
            social: "alone",
            budget: "low",
            mood: ["療癒", "放鬆"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "看一部節奏很慢的電影",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["療癒", "放空"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "寫下最近在煩什麼然後不處理",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["思考", "療癒"],
            time: "short",
            indoor: true
          }
        }
      ],
      normal: [
        {
          text: "室內桌遊或密室逃脫",
          tags: {
            energy: "medium",
            social: "with_others",
            budget: "medium",
            mood: ["社交", "探索"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "逛書店逛到累",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "low",
            mood: ["探索", "放鬆"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "雨天看展覽特別有感覺",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "low",
            mood: ["探索", "療癒"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "跟朋友聊天聊人生但不給建議",
          tags: {
            energy: "medium",
            social: "with_others",
            budget: "low",
            mood: ["社交", "思考"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "吃一頓熱熱的正餐",
          tags: {
            energy: "medium",
            social: "alone",
            budget: "medium",
            mood: ["療癒", "放鬆"],
            time: "medium",
            indoor: true
          }
        }
      ],
      lazy: [
        {
          text: "一整天只移動到沙發",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "把週末過成延長版平日",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "今天不回訊息",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "躺著滑到沒電",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: true
          }
        },
        {
          text: "明天再說，今天先不努力",
          tags: {
            energy: "low",
            social: "alone",
            budget: "free",
            mood: ["放空", "耍廢"],
            time: "long",
            indoor: true
          }
        }
      ]
    }
  }
};

