// Mission Hangul - Main Application
class MissionHangul {
    constructor() {
        this.gameState = null;
        this.currentMission = null;
        this.isTyping = false;
        this.speechRecognition = null;
        this.isListening = false;
        
        // Audio context for sound effects
        this.audioContext = null;
        this.soundEnabled = true;
        
        // UI Elements
        this.elements = {};
        
        this.init();
    }
    
    // Initialize the game
    async init() {
        try {
            // Initialize UI elements first
            this.initElements();
            
            // Check if all required elements are found
            if (!this.elements.loadingScreen || !this.elements.gameContainer) {
                console.error('Required DOM elements not found');
                return;
            }
            
            // Show loading screen
            this.showLoadingScreen();
            
            // Initialize audio context
            this.initAudioContext();
            
            // Load or create game state
            this.gameState = GAME_STATE.load();
            
            // Initialize speech recognition
            this.initSpeechRecognition();
            
            // Set up event listeners
            this.setupEventListeners();
            
            // Initialize UI
            this.initUI();
            
            // Load current mission
            this.loadCurrentMission();
            
            // Hide loading screen and show game
            setTimeout(() => {
                this.hideLoadingScreen();
            }, 1500);
            
        } catch (error) {
            console.error('Failed to initialize game:', error);
            console.error('Error details:', error.stack);
            // Fallback error display
            document.body.innerHTML = `<div style="padding: 20px; color: red; text-align: center;">
                <h2>ゲームの初期化に失敗しました</h2>
                <p>ページを再読み込みしてください。</p>
                <p>Error: ${error.message}</p>
            </div>`;
        }
    }
    
    // Initialize audio context for sound effects
    initAudioContext() {
        try {
            if ('AudioContext' in window || 'webkitAudioContext' in window) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
        } catch (error) {
            console.warn('Audio context initialization failed:', error);
        }
    }
    
    // Initialize UI elements
    initElements() {
        const getElementById = (id) => {
            const element = document.getElementById(id);
            if (!element) {
                console.warn(`Element with id '${id}' not found`);
            }
            return element;
        };
        
        this.elements = {
            loadingScreen: getElementById('loadingScreen'),
            gameContainer: getElementById('gameContainer'),
            
            // Map
            mapNodes: document.querySelectorAll('.map-node'),
            
            // Scene
            sceneBackground: getElementById('sceneBackground'),
            npcContainer: getElementById('npcContainer'),
            npcPortrait: getElementById('npcPortrait'),
            npcImage: getElementById('npcImage'),
            npcName: getElementById('npcName'),
            
            // Status HUD
            playerLevel: getElementById('playerLevel'),
            currentXP: getElementById('currentXP'),
            nextLevelXP: getElementById('nextLevelXP'),
            xpFill: getElementById('xpFill'),
            xpFillGlobal: getElementById('xpFillGlobal'),
            
            // Stats
            speakingStat: getElementById('speakingStat'),
            listeningStat: getElementById('listeningStat'),
            readingStat: getElementById('readingStat'),
            writingStat: getElementById('writingStat'),
            vocabularyStat: getElementById('vocabularyStat'),
            pronunciationStat: getElementById('pronunciationStat'),
            
            // Badges
            badgesGrid: getElementById('badgesGrid'),
            
            // Conversation
            conversationContent: getElementById('conversationContent'),
            userInput: getElementById('userInput'),
            submitBtn: getElementById('submitBtn'),
            
            // Audio controls
            ttsBtn: getElementById('ttsBtn'),
            speechBtn: getElementById('speechBtn'),
            audioToggle: getElementById('audioToggle'),
            
            // Language controls
            langToggle: getElementById('langToggle'),
            langToggleText: getElementById('langToggleText'),
            hintToggle: getElementById('hintToggle'),
            hintArea: getElementById('hintArea'),
            hintContent: getElementById('hintContent'),
            
            // Navigation
            prevBtn: getElementById('prevBtn'),
            nextBtn: getElementById('nextBtn'),
            mapBtn: getElementById('mapBtn'),
            
            // Modals
            settingsModal: getElementById('settingsModal'),
            settingsBtn: getElementById('settingsBtn'),
            closeSettings: getElementById('closeSettings'),
            levelUpModal: getElementById('levelUpModal'),
            newLevel: getElementById('newLevel'),
            closeLevelUp: getElementById('closeLevelUp'),
            
            // Settings
            fontSizeSelect: getElementById('fontSizeSelect'),
            themeSelect: getElementById('themeSelect'),
            autoProgressCheckbox: getElementById('autoProgressCheckbox'),
            
            // Toast container
            toastContainer: getElementById('toastContainer')
        };
    }
    
