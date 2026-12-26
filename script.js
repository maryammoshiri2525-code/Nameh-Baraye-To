
import { supabase } from './supabase.js';

// =====================================
// سؤال‌های شش دسته بازی
// =====================================

const games = {
    love: {
        title: "بازی عاشقانه ❤️",
        questions: [
            {
                text: "دوستم داری؟ 🥺",
                answers: [
                    { text: "آره، خیلی زیاد ❤️", next: 1 },
                    { text: "نه 🙈", next: 2 }
                ]
            },
            {
                text: "چقدر دوستم داری؟ 😍",
                answers: [
                    { text: "به اندازه تمام دنیا 🌍", next: 3 },
                    { text: "بیشتر از چیزی که فکر کنی 🥹", next: 3 },
                    { text: "اصلاً قابل اندازه‌گیری نیست ❤️", next: 3 }
                ]
            },
            {
                text: "یعنی حتی یه ذره هم دوستم نداری؟ 🥺",
                answers: [
                    { text: "شوخی کردم، معلومه که دوستت دارم 😂", next: 1 },
                    { text: "بذار دوباره فکر کنم 🙈", next: 1 }
                ]
            }
        ],
        endings: {
            3: "می‌دونستم این‌قدر برات عزیزم! ❤️"
        }
    },

    friend: {
        title: "بازی رفاقتی 🤝",
        questions: [
            {
                text: "من رفیق خوبی برات هستم؟ 🥹",
                answers: [
                    { text: "بهترین رفیقی ❤️", next: 1 },
                    { text: "گاهی اعصابم رو خورد می‌کنی 😂", next: 1 }
                ]
            },
            {
                text: "اگه ناراحت باشم کنارم می‌مونی؟",
                answers: [
                    { text: "همیشه رفیق! 🤝", next: 2 },
                    { text: "معلومه که آره ❤️", next: 2 }
                ]
            }
        ],
        endings: {
            2: "رفاقت با تو یه اتفاق قشنگه! ❤️"
        }
    },

    family: {
        title: "بازی خانوادگی 🏡",
        questions: [
            {
                text: "چقدر منو دوست داری؟ ❤️",
                answers: [
                    { text: "خیلی زیاد 🥰", next: 1 },
                    { text: "بیشتر از چیزی که فکر کنی!", next: 1 }
                ]
            },
            {
                text: "به نظرت من چقدر برات مهمم؟",
                answers: [
                    { text: "خیلی خیلی مهمی ❤️", next: 2 },
                    { text: "یکی از عزیزترین آدم‌هامی 🥹", next: 2 }
                ]
            }
        ],
        endings: {
            2: "خوشحالم که تو رو دارم! ❤️"
        }
    },

    fun: {
        title: "بازی شیطنت‌آمیز 😜",
        questions: [
            {
                text: "اگه من یه روز فضول بشم چی کار می‌کنی؟ 😂",
                answers: [
                    { text: "با هم فضولی می‌کنیم!", next: 1 },
                    { text: "فرار می‌کنم! 🏃", next: 1 }
                ]
            },
            {
                text: "اگه یه جایزه برنده بشی، منو شریک می‌کنی؟",
                answers: [
                    { text: "نصفش مال تو ❤️", next: 2 },
                    { text: "اول خودم برمی‌دارم 😂", next: 2 }
                ]
            }
        ],
        endings: {
            2: "تو واقعاً آدم بامزه‌ای هستی! 😂❤️"
        }
    },

    sorry: {
        title: "بازی آشتی‌کنون 🥺",
        questions: [
            {
                text: "هنوز ازم ناراحتی؟ 🥺",
                answers: [
                    { text: "یه کوچولو...", next: 1 },
                    { text: "نه، دیگه آشتی کردیم ❤️", next: 2 }
                ]
            },
            {
                text: "اگه ازت معذرت‌خواهی کنم، منو می‌بخشی؟",
                answers: [
                    { text: "آره، بیا آشتی کنیم ❤️", next: 2 },
                    { text: "باید بیشتر تلاش کنی 🙈", next: 2 }
                ]
            }
        ],
        endings: {
            2: "امیدوارم همیشه بینمون صلح و محبت باشه! ❤️"
        }
    },

    missing: {
        title: "بازی دلتنگی 💌",
        questions: [
            {
                text: "دلت برام تنگ می‌شه؟ 🥹",
                answers: [
                    { text: "خیلی زیاد ❤️", next: 1 },
                    { text: "هر لحظه! 🥺", next: 1 }
                ]
            },
            {
                text: "اگه الان پیشت بودم، چی کار می‌کردی؟",
                answers: [
                    { text: "محکم بغلت می‌کردم 🤗", next: 2 },
                    { text: "کلی باهات حرف می‌زدم ❤️", next: 2 }
                ]
            }
        ],
        endings: {
            2: "امیدوارم خیلی زود همدیگه رو ببینیم! ❤️"
        }
    }
};

