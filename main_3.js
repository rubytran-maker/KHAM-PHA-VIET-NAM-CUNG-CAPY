document.addEventListener("DOMContentLoaded", function() {

    // Khai báo các thành phần giao diện video và màn hình tương tác
    const videoWelcome = document.getElementById('video-welcome');
    const videoTravel = document.getElementById('video-travel');
    const videoExam = document.getElementById('video-exam');
    const videoGetPrompt = document.getElementById('video-get-prompt'); 
    const videoKing = document.getElementById('video-king');

    const audioEdictDecree = document.getElementById('audio-edict-decree');
    const victoryCourtScreen = document.getElementById('victory-court-screen');
    const secretLockScreen = document.getElementById('secret-lock-screen');
    const finalStageScreen = document.getElementById('final-stage-screen');
    const btnGoToLockPage = document.getElementById('btn-go-to-lock-page');

    const speechBubble = document.getElementById('capy-speech-bubble');
    const introScreen = document.getElementById('intro-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const questionBox = document.getElementById('question-box');
    const optionsContainer = document.getElementById('options-container');
    const quizProgress = document.getElementById('quiz-progress');

    const popupPass = document.getElementById('popup-pass');
    const popupFail = document.getElementById('popup-fail');

    const morseScreen = document.getElementById('morse-screen');
    const morseDialogueText = document.getElementById('morse-dialogue-text');
    const morseDecoderZone = document.getElementById('morse-decoder-zone');
    const morseUserInput = document.getElementById('morse-user-input');
    const policyContainer = document.getElementById('policy-container');

    const btnSkip = document.getElementById('btn-global-skip');
    const btnBack = document.getElementById('btn-global-back');

    const finalSecretCode = document.getElementById('final-secret-code');
    const btnSubmitFinalCode = document.getElementById('btn-submit-final-code');
    const energyLoadingScreen = document.getElementById('energy-loading-screen');
    const energyBarFill = document.getElementById('energy-bar-fill');
    const energyStatus = document.getElementById('energy-status');
    const energyRouteBox = document.getElementById('energy-route-box');
    const btnEnergyContinue = document.getElementById('btn-energy-continue');

    const badgePopupOverlay = document.getElementById('badge-popup-overlay');
    const btnBadgeDownload = document.getElementById('btn-badge-download');
    const btnBadgeClose = document.getElementById('btn-badge-close');

    let currentState = "START_SCREEN"; 
    let playerName = "CAPY";

    let morseTimeoutId = null; 
    let isPlayingMorse = false;

    function stopAllSoundsAndMorse() {
        if (morseTimeoutId) {
            clearTimeout(morseTimeoutId);
            morseTimeoutId = null;
        }
        isPlayingMorse = false;

        if (audioEdictDecree) {
            audioEdictDecree.pause();
            audioEdictDecree.currentTime = 0;
        }
    }

    function setupVideoFallback(videoElement, nextStepFunction) {
        videoElement.onerror = function() {
            console.warn(`[Lỗi] Không tìm thấy hoặc lỗi định dạng file: ${videoElement.querySelector('source').src}`);
            setTimeout(nextStepFunction, 1000);
        };
    }

    const quizData = [
        {
            question: "Câu 1: Khi đi học hoặc đi dã ngoại vào những ngày hè nắng nóng, để cơ thể không bị mất nước và mệt mỏi, em nên uống nước như thế nào là đúng cách nhất?",
            options: ["A. Đợi thật khát rồi uống một cốc thật to thật nhanh.", "B. Uống từng ngụm nhỏ, đều đặn ngay cả khi chưa thấy khát.", "C. Chỉ uống các loại nước ngọt có ga để giải khát nhanh hơn.", "D. Không cần uống nước, chỉ cần ăn kem là đủ."],
            answer: 1
        },
        {
            question: "Câu 2: Khi đi tham quan các di tích lịch sử hoặc đền chùa cổ kính ở Hà Nội hay Huế, hành động nào sau đây thể hiện mình là một học sinh văn minh?",
            options: ["A. Mặc quần đùi, áo ba lỗ cho mát mẻ.", "B. Đi lại nhẹ nhàng, nói khẽ cười duyên và mặc trang phục lịch sự.", "C. Dùng bút xóa viết tên mình lên tường để làm kỷ niệm.", "D. Hái hoa, bẻ cành cây cổ thụ trong khuôn viên di tích."],
            answer: 1
        },
        {
            question: "Câu 3: Nếu chẳng may quần áo hoặc sách vở của em bị dính bẩn do dầu mỡ thức ăn, loại chất nào có sẵn trong nhà bếp có thể giúp em tẩy sạch vết dầu mỡ này dễ dàng nhất?",
            options: ["A. Nước lọc thông thường.", "B. Nước rửa chén (bát).", "C. Nước mắm.", "D. Muối ăn."],
            answer: 1
        },
        {
            question: "Câu 4: Vì sao các chú kiểm lâm và các nhà bảo vệ môi trường luôn khuyên chúng ta không được vứt túi nilon và rác thải nhựa ra bờ biển hoặc trong rừng?",
            options: ["A. Vì túi nilon sẽ tan vào nước biển ngay lập tức làm mặn nước.", "B. Vì các loài động vật hoang dã (như rùa biển, chim) có thể nuốt phải và gặp nguy hiểm.", "C. Vì túi nilon làm cho nước biển đổi sang màu đen.", "D. Vì túi nilon sẽ biến thành những hòn đá cản lối đi."],
            answer: 1
        },
        {
            question: "Câu 5: Vì sao khi trời mưa giông, các em thường nhìn thấy ánh chớp sáng lóa trên bầu trời trước rồi một lúc sau mới nghe thấy tiếng sấm nổ đùng đoàng?",
            options: ["A. Vì thần sét thích tạo ánh sáng trước rồi mới đánh trống sau.", "B. Vì tai của chúng ta nghe chậm hơn mắt nhìn.", "C. Vì vận tốc của ánh sáng chạy nhanh hơn rất nhiều so với vận tốc của âm thanh.", "D. Vì tiếng sấm bị các đám mây giữ lại không cho đi nhanh."],
            answer: 2
        }
    ];

    let currentQuestionIndex = 0;
    let correctAnswersCount = 0;

    const AudioFeedback = {
        ctx: null,
        init() {
            if (!this.ctx) {
                this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            }
        },
        playClickSound() {
            this.init(); const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
            osc.type = 'sine'; osc.frequency.setValueAtTime(580, now); gain.gain.setValueAtTime(0.02, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
            osc.connect(gain); gain.connect(this.ctx.destination);
            osc.start(now); osc.stop(now + 0.05);
        },
        playCac() {
            this.init(); const now = this.ctx.currentTime;
            const bufferSize = this.ctx.sampleRate * 0.08; const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
            const data = buffer.getChannelData(0); for (let i = 0; i < bufferSize; i++) { data[i] = Math.random() * 2 - 1; }
            const noiseSource = this.ctx.createBufferSource(); noiseSource.buffer = buffer;
            const filter = this.ctx.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.setValueAtTime(1700, now); filter.Q.setValueAtTime(6.0, now);
            
            const gain = this.ctx.createGain(); gain.gain.setValueAtTime(4.5, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
            noiseSource.connect(filter); filter.connect(gain); gain.connect(this.ctx.destination);
            noiseSource.start(now); noiseSource.stop(now + 0.08);
        },
        playTung() {
            this.init(); const now = this.ctx.currentTime;
            const carrier = this.ctx.createOscillator(); carrier.type = 'sine'; carrier.frequency.setValueAtTime(100, now); carrier.frequency.exponentialRampToValueAtTime(50, now + 0.4);
            const subOsc = this.ctx.createOscillator(); subOsc.type = 'sine'; subOsc.frequency.setValueAtTime(45, now);
            const modulator = this.ctx.createOscillator(); modulator.type = 'triangle'; modulator.frequency.setValueAtTime(180, now);
            const modGain = this.ctx.createGain(); modGain.gain.setValueAtTime(65, now); modGain.gain.exponentialRampToValueAtTime(0.1, now + 0.12);
            const lpFilter = this.ctx.createBiquadFilter(); lpFilter.type = 'lowpass'; lpFilter.frequency.setValueAtTime(300, now); lpFilter.Q.setValueAtTime(2.0, now);
            const gain = this.ctx.createGain(); gain.gain.setValueAtTime(3.5, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
            modulator.connect(modGain); modGain.connect(carrier.frequency); carrier.connect(lpFilter); subOsc.connect(lpFilter); lpFilter.connect(gain); gain.connect(this.ctx.destination);
            modulator.start(now); carrier.start(now); subOsc.start(now); modulator.stop(now + 0.8); carrier.stop(now + 0.8); subOsc.stop(now + 0.8);
        },
        playPassSound() {
            this.init(); const b = this.ctx.currentTime;
            this.tone(261.63, 0.15, b); this.tone(329.63, 0.15, b + 0.15); this.tone(392.00, 0.15, b + 0.30); this.tone(523.25, 0.5, b + 0.45);  
        },
        playFailSound() {
            this.init(); const b = this.ctx.currentTime;
            this.tone(293.66, 0.2, b); this.tone(246.94, 0.2, b + 0.2); this.tone(220.00, 0.6, b + 0.4); 
        },
        tone(freq, dur, startTime) {
            const osc = this.ctx.createOscillator(); const gain = this.ctx.createGain();
            osc.type = 'triangle'; osc.frequency.setValueAtTime(freq, startTime); gain.gain.setValueAtTime(0.15, startTime);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + dur);
            osc.connect(gain); gain.connect(this.ctx.destination);
            osc.start(startTime); osc.stop(startTime + dur);
        }
    };

    document.addEventListener('click', () => {
        try { AudioFeedback.playClickSound(); } catch(e) {}
    });

    function updateNavigation(state) {
        currentState = state;
        btnSkip.style.display = 'none';
        btnBack.style.display = 'none';

        if (state === "VIDEO_1" || state === "VIDEO_2" || state === "VIDEO_3" || state === "VIDEO_GET_PROMPT" || state === "VIDEO_KING") {
            btnSkip.style.display = 'block';
        }
        if (state !== "START_SCREEN" && state !== "QUIZ_PLAYING" && state !== "VICTORY_COURT" && state !== "FINAL_STAGE" && state !== "SECRET_LOCK" && state !== "ENERGY_LOADING" && state !== "BADGE_POPUP") {
            btnBack.style.display = 'block';
        }
    }

    btnSkip.addEventListener('click', () => {
        stopAllSoundsAndMorse(); 
        if (currentState === "VIDEO_1") { stepAfterVideo1(); }
        else if (currentState === "VIDEO_2") { stepAfterVideo2(); }
        else if (currentState === "VIDEO_3") { stepAfterVideo3(); }
        else if (currentState === "VIDEO_GET_PROMPT") { stepAfterVideoGetPrompt(); } 
        else if (currentState === "VIDEO_KING") { stepAfterVideoKing(); }
    });

    btnBack.addEventListener('click', () => {
        stopAllSoundsAndMorse(); 
        videoWelcome.pause(); videoTravel.pause(); videoExam.pause(); videoGetPrompt.pause(); videoKing.pause();
        
        if (currentState === "VIDEO_1") {
            videoWelcome.style.display = 'none';
            document.getElementById('start-overlay').style.display = 'flex';
            updateNavigation("START_SCREEN");
        } 
        else if (currentState === "VIDEO_2") {
            videoTravel.style.display = 'none'; speechBubble.style.display = 'none';
            videoWelcome.style.display = 'block'; videoWelcome.play().catch(e=>{});
            updateNavigation("VIDEO_1");
        } 
        else if (currentState === "VIDEO_3") {
            videoExam.style.display = 'none';
            videoTravel.style.display = 'block'; videoTravel.play().catch(e=> {});
            speechBubble.style.display = 'block';
            updateNavigation("VIDEO_2");
        } 
        else if (currentState === "VIDEO_GET_PROMPT") { 
            videoGetPrompt.style.display = 'none';
            videoExam.style.display = 'block'; videoExam.play().catch(e=> {});
            updateNavigation("VIDEO_3");
        }
        else if (currentState === "INTRO_SCREEN") {
            introScreen.style.display = 'none';
            videoGetPrompt.style.display = 'block'; videoGetPrompt.play().catch(e=> {});
            updateNavigation("VIDEO_GET_PROMPT");
        }
        else if (currentState === "RESULT_SCREEN") {
            popupPass.style.display = 'none'; popupFail.style.display = 'none';
            introScreen.style.display = 'flex';
            updateNavigation("INTRO_SCREEN");
        }
        else if (currentState === "VIDEO_KING") {
            videoKing.style.display = 'none';
            popupPass.style.display = 'flex';
            updateNavigation("RESULT_SCREEN");
        }
        else if (currentState === "MORSE_STAGE") {
            morseScreen.style.display = 'none';
            videoKing.style.display = 'block'; videoKing.play().catch(e=> {});
            updateNavigation("VIDEO_KING");
        }
    });

    function stepAfterVideo1() {
        videoWelcome.pause();
        videoWelcome.style.display = 'none';
        videoTravel.style.display = 'block'; 
        videoTravel.play().catch(e => console.log(e));
        speechBubble.style.display = 'block';
        updateNavigation("VIDEO_2");
    }
    videoWelcome.onended = stepAfterVideo1;
    setupVideoFallback(videoWelcome, stepAfterVideo1);

    function stepAfterVideo2() {
        videoTravel.pause(); speechBubble.style.display = 'none'; videoTravel.style.display = 'none';
        videoExam.style.display = 'block';
        videoExam.play().catch(e => console.log("Lỗi tự động phát:", e));
        updateNavigation("VIDEO_3");
    }
    videoTravel.onended = stepAfterVideo2;
    setupVideoFallback(videoTravel, stepAfterVideo2);

    function stepAfterVideo3() {
        videoExam.pause(); videoExam.style.display = 'none';
        videoGetPrompt.style.display = 'block';
        videoGetPrompt.play().catch(e => console.log("Lỗi tự động phát:", e));
        updateNavigation("VIDEO_GET_PROMPT");
    }
    videoExam.onended = stepAfterVideo3;
    setupVideoFallback(videoExam, stepAfterVideo3);

    function stepAfterVideoGetPrompt() {
        videoGetPrompt.pause(); videoGetPrompt.style.display = 'none';
        introScreen.style.display = 'flex';
        updateNavigation("INTRO_SCREEN");
    }
    videoGetPrompt.onended = stepAfterVideoGetPrompt;
    setupVideoFallback(videoGetPrompt, stepAfterVideoGetPrompt);

    function stepAfterVideoKing() {
        videoKing.pause(); videoKing.style.display = 'none';
        btnSkip.style.display = 'none';
        morseScreen.style.display = 'block';
        updateNavigation("MORSE_STAGE");
    }
    videoKing.onended = stepAfterVideoKing;
    setupVideoFallback(videoKing, stepAfterVideoKing);

    document.getElementById('btn-start-game').addEventListener('click', () => {
        try { AudioFeedback.init(); } catch(e) {}
        document.getElementById('start-overlay').style.display = 'none';
        videoWelcome.style.display = 'block';
        
        videoWelcome.play().catch(e => {
            console.log("Hệ thống chuyển đổi trực tiếp luồng:", e);
            stepAfterVideo1(); 
        });
        updateNavigation("VIDEO_1");
    });

    document.getElementById('btn-start-quiz').addEventListener('click', () => {
        introScreen.style.display = 'none'; quizScreen.style.display = 'block';
        updateNavigation("QUIZ_PLAYING");
        currentQuestionIndex = 0; correctAnswersCount = 0;
        loadQuestion();
    });

    function loadQuestion() {
        const currentQuiz = quizData[currentQuestionIndex];
        quizProgress.innerText = `Khoa thi: Câu ${currentQuestionIndex + 1}/5`;
        questionBox.innerText = currentQuiz.question;
        optionsContainer.innerHTML = "";
        currentQuiz.options.forEach((optionText, index) => {
            const button = document.createElement('button');
            button.className = "option-btn";
            button.innerText = optionText;
            button.onclick = () => selectAnswer(index);
            optionsContainer.appendChild(button);
        });
    }

    function selectAnswer(selectedIndex) {
        if (selectedIndex === quizData[currentQuestionIndex].answer) correctAnswersCount++;
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) loadQuestion();
        else finishQuizResult();
    }

    function finishQuizResult() {
        quizScreen.style.display = 'none';
        document.getElementById('gold-board-name').innerText = "CAPY";
        if (correctAnswersCount >= 3) {
            AudioFeedback.playPassSound(); popupPass.style.display = 'flex';
        } else {
            AudioFeedback.playFailSound(); popupFail.style.display = 'flex';
        }
        updateNavigation("RESULT_SCREEN");
    }

    document.getElementById('btn-fail-restart').addEventListener('click', () => {
        popupFail.style.display = 'none'; introScreen.style.display = 'flex';
        updateNavigation("INTRO_SCREEN");
    });

    document.getElementById('btn-pass-continue').addEventListener('click', () => {
        popupPass.style.display = 'none';
        videoKing.style.display = 'block';
        videoKing.play().catch(e => console.log(e));
        updateNavigation("VIDEO_KING");
    });

    const morseBeats = [
        1,1,0,1,2,0,0,1,2,0,1,2,1,0,2,1,2,0,1,0,2,1,1,1,2,1,1,1,2,1,0,2,1,1,0,2,1,0,1,0,2,1,1,1,2,0,0,2,1,0,0,2,1,0,0,2,1,0,0,2,1,0,0,2,0,2,0,2,1,0,0,2,1,0,0,2,0,0,2,0,2,0,2,0,0,1,2,0,0,1,0,2,0,1,0,0,2,0,1,2,0,0,1,0
    ];

    document.getElementById('btn-play-morse').addEventListener('click', () => {
        if (isPlayingMorse) return;
        isPlayingMorse = true;
        try { AudioFeedback.init(); } catch(e) {}

        let idx = 0;
        function playNextBeat() {
            if (!isPlayingMorse || idx >= morseBeats.length) {
                isPlayingMorse = false;
                return;
            }
            let type = morseBeats[idx];
            let delay = 480; 

            if (type === 0) { AudioFeedback.playCac(); delay = 220; } 
            else if (type === 1) { AudioFeedback.playTung(); delay = 350; } 
            else if (type === 2) { delay = 1900; } 

            idx++;
            morseTimeoutId = setTimeout(playNextBeat, delay);
        }
        playNextBeat();
    });

    document.getElementById('btn-submit-morse').addEventListener('click', () => {
        const rawInput = morseUserInput.value.trim().toUpperCase();
        
        if (rawInput === "QUAN TRÔNG COI ĐÊ ĐIỀU LÀ?" || rawInput === "QUAN TRÔNG COI ĐÊ ĐIỀU LÀ") {
            stopAllSoundsAndMorse(); 
            AudioFeedback.playPassSound();
            morseDialogueText.innerHTML = `<strong style="color:#5e1100;">Nhà vua gật đầu mỉm cười tán thưởng:</strong> "Rất tốt, khanh có đôi tai rất tinh tường và am hiểu mật mã trống trận. Bây giờ hãy chọn đối sách chuẩn xác để dâng lên trẫm!"`;
            morseDecoderZone.style.display = 'none'; 
            policyContainer.style.display = 'flex';  
        } else {
            AudioFeedback.playFailSound();
            morseDialogueText.innerHTML = `<strong style="color:#210d00;">Nhà vua lắc đầu nhẹ, từ tốn phán bảo:</strong> "Lời giải chưa chính xác rồi."<br><span style="color:#5e1100; font-weight:bold;">Capy nhắc nhở:</span> "Hãy nghe lại điệu trống và suy nghĩ thật kỹ nhé"`;
        }
    });

    window.checkPolicyAnswer = function(ans) {
        if (ans === 'B') {
            stopAllSoundsAndMorse();
            morseScreen.style.display = 'none';
            btnBack.style.display = 'none';
            videoWelcome.style.display = 'none';
            videoKing.style.display = 'none';
            
            document.getElementById('victory-banner-text').innerText = "SẮC PHONG TRẠNG NGUYÊN: CAPY";
            
            victoryCourtScreen.style.opacity = '1';
            victoryCourtScreen.style.pointerEvents = 'auto';
            updateNavigation("VICTORY_COURT");
            
            audioEdictDecree.play().catch(e => {
                console.log("Trình duyệt chặn phát âm thanh tự động:", e);
            });

            victoryCourtScreen.onclick = function() { goToFinalStage(); };
            audioEdictDecree.onended = function() { goToFinalStage(); };
        } else {
            AudioFeedback.playFailSound();
            morseDialogueText.innerHTML = `<strong style="color:#210d00;">Triều đình im phăng phắc, Nhà vua trầm tư phán bảo:</strong><br>"Chức quan này chưa lo đúng trọng trách quản lý đê điều trị thủy. Khanh hãy nghiên cứu lại kiến thức!"`;
        }
    };

    function goToFinalStage() {
        stopAllSoundsAndMorse(); 
        audioEdictDecree.pause();
        victoryCourtScreen.style.opacity = '0';
        victoryCourtScreen.style.pointerEvents = 'none';
        finalStageScreen.style.display = 'block';
        updateNavigation("FINAL_STAGE");
    }

    btnGoToLockPage.addEventListener('click', () => {
        finalStageScreen.style.display = 'none';
        secretLockScreen.style.display = 'flex';
        updateNavigation("SECRET_LOCK");
    });

    btnSubmitFinalCode.addEventListener('click', () => {
        const inputCode = finalSecretCode.value.trim().toUpperCase();
        if (inputCode === "HANOI1010") {
            AudioFeedback.playPassSound();
            secretLockScreen.style.display = 'none';
            startEnergyLoading();
        } else {
            AudioFeedback.playFailSound();
            alert("Mật mã chưa chuẩn xác rồi nhà thám hiểm ơi! Hãy nhìn kỹ lại chuỗi mã khóa HANOI1010 vừa rồi nha.");
        }
    });

    function startEnergyLoading() {
        energyLoadingScreen.style.display = 'flex';
        updateNavigation("ENERGY_LOADING");
        
        let percent = 0;
        const statuses = [
            "Đang kết nối lò phản ứng lúa nước...",
            "Đang kích hoạt Phi thuyền Thốt nốt...",
            "Đang đồng bộ dòng thời gian lịch sử...",
            "Đang nạp năng lượng...",
            "Chuẩn bị mở cổng dịch chuyển thời không...",
            "ĐÃ NẠP ĐẦY NĂNG LƯỢNG! KHỞI HÀNH PHIÊU LƯU!"
        ];

        const interval = setInterval(() => {
            percent += 2;
            energyBarFill.style.width = percent + '%';
            let statusIdx = Math.floor(percent / 20);
            if (statusIdx >= statuses.length) statusIdx = statuses.length - 1;
            energyStatus.innerText = `${statuses[statusIdx]} ${percent}%`;

            if (percent >= 100) {
                clearInterval(interval);
                energyRouteBox.classList.add('show');
                btnEnergyContinue.style.display = 'inline-block';
            }
        }, 60);
    }

    btnEnergyContinue.addEventListener('click', () => {
        energyLoadingScreen.style.display = 'none';
        badgePopupOverlay.style.display = 'flex'; 
        updateNavigation("BADGE_POPUP");
    });

    btnBadgeDownload.addEventListener('click', () => {
        const link = document.createElement('a');
        link.href = 'HÀ NỘI_2.jpg'; 
        link.download = 'HuyHieu_Capy_ThuDo_HaNoi.jpg'; 
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    btnBadgeClose.addEventListener('click', () => {
        badgePopupOverlay.style.display = 'none';
        alert("Chúc mừng bạn đã hoàn thành xuất sắc chặng thám hiểm Thủ đô Hà Nội cùng Capy! Chuẩn bị tinh thần cho vùng đất Quảng Trị tiếp theo nhé!");
        location.reload(); 
    });

});