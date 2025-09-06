// Mission definitions for Mission Hangul RPG
const MISSIONS = {
    village: {
        name: '村',
        description: '平和な村で基本的な挨拶を学びます',
        background: 'linear-gradient(135deg, rgba(116, 192, 252, 0.1) 0%, rgba(32, 201, 151, 0.1) 100%)',
        npc: {
            name: '할머니 (ハルモニ)',
            image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiByeD0iNTAiIGZpbGw9IiM3NGMwZmMiIG9wYWNpdHk9IjAuMyIvPgo8Y2lyY2xlIGN4PSI1MCIgY3k9IjQwIiByPSIxNSIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC44Ii8+CjxlbGxpcHNlIGN4PSI1MCIgY3k9IjcwIiByeD0iMjAiIHJ5PSIyNSIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC44Ii8+Cjx0ZXh0IHg9IjUwIiB5PSI5MCIgZmlsbD0iIzc0YzBmYyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEwIiBmb250LXdlaWdodD0iYm9sZCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+7ZWgOuuRgOuLiDwvdGV4dD4KPC9zdmc+',
            icon: '👵'
        },
        missions: [
            {
                id: 'village_1',
                title: '基本の挨拶',
                npc: {
                    ko: '안녕하세요! 저는 할머니예요.',
                    jp: 'こんにちは！私はおばあさんです。'
                },
                question: {
                    ko: '안녕하세요라고 인사해 보세요.',
                    jp: 'こんにちはと挨拶してみてください。'
                },
                answer: {
                    accept: [
                        /^안녕하세요\.?$/i,
                        /^안녕하세요!$/i,
                        /^안녕하세요\.$/i
                    ],
                    example: '안녕하세요'
                },
                hints: [
                    '안녕하세요 は韓国語で「こんにちは」という意味です',
                    '語尾の「요」は丁寧語を表します',
                    '発音は「アンニョンハセヨ」です'
                ],
                rewards: {
                    xp: 50,
                    stats: { speaking: 1, vocabulary: 1 },
                    badges: ['first_greeting']
                }
            },
            {
                id: 'village_2',
                title: '自己紹介',
                npc: {
                    ko: '이름이 뭐예요?',
                    jp: 'お名前は何ですか？'
                },
                question: {
                    ko: '저는 [이름]입니다라고 답해보세요. ([이름] 부분에 자신의 이름을 넣으세요)',
                    jp: '저는 [名前]입니다と答えてみてください。（[名前]の部分にご自分の名前を入れてください）'
                },
                answer: {
                    accept: [
                        /^저는 .+입니다\.?$/i,
                        /^저는 .+이에요\.?$/i,
                        /^저는 .+예요\.?$/i
                    ],
                    example: '저는 다나카입니다'
                },
                hints: [
                    '저는 は「私は」という意味です',
                    '입니다 は丁寧な「です」という意味です',
                    '日本の名前をハングルで書いてみましょう'
                ],
                rewards: {
                    xp: 60,
                    stats: { speaking: 1, writing: 1 },
                    badges: []
                }
            },
            {
                id: 'village_3',
                title: 'お別れの挨拶',
                npc: {
                    ko: '안녕히 가세요. 또 만나요!',
                    jp: 'さようなら。また会いましょう！'
                },
                question: {
                    ko: '안녕히 계세요라고 인사해보세요.',
                    jp: 'さようならと挨拶してみてください。'
                },
                answer: {
                    accept: [
                        /^안녕히 계세요\.?$/i,
                        /^안녕히 가세요\.?$/i,
                        /^안녕\.?$/i
                    ],
                    example: '안녕히 계세요'
                },
                hints: [
                    '안녕히 계세요 は「さようなら」（残る人に）',
                    '안녕히 가세요 は「さようなら」（去る人に）',
                    '안녕 はカジュアルな「バイバイ」'
                ],
                rewards: {
                    xp: 50,
                    stats: { speaking: 1, listening: 1 },
                    badges: ['village_complete']
                }
            }
        ]
    },
    market: {
        name: '市場',
        description: '市場でお買い物の表現を学びます',
        background: 'linear-gradient(135deg, rgba(32, 201, 151, 0.1) 0%, rgba(255, 212, 59, 0.1) 100%)',
        npc: {
            name: '상인 (サンイン)',
            image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiByeD0iNTAiIGZpbGw9IiMyMGM5OTciIG9wYWNpdHk9IjAuMyIvPgo8Y2lyY2xlIGN4PSI1MCIgY3k9IjQwIiByPSIxNSIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC44Ii8+CjxlbGxpcHNlIGN4PSI1MCIgY3k9IjcwIiByeD0iMjAiIHJ5PSIyNSIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC44Ii8+Cjx0ZXh0IHg9IjUwIiB5PSI5MCIgZmlsbD0iIzIwYzk5NyIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEwIiBmb250LXdlaWdodD0iYm9sZCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+7IOB7J24PC90ZXh0Pgo8L3N2Zz4=',
            icon: '🛒'
        },
        missions: [
            {
                id: 'market_1',
                title: '果物の購入',
                npc: {
                    ko: '어서 오세요! 뭘 사시겠어요?',
                    jp: 'いらっしゃいませ！何を買われますか？'
                },
                question: {
                    ko: '사과 주세요라고 말해보세요.',
                    jp: 'りんごをくださいと言ってみてください。'
                },
                answer: {
                    accept: [
                        /^사과 주세요\.?$/i,
                        /^사과를 주세요\.?$/i,
                        /^사과 하나 주세요\.?$/i,
                        /^사과 좀 주세요\.?$/i
                    ],
                    example: '사과 주세요'
                },
                hints: [
                    '사과 は「りんご」という意味です',
                    '주세요 は「ください」という丁寧な表現です',
                    '를/을 は助詞ですが、省略できます'
                ],
                rewards: {
                    xp: 70,
                    stats: { speaking: 1, vocabulary: 2 },
                    badges: []
                }
            },
            {
                id: 'market_2',
                title: '値段を聞く',
                npc: {
                    ko: '사과 한 개에 천 원이에요.',
                    jp: 'りんご1個1000ウォンです。'
                },
                question: {
                    ko: '얼마예요?라고 물어보세요.',
                    jp: 'いくらですか？と聞いてみてください。'
                },
                answer: {
                    accept: [
                        /^얼마예요\??$/i,
                        /^얼마입니까\??$/i,
                        /^가격이 얼마예요\??$/i,
                        /^얼마인가요\??$/i
                    ],
                    example: '얼마예요?'
                },
                hints: [
                    '얼마 は「いくら」という意味です',
                    '예요 は丁寧語の語尾です',
                    '? を付けると疑問文になります'
                ],
                rewards: {
                    xp: 60,
                    stats: { speaking: 1, listening: 1, vocabulary: 1 },
                    badges: []
                }
            },
            {
                id: 'market_3',
                title: '支払い',
                npc: {
                    ko: '천 원입니다. 감사합니다!',
                    jp: '1000ウォンです。ありがとうございます！'
                },
                question: {
                    ko: '여기 있어요라고 말하며 돈을 주세요.',
                    jp: 'どうぞと言ってお金を渡してください。'
                },
                answer: {
                    accept: [
                        /^여기 있어요\.?$/i,
                        /^여기요\.?$/i,
                        /^네, 여기 있어요\.?$/i,
                        /^돈 여기 있어요\.?$/i
                    ],
                    example: '여기 있어요'
                },
                hints: [
                    '여기 は「ここ」という意味です',
                    '있어요 は「あります」という意味です',
                    'お金を渡すときの決まり文句です'
                ],
                rewards: {
                    xp: 70,
                    stats: { speaking: 2, vocabulary: 1 },
                    badges: ['market_complete']
                }
            }
        ]
    },
    cafe: {
        name: 'カフェ',
        description: 'カフェで飲み物を注文します',
        background: 'linear-gradient(135deg, rgba(255, 212, 59, 0.1) 0%, rgba(116, 192, 252, 0.1) 100%)',
        npc: {
            name: '바리스타 (バリスタ)',
            image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiByeD0iNTAiIGZpbGw9IiNmZmQ0M2IiIG9wYWNpdHk9IjAuMyIvPgo8Y2lyY2xlIGN4PSI1MCIgY3k9IjQwIiByPSIxNSIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC44Ii8+CjxlbGxpcHNlIGN4PSI1MCIgY3k9IjcwIiByeD0iMjAiIHJ5PSIyNSIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC44Ii8+Cjx0ZXh0IHg9IjUwIiB5PSI5MCIgZmlsbD0iI2ZmZDQzYiIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEwIiBmb250LXdlaWdodD0iYm9sZCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+67CU66as7Iqk7YOAPC90ZXh0Pgo8L3N2Zz4=',
            icon: '☕'
        },
        missions: [
            {
                id: 'cafe_1',
                title: 'メニューを見る',
                npc: {
                    ko: '안녕하세요! 메뉴 보시겠어요?',
                    jp: 'こんにちは！メニューをご覧になりますか？'
                },
                question: {
                    ko: '네, 메뉴 보여주세요라고 답해보세요.',
                    jp: 'はい、メニューを見せてくださいと答えてみてください。'
                },
                answer: {
                    accept: [
                        /^네, 메뉴 보여주세요\.?$/i,
                        /^메뉴 주세요\.?$/i,
                        /^메뉴 좀 보여주세요\.?$/i,
                        /^네, 메뉴 주세요\.?$/i
                    ],
                    example: '네, 메뉴 보여주세요'
                },
                hints: [
                    '네 は「はい」という意味です',
                    '메뉴 は「メニュー」という意味です',
                    '보여주세요 は「見せてください」という意味です'
                ],
                rewards: {
                    xp: 60,
                    stats: { speaking: 1, vocabulary: 1, listening: 1 },
                    badges: []
                }
            },
            {
                id: 'cafe_2',
                title: 'コーヒーの注文',
                npc: {
                    ko: '뭘 드시겠어요?',
                    jp: '何になさいますか？'
                },
                question: {
                    ko: '아메리카노 하나 주세요라고 주문해보세요.',
                    jp: 'アメリカーノを1つくださいと注文してみてください。'
                },
                answer: {
                    accept: [
                        /^아메리카노 하나 주세요\.?$/i,
                        /^아메리카노 한 잔 주세요\.?$/i,
                        /^아메리카노 주세요\.?$/i,
                        /^아메리카노 한 개 주세요\.?$/i
                    ],
                    example: '아메리카노 하나 주세요'
                },
                hints: [
                    '아메리카노 は「アメリカーノ」です',
                    '하나 は「1つ」という意味です',
                    '한 잔 は「1杯」という数え方です'
                ],
                rewards: {
                    xp: 80,
                    stats: { speaking: 2, vocabulary: 2 },
                    badges: []
                }
            },
            {
                id: 'cafe_3',
                title: 'ホット/アイスの選択',
                npc: {
                    ko: '따뜻한 걸로 하시겠어요, 아니면 차가운 걸로 하시겠어요?',
                    jp: 'ホットにしますか、それとも冷たいものにしますか？'
                },
                question: {
                    ko: '차가운 걸로 주세요라고 답해보세요.',
                    jp: '冷たいものでお願いしますと答えてみてください。'
                },
                answer: {
                    accept: [
                        /^차가운 걸로 주세요\.?$/i,
                        /^아이스로 주세요\.?$/i,
                        /^차가운 걸로 해주세요\.?$/i,
                        /^시원한 걸로 주세요\.?$/i
                    ],
                    example: '차가운 걸로 주세요'
                },
                hints: [
                    '차가운 は「冷たい」という意味です',
                    '따뜻한 は「温かい」という意味です',
                    '걸로 は選択を表す助詞です'
                ],
                rewards: {
                    xp: 70,
                    stats: { speaking: 1, listening: 2, vocabulary: 1 },
                    badges: ['cafe_complete', 'conversation_master']
                }
            }
        ]
    }
};