// =====================================
// متغیرهای اصلی
// =====================================

let currentGameKey = "";
let senderName = "";
let receiverName = "";
let currentShareCode = "";
let currentGameId = null;
let isRegisterMode = false;
let isRecipientMode = false;
let savingAnswer = false;

// =====================================
// عناصر صفحه
// =====================================

const authForm = document.getElementById('auth-form');
const authTitle = document.getElementById('auth-title');
const authSubmit = document.getElementById('auth-submit');
const authMessage = document.getElementById('auth-message');
const toggleAuth = document.getElementById('toggle-auth');

const authSection = document.getElementById('auth-section');
const creatorSection = document.getElementById('creator-section');
const appContent = document.getElementById('app-content');

// =====================================
// نمایش صفحات و پیام‌ها
// =====================================

function showMessage(message, isError = false) {
    authMessage.textContent = message;
    authMessage.style.color = isError ? '#c04444' : '#23834b';
}

function showCreator() {
    authSection.hidden = true;
    creatorSection.hidden = false;
    appContent.hidden = true;
}

function showAuth() {
    authSection.hidden = false;
    creatorSection.hidden = true;
    appContent.hidden = true;
}

function showApp() {
    authSection.hidden = true;
    creatorSection.hidden = true;
    appContent.hidden = false;
}

// =====================================
// ورود و ثبت‌نام
// =====================================

toggleAuth.addEventListener('click', () => {
    isRegisterMode = !isRegisterMode;

    authTitle.textContent = isRegisterMode
        ? 'ساخت حساب کاربری'
        : 'ورود به حساب کاربری';

    authSubmit.textContent = isRegisterMode
        ? 'ثبت‌نام'
        : 'ورود';

    toggleAuth.textContent = isRegisterMode
        ? 'حساب دارم؛ وارد می‌شوم'
        : 'حساب کاربری ندارم؛ ثبت‌نام می‌کنم';

    showMessage('');
});

authForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    authSubmit.disabled = true;
    showMessage('لطفاً صبر کن...');

    try {
        let result;

        if (isRegisterMode) {
            result = await supabase.auth.signUp({
                email,
                password
            });
        } else {
            result = await supabase.auth.signInWithPassword({
                email,
                password
            });
        }

        if (result.error) {
            throw result.error;
        }

        if (isRegisterMode && !result.data.session) {
            showMessage(
                'ثبت‌نام انجام شد. ایمیلت را برای تأیید حساب بررسی کن.'
            );
            return;
        }

        await handleSuccessfulLogin();

    } catch (error) {
        showMessage('خطا: ' + error.message, true);
    } finally {
        authSubmit.disabled = false;
    }
});

// =====================================
// پس از ورود موفق
// =====================================

async function handleSuccessfulLogin() {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');

    if (code) {
        await claimGame(code);
    } else {
        showCreator();
    }
}

// =====================================
// اتصال لینک بازی به حساب مخاطب
// =====================================