    // Initialize speech recognition
    initSpeechRecognition() {
        if (!AUDIO_UTILS.supportsSpeechRecognition()) {
            this.elements.speechBtn.disabled = true;
            this.elements.speechBtn.title = '音声認識はサポートされていません';
            return;
        }
        
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.speechRecognition = new SpeechRecognition();
        this.speechRecognition.lang = 'ko-KR';
        this.speechRecognition.continuous = false;
        this.speechRecognition.interimResults = false;
        
        this.speechRecognition.onresult = (event) => {
            const result = event.results[0][0].transcript;
            this.elements.userInput.value = result;
            this.stopListening();
        };
        
        this.speechRecognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            this.stopListening();
            this.showToast('音声認識エラーが発生しました', 'error');
        };
        
        this.speechRecognition.onend = () => {
            this.stopListening();
        };
    }
    
    // Set up event listeners
    setupEventListeners() {
        // Helper function to safely add event listeners
        const addListener = (element, event, handler) => {
            if (element) {
                element.addEventListener(event, handler);
            }
        };
        
        // Map navigation
        if (this.elements.mapNodes) {
            this.elements.mapNodes.forEach(node => {
                node.addEventListener('click', (e) => {
                    const location = e.currentTarget.dataset.location;
                    this.navigateToLocation(location);
                });
            });
        }
        
        // Input handling
        addListener(this.elements.userInput, 'keydown', (e) => {
            if (e.key === 'Enter') {
                this.submitAnswer();
            }
        });
        
        addListener(this.elements.submitBtn, 'click', () => {
            this.submitAnswer();
        });
        
        // Audio controls
        addListener(this.elements.ttsBtn, 'click', () => {
            this.speakCurrentMessage();
        });
        
        addListener(this.elements.speechBtn, 'click', () => {
            this.toggleSpeechRecognition();
        });
        
        addListener(this.elements.audioToggle, 'click', () => {
            this.toggleAudio();
        });
        
        // Language controls
        addListener(this.elements.langToggle, 'click', () => {
            this.toggleJapaneseTranslation();
        });
        
        addListener(this.elements.hintToggle, 'click', () => {
            this.toggleHints();
        });
        
        // Navigation controls
        addListener(this.elements.prevBtn, 'click', () => {
            this.goToPreviousMission();
        });
        
        addListener(this.elements.nextBtn, 'click', () => {
            this.goToNextMission();
        });
        
        addListener(this.elements.mapBtn, 'click', () => {
            this.showMapSelection();
        });
        
        // Settings modal
        addListener(this.elements.settingsBtn, 'click', () => {
            this.showSettings();
        });
        
        addListener(this.elements.closeSettings, 'click', () => {
            this.hideSettings();
        });
        
        // Level up modal
        addListener(this.elements.closeLevelUp, 'click', () => {
            this.hideLevelUpModal();
        });
        
        // Settings controls
        addListener(this.elements.fontSizeSelect, 'change', (e) => {
            this.changeFontSize(e.target.value);
        });
        
        addListener(this.elements.themeSelect, 'change', (e) => {
            this.changeTheme(e.target.value);
        });
        
        addListener(this.elements.autoProgressCheckbox, 'change', (e) => {
            this.toggleAutoProgress(e.target.checked);
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'M' || e.key === 'm') {
                if (!this.isInputFocused()) {
                    this.showMapSelection();
                }
            }
            if (e.key === 'ArrowLeft' && !this.isInputFocused()) {
                this.goToPreviousMission();
            }
            if (e.key === 'ArrowRight' && !this.isInputFocused()) {
                this.goToNextMission();
            }
        });
        
        // Close modals when clicking outside
        addListener(this.elements.settingsModal, 'click', (e) => {
            if (e.target === this.elements.settingsModal) {
                this.hideSettings();
            }
        });
        
        addListener(this.elements.levelUpModal, 'click', (e) => {
            if (e.target === this.elements.levelUpModal) {
                this.hideLevelUpModal();
            }
        });
    }
    
    // Initialize UI with current game state
    initUI() {
        this.updatePlayerStats();
        this.updateXPDisplay();
        this.updateBadges();
        this.updateMapHighlight();
        this.applySettings();
    }
    
    // Load current mission
    loadCurrentMission() {
        const location = MISSIONS[this.gameState.currentLocation];
        if (!location) {
            console.error('Invalid location:', this.gameState.currentLocation);
            return;
        }
        
        const missionIndex = this.gameState.currentMission;
        const mission = location.missions[missionIndex];
        
        if (!mission) {
            console.error('Invalid mission index:', missionIndex);
            return;
        }
        
        this.currentMission = mission;
        this.updateSceneDisplay();
        this.showMissionIntroduction();
        this.updateNavigationButtons();
    }
    
    // Update scene display
    updateSceneDisplay() {
        const location = MISSIONS[this.gameState.currentLocation];
        
        // Update background
        this.elements.sceneBackground.style.background = location.background;
        
        // Update NPC
        this.elements.npcImage.src = location.npc.image;
        this.elements.npcName.textContent = location.npc.name;
    }
    
    // Show mission introduction
    showMissionIntroduction() {
        this.clearConversation();
        
        // Add NPC greeting
        this.addMessage('npc', this.currentMission.npc.ko, this.currentMission.npc.jp);
        
        // Add question after a delay
        setTimeout(() => {
            this.addMessage('npc', this.currentMission.question.ko, this.currentMission.question.jp);
            this.enableInput();
        }, 1500);
    }
    
    // Add message to conversation
    addMessage(sender, korean, japanese = null) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message message-${sender}`;
        
        if (sender === 'npc') {
            const avatar = document.createElement('div');
            avatar.className = 'message-avatar';
            avatar.innerHTML = MISSIONS[this.gameState.currentLocation].npc.icon;
            
            const bubble = document.createElement('div');
            bubble.className = 'message-bubble';
            
            const koreanText = document.createElement('div');
            koreanText.className = 'message-korean korean-text';
            koreanText.setAttribute('lang', 'ko');
            
            bubble.appendChild(koreanText);
            
            if (japanese && this.gameState.settings.showJapanese) {
                const japaneseText = document.createElement('div');
                japaneseText.className = 'message-japanese';
                japaneseText.textContent = japanese;
                bubble.appendChild(japaneseText);
            }
            
            messageDiv.appendChild(avatar);
            messageDiv.appendChild(bubble);
            
            this.elements.conversationContent.appendChild(messageDiv);
            
            // Typewriter effect for Korean text
            this.typewriterEffect(koreanText, korean);
            
        } else if (sender === 'user') {
            const bubble = document.createElement('div');
            bubble.className = 'message-bubble';
            
            const text = document.createElement('div');
            text.className = 'message-korean korean-text';
            text.setAttribute('lang', 'ko');
            text.textContent = korean;
            
            bubble.appendChild(text);
            messageDiv.appendChild(bubble);
            
            this.elements.conversationContent.appendChild(messageDiv);
        }
        
        // Scroll to bottom
        this.elements.conversationContent.scrollTop = this.elements.conversationContent.scrollHeight;
    }
    
    // Typewriter effect
    typewriterEffect(element, text) {
        if (this.isTyping) return;
        
        this.isTyping = true;
        element.textContent = '';
        
        let i = 0;
        const speed = 60; // milliseconds per character
        
        const typeChar = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeChar, speed);
            } else {
                this.isTyping = false;
            }
        };
        
        typeChar();
    }
    
    // Submit answer
    submitAnswer() {
        const userAnswer = this.elements.userInput.value.trim();
        
        if (!userAnswer) {
            this.showToast('答えを入力してください', 'warning');
            return;
        }
        
        // Add user message
        this.addMessage('user', userAnswer);
        
        // Check answer
        const isCorrect = UTILS.checkAnswer(userAnswer, this.currentMission.answer.accept);
        
        // Clear input
        this.elements.userInput.value = '';
        this.disableInput();
        
        if (isCorrect) {
            this.handleCorrectAnswer();
        } else {
            this.handleIncorrectAnswer();
        }
    }
    
    // Handle correct answer
    handleCorrectAnswer() {
        // Play success sound
        this.playSuccessSound();
        
        // Show success effect
        this.showSuccessEffect();
        
        // Add rewards
        this.addRewards(this.currentMission.rewards);
        
        // Show success message
        setTimeout(() => {
            this.addMessage('npc', '정답입니다! 잘했어요!', '正解です！よくできました！');
            
            // Mark mission as completed
            this.markMissionCompleted();
            
            // Auto progress if enabled
            if (this.gameState.settings.autoProgress) {
                setTimeout(() => {
                    this.goToNextMission();
                }, 2000);
            } else {
                this.enableInput();
            }
        }, 1000);
    }
    
    // Handle incorrect answer
    handleIncorrectAnswer() {
        // Play error sound
        this.playErrorSound();
        
        // Show error effect
        this.showErrorEffect();
        
        // Show hint or encouragement
        setTimeout(() => {
            const hint = UTILS.getRandomHint(this.currentMission.hints);
            if (hint) {
                this.addMessage('npc', `힌트: ${this.currentMission.answer.example}`, `ヒント: ${hint}`);
            } else {
                this.addMessage('npc', '다시 시도해 보세요!', 'もう一度試してみてください！');
            }
            this.enableInput();
        }, 1000);
    }
    
    // Add rewards to game state
    addRewards(rewards) {
        // Add XP
        const oldLevel = LEVEL_SYSTEM.getLevelFromXP(this.gameState.totalXP);
        this.gameState.totalXP += rewards.xp || 0;
        const newLevel = LEVEL_SYSTEM.getLevelFromXP(this.gameState.totalXP);
        
        // Add stats
        if (rewards.stats) {
            Object.keys(rewards.stats).forEach(stat => {
                if (this.gameState.stats[stat]) {
                    this.gameState.stats[stat] += rewards.stats[stat];
                }
            });
        }
        
        // Add badges
        if (rewards.badges) {
            rewards.badges.forEach(badgeId => {
                if (!this.gameState.badges.includes(badgeId)) {
                    this.gameState.badges.push(badgeId);
                    this.showNewBadge(badgeId);
                }
            });
        }
        
        // Update UI
        this.updatePlayerStats();
        this.updateXPDisplay();
        this.updateBadges();
        
        // Check for level up
        if (newLevel > oldLevel) {
            this.showLevelUpModal(newLevel);
        }
        
        // Save progress
        this.saveGameState();
    }
    
    // Mark mission as completed
    markMissionCompleted() {
        const missionId = this.currentMission.id;
        if (!this.gameState.completedMissions.includes(missionId)) {
            this.gameState.completedMissions.push(missionId);
        }
        
        this.updateNavigationButtons();
        this.saveGameState();
    }
    
    // Navigation methods
    navigateToLocation(location) {
        if (!MISSIONS[location]) {
            console.error('Invalid location:', location);
            return;
        }
        
        this.gameState.currentLocation = location;
        this.gameState.currentMission = 0;
        
        this.updateMapHighlight();
        this.loadCurrentMission();
        this.saveGameState();
        
        this.playNavigationSound();
    }
    
    goToNextMission() {
        const location = MISSIONS[this.gameState.currentLocation];
        const nextMissionIndex = this.gameState.currentMission + 1;
        
        if (nextMissionIndex < location.missions.length) {
            this.gameState.currentMission = nextMissionIndex;
            this.loadCurrentMission();
            this.saveGameState();
        } else {
            this.showToast('このエリアのすべてのミッションが完了しました！', 'success');
        }
        
        this.playNavigationSound();
    }
    
    goToPreviousMission() {
        if (this.gameState.currentMission > 0) {
            this.gameState.currentMission--;
            this.loadCurrentMission();
            this.saveGameState();
            this.playNavigationSound();
        }
    }
    
    // UI update methods
    updatePlayerStats() {
        this.elements.playerLevel.textContent = LEVEL_SYSTEM.getLevelFromXP(this.gameState.totalXP);
        this.elements.speakingStat.textContent = this.gameState.stats.speaking;
        this.elements.listeningStat.textContent = this.gameState.stats.listening;
        this.elements.readingStat.textContent = this.gameState.stats.reading;
        this.elements.writingStat.textContent = this.gameState.stats.writing;
        this.elements.vocabularyStat.textContent = this.gameState.stats.vocabulary;
        this.elements.pronunciationStat.textContent = this.gameState.stats.pronunciation;
    }
    
    updateXPDisplay() {
        const progress = LEVEL_SYSTEM.getXPProgress(this.gameState.totalXP);
        
        this.elements.currentXP.textContent = progress.currentLevelXP;
        this.elements.nextLevelXP.textContent = progress.nextLevelXP;
        
        const percentage = (progress.currentLevelXP / progress.nextLevelXP) * 100;
        this.elements.xpFill.style.width = `${percentage}%`;
        this.elements.xpFillGlobal.style.width = `${percentage}%`;
    }
    
    updateBadges() {
        this.elements.badgesGrid.innerHTML = '';
        
        this.gameState.badges.forEach(badgeId => {
            const badge = BADGES[badgeId];
            if (badge) {
                const badgeElement = document.createElement('div');
                badgeElement.className = 'badge-item';
                badgeElement.style.background = badge.color;
                badgeElement.innerHTML = badge.icon;
                badgeElement.title = `${badge.name}: ${badge.description}`;
                
                this.elements.badgesGrid.appendChild(badgeElement);
            }
        });
    }
    
    updateMapHighlight() {
        this.elements.mapNodes.forEach(node => {
            node.classList.remove('active');
            if (node.dataset.location === this.gameState.currentLocation) {
                node.classList.add('active');
            }
        });
    }
    
    updateNavigationButtons() {
        const location = MISSIONS[this.gameState.currentLocation];
        const currentIndex = this.gameState.currentMission;
        
        this.elements.prevBtn.disabled = currentIndex === 0;
        this.elements.nextBtn.disabled = currentIndex >= location.missions.length - 1 || 
                                       !this.gameState.completedMissions.includes(this.currentMission.id);
    }
    
    // Audio methods
    speakCurrentMessage() {
        if (!AUDIO_UTILS.supportsTTS() || !this.soundEnabled) return;
        
        const lastMessage = this.elements.conversationContent.lastElementChild;
        if (!lastMessage) return;
        
        const koreanText = lastMessage.querySelector('.message-korean');
        if (!koreanText) return;
        
        const text = koreanText.textContent;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ko-KR';
        utterance.rate = 0.8;
        
        const voices = AUDIO_UTILS.getKoreanVoices();
        if (voices.length > 0) {
            utterance.voice = voices[0];
        }
        
        speechSynthesis.speak(utterance);
    }
    
    toggleSpeechRecognition() {
        if (!this.speechRecognition) return;
        
        if (this.isListening) {
            this.stopListening();
        } else {
            this.startListening();
        }
    }
    
    startListening() {
        if (!this.speechRecognition || this.isListening) return;
        
        try {
            this.speechRecognition.start();
            this.isListening = true;
            this.elements.speechBtn.classList.add('active');
            this.elements.speechBtn.innerHTML = '<i class="fas fa-stop"></i>';
            this.showToast('音声を聞いています...', 'info');
        } catch (error) {
            console.error('Speech recognition start error:', error);
            this.showToast('音声認識を開始できませんでした', 'error');
        }
    }
    
    stopListening() {
        if (!this.isListening) return;
        
        this.isListening = false;
        this.elements.speechBtn.classList.remove('active');
        this.elements.speechBtn.innerHTML = '<i class="fas fa-microphone"></i>';
        
        if (this.speechRecognition) {
            this.speechRecognition.stop();
        }
    }
    
    toggleAudio() {
        this.soundEnabled = !this.soundEnabled;
        this.gameState.settings.audioEnabled = this.soundEnabled;
        
        const icon = this.elements.audioToggle.querySelector('i');
        if (this.soundEnabled) {
            icon.className = 'fas fa-volume-up';
        } else {
            icon.className = 'fas fa-volume-mute';
        }
        
        this.saveGameState();
    }
    
    // Sound effects
    playSuccessSound() {
        if (!this.soundEnabled || !this.audioContext) return;
        
        // Create success sound (ascending chime)
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(523.25, this.audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, this.audioContext.currentTime + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, this.audioContext.currentTime + 0.2); // G5
        
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.3, this.audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.3);
    }
    
    playErrorSound() {
        if (!this.soundEnabled || !this.audioContext) return;
        
        // Create error sound (descending tone)
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(300, this.audioContext.currentTime);
        oscillator.frequency.linearRampToValueAtTime(150, this.audioContext.currentTime + 0.2);
        
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.2, this.audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.2);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.2);
    }
    
    playNavigationSound() {
        if (!this.soundEnabled || !this.audioContext) return;
        
        // Create click sound
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, this.audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }
    
    // Visual effects
    showSuccessEffect() {
        const bubble = this.elements.conversationContent.lastElementChild?.querySelector('.message-bubble');
        if (bubble) {
            bubble.classList.add('sparkle-effect');
            setTimeout(() => {
                bubble.classList.remove('sparkle-effect');
            }, 600);
        }
    }
    
    showErrorEffect() {
        const bubble = this.elements.conversationContent.lastElementChild?.querySelector('.message-bubble');
        if (bubble) {
            bubble.classList.add('shake-effect');
            setTimeout(() => {
                bubble.classList.remove('shake-effect');
            }, 500);
        }
    }
    
    showNewBadge(badgeId) {
        const badge = BADGES[badgeId];
        if (!badge) return;
        
        const badgeElement = document.createElement('div');
        badgeElement.className = 'badge-item new-badge';
        badgeElement.style.background = badge.color;
        badgeElement.innerHTML = badge.icon;
        badgeElement.title = `${badge.name}: ${badge.description}`;
        
        this.elements.badgesGrid.appendChild(badgeElement);
        
        this.showToast(`🎉 新しいバッジを獲得: ${badge.name}`, 'success');
    }
    
    // Modal methods
    showLevelUpModal(level) {
        this.elements.newLevel.textContent = level;
        this.elements.levelUpModal.classList.remove('hidden');
        
        // Play level up sound
        this.playLevelUpSound();
    }
    
    hideLevelUpModal() {
        this.elements.levelUpModal.classList.add('hidden');
    }
    
    showSettings() {
        // Update settings form with current values
        this.elements.fontSizeSelect.value = this.gameState.settings.fontSize;
        this.elements.themeSelect.value = this.gameState.settings.theme;
        this.elements.autoProgressCheckbox.checked = this.gameState.settings.autoProgress;
        
        this.elements.settingsModal.classList.remove('hidden');
    }
    
    hideSettings() {
        this.elements.settingsModal.classList.add('hidden');
    }
    
    playLevelUpSound() {
        if (!this.soundEnabled || !this.audioContext) return;
        
        // Create fanfare sound
        const frequencies = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        
        frequencies.forEach((freq, index) => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime);
            
            const startTime = this.audioContext.currentTime + index * 0.15;
            gainNode.gain.setValueAtTime(0, startTime);
            gainNode.gain.linearRampToValueAtTime(0.2, startTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.3);
            
            oscillator.start(startTime);
            oscillator.stop(startTime + 0.3);
        });
    }
    
    // Settings methods
    changeFontSize(size) {
        this.gameState.settings.fontSize = size;
        document.body.className = document.body.className.replace(/font-\w+/, '');
        if (size !== 'normal') {
            document.body.classList.add(`font-${size}`);
        }
        this.saveGameState();
    }
    
    changeTheme(theme) {
        this.gameState.settings.theme = theme;
        document.body.className = document.body.className.replace(/theme-\w+/, '');
        if (theme !== 'dark') {
            document.body.classList.add(`theme-${theme}`);
        }
        this.saveGameState();
    }
    
    toggleAutoProgress(enabled) {
        this.gameState.settings.autoProgress = enabled;
        this.saveGameState();
    }
    
    toggleJapaneseTranslation() {
        this.gameState.settings.showJapanese = !this.gameState.settings.showJapanese;
        
        const text = this.gameState.settings.showJapanese ? '日本語訳を非表示' : '日本語訳を表示';
        this.elements.langToggleText.textContent = text;
        
        if (this.gameState.settings.showJapanese) {
            this.elements.langToggle.classList.add('active');
        } else {
            this.elements.langToggle.classList.remove('active');
        }
        
        // Reload current conversation to show/hide translations
        this.loadCurrentMission();
        
        this.saveGameState();
    }
    
    toggleHints() {
        this.gameState.settings.showHints = !this.gameState.settings.showHints;
        
        if (this.gameState.settings.showHints) {
            this.elements.hintToggle.classList.add('active');
            this.showHints();
        } else {
            this.elements.hintToggle.classList.remove('active');
            this.hideHints();
        }
        
        this.saveGameState();
    }
    
    showHints() {
        const hints = this.currentMission.hints;
        if (!hints || hints.length === 0) {
            this.elements.hintContent.innerHTML = '<p>このミッションにはヒントがありません。</p>';
        } else {
            const hintsList = hints.map(hint => `<li>${hint}</li>`).join('');
            this.elements.hintContent.innerHTML = `<ul>${hintsList}</ul>`;
        }
        
        this.elements.hintArea.classList.remove('hidden');
    }
    
    hideHints() {
        this.elements.hintArea.classList.add('hidden');
    }
    
    showMapSelection() {
        // Simple map selection - just show a toast with available locations
        const locations = Object.keys(MISSIONS);
        const currentLocation = this.gameState.currentLocation;
        const otherLocations = locations.filter(loc => loc !== currentLocation);
        
        if (otherLocations.length > 0) {
            this.showToast('マップ上のエリアをクリックして移動してください', 'info');
        }
    }
    
    // Utility methods
    showLoadingScreen() {
        this.elements.loadingScreen.classList.remove('hidden');
        this.elements.gameContainer.classList.add('hidden');
    }
    
    hideLoadingScreen() {
        this.elements.loadingScreen.classList.add('hidden');
        this.elements.gameContainer.classList.remove('hidden');
    }
    
    clearConversation() {
        this.elements.conversationContent.innerHTML = '';
    }
    
    enableInput() {
        this.elements.userInput.disabled = false;
        this.elements.submitBtn.disabled = false;
        this.elements.userInput.focus();
    }
    
    disableInput() {
        this.elements.userInput.disabled = true;
        this.elements.submitBtn.disabled = true;
    }
    
    isInputFocused() {
        return document.activeElement === this.elements.userInput;
    }
    
    applySettings() {
        this.changeFontSize(this.gameState.settings.fontSize);
        this.changeTheme(this.gameState.settings.theme);
        this.soundEnabled = this.gameState.settings.audioEnabled;
        
        // Update audio toggle button
        const icon = this.elements.audioToggle.querySelector('i');
        if (this.soundEnabled) {
            icon.className = 'fas fa-volume-up';
        } else {
            icon.className = 'fas fa-volume-mute';
        }
        
        // Update language toggle
        const text = this.gameState.settings.showJapanese ? '日本語訳を非表示' : '日本語訳を表示';
        this.elements.langToggleText.textContent = text;
        
        if (this.gameState.settings.showJapanese) {
            this.elements.langToggle.classList.add('active');
        }
        
        if (this.gameState.settings.showHints) {
            this.elements.hintToggle.classList.add('active');
        }
    }
    
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        this.elements.toastContainer.appendChild(toast);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            if (toast.parentElement) {
                toast.parentElement.removeChild(toast);
            }
        }, 3000);
    }
    
    showError(message) {
        this.showToast(message, 'error');
    }
    
    saveGameState() {
        GAME_STATE.save(this.gameState);
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.game = new MissionHangul();
});

// Handle page visibility change to pause/resume audio
document.addEventListener('visibilitychange', () => {
    if (document.hidden && window.game) {
        // Stop any ongoing speech synthesis
        if (speechSynthesis.speaking) {
            speechSynthesis.cancel();
        }
        
        // Stop speech recognition if active
        if (window.game.isListening) {
            window.game.stopListening();
        }
    }
});

// Handle page unload to save game state
window.addEventListener('beforeunload', () => {
    if (window.game) {
        window.game.saveGameState();
    }
});