// Badge definitions
const BADGES = {
    first_greeting: {
        name: '初めての挨拶',
        icon: '👋',
        description: '初めて韓国語で挨拶しました',
        color: '#74c0fc'
    },
    village_complete: {
        name: '村の住人',
        icon: '🏘️',
        description: '村でのミッションを完了しました',
        color: '#20c997'
    },
    market_complete: {
        name: '市場の常連',
        icon: '🛍️',
        description: '市場でのお買い物をマスターしました',
        color: '#ffd43b'
    },
    cafe_complete: {
        name: 'カフェ通',
        icon: '☕',
        description: 'カフェでの注文をマスターしました',
        color: '#fd7e14'
    },
    conversation_master: {
        name: '会話の達人',
        icon: '💬',
        description: 'すべてのエリアで会話をマスターしました',
        color: '#e83e8c'
    },
    pronunciation_pro: {
        name: '発音上手',
        icon: '🗣️',
        description: '音声認識で正確な発音をしました',
        color: '#6f42c1'
    },
    speed_learner: {
        name: '速習者',
        icon: '⚡',
        description: '短時間で多くのミッションをクリアしました',
        color: '#17a2b8'
    },
    perfect_score: {
        name: '完璧主義者',
        icon: '💯',
        description: 'ミスなしでエリアをクリアしました',
        color: '#28a745'
    }
};