async function claimGame(code) {
    showApp();

    appContent.innerHTML = `
        <div class="heart">💌</div>
        <h2>در حال آماده‌سازی بازی...</h2>
        <p>لطفاً چند لحظه صبر کن ❤️</p>
    `;

    try {
        const { data, error } = await supabase.rpc(
            'claim_game_by_code',
            { p_share_code: code }
        );

        if (error) {
            throw error;
        }

        if (!data || data.length === 0) {
            throw new Error(
                'این لینک معتبر نیست یا قبلاً به حساب شخص دیگری متصل شده است.'
            );
        }

        const game = data[0];

        if (!games[game.category]) {
            throw new Error('دسته بازی پیدا نشد.');
        }

        currentGameId = game.id;
        currentGameKey = game.category;
        senderName = game.sender_name;
        receiverName = game.receiver_name;
        currentShareCode = code;
        isRecipientMode = true;

        playGame();

    } catch (error) {
        appContent.innerHTML = `
            <div class="heart">🥺</div>
            <h2>امکان باز کردن بازی وجود ندارد</h2>
            <p>${escapeHTML(error.message)}</p>
            <button class="restart" id="return-button">
                بازگشت
            </button>
        `;

        document.getElementById('return-button')
            .addEventListener('click', () => {
                window.history.replaceState(
                    {},
                    '',
                    window.location.pathname
                );
                showCreator();
            });
    }
}

// =====================================
// خروج از حساب
// =====================================

document.getElementById('logout-button')
    .addEventListener('click', async () => {

        const { error } = await supabase.auth.signOut();

        if (error) {
            alert('خطا در خروج: ' + error.message);
            return;
        }

        showAuth();
    });

// =====================================
// بررسی وضعیت ورود در شروع برنامه
// =====================================

async function checkUserSession() {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
        showAuth();
        return;
    }

    if (data.session) {
        await handleSuccessfulLogin();
    } else {
        showAuth();
    }
}

checkUserSession();

// =====================================
// انتخاب دسته بازی توسط سازنده
// =====================================

document.querySelectorAll('[data-category]').forEach(button => {
    button.addEventListener('click', () => {
        startGame(button.dataset.category);
    });
});

// =====================================
// ساخت و ذخیره بازی
// =====================================

async function startGame(category) {
    const senderInput = document.getElementById('senderName');
    const receiverInput = document.getElementById('receiverName');

    senderName = senderInput.value.trim();
    receiverName = receiverInput.value.trim();
    currentGameKey = category;

    if (!games[category]) {
        alert('دسته بازی معتبر نیست.');
        return;
    }

    if (!senderName || !receiverName) {
        alert('لطفاً نام فرستنده و مخاطب را وارد کن.');
        return;
    }

    const buttons = document.querySelectorAll('[data-category]');
    buttons.forEach(button => button.disabled = true);

    try {
        const { data: { user }, error: userError } =
            await supabase.auth.getUser();

        if (userError || !user) {
            throw new Error('ابتدا وارد حساب کاربری خودت شو.');
        }

        // UUID استاندارد با خط تیره
        const shareCode = crypto.randomUUID();

        const { data, error } = await supabase
            .from('games')
            .insert({
                owner_id: user.id,
                share_code: shareCode,
                category,
                sender_name: senderName,
                receiver_name: receiverName
            })
            .select()
            .single();

        if (error) {
            throw error;
        }

        currentShareCode = data.share_code;
        currentGameId = data.id;
        isRecipientMode = false;

        showInvitePage();

    } catch (error) {
        alert('خطا در ساخت بازی: ' + error.message);
    } finally {
        buttons.forEach(button => button.disabled = false);
    }
}

// =====================================
// نمایش لینک اختصاصی
// =====================================

function showInvitePage() {
    const inviteURL = new URL(window.location.origin);
    inviteURL.searchParams.set('code', currentShareCode);

    creatorSection.hidden = true;
    appContent.hidden = false;

    appContent.innerHTML = `
        <div class="heart">💌</div>
        <h1>دعوت‌نامه اختصاصی تو!</h1>
        <p>بازی با موفقیت در حساب تو ذخیره شد ❤️</p>

        <div class="invite-box">
            <p>لینک اختصاصی بازی:</p>

            <input
                class="link-input"
                id="inviteLink"
                value="${escapeHTML(inviteURL.href)}"
                readonly
            >

            <button class="main-button" id="copy-link-button">
                کپی لینک 🔗
            </button>
        </div>

        <p>کد بازی: <strong>${escapeHTML(currentShareCode)}</strong></p>

        <p>
            لینک را برای مخاطبت بفرست.
            او باید با حساب کاربری خودش وارد شود تا بازی را انجام دهد. ❤️
        </p>

        <button class="restart" id="back-button">
            بازگشت به صفحه اول
        </button>
    `;

    document.getElementById('copy-link-button')
        .addEventListener('click', copyInviteLink);

    document.getElementById('back-button')
        .addEventListener('click', goHome);
}

