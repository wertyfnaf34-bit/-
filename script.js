document.addEventListener('DOMContentLoaded', () => {

    const TIME_PER_QUESTION = 30;   // секунд на питання
    const QUESTIONS_PER_GAME = 12;  // скільки питань у одній грі

    // Адреса Firebase Realtime Database для СПІЛЬНОЇ таблиці між усіма пристроями.
    // Приклад: 'https://my-quiz-default-rtdb.europe-west1.firebasedatabase.app'
    // Якщо порожньо — результати зберігаються лише в цьому браузері.
    const FIREBASE_URL = '';

    // ---------- Банк питань ----------
    // correct — індекс правильної відповіді (з 0). Щоразу береться 12 випадкових.
    const CATEGORIES = {
        geo: {
            name: 'Географія',
            questions: [
                { question: "Яка річка найдовша в Україні (за довжиною всього русла)?", answers: ["Дніпро", "Дністер", "Південний Буг", "Сіверський Донець"], correct: 0 },
                { question: "Яке місто є столицею Австралії?", answers: ["Сідней", "Мельбурн", "Канберра", "Перт"], correct: 2 },
                { question: "Який океан найбільший на Землі?", answers: ["Атлантичний", "Індійський", "Північний Льодовитий", "Тихий"], correct: 3 },
                { question: "Яка країна Африки найбільша за площею?", answers: ["Судан", "Алжир", "ДР Конго", "Лівія"], correct: 1 },
                { question: "Яка гора є найвищою над рівнем моря у світі?", answers: ["Еверест", "К2", "Монблан", "Кіліманджаро"], correct: 0 },
                { question: "Яке море на Землі не має жодних берегів (суші), а обмежене виключно океанічними течіями?", answers: ["Червоне море", "Саргасове море", "Каспійське море", "Мертве море"], correct: 1 },
                { question: "Скільки континентів прийнято виділяти на Землі за найпоширенішою моделлю?", answers: ["5", "6", "7", "8"], correct: 2 },
                { question: "Через яке місто протікає річка Сена?", answers: ["Лондон", "Париж", "Рим", "Мадрид"], correct: 1 },
                { question: "Яке озеро є найглибшим у світі?", answers: ["Вікторія", "Верхнє", "Танганьїка", "Байкал"], correct: 3 },
                { question: "Яка пустеля є найбільшою жаркою пустелею світу?", answers: ["Гобі", "Сахара", "Калахарі", "Атакама"], correct: 1 },
                { question: "Яка європейська країна за формою нагадує чобіт?", answers: ["Греція", "Португалія", "Італія", "Іспанія"], correct: 2 },
                { question: "Яка столиця Японії?", answers: ["Кіото", "Осака", "Токіо", "Нагоя"], correct: 2 },
                { question: "Яке місто розташоване одразу на двох континентах — у Європі та Азії?", answers: ["Стамбул", "Афіни", "Каїр", "Відень"], correct: 0 },
                { question: "Який водоспад є найвищим у світі?", answers: ["Ніагарський", "Вікторія", "Ангел", "Ігуасу"], correct: 2 },
                { question: "Яка країна є найменшою у світі за площею?", answers: ["Монако", "Ватикан", "Сан-Марино", "Ліхтенштейн"], correct: 1 },
                { question: "Яка гірська система традиційно розділяє Європу й Азію?", answers: ["Альпи", "Карпати", "Уральські гори", "Піренеї"], correct: 2 },
                { question: "Яка гора є найвищою в Україні?", answers: ["Піп Іван", "Говерла", "Бребенескул", "Петрос"], correct: 1 }
            ]
        },
        science: {
            name: 'Наука',
            questions: [
                { question: "У якому середовищі звук поширюється найшвидше?", answers: ["У повітрі за кімнатної температури", "У вакуумі (космічному просторі)", "У воді", "У сталі (твердому металі)"], correct: 3 },
                { question: "Яка планета Сонячної системи є найбільшою за розміром?", answers: ["Марс", "Юпітер", "Сатурн", "Земля"], correct: 1 },
                { question: "Скільки приблизно земних днів триває один рік на Марсі?", answers: ["365 днів", "687 днів", "225 днів", "400 днів"], correct: 1 },
                { question: "Який хімічний елемент позначається символом «Au»?", answers: ["Срібло", "Золото", "Мідь", "Алюміній"], correct: 1 },
                { question: "Яка хімічна формула води?", answers: ["CO₂", "H₂O", "O₂", "NaCl"], correct: 1 },
                { question: "Скільки кісток у тілі дорослої людини?", answers: ["106", "206", "306", "412"], correct: 1 },
                { question: "Який хімічний елемент є найлегшим?", answers: ["Гелій", "Кисень", "Водень", "Літій"], correct: 2 },
                { question: "Яка приблизна швидкість світла у вакуумі?", answers: ["30 000 км/с", "150 000 км/с", "300 000 км/с", "3 000 000 км/с"], correct: 2 },
                { question: "Який газ рослини поглинають під час фотосинтезу?", answers: ["Кисень", "Азот", "Вуглекислий газ", "Водень"], correct: 2 },
                { question: "Яка планета розташована найближче до Сонця?", answers: ["Венера", "Меркурій", "Марс", "Земля"], correct: 1 },
                { question: "Хто сформулював закон всесвітнього тяжіння?", answers: ["Альберт Ейнштейн", "Галілео Галілей", "Ісаак Ньютон", "Нікола Тесла"], correct: 2 },
                { question: "Який природний мінерал вважається найтвердішим?", answers: ["Кварц", "Алмаз", "Сталь", "Топаз"], correct: 1 },
                { question: "За якої температури кипить вода на рівні моря (за Цельсієм)?", answers: ["90 °C", "100 °C", "110 °C", "120 °C"], correct: 1 },
                { question: "Скільки хромосом у клітинах здорової людини?", answers: ["23", "46", "48", "64"], correct: 1 },
                { question: "Який метал за кімнатної температури є рідким?", answers: ["Свинець", "Олово", "Ртуть", "Цинк"], correct: 2 },
                { question: "Яка тварина є найбільшою на Землі?", answers: ["Африканський слон", "Синій кит", "Білий ведмідь", "Китова акула"], correct: 1 }
            ]
        },
        logic: {
            name: 'Логіка',
            questions: [
                { question: "Літак летить із Парижа до Нью-Йорка 8 годин. Різниця в часі — 6 годин (у Нью-Йорку раніше). Виліт о 12:00 за Парижем. О котрій за місцевим часом Нью-Йорка літак прилетить?", answers: ["14:00", "20:00", "18:00", "02:00"], correct: 0 },
                { question: "Чотири брати мають різний зріст. Андрій вищий за Бориса, але нижчий за Віктора. Григорій нижчий за Бориса. Хто з братів найнижчий?", answers: ["Андрій", "Борис", "Віктор", "Григорій"], correct: 3 },
                { question: "У кімнаті горіло 4 свічки. Дві з них загасили протягом. Скільки свічок залишилося в кімнаті?", answers: ["2 свічки", "Жодної", "4 свічки", "6 свічок"], correct: 2 },
                { question: "Усі троє дітей у родині Іваненків — хлопці. У кожного з них є рідна сестра. Скільки всього дітей у цій родині?", answers: ["4 дитини", "3 дитини", "6 дітей", "7 дітей"], correct: 0 },
                { question: "Що важче: кілограм вати чи кілограм заліза?", answers: ["Кілограм заліза", "Кілограм вати", "Однаково", "Залежить від температури"], correct: 2 },
                { question: "Продовж послідовність: 2, 4, 8, 16, …", answers: ["24", "30", "32", "64"], correct: 2 },
                { question: "У скількох місяцях року є 28 днів?", answers: ["В одному", "У двох", "У шести", "В усіх дванадцяти"], correct: 3 },
                { question: "Яке число наступне: 1, 1, 2, 3, 5, 8, …?", answers: ["11", "12", "13", "14"], correct: 2 },
                { question: "5 верстатів за 5 хвилин роблять 5 деталей. Скільки хвилин потрібно 100 верстатам, щоб зробити 100 деталей?", answers: ["5 хвилин", "20 хвилин", "100 хвилин", "1 хвилину"], correct: 0 },
                { question: "Лікар дав три таблетки й сказав пити по одній кожні півгодини. На скільки часу вистачить таблеток?", answers: ["На 30 хвилин", "На 1 годину", "На 1,5 години", "На 2 години"], correct: 1 },
                { question: "Продовж послідовність: 3, 6, 12, 24, …", answers: ["36", "42", "48", "30"], correct: 2 },
                { question: "У темній кімнаті в шухляді лежать 10 червоних і 10 синіх шкарпеток. Скільки мінімум треба дістати, щоб гарантовано мати пару одного кольору?", answers: ["2", "3", "11", "10"], correct: 1 },
                { question: "Скільки разів можна відняти число 5 від 25?", answers: ["Один раз", "П'ять разів", "Двадцять п'ять разів", "Жодного разу"], correct: 0 },
                { question: "Батько старший за сина на 30 років. Яка буде різниця у віці між ними через 10 років?", answers: ["20 років", "30 років", "40 років", "10 років"], correct: 1 },
                { question: "Скільки нулів у числі «один мільйон»?", answers: ["5", "6", "7", "9"], correct: 1 },
                { question: "Скільки сторін мають два трикутники разом?", answers: ["5", "6", "8", "9"], correct: 1 }
            ]
        },
        history: {
            name: 'Історія',
            questions: [
                { question: "У якому році відбулося хрещення Київської Русі?", answers: ["882", "945", "988", "1054"], correct: 2 },
                { question: "Хто був першим президентом незалежної України?", answers: ["Леонід Кучма", "Леонід Кравчук", "Віктор Ющенко", "В'ячеслав Чорновіл"], correct: 1 },
                { question: "У якому році було проголошено незалежність України (Акт 24 серпня)?", answers: ["1989", "1990", "1991", "1992"], correct: 2 },
                { question: "Хто за літописним переказом заснував Київ разом із братами Щеком і Хоривом та сестрою Либіддю?", answers: ["Кий", "Олег", "Ігор", "Святослав"], correct: 0 },
                { question: "У якому році почалася Друга світова війна?", answers: ["1936", "1939", "1941", "1945"], correct: 1 },
                { question: "Хто здійснив експедицію, що привела до відкриття Америки європейцями у 1492 році?", answers: ["Васко да Гама", "Фернан Магеллан", "Христофор Колумб", "Марко Поло"], correct: 2 },
                { question: "Який київський князь уклав збірник законів «Руська Правда»?", answers: ["Володимир Великий", "Ярослав Мудрий", "Святослав Хоробрий", "Данило Галицький"], correct: 1 },
                { question: "У якому році впав Берлінський мур?", answers: ["1985", "1987", "1989", "1991"], correct: 2 },
                { question: "Ким був Богдан Хмельницький?", answers: ["Гетьман Війська Запорозького", "Київський митрополит", "Король Польщі", "Литовський князь"], correct: 0 },
                { question: "Яка стародавня цивілізація збудувала піраміди в Гізі?", answers: ["Давня Греція", "Давній Рим", "Давній Єгипет", "Вавилон"], correct: 2 },
                { question: "У якому році сталася аварія на Чорнобильській АЕС?", answers: ["1979", "1984", "1986", "1991"], correct: 2 },
                { question: "Яка битва 1410 року розгромила військо Тевтонського ордену?", answers: ["Грюнвальдська битва", "Битва під Берестечком", "Куликовська битва", "Битва на Калці"], correct: 0 },
                { question: "У якому році людина вперше полетіла в космос (Юрій Гагарін)?", answers: ["1957", "1961", "1965", "1969"], correct: 1 },
                { question: "У якому році почалася Перша світова війна?", answers: ["1905", "1912", "1914", "1918"], correct: 2 },
                { question: "Хто з гетьманів склав відому Конституцію 1710 року?", answers: ["Іван Мазепа", "Пилип Орлик", "Петро Дорошенко", "Іван Сірко"], correct: 1 },
                { question: "Скільки років тривала Столітня війна між Англією та Францією?", answers: ["100", "116", "99", "120"], correct: 1 },
                { question: "Яка країна подарувала США статую Свободи?", answers: ["Велика Британія", "Іспанія", "Франція", "Італія"], correct: 2 }
            ]
        }
    };

    // ---------- Досягнення ----------
    // ctx: { score, total, elapsed, maxStreak, cat, stats }
    const BADGES = [
        { id: 'first',     icon: '🎮', name: 'Перша гра',      desc: 'Заверши свою першу гру',            check: () => true },
        { id: 'perfect',   icon: '💯', name: 'Без помилок',    desc: 'Відповідай правильно на всі питання', check: c => c.score === c.total },
        { id: 'lightning', icon: '⚡', name: 'Блискавка',      desc: 'Пройди квіз швидше ніж за 90 с і мінімум на 8 балів', check: c => c.elapsed <= 90 && c.score >= 8 },
        { id: 'streak8',   icon: '🔥', name: 'Серія 8',        desc: '8 правильних відповідей підряд',     check: c => c.maxStreak >= 8 },
        { id: 'games10',   icon: '🏃', name: 'Марафонець',     desc: 'Зіграй 10 ігор',                     check: c => c.stats.games >= 10 },
        { id: 'explorer',  icon: '🧭', name: 'Мандрівник',     desc: 'Зіграй у всіх 4 темах',              check: c => Object.keys(CATEGORIES).every(k => c.stats.cats[k]) },
        { id: 'geo10',     icon: '🌍', name: 'Географ',        desc: '10+ балів у темі «Географія»',       check: c => c.cat === 'geo' && c.score >= 10 },
        { id: 'science10', icon: '🔬', name: 'Науковець',      desc: '10+ балів у темі «Наука»',           check: c => c.cat === 'science' && c.score >= 10 },
        { id: 'logic10',   icon: '🧩', name: 'Логік',          desc: '10+ балів у темі «Логіка»',          check: c => c.cat === 'logic' && c.score >= 10 },
        { id: 'history10', icon: '🏛', name: 'Історик',        desc: '10+ балів у темі «Історія»',         check: c => c.cat === 'history' && c.score >= 10 }
    ];

    // ---------- Стан ----------
    let currentCat = null;
    let gameQuestions = [];
    let questionIndex = 0;
    let score = 0;
    let streak = 0;
    let maxStreak = 0;
    let interval = null;
    let timeLeft = TIME_PER_QUESTION;
    let locked = false;
    let playerName = '';
    let currentOrder = [];
    let gameStart = 0;
    let pendingSave = Promise.resolve();
    let backTo = null;
    let lbGames = [];
    const lbState = { cat: 'all', period: 'all', failed: false };

    // ---------- Елементи ----------
    const $ = (id) => document.getElementById(id);
    const screens = {
        start: $('start-screen'), category: $('category-screen'), quiz: $('quiz-screen'),
        result: $('result-screen'), leaderboard: $('leaderboard-screen'), badges: $('badges-screen')
    };
    const nameForm = $('name-form');
    const nameInput = $('name-input');
    const playerNameEl = $('player-name');
    const timerDisplay = $('timer');
    const timerBar = $('timer-bar');
    const progressBar = $('progress-bar');
    const scoreDisplay = $('score-display');
    const qa = $('qa');
    const counter = $('question-counter');
    const questionTitle = $('question-text');
    const answersContainer = $('answers-container');

    // ---------- localStorage (безпечно) ----------
    const store = {
        get(key) { try { return localStorage.getItem(key); } catch { return null; } },
        set(key, val) { try { localStorage.setItem(key, val); } catch { /* ігноруємо */ } }
    };
    function readJSON(key, fallback) {
        try {
            const v = JSON.parse(store.get(key));
            return v === null || v === undefined ? fallback : v;
        } catch { return fallback; }
    }

    // ---------- Звуки (генеруються кодом, файли не потрібні) ----------
    let audioCtx = null;
    let muted = store.get('quizMuted') === '1';

    function getAudio() {
        if (!audioCtx) {
            try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();
        return audioCtx;
    }

    function tone(freq, start, dur, type = 'sine', vol = 0.12) {
        if (muted) return;
        const ctx = getAudio();
        if (!ctx) return;
        const t = ctx.currentTime + start;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(vol, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + dur + 0.05);
    }

    const sfx = {
        click()   { tone(520, 0, 0.08, 'triangle', 0.08); },
        correct() { tone(523, 0, 0.12); tone(659, 0.1, 0.12); tone(784, 0.2, 0.22); },
        wrong()   { tone(200, 0, 0.25, 'sawtooth', 0.07); tone(150, 0.15, 0.3, 'sawtooth', 0.07); },
        tick()    { tone(880, 0, 0.05, 'square', 0.03); },
        win()     { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.28)); },
        lose()    { tone(330, 0, 0.2, 'triangle'); tone(262, 0.2, 0.35, 'triangle'); },
        badge()   { tone(784, 0, 0.12); tone(988, 0.12, 0.12); tone(1319, 0.24, 0.3); }
    };

    const muteBtn = $('mute-btn');
    function updateMuteBtn() {
        muteBtn.textContent = muted ? '🔇' : '🔊';
        muteBtn.setAttribute('aria-pressed', String(muted));
    }
    muteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        muted = !muted;
        store.set('quizMuted', muted ? '1' : '0');
        updateMuteBtn();
        if (!muted) sfx.click();
    });
    updateMuteBtn();

    // Звук кліку для всіх кнопок, крім відповідей (вони мають свої звуки)
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (btn && btn !== muteBtn && !btn.classList.contains('answer-btn')) sfx.click();
    });

    // ---------- Конфеті ----------
    const confettiCanvas = $('confetti');
    const confettiCtx = confettiCanvas.getContext('2d');

    function launchConfetti() {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
        const colors = ['#6366f1', '#ec4899', '#f59e0b', '#22c55e', '#06b6d4', '#a855f7'];
        const parts = Array.from({ length: 170 }, () => ({
            x: Math.random() * confettiCanvas.width,
            y: -20 - Math.random() * confettiCanvas.height * 0.6,
            w: 6 + Math.random() * 6,
            h: 10 + Math.random() * 8,
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: (Math.random() - 0.5) * 4,
            vy: 2 + Math.random() * 4,
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 0.3
        }));
        const end = performance.now() + 4500;

        function frame(now) {
            confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            parts.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.03;
                p.rot += p.vr;
                confettiCtx.save();
                confettiCtx.translate(p.x, p.y);
                confettiCtx.rotate(p.rot);
                confettiCtx.fillStyle = p.color;
                confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                confettiCtx.restore();
            });
            if (now < end && parts.some(p => p.y < confettiCanvas.height + 30)) {
                requestAnimationFrame(frame);
            } else {
                confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            }
        }
        requestAnimationFrame(frame);
    }

    // ---------- Допоміжне ----------
    function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function showScreen(screen) {
        Object.values(screens).forEach(s => s.classList.add('hide'));
        screen.classList.remove('hide');
    }

    function formatTime(sec) {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return m > 0 ? `${m} хв ${String(s).padStart(2, '0')} с` : `${s} с`;
    }

    // ---------- Результати ігор (локально + хмара) ----------
    const useCloud = () => FIREBASE_URL.trim() !== '';
    const dbBase = () => FIREBASE_URL.trim().replace(/\/+$/, '');

    function getLocalGames() {
        const data = readJSON('quizGames', []);
        return Array.isArray(data) ? data : [];
    }

    // Кращий результат: більше балів, а при рівних — менше часу
    function isBetter(points, time, old) {
        if (!old) return true;
        if (points !== old.score) return points > old.score;
        return time < (typeof old.time === 'number' ? old.time : Infinity);
    }

    async function saveGame(game) {
        const games = getLocalGames();
        games.push(game);
        store.set('quizGames', JSON.stringify(games.slice(-500)));
        if (!useCloud()) return;
        try {
            await fetch(`${dbBase()}/games.json`, { method: 'POST', body: JSON.stringify(game) });
        } catch (e) {
            console.warn('Не вдалося зберегти результат у хмару:', e);
        }
    }

    async function fetchGames() {
        if (!useCloud()) return getLocalGames();
        const res = await fetch(`${dbBase()}/games.json`);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        return data ? Object.values(data) : [];
    }

    // ---------- Статистика та досягнення ----------
    const getStats = () => {
        const s = readJSON('quizStats', null);
        return s && typeof s === 'object' ? { games: s.games || 0, cats: s.cats || {} } : { games: 0, cats: {} };
    };
    const getEarned = () => {
        const e = readJSON('quizBadges', {});
        return e && typeof e === 'object' ? e : {};
    };

    function renderBadges() {
        const earned = getEarned();
        const grid = $('badges-grid');
        grid.innerHTML = '';
        let count = 0;
        BADGES.forEach((b, i) => {
            const got = Boolean(earned[b.id]);
            if (got) count++;
            const card = document.createElement('div');
            card.className = 'badge-card' + (got ? '' : ' locked');
            card.style.animationDelay = `${i * 0.05}s`;

            const icon = document.createElement('span');
            icon.className = 'badge-icon';
            icon.textContent = got ? b.icon : '🔒';

            const info = document.createElement('div');
            const title = document.createElement('strong');
            title.textContent = b.name;
            const desc = document.createElement('small');
            desc.textContent = b.desc;
            info.append(title, desc);

            card.append(icon, info);
            grid.appendChild(card);
        });
        $('badges-count').textContent = `Отримано: ${count} з ${BADGES.length}`;
    }

    // ---------- Навігація ----------
    function goBack() {
        showScreen(backTo || screens.start);
        if (backTo === screens.category) renderCategories();
    }

    function openBadges(from) {
        backTo = from;
        renderBadges();
        showScreen(screens.badges);
    }

    $('badges-btn').addEventListener('click', () => openBadges(screens.start));
    $('cat-badges-btn').addEventListener('click', () => openBadges(screens.category));
    $('result-badges-btn').addEventListener('click', () => openBadges(screens.result));
    $('badges-back-btn').addEventListener('click', goBack);

    // ---------- Ім'я ----------
    const savedName = store.get('quizPlayerName');
    if (savedName) nameInput.value = savedName;

    nameForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = nameInput.value.trim();
        if (!name) { nameInput.focus(); return; }
        playerName = name;
        store.set('quizPlayerName', playerName);
        showCategories();
    });

    // ---------- Вибір теми ----------
    function renderCategories() {
        const box = $('categories');
        box.innerHTML = '';
        const mine = getLocalGames().filter(g => g.name && g.name.toLowerCase() === playerName.toLowerCase());

        Object.entries(CATEGORIES).forEach(([id, cat], i) => {
            const best = mine.filter(g => g.cat === id).reduce((m, g) => (isBetter(g.score, g.time, m) ? g : m), null);

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cat-card';
            btn.style.animationDelay = `${i * 0.07}s`;

            const label = document.createElement('span');
            label.textContent = cat.name;

            const small = document.createElement('small');
            small.textContent = best ? `Рекорд: ${best.score} з ${best.total || QUESTIONS_PER_GAME}` : 'Ще не грав(-ла)';

            btn.append(label, small);
            btn.addEventListener('click', () => startGame(id));
            box.appendChild(btn);
        });
    }

    function showCategories() {
        $('cat-greeting').textContent = `${playerName}, обери тему`;
        renderCategories();
        showScreen(screens.category);
    }

    $('cat-back-btn').addEventListener('click', () => {
        showScreen(screens.start);
        nameInput.focus();
        nameInput.select();
    });
    $('other-cat-btn').addEventListener('click', showCategories);
    $('restart-btn').addEventListener('click', () => startGame(currentCat));

    // ---------- Гра ----------
    function startGame(catId) {
        currentCat = catId;
        gameQuestions = shuffle(CATEGORIES[catId].questions).slice(0, QUESTIONS_PER_GAME);
        score = 0;
        streak = 0;
        maxStreak = 0;
        questionIndex = 0;
        gameStart = Date.now();
        playerNameEl.textContent = `👤 ${playerName}`;
        scoreDisplay.textContent = `Бали: ${score}`;
        progressBar.style.width = '0%';
        showScreen(screens.quiz);
        showQuestion(false);
    }

    function startTimer() {
        clearInterval(interval);
        timeLeft = TIME_PER_QUESTION;
        updateTimerUI(true);

        interval = setInterval(() => {
            timeLeft--;
            updateTimerUI(false);
            if (timeLeft > 0 && timeLeft <= 5) sfx.tick();
            if (timeLeft <= 0) {
                clearInterval(interval);
                timeUp();
            }
        }, 1000);
    }

    function updateTimerUI(reset) {
        timerDisplay.textContent = `⏱ ${timeLeft}`;
        timerDisplay.classList.toggle('warning', timeLeft <= 5);

        if (reset) {
            timerBar.style.transition = 'none';
            timerBar.style.transform = 'scaleX(1)';
            void timerBar.offsetWidth; // перезапуск анімації
            timerBar.style.transition = '';
        }
        timerBar.style.transform = `scaleX(${Math.max(timeLeft, 0) / TIME_PER_QUESTION})`;
        timerBar.style.background = timeLeft <= 5 ? '#ef4444' : timeLeft <= 10 ? '#f59e0b' : '#22c55e';
    }

    function updateCounter() {
        const streakText = streak >= 2 ? ` · 🔥 ${streak} підряд` : '';
        counter.textContent = `${CATEGORIES[currentCat].name} · Запитання ${questionIndex + 1} з ${gameQuestions.length}${streakText}`;
    }

    function showQuestion(animated = true) {
        locked = true; // блокуємо кліки під час анімації переходу
        clearInterval(interval);

        const render = () => {
            const q = gameQuestions[questionIndex];
            updateCounter();
            progressBar.style.width = `${(questionIndex / gameQuestions.length) * 100}%`;
            questionTitle.textContent = q.question;
            answersContainer.innerHTML = '';

            currentOrder = shuffle(q.answers.map((text, i) => ({ text, isCorrect: i === q.correct })));

            currentOrder.forEach((item, i) => {
                const button = document.createElement('button');
                button.type = 'button';
                button.textContent = item.text;
                button.className = 'answer-btn';
                button.dataset.num = i + 1;
                button.style.animationDelay = `${i * 0.07}s`;
                button.addEventListener('click', () => checkAnswer(i));
                answersContainer.appendChild(button);
            });

            qa.classList.remove('leaving');
            qa.classList.remove('entering');
            void qa.offsetWidth;
            qa.classList.add('entering');

            locked = false;
            startTimer();
        };

        if (animated) {
            qa.classList.remove('entering');
            qa.classList.add('leaving');
            setTimeout(render, 280);
        } else {
            render();
        }
    }

    function registerResult(isCorrect) {
        if (isCorrect) {
            score++;
            streak++;
            maxStreak = Math.max(maxStreak, streak);
            scoreDisplay.textContent = `Бали: ${score}`;
        } else {
            streak = 0;
        }
    }

    function checkAnswer(i) {
        if (locked) return;
        locked = true;
        clearInterval(interval);

        const buttons = answersContainer.querySelectorAll('button');
        const chosen = currentOrder[i];

        registerResult(chosen.isCorrect);
        if (chosen.isCorrect) {
            buttons[i].classList.add('correct');
            sfx.correct();
        } else {
            buttons[i].classList.add('wrong');
            buttons[currentOrder.findIndex(o => o.isCorrect)].classList.add('correct');
            sfx.wrong();
        }
        updateCounter();

        buttons.forEach(b => { b.disabled = true; });
        setTimeout(nextQuestion, 1400);
    }

    function timeUp() {
        if (locked) return;
        locked = true;
        registerResult(false);
        sfx.wrong();
        updateCounter();
        const buttons = answersContainer.querySelectorAll('button');
        buttons[currentOrder.findIndex(o => o.isCorrect)].classList.add('correct');
        buttons.forEach(b => { b.disabled = true; });
        setTimeout(nextQuestion, 1400);
    }

    function nextQuestion() {
        questionIndex++;
        if (questionIndex < gameQuestions.length) {
            showQuestion(true);
        } else {
            showResult();
        }
    }

    // Клавіші 1–4
    document.addEventListener('keydown', (e) => {
        if (screens.quiz.classList.contains('hide') || locked) return;
        const n = parseInt(e.key, 10);
        if (n >= 1 && n <= currentOrder.length) checkAnswer(n - 1);
    });

    // ---------- Результат ----------
    function showResult() {
        clearInterval(interval);
        progressBar.style.width = '100%';
        showScreen(screens.result);

        const total = gameQuestions.length;
        const accuracy = Math.round((score / total) * 100);
        const elapsed = Math.round((Date.now() - gameStart) / 1000);

        $('result-text').textContent = `${playerName}, твій результат: ${score} з ${total} (${accuracy}%) · час: ${formatTime(elapsed)}`;

        let emoji, comment;
        if (accuracy === 100)    { emoji = '🏆'; comment = 'Бездоганно! Ти справжній ерудит!'; }
        else if (accuracy >= 75) { emoji = '🎉'; comment = 'Чудовий результат!'; }
        else if (accuracy >= 50) { emoji = '👍'; comment = 'Непогано, але можна ще краще.'; }
        else                     { emoji = '📚'; comment = 'Не засмучуйся — спробуй ще раз!'; }
        $('result-emoji').textContent = emoji;
        $('result-comment').textContent = comment;

        // Рекорд у цій темі (рахуємо до збереження нової гри)
        const catName = CATEGORIES[currentCat].name;
        const prev = getLocalGames()
            .filter(g => g.cat === currentCat && g.name && g.name.toLowerCase() === playerName.toLowerCase())
            .reduce((m, g) => (isBetter(g.score, g.time, m) ? g : m), null);
        const newRecord = isBetter(score, elapsed, prev);

        if (!prev) {
            $('result-best').textContent = `🏅 Перший результат у темі «${catName}» збережено!`;
        } else if (newRecord) {
            $('result-best').textContent = `🔥 Новий рекорд у темі «${catName}»! (раніше: ${prev.score} з ${prev.total || total}, ${formatTime(prev.time)})`;
        } else {
            $('result-best').textContent = `🏅 Рекорд у темі «${catName}»: ${prev.score} з ${prev.total || total}, ${formatTime(prev.time)}`;
        }

        // Зберігаємо гру
        pendingSave = saveGame({
            name: playerName, cat: currentCat,
            score, total, time: elapsed, ts: Date.now()
        });

        // Статистика та досягнення
        const stats = getStats();
        stats.games += 1;
        stats.cats[currentCat] = (stats.cats[currentCat] || 0) + 1;
        store.set('quizStats', JSON.stringify(stats));

        const earned = getEarned();
        const ctx = { score, total, elapsed, maxStreak, cat: currentCat, stats };
        const fresh = BADGES.filter(b => !earned[b.id] && b.check(ctx));
        fresh.forEach(b => { earned[b.id] = Date.now(); });
        if (fresh.length) store.set('quizBadges', JSON.stringify(earned));

        const badgeBox = $('new-badges');
        badgeBox.innerHTML = '';
        fresh.forEach((b, i) => {
            const chip = document.createElement('span');
            chip.className = 'badge-chip';
            chip.style.animationDelay = `${0.4 + i * 0.25}s`;
            chip.textContent = `${b.icon} Нове досягнення: ${b.name}`;
            badgeBox.appendChild(chip);
        });

        // Святкування
        if (accuracy >= 75 || (newRecord && prev)) {
            sfx.win();
            launchConfetti();
        } else if (accuracy < 50) {
            sfx.lose();
        }
        if (fresh.length) setTimeout(sfx.badge, 900);
    }

    // ---------- Таблиця лідерів ----------
    const lbCats = $('lb-cats');
    const lbPeriods = $('lb-periods');
    const leaderboardList = $('leaderboard-list');
    const leaderboardEmpty = $('leaderboard-empty');

    const LB_CAT_TABS = [['all', 'Усі'], ...Object.entries(CATEGORIES).map(([id, c]) => [id, c.name])];
    const LB_PERIOD_TABS = [['today', 'Сьогодні'], ['week', 'Тиждень'], ['all', 'Весь час']];

    function buildTabs(container, items, key) {
        container.innerHTML = '';
        items.forEach(([value, label]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'tab';
            b.dataset.value = value;
            b.textContent = label;
            b.addEventListener('click', () => {
                lbState[key] = value;
                renderLeaderboard();
            });
            container.appendChild(b);
        });
    }
    buildTabs(lbCats, LB_CAT_TABS, 'cat');
    buildTabs(lbPeriods, LB_PERIOD_TABS, 'period');

    function periodStart(period) {
        const now = new Date();
        if (period === 'today') return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
        if (period === 'week') return Date.now() - 7 * 24 * 60 * 60 * 1000;
        return 0;
    }

    function renderLeaderboard() {
        lbCats.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.value === lbState.cat));
        lbPeriods.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.value === lbState.period));

        const from = periodStart(lbState.period);
        const valid = lbGames.filter(g => g && typeof g.name === 'string' && typeof g.score === 'number' && CATEGORIES[g.cat]);
        const filtered = valid.filter(g =>
            (lbState.cat === 'all' || g.cat === lbState.cat) && (typeof g.ts !== 'number' || g.ts >= from)
        );

        // Найкраща гра для кожного імені
        const bestByName = new Map();
        filtered.forEach(g => {
            const key = g.name.trim().toLowerCase();
            if (isBetter(g.score, g.time, bestByName.get(key))) bestByName.set(key, g);
        });

        const board = Array.from(bestByName.values()).sort((a, b) =>
            b.score - a.score ||
            (typeof a.time === 'number' ? a.time : 1e9) - (typeof b.time === 'number' ? b.time : 1e9)
        );

        const medals = ['🥇', '🥈', '🥉'];
        const myName = (playerName || nameInput.value || '').trim().toLowerCase();

        leaderboardList.innerHTML = '';
        if (lbState.failed) {
            leaderboardEmpty.textContent = 'Не вдалося завантажити спільну таблицю — показано локальні результати.';
            leaderboardEmpty.classList.remove('hide');
        } else if (board.length === 0) {
            leaderboardEmpty.textContent = 'За цей період результатів ще немає. Стань першим!';
            leaderboardEmpty.classList.remove('hide');
        } else {
            leaderboardEmpty.classList.add('hide');
        }

        board.forEach((r, i) => {
            const li = document.createElement('li');
            li.className = 'lb-item';
            if (i < 3) li.classList.add(`top${i + 1}`);
            if (myName && r.name.trim().toLowerCase() === myName) li.classList.add('me');
            li.style.animationDelay = `${Math.min(i, 12) * 0.05}s`;

            const rank = document.createElement('span');
            rank.className = 'lb-rank';
            rank.textContent = medals[i] || i + 1;

            const name = document.createElement('span');
            name.className = 'lb-name';
            name.textContent = r.name; // textContent — безпечно

            const cat = document.createElement('span');
            cat.className = 'lb-cat';
            cat.textContent = CATEGORIES[r.cat].name;

            const sc = document.createElement('span');
            sc.className = 'lb-score';
            sc.textContent = `${r.score} / ${r.total || QUESTIONS_PER_GAME}`;

            const tm = document.createElement('span');
            tm.className = 'lb-time';
            tm.textContent = typeof r.time === 'number' ? `⏱ ${formatTime(r.time)}` : '';

            li.append(rank, name, cat, sc, tm);
            leaderboardList.appendChild(li);
        });
    }

    async function openLeaderboard(from, cat = 'all') {
        backTo = from;
        lbState.cat = cat;
        lbState.period = 'all';
        lbState.failed = false;
        lbGames = [];
        leaderboardList.innerHTML = '';
        leaderboardEmpty.textContent = 'Завантаження…';
        leaderboardEmpty.classList.remove('hide');
        lbCats.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.value === lbState.cat));
        lbPeriods.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.value === lbState.period));
        showScreen(screens.leaderboard);

        try {
            await pendingSave;
            lbGames = await fetchGames();
        } catch {
            lbState.failed = true;
            lbGames = getLocalGames();
        }
        if (screens.leaderboard.classList.contains('hide')) return;
        renderLeaderboard();
    }

    $('leaderboard-btn').addEventListener('click', () => openLeaderboard(screens.start));
    $('cat-lb-btn').addEventListener('click', () => openLeaderboard(screens.category));
    $('result-leaderboard-btn').addEventListener('click', () => openLeaderboard(screens.result, currentCat || 'all'));
    $('lb-back-btn').addEventListener('click', goBack);
});