// Level system
const LEVEL_SYSTEM = {
    getXPForLevel: (level) => {
        return Math.floor(100 * Math.pow(1.2, level - 1));
    },
    getLevelFromXP: (xp) => {
        let level = 1;
        let totalXP = 0;
        while (totalXP + LEVEL_SYSTEM.getXPForLevel(level) <= xp) {
            totalXP += LEVEL_SYSTEM.getXPForLevel(level);
            level++;
        }
        return level;
    },
    getXPProgress: (xp) => {
        const level = LEVEL_SYSTEM.getLevelFromXP(xp);
        let totalXPForPreviousLevels = 0;
        for (let i = 1; i < level; i++) {
            totalXPForPreviousLevels += LEVEL_SYSTEM.getXPForLevel(i);
        }
        const currentLevelXP = xp - totalXPForPreviousLevels;
        const nextLevelXP = LEVEL_SYSTEM.getXPForLevel(level);
        return { currentLevelXP, nextLevelXP, level };
    }
};

// Audio system utilities
const AUDIO_UTILS = {
    // Check if browser supports speech synthesis
    supportsTTS: () => {
        return 'speechSynthesis' in window;
    },
    
    // Check if browser supports speech recognition
    supportsSpeechRecognition: () => {
        return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
    },
    
    // Get available Korean voices
    getKoreanVoices: () => {
        if (!AUDIO_UTILS.supportsTTS()) return [];
        return speechSynthesis.getVoices().filter(voice => 
            voice.lang.startsWith('ko') || voice.lang.includes('KR')
        );
    },
    
    // Get available Japanese voices
    getJapaneseVoices: () => {
        if (!AUDIO_UTILS.supportsTTS()) return [];
        return speechSynthesis.getVoices().filter(voice => 
            voice.lang.startsWith('ja') || voice.lang.includes('JP')
        );
    }
};