// =====================================
// اجرای بازی
// =====================================

function playGame() {
    const game = games[currentGameKey];

    if (!game) return;

    const greeting = receiverName
        ? `سلام ${escapeHTML(receiverName)} جان! ❤️`
        : "سلام به تو! ❤️";

    const senderText = senderName
        ? `${escapeHTML(senderName)} یه بازی برات آماده کرده!`
        : "یه بازی قشنگ برات آماده شده!";

    showApp();

    appContent.innerHTML = `
        <div class="heart">💖</div>
        <h1>${greeting}</h1>
        <p>${senderText}</p>
        <h2>${game.title}</h2>
        <div id="game-area"></div>
    `;

    showQuestion(0);
}

// =====================================
// نمایش سؤال‌ها
// =====================================

function showQuestion(index) {
    const game = games[currentGameKey];
    const area = document.getElementById('game-area');

    if (!game || !area) return;

    if (game.endings[index]) {
        area.innerHTML = `
            <h2>${escapeHTML(game.endings[index])}</h2>
            <p>ممنون که این بازی رو انجام دادی! 🥰</p>
            <p>پاسخ‌های تو ذخیره شدند ❤️</p>
        `;
        return;
    }

    const question = game.questions[index];

    if (!question) return;

    area.innerHTML = `
        <h2>${escapeHTML(question.text)}</h2>
        <div class="answers">
            ${question.answers.map((answer, answerIndex) => `
                <button
                    class="answer-btn"
                    data-answer-index="${answerIndex}"
                >
                    ${escapeHTML(answer.text)}
                </button>
            `).join("")}
        </div>
    `;

    area.querySelectorAll('[data-answer-index]').forEach(button => {
        button.addEventListener('click', async () => {
            const answerIndex = Number(button.dataset.answerIndex);
            const selectedAnswer = question.answers[answerIndex];

            if (!selectedAnswer || savingAnswer) return;

            if (isRecipientMode) {
                await saveAnswer(question.text, selectedAnswer.text);
            }

            showQuestion(selectedAnswer.next);
        });
    });
}

// =====================================
// ذخیره پاسخ مخاطب در Supabase
// =====================================

async function saveAnswer(question, answer) {
    if (!currentGameId) {
        alert('شناسه بازی پیدا نشد.');
        return;
    }

    savingAnswer = true;

    const area = document.getElementById('game-area');
    const buttons = area.querySelectorAll('button');

    buttons.forEach(button => button.disabled = true);

    try {
        const { error } = await supabase
            .from('game_answers')
            .insert({
                game_id: currentGameId,
                question,
                answer
            });

        if (error) {
            throw error;
        }

    } catch (error) {
        alert('پاسخ ذخیره نشد: ' + error.message);
        buttons.forEach(button => button.disabled = false);
        throw error;
    } finally {
        savingAnswer = false;
    }
}

// =====================================
// کپی لینک دعوت
// =====================================

async function copyInviteLink() {
    const input = document.getElementById('inviteLink');

    if (!input) return;

    try {
        await navigator.clipboard.writeText(input.value);
        alert('لینک بازی کپی شد! ❤️');
    } catch (error) {
        input.select();
        document.execCommand('copy');
        alert('لینک بازی کپی شد! ❤️');
    }
}

// =====================================
// بازگشت به صفحه اول
// =====================================

function goHome() {
    window.history.replaceState({}, '', window.location.pathname);

    currentGameKey = "";
    senderName = "";
    receiverName = "";
    currentShareCode = "";
    currentGameId = null;
    isRecipientMode = false;

    appContent.hidden = true;
    showCreator();
}

// =====================================
// جلوگیری از ورود HTML ناخواسته
// =====================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}
