// --- State ---
let selectedMode = 'words'; // 'words' or 'phrases'
let selectedLang = null;
let selectedCategory = null;
let selectedSound = 'rain';
let selectedTimer = 30;
let isPlaying = false;
let isPaused = false;
let currentWordIndex = 0;
let words = [];
let timerRemaining = 0;
let timerInterval = null;
let wordCycleTimeout = null;
let voiceVolume = 0.8;

// --- Stars Background ---
function initStars() {
    const canvas = document.getElementById('stars-canvas');
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 120 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.3,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
    }));

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const t = Date.now() / 1000;
        stars.forEach(s => {
            const alpha = 0.3 + 0.7 * ((Math.sin(t * s.twinkleSpeed * 10 + s.twinkleOffset) + 1) / 2);
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(200, 210, 255, ${alpha})`;
            ctx.fill();
        });
        requestAnimationFrame(draw);
    }
    draw();
}

// --- Screen Navigation ---
function showScreen(name) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(`screen-${name}`).classList.add('active');
}

// --- Setup Screen ---
function selectMode(mode) {
    selectedMode = mode;
    selectedCategory = null; // reset category when mode changes
    document.getElementById('mode-words').classList.toggle('selected', mode === 'words');
    document.getElementById('mode-phrases').classList.toggle('selected', mode === 'phrases');
    renderSetup();
}

function renderSetup() {
    // Languages
    const langGrid = document.getElementById('language-grid');
    langGrid.innerHTML = LANGUAGES.map(l =>
        `<button class="pill ${selectedLang === l.id ? 'selected' : ''}" onclick="selectLang('${l.id}')">${l.emoji} ${l.name}</button>`
    ).join('');

    // Categories — switch based on mode
    const categories = selectedMode === 'phrases' ? PHRASE_CATEGORIES : WORD_CATEGORIES;
    const catGrid = document.getElementById('category-grid');
    catGrid.innerHTML = categories.map(c =>
        `<button class="pill ${selectedCategory === c.id ? 'selected' : ''}" onclick="selectCat('${c.id}')">${c.emoji} ${c.name}</button>`
    ).join('');

    // Sounds
    const soundGrid = document.getElementById('sound-grid');
    soundGrid.innerHTML = AMBIENT_SOUNDS.map(s =>
        `<button class="pill ${selectedSound === s.id ? 'selected' : ''}" onclick="selectSound('${s.id}')">${s.emoji} ${s.name}</button>`
    ).join('');

    // Timer
    const timerGrid = document.getElementById('timer-grid');
    timerGrid.innerHTML = TIMER_OPTIONS.map(t =>
        `<button class="pill ${selectedTimer === t.id ? 'selected' : ''}" onclick="selectTimer(${t.id})">${t.name}</button>`
    ).join('');
}

function selectLang(id) {
    selectedLang = id;
    renderSetup();
}

function selectCat(id) {
    selectedCategory = id;
    renderSetup();
}

function selectSound(id) {
    selectedSound = id;
    renderSetup();
}

function selectTimer(id) {
    selectedTimer = id;
    renderSetup();
}

// --- Research Screen ---
function renderResearch() {
    const container = document.getElementById('research-content');
    container.innerHTML = `
        <p class="research-intro">
            DreamLingo is built on real science. Here's why gentle language exposure
            at bedtime is one of the most effective ways for young minds to learn.
        </p>
        ${RESEARCH.map(r => `
            <div class="research-card">
                <span class="card-icon">${r.icon}</span>
                <h3>${r.title}</h3>
                <div class="study-ref">${r.ref}</div>
                <p>${r.text}</p>
            </div>
        `).join('')}
    `;
}

// --- Speech ---
// English: soft, gentle whisper — like a parent at bedside
function speakEnglish(text) {
    return new Promise(resolve => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.55;   // Very slow, sleepy pace
        utterance.pitch = 0.75;  // Lower pitch = warmer, sleepier
        utterance.volume = voiceVolume * 0.65;
        utterance.onend = resolve;
        utterance.onerror = resolve;
        window.speechSynthesis.speak(utterance);
    });
}

// Foreign language: still clear but gentle — sleepy teacher voice
function speakForeign(text, langCode) {
    return new Promise(resolve => {
        window.speechSynthesis.cancel();

        // Dip ambient volume so the word cuts through
        ambientEngine.duckVolume(0.2);

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = langCode;
        utterance.rate = 0.5;    // Very slow and deliberate
        utterance.pitch = 0.8;   // Lower, warmer tone
        utterance.volume = Math.min(voiceVolume * 1.1, 1.0); // Clear but not jarring
        utterance.onend = () => {
            ambientEngine.restoreVolume();
            resolve();
        };
        utterance.onerror = () => {
            ambientEngine.restoreVolume();
            resolve();
        };
        window.speechSynthesis.speak(utterance);
    });
}

function updateVoiceVolume(val) {
    voiceVolume = val / 100;
}

function updateAmbientVolume(val) {
    ambientEngine.setVolume(val / 100);
}

// --- Session / Player ---
function startSession() {
    if (!selectedLang || !selectedCategory) {
        return;
    }

    // Pull from the right data source based on mode
    const dataSource = selectedMode === 'phrases' ? PHRASES : WORDS;
    words = [...dataSource[selectedCategory]];
    currentWordIndex = 0;
    isPlaying = true;
    isPaused = false;
    timerRemaining = selectedTimer * 60;

    const lang = LANGUAGES.find(l => l.id === selectedLang);
    const categories = selectedMode === 'phrases' ? PHRASE_CATEGORIES : WORD_CATEGORIES;
    const cat = categories.find(c => c.id === selectedCategory);

    document.getElementById('lang-badge').textContent = `${lang.emoji} ${lang.name}`;
    document.getElementById('cat-badge').textContent = `${cat.emoji} ${cat.name}`;
    document.getElementById('play-icon').textContent = '⏸';

    // Toggle phrase mode class on word display
    const display = document.querySelector('.word-display');
    display.classList.toggle('phrase-mode', selectedMode === 'phrases');

    // Start ambient sound
    ambientEngine.play(selectedSound);

    // Start timer
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        if (!isPaused) {
            timerRemaining--;
            updateTimerDisplay();
            if (timerRemaining <= 0) {
                endSession();
            }
            if (timerRemaining === 120) {
                ambientEngine.fadeOut(120);
            }
        }
    }, 1000);

    showScreen('player');
    showWord();
}

function stopSession() {
    isPlaying = false;
    isPaused = false;
    clearInterval(timerInterval);
    clearTimeout(wordCycleTimeout);
    window.speechSynthesis.cancel();
    ambientEngine.stop();
}

function endSession() {
    stopSession();
    showScreen('setup');
}

function togglePlayPause() {
    if (isPaused) {
        isPaused = false;
        document.getElementById('play-icon').textContent = '⏸';
        ambientEngine.play(selectedSound);
        showWord();
    } else {
        isPaused = true;
        document.getElementById('play-icon').textContent = '▶';
        window.speechSynthesis.cancel();
        clearTimeout(wordCycleTimeout);
        ambientEngine.stop();
    }
}

function updateTimerDisplay() {
    const m = Math.floor(timerRemaining / 60);
    const s = timerRemaining % 60;
    document.getElementById('timer-display').textContent =
        `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

async function showWord() {
    if (!isPlaying || isPaused) return;

    const word = words[currentWordIndex];
    const lang = LANGUAGES.find(l => l.id === selectedLang);

    // Update progress badge
    document.getElementById('progress-badge').textContent =
        `${currentWordIndex + 1} / ${words.length}`;

    // Transition animation
    const display = document.querySelector('.word-display');
    display.classList.add('transitioning');

    await sleep(500);

    // Update word display
    document.getElementById('word-emoji').textContent = word.emoji;
    document.getElementById('word-foreign').textContent = word[selectedLang];
    document.getElementById('word-english').textContent = word.en;
    document.getElementById('word-pronunciation').textContent = `"${word[selectedLang]}"`;

    display.classList.remove('transitioning');

    await sleep(1000);

    if (!isPlaying || isPaused) return;

    // Repeat the pair 3 times for reinforcement
    // For phrases, use slightly longer pauses to let them sink in
    const isPhraseMode = selectedMode === 'phrases';
    const midPause = isPhraseMode ? 2200 : 1800;
    const endPause = isPhraseMode ? 3500 : 2500;

    for (let rep = 0; rep < 3; rep++) {
        if (!isPlaying || isPaused) return;

        // English — soft and sleepy
        await speakEnglish(word.en);
        await sleep(isPhraseMode ? 1500 : 1000);

        if (!isPlaying || isPaused) return;

        // Foreign — clear but gentle
        await speakForeign(word[selectedLang], lang.voice);
        await sleep(rep < 2 ? midPause : endPause);
    }

    if (!isPlaying || isPaused) return;

    // Move to next word
    currentWordIndex = (currentWordIndex + 1) % words.length;
    wordCycleTimeout = setTimeout(() => showWord(), 800);
}

function nextWord() {
    clearTimeout(wordCycleTimeout);
    window.speechSynthesis.cancel();
    currentWordIndex = (currentWordIndex + 1) % words.length;
    showWord();
}

function prevWord() {
    clearTimeout(wordCycleTimeout);
    window.speechSynthesis.cancel();
    currentWordIndex = (currentWordIndex - 1 + words.length) % words.length;
    showWord();
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// --- Init ---
initStars();
renderSetup();
renderResearch();