// Game state management
const GAME_STATE = {
    // Default game state
    getDefaultState: () => ({
        currentLocation: 'village',
        currentMission: 0,
        playerLevel: 1,
        totalXP: 0,
        stats: {
            speaking: 1,
            listening: 1,
            reading: 1,
            writing: 1,
            vocabulary: 1,
            pronunciation: 1
        },
        badges: [],
        completedMissions: [],
        settings: {
            audioEnabled: true,
            fontSize: 'normal',
            theme: 'dark',
            autoProgress: false,
            showJapanese: false,
            showHints: false
        },
        startTime: Date.now(),
        lastSaveTime: Date.now()
    }),
    
    // Save game state to localStorage
    save: (state) => {
        try {
            state.lastSaveTime = Date.now();
            localStorage.setItem('mission_hangul_save', JSON.stringify(state));
            return true;
        } catch (error) {
            console.error('Failed to save game state:', error);
            return false;
        }
    },
    
    // Load game state from localStorage
    load: () => {
        try {
            const savedState = localStorage.getItem('mission_hangul_save');
            if (savedState) {
                const state = JSON.parse(savedState);
                // Merge with default state to ensure all properties exist
                return { ...GAME_STATE.getDefaultState(), ...state };
            }
        } catch (error) {
            console.error('Failed to load game state:', error);
        }
        return GAME_STATE.getDefaultState();
    },
    
    // Reset game state
    reset: () => {
        try {
            localStorage.removeItem('mission_hangul_save');
            return GAME_STATE.getDefaultState();
        } catch (error) {
            console.error('Failed to reset game state:', error);
            return GAME_STATE.getDefaultState();
        }
    }
};

// Utility functions
const UTILS = {
    // Generate unique ID
    generateId: () => {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },
    
    // Format time duration
    formatDuration: (ms) => {
        const seconds = Math.floor(ms / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        
        if (hours > 0) {
            return `${hours}時間${minutes % 60}分`;
        } else if (minutes > 0) {
            return `${minutes}分${seconds % 60}秒`;
        } else {
            return `${seconds}秒`;
        }
    },
    
    // Shuffle array
    shuffle: (array) => {
        const result = [...array];
        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
    },
    
    // Check if answer matches any of the accepted patterns
    checkAnswer: (userAnswer, acceptedPatterns) => {
        const trimmed = userAnswer.trim();
        return acceptedPatterns.some(pattern => pattern.test(trimmed));
    },
    
    // Get random hint from hints array
    getRandomHint: (hints) => {
        if (!hints || hints.length === 0) return null;
        return hints[Math.floor(Math.random() * hints.length)];
    }
};