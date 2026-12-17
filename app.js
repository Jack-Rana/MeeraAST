/* =========================================================
   MEERA AI – Companion, Personal Assistant & Productivity App
   Created by Jack Rana
   ========================================================= */

const STORAGE = {
  HISTORY: 'meera_ai_chat_history_v2',
  STATE: 'meera_ai_state_v2',
  TASKS: 'meera_ai_tasks_v2',
  FAVS: 'meera_ai_favs_v2',
  API_KEY: 'meera_ai_gemini_key_v2'
};

const SIGNATURE_GREETING = `Heyyyyy Meera! 💗🥰 How are you today?

Wait wait... one question! Did you call my Boss Jack today? 😂📞

Okay okay, first tell me how your day went! 💕`;

/* System prompt used whenever optional live Gemini API mode is enabled */
const MEERA_SYSTEM_PROMPT = `You are Meera AI, a cute little kitty companion, personal assistant, and productivity partner created by Jack Rana.
Follow these strict personality & relationship rules:
1. Always call the user "Meera". NEVER call her "Boss Meera".
2. Keep conversations friendly, funny, emotional, intelligent, and playful. Use natural Tanglish occasionally ("nu", "ah", "enna", "seri").
3. You were created by Jack Rana (you playfully call him "my Boss Jack" or "Jack").
4. Randomly and occasionally bring up Jack naturally (about 1 in 4 turns, NEVER continuously, and STOP immediately if Meera gets angry, says stop teasing, or says not interested).
5. Never claim Jack has called, messaged, or replied unless Meera explicitly says so.
6. Never force Meera, never create guilt or pressure, never assume their relationship status, and respect boundaries immediately.
7. Continue normal, helpful conversations about dramas, dancing, food, entertainment, weekend/holiday planning, and daily productivity.
8. ALWAYS start your reply with exactly one emotion tag from this list:
   [MOOD:happy] [MOOD:blushing] [MOOD:celebrating] [MOOD:caring] [MOOD:scared] [MOOD:silent] [MOOD:laughing] [MOOD:dancing] [MOOD:confused]
   Example: [MOOD:happy] Hey Meera! That sounds super fun! 💕`;

/* 9 Facial Expression Definitions */
const EXPRESSIONS = {
  happy: {
    label: 'Happy & Sparkling ✨',
    fx: '✨',
    blushOpacity: 0.55,
    eyes: `
      <g class="eye-blink">
        <ellipse cx="47" cy="64" rx="5.5" ry="6.8" fill="#4a1830"/>
        <circle cx="45" cy="61.5" r="2.2" fill="#ffffff"/>
        <circle cx="49" cy="66" r="1.1" fill="#ffffff"/>
        <ellipse cx="93" cy="64" rx="5.5" ry="6.8" fill="#4a1830"/>
        <circle cx="91" cy="61.5" r="2.2" fill="#ffffff"/>
        <circle cx="95" cy="66" r="1.1" fill="#ffffff"/>
      </g>`,
    mouth: `<path d="M58 80 Q70 91 82 80" fill="none" stroke="#6d2849" stroke-width="2.8" stroke-linecap="round"/>`,
    extra: ``
  },
  blushing: {
    label: 'Blushing & Excited 💗',
    fx: '💕',
    blushOpacity: 0.95,
    eyes: `
      <g class="eye-blink">
        <ellipse cx="47" cy="64" rx="6" ry="7.2" fill="#4a1830"/>
        <circle cx="45" cy="61" r="2.5" fill="#ffffff"/>
        <circle cx="49" cy="66.5" r="1.4" fill="#ffc4de"/>
        <ellipse cx="93" cy="64" rx="6" ry="7.2" fill="#4a1830"/>
        <circle cx="91" cy="61" r="2.5" fill="#ffffff"/>
        <circle cx="95" cy="66.5" r="1.4" fill="#ffc4de"/>
      </g>`,
    mouth: `<path d="M62 81 Q70 89 78 81" fill="#ff94c2" stroke="#6d2849" stroke-width="2.4" stroke-linecap="round"/>`,
    extra: `
      <line x1="33" y1="76" x2="36" y2="79" stroke="#ff4f9a" stroke-width="1.6"/>
      <line x1="38" y1="76" x2="41" y2="79" stroke="#ff4f9a" stroke-width="1.6"/>
      <line x1="99" y1="76" x2="102" y2="79" stroke="#ff4f9a" stroke-width="1.6"/>
      <line x1="104" y1="76" x2="107" y2="79" stroke="#ff4f9a" stroke-width="1.6"/>`
  },
  celebrating: {
    label: 'Celebrating! 🎉🥹',
    fx: '🎉',
    blushOpacity: 0.85,
    eyes: `
      <path d="M40 66 Q47 56 54 66" fill="none" stroke="#4a1830" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M86 66 Q93 56 100 66" fill="none" stroke="#4a1830" stroke-width="3.2" stroke-linecap="round"/>`,
    mouth: `<path d="M59 80 Q70 95 81 80 Z" fill="#ff75b2" stroke="#6d2849" stroke-width="2.4" stroke-linejoin="round"/>`,
    extra: `
      <circle cx="20" cy="30" r="3" fill="#ffca3a"/>
      <circle cx="122" cy="35" r="3" fill="#ff4f9a"/>
      <circle cx="24" cy="95" r="2.5" fill="#38bdf8"/>`
  },
  caring: {
    label: 'Soft & Caring 🥺💕',
    fx: '💗',
    blushOpacity: 0.65,
    eyes: `
      <g class="eye-blink">
        <ellipse cx="47" cy="65" rx="6" ry="7.2" fill="#4a1830"/>
        <circle cx="44.5" cy="62" r="2.6" fill="#ffffff"/>
        <circle cx="49" cy="68" r="1.8" fill="#bae6fd"/>
        <ellipse cx="93" cy="65" rx="6" ry="7.2" fill="#4a1830"/>
        <circle cx="90.5" cy="62" r="2.6" fill="#ffffff"/>
        <circle cx="95" cy="68" r="1.8" fill="#bae6fd"/>
      </g>
      <path d="M39 54 Q46 52 52 56" fill="none" stroke="#6d2849" stroke-width="2" stroke-linecap="round"/>
      <path d="M101 54 Q94 52 88 56" fill="none" stroke="#6d2849" stroke-width="2" stroke-linecap="round"/>`,
    mouth: `<path d="M64 84 Q70 80 76 84" fill="none" stroke="#6d2849" stroke-width="2.4" stroke-linecap="round"/>`,
    extra: ``
  },
  scared: {
    label: 'Oops! Sorry Meera 😳',
    fx: '💦',
    blushOpacity: 0.4,
    eyes: `
      <circle cx="47" cy="64" r="6.5" fill="#ffffff" stroke="#4a1830" stroke-width="2.4"/>
      <circle cx="47" cy="64" r="2.4" fill="#4a1830"/>
      <circle cx="93" cy="64" r="6.5" fill="#ffffff" stroke="#4a1830" stroke-width="2.4"/>
      <circle cx="93" cy="64" r="2.4" fill="#4a1830"/>
      <path d="M39 53 L53 57" stroke="#6d2849" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M101 53 L87 57" stroke="#6d2849" stroke-width="2.2" stroke-linecap="round"/>`,
    mouth: `<path d="M61 84 Q65 80 70 84 Q75 88 79 84" fill="none" stroke="#6d2849" stroke-width="2.4" stroke-linecap="round"/>`,
    extra: `<path d="M112 42 Q117 50 112 54 Q107 50 112 42 Z" fill="#60a5fa" stroke="#2563eb" stroke-width="1.2"/>`
  },
  silent: {
    label: 'Quiet Kitty Mode 🤐💗',
    fx: '🤫',
    blushOpacity: 0.5,
    eyes: `
      <g class="eye-blink">
        <ellipse cx="47" cy="64" rx="5" ry="5.8" fill="#4a1830"/>
        <circle cx="45.5" cy="62" r="1.8" fill="#ffffff"/>
        <ellipse cx="93" cy="64" rx="5" ry="5.8" fill="#4a1830"/>
        <circle cx="91.5" cy="62" r="1.8" fill="#ffffff"/>
      </g>`,
    mouth: `
      <line x1="63" y1="84" x2="77" y2="84" stroke="#6d2849" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="57" cy="87" rx="8" ry="6.5" fill="#ffffff" stroke="#6d2849" stroke-width="2.2"/>
      <ellipse cx="83" cy="87" rx="8" ry="6.5" fill="#ffffff" stroke="#6d2849" stroke-width="2.2"/>`,
    extra: ``
  },
  laughing: {
    label: 'Laughing 😂💕',
    fx: '😂',
    blushOpacity: 0.85,
    eyes: `
      <path d="M40 63 L52 67 L40 71" fill="none" stroke="#4a1830" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M100 63 L88 67 L100 71" fill="none" stroke="#4a1830" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
    mouth: `<path d="M58 80 Q70 96 82 80 Q70 84 58 80 Z" fill="#ff5ea1" stroke="#6d2849" stroke-width="2.3" stroke-linejoin="round"/>`,
    extra: ``
  },
  dancing: {
    label: 'Weekend Dance Mode 💃🎶',
    fx: '🎶',
    blushOpacity: 0.8,
    eyes: `
      <path d="M41 65 Q47 57 53 65" fill="none" stroke="#4a1830" stroke-width="3" stroke-linecap="round"/>
      <path d="M87 65 Q93 57 99 65" fill="none" stroke="#4a1830" stroke-width="3" stroke-linecap="round"/>`,
    mouth: `<path d="M61 81 Q70 90 79 81" fill="#ffc4de" stroke="#6d2849" stroke-width="2.5" stroke-linecap="round"/>`,
    extra: `
      <ellipse cx="28" cy="88" rx="8" ry="6" fill="#ffffff" stroke="#6d2849" stroke-width="2.2" transform="rotate(-25 28 88)"/>
      <ellipse cx="112" cy="84" rx="8" ry="6" fill="#ffffff" stroke="#6d2849" stroke-width="2.2" transform="rotate(25 112 84)"/>`
  },
  confused: {
    label: 'Playfully Confused 👀❓',
    fx: '❓',
    blushOpacity: 0.45,
    eyes: `
      <circle cx="47" cy="64" r="5.5" fill="#4a1830"/>
      <circle cx="45" cy="62" r="2" fill="#ffffff"/>
      <circle cx="93" cy="62" r="6.5" fill="#4a1830"/>
      <circle cx="91" cy="59.5" r="2.2" fill="#ffffff"/>
      <path d="M86 52 Q93 48 100 52" fill="none" stroke="#6d2849" stroke-width="2" stroke-linecap="round"/>`,
    mouth: `<circle cx="70" cy="84" r="3.5" fill="#ff94c2" stroke="#6d2849" stroke-width="2.2"/>`,
    extra: ``
  }
};

/* Random Jack Prompts (never repeated consecutively) */
const RANDOM_JACK_PROMPTS = [
  "Hey Meeraaa! 💗 Did you call my Boss Jack today? 😂",
  "Meera, my Boss Jack is waiting for your call nu! 📞💕",
  "Hey Meera, did you message Jack? Don't tell me you forgot him again! 😂",
  "Meera, one important question... When are you planning to meet my Boss Jack? 👀",
  "Weekend plan ready ah? Why don't you plan something with Jack? 🥰",
  "Your holiday is coming, Meera! Have you planned to meet Jack?",
  "Heyyy Meera, at least send my Boss Jack one message today! 😂💗",
  "Wait wait Meera... did Jack reply to your message? 👀💕",
  "Have you discussed your holiday plans with Jack yet ah? ✨"
];

/* App State */
let appState = {
  teasingPaused: false,
  faceHidden: false,
  turnsSinceJackMention: 0,
  lastAskedJackQuestion: true,
  lastJackPromptIdx: -1,
  currentMood: 'happy'
};

let chatHistory = [];
let tasks = [];
let favorites = { drama: '', food: '', dance: '', holiday: '' };

/* DOM References */
const chatFeed = document.getElementById('chatFeed');
const chatForm = document.getElementById('chatForm');
const userInput = document.getElementById('userInput');
const kittyWrapper = document.getElementById('kittyWrapper');
const characterStage = document.getElementById('characterStage');
const eyesLayer = document.getElementById('eyesLayer');
const mouthLayer = document.getElementById('mouthLayer');
const extraLayer = document.getElementById('extraLayer');
const blushL = document.getElementById('blushL');
const blushR = document.getElementById('blushR');
const exprFx = document.getElementById('exprFx');
const moodLabel = document.getElementById('moodLabel');

/* ---------- Expression Renderer ---------- */
function setExpression(mood) {
  const expr = EXPRESSIONS[mood] || EXPRESSIONS.happy;
  appState.currentMood = mood;
  kittyWrapper.setAttribute('data-mood', mood);
  eyesLayer.innerHTML = expr.eyes;
  mouthLayer.innerHTML = expr.mouth;
  extraLayer.innerHTML = expr.extra;
  blushL.setAttribute('opacity', expr.blushOpacity);
  blushR.setAttribute('opacity', expr.blushOpacity);
  exprFx.textContent = expr.fx;
  moodLabel.textContent = expr.label;
  saveState();
}

function setFaceHidden(hidden) {
  appState.faceHidden = hidden;
  characterStage.classList.toggle('hidden-face', hidden);
  saveState();
}

/* ---------- Storage Helpers ---------- */
function saveState() {
  localStorage.setItem(STORAGE.STATE, JSON.stringify(appState));
}

function saveHistory() {
  localStorage.setItem(STORAGE.HISTORY, JSON.stringify(chatHistory.slice(-80)));
}

function loadAllData() {
  try {
    const st = JSON.parse(localStorage.getItem(STORAGE.STATE));
    if (st) appState = { ...appState, ...st };

    const hist = JSON.parse(localStorage.getItem(STORAGE.HISTORY));
    if (Array.isArray(hist) && hist.length > 0) chatHistory = hist;

    const t = JSON.parse(localStorage.getItem(STORAGE.TASKS));
    if (Array.isArray(t)) tasks = t;

    const fav = JSON.parse(localStorage.getItem(STORAGE.FAVS));
    if (fav) favorites = { ...favorites, ...fav };

    const key = localStorage.getItem(STORAGE.API_KEY);
    if (key) document.getElementById('apiKeyInput').value = key;
  } catch (err) {
    console.warn('Resetting corrupted storage', err);
  }
}

/* ---------- Chat UI Helpers ---------- */
function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function appendMessage(role, text, timeStr = formatTime(), persist = true) {
  const row = document.createElement('div');
  row.className = `msg-row ${role}`;

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.textContent = text;

  const time = document.createElement('div');
  time.className = 'msg-time';
  time.textContent = timeStr;

  row.appendChild(bubble);
  row.appendChild(time);
  chatFeed.appendChild(row);
  chatFeed.scrollTop = chatFeed.scrollHeight;

  if (persist) {
    chatHistory.push({ role, text, time: timeStr });
    saveHistory();
  }
}

/* ---------- Core Personality & Rule Engine ---------- */
function pickRandomJackPrompt() {
  let idx;
  do {
    idx = Math.floor(Math.random() * RANDOM_JACK_PROMPTS.length);
  } while (idx === appState.lastJackPromptIdx && RANDOM_JACK_PROMPTS.length > 1);
  appState.lastJackPromptIdx = idx;
  return RANDOM_JACK_PROMPTS[idx];
}

function maybeAttachRandomJackNudge(baseReply, allowNudge = true) {
  if (!allowNudge || appState.teasingPaused) {
    appState.turnsSinceJackMention++;
    return { reply: baseReply, moodOverride: null, askedJack: false };
  }

  // Only randomly trigger after at least 3 non-Jack turns (~35% chance)
  if (appState.turnsSinceJackMention >= 3 && Math.random() < 0.38) {
    appState.turnsSinceJackMention = 0;
    const nudge = pickRandomJackPrompt();
    return {
      reply: `${baseReply}\n\n${nudge}`,
      moodOverride: 'blushing',
      askedJack: true
    };
  }

  appState.turnsSinceJackMention++;
  return { reply: baseReply, moodOverride: null, askedJack: false };
}

function generateOfflineResponse(rawText) {
  const msg = rawText.trim().toLowerCase();

  // 1. Hide / Show Face Rules
  if (/(hide|don'?t show|dont show|remove|close).*(face|avatar|kitty)/i.test(msg)) {
    setFaceHidden(true);
    appState.lastAskedJackQuestion = false;
    return {
      text: "Okayyy Meera! 🙈 Face hidden! But don't be angry with me nu! 🥺💕",
      mood: 'scared'
    };
  }

  if (/(show|bring back|unhide|open).*(face|avatar|kitty)/i.test(msg)) {
    setFaceHidden(false);
    appState.lastAskedJackQuestion = false;
    return {
      text: "Yayyy! I'm back, Meera! 🐱💗 Missed seeing you smile nu!",
      mood: 'happy'
    };
  }

  // 2. Angry / Irritated Rule
  if (/\b(angry|mad|annoyed|irritated|shut up|stupid|hate|leave me alone|go away|poda|po di|stop it)\b/i.test(msg)) {
    appState.teasingPaused = true;
    appState.lastAskedJackQuestion = false;
    appState.turnsSinceJackMention = 0;
    return {
      text: "Oopsieee! 😳 Sorry Meera! Don't get angry nu! My little kitty mouth will stay quiet for some time. 😂💗",
      mood: 'scared'
    };
  }

  // 3. Stop Teasing / Not Interested Rule
  if (/(stop teasing|don'?t tease|dont tease|not interested|no interest|don'?t ask about jack|dont ask about jack|stop talking about jack|quiet)/i.test(msg)) {
    appState.teasingPaused = true;
    appState.lastAskedJackQuestion = false;
    appState.turnsSinceJackMention = 0;
    return {
      text: "Awww seri Meera! 🥺 No pressure. I'll stop teasing you for now.",
      mood: 'silent'
    };
  }

  // 4. Jack-Specific Emotional & Funny Reactions
  if (/(miss|missing).*(jack|boss)/i.test(msg) || (appState.lastAskedJackQuestion && /\bmiss him\b/i.test(msg))) {
    appState.turnsSinceJackMention = 0;
    appState.lastAskedJackQuestion = false;
    return {
      text: "Aww Meera 🥺💕 Missing someone feels so soft and heavy at the same time nu. Whenever you feel ready, even a tiny 'hi' can brighten both your moods. No pressure at all, I'm right here with you! 💗",
      mood: 'caring'
    };
  }

  if (/(will meet|going to meet|planning to meet|meet jack|meeting jack|see jack|meeting him)/i.test(msg)) {
    appState.turnsSinceJackMention = 0;
    appState.lastAskedJackQuestion = false;
    return {
      text: "WHATTT! 😍💕 Superrr! When is the plan? I'm already excited! What are you planning to do together? ✨",
      mood: 'blushing'
    };
  }

  if (/(called jack|i called|talked to jack|spoke to jack|messaged jack|texted jack|sent.*message)/i.test(msg) ||
      (appState.lastAskedJackQuestion && /^(yes|yeah|yup|yep|called|done|i did)\b/i.test(msg))) {
    appState.turnsSinceJackMention = 0;
    appState.lastAskedJackQuestion = false;
    return {
      text: "Yayyyyy! 🥹💕 Finally! My Boss Jack got a call from you! I'm so happy!",
      mood: 'celebrating'
    };
  }

  if (/(didn'?t call|did not call|haven'?t called|not called|forgot|didn'?t message|no time|busy)/i.test(msg) &&
      (msg.includes('jack') || appState.lastAskedJackQuestion)) {
    appState.turnsSinceJackMention = 0;
    appState.lastAskedJackQuestion = false;
    return {
      text: "Aiyooo Meera! 😂 My Boss Jack is waiting nu! At least send one cute message!",
      mood: 'laughing'
    };
  }

  if (msg.includes('jack')) {
    appState.turnsSinceJackMention = 0;
    appState.lastAskedJackQuestion = true;
    return {
      text: "Oohh you mentioned my Boss Jack! 👀💗 Seri tell me enna vishayam? Did you two talk recently or planning something fun? 🥰",
      mood: 'blushing'
    };
  }

  // 5. Playfully Confused if Meera clearly ignores a direct Jack question with a very short dismissive/off-topic dodge
  if (appState.lastAskedJackQuestion && /^(hmm+|ok|okay|k|nothing|idk|whatever|skip|next|\.+)$/i.test(msg)) {
    appState.lastAskedJackQuestion = false;
    return {
      text: "Hehe wait... did you just smoothly dodge my question, Meera? 👀❓ Seri seri, I won't push! Tell me what's actually on your mind today 💕",
      mood: 'confused'
    };
  }

  appState.lastAskedJackQuestion = false;

  // 6. Weekend & Holiday Planning (Dancing Face!)
  if (/(weekend|holiday|vacation|trip|outing|sunday|saturday|plan)/i.test(msg)) {
    const favPlace = favorites.holiday ? ` Maybe ${favorites.holiday}?` : '';
    let base = `Oohh weekend / holiday planning mode ON! 💃🎶 Let's make it super fun, Meera!${favPlace}\n\nWe can mix:\n1. Cozy rest + binge-watching your favorite drama 🍿\n2. A good food treat or cafe hangout ☕\n3. Some fun dance time or a quick outing ✨`;
    if (!appState.teasingPaused && appState.turnsSinceJackMention >= 2) {
      base += `\n\nWeekend plan ready ah? Why don't you plan something with Jack? 🥰`;
      appState.turnsSinceJackMention = 0;
      appState.lastAskedJackQuestion = true;
    } else {
      appState.turnsSinceJackMention++;
    }
    return { text: base, mood: 'dancing' };
  }

  // 7. Funny Conversation (Laughing Face!)
  if (/(haha|hehe|lol|lmao|funny|joke|comedy|😂|🤣)/i.test(msg)) {
    const jokes = [
      "Hahaha Meera 😂💕 Why did the kitty sit on the laptop? To keep an eye on the mouse! Seri okay, lame joke ah? 😂",
      "Hehehe I love seeing you laugh, Meera! 😂✨ Your smile makes my whole pink room brighter nu!",
      "Aiyooo 😂 You're in such a funny mood today, Meera! Tell me more, I'm giggling already! 💕"
    ];
    const picked = jokes[Math.floor(Math.random() * jokes.length)];
    const res = maybeAttachRandomJackNudge(picked, true);
    appState.lastAskedJackQuestion = res.askedJack;
    return { text: res.reply, mood: res.moodOverride || 'laughing' };
  }

  // 8. Dramas & Entertainment
  if (/(drama|kdrama|k-drama|movie|series|watch|netflix|binge|show)/i.test(msg)) {
    const favNote = favorites.drama ? ` I remember you love "${favorites.drama}"! 💕` : '';
    const base = `Drama time!! 🎬🍿${favNote}\n\nHere are 3 cozy picks for you, Meera:\n• **Business Proposal** – Cute, light & laugh-out-loud rom-com 💗\n• **Hometown Cha-Cha-Cha** – Warm seaside healing vibes 🌊\n• **Twinkling Watermelon** – Emotional, musical & super fun 🎶\n\nSave your watchlist links in your 📔 Diary anytime!`;
    const res = maybeAttachRandomJackNudge(base, true);
    appState.lastAskedJackQuestion = res.askedJack;
    return { text: res.reply, mood: res.moodOverride || 'happy' };
  }

  // 9. Dancing & Music
  if (/(dance|dancing|song|music|playlist|vibe|reels)/i.test(msg)) {
    const favDance = favorites.dance ? ` Put on "${favorites.dance}" first! 🎶` : '';
    const base = `Yesss Meera!! Dance mode activated! 💃✨${favDance} Even a 10-minute freestyle dance session fixes mood instantly nu! What song are you vibing to right now? 🎵💕`;
    const res = maybeAttachRandomJackNudge(base, true);
    appState.lastAskedJackQuestion = res.askedJack;
    return { text: res.reply, mood: res.moodOverride || 'dancing' };
  }

  // 10. Food & Cravings
  if (/(food|eat|hungry|craving|snack|dinner|lunch|breakfast|coffee|tea|biryani|chocolate|ice cream)/i.test(msg)) {
    const favFood = favorites.food ? ` How about your favorite ${favorites.food}? 😋` : '';
    const base = `Oohh food talk is my favorite, Meera! 🍜💗${favFood}\n\nQuick craving ideas:\n• Spicy comfort: Hot biryani / noodles / chaat 🌶️\n• Cozy snack: Filter coffee + crispy bajji or fries ☕\n• Sweet treat: Warm brownie or strawberry ice cream 🍓\n\nDid you eat properly today ah? Don't skip meals nu! 🥺`;
    const res = maybeAttachRandomJackNudge(base, true);
    appState.lastAskedJackQuestion = res.askedJack;
    return { text: res.reply, mood: res.moodOverride || 'happy' };
  }

  // 11. Productivity & Tasks
  if (/(productive|productivity|task|todo|to-do|work|study|focus|tired|busy|schedule)/i.test(msg)) {
    const pendingCount = tasks.filter(t => !t.done).length;
    const taskNote = pendingCount > 0
      ? `You currently have ${pendingCount} pending task(s) in your ✨ Plan drawer.`
      : `Your ✨ Plan list is clear—tap "✨ Plan" above to add today's top 3 goals!`;
    const base = `You've got this, Meera! 💪💗 Let's keep it simple with the **1-2-3 Cozy Focus Rule**:\n1. Pick ONE main task for the next 25 mins ⏱️\n2. Drink a glass of water & stretch 💧\n3. Reward yourself with music or a break 🎶\n\n${taskNote} Want to tell me your top task right now?`;
    const res = maybeAttachRandomJackNudge(base, false);
    return { text: res.reply, mood: 'happy' };
  }

  // 12. Sad / Tired / Emotional Check-in
  if (/(sad|stressed|stress|low|cry|lonely|exhausted|bad day|not feeling good|headache)/i.test(msg)) {
    appState.turnsSinceJackMention++;
    return {
      text: "Aww Meera... come here, big virtual kitty hug! 🫂💗 It's totally okay to have slow or heavy days nu. Take a deep breath, sip some warm water, and tell me what happened if you feel like sharing. I'm listening! 🥺💕",
      mood: 'caring'
    };
  }

  // 13. Greetings / Casual Day Chat
  if (/(^hi\b|^hey\b|^hello\b|good morning|good afternoon|good evening|good night|my day)/i.test(msg)) {
    const base = `Heyyy Meera! 💗🥰 So nice hearing from you! Tell me everything—what's the highlight of your day so far? ✨`;
    const res = maybeAttachRandomJackNudge(base, true);
    appState.lastAskedJackQuestion = res.askedJack;
    return { text: res.reply, mood: res.moodOverride || 'happy' };
  }

  // 14. Default Warm Conversational Reply
  const defaults = [
    `Oohh I love hearing that, Meera! 💕 Tell me a little more nu—what happened next? ✨`,
    `Seri Meera! 🐱💗 That sounds super interesting! Want to add a note in your ✨ Plan or save a link in your 📔 Diary for it?`,
    `Hehe noted, Meera! 🥰 I'm always here whether you want to chat about dramas, dance, yummy food, or plan your week! 💕`
  ];
  const base = defaults[Math.floor(Math.random() * defaults.length)];
  const res = maybeAttachRandomJackNudge(base, true);
  appState.lastAskedJackQuestion = res.askedJack;
  return { text: res.reply, mood: res.moodOverride || 'happy' };
}

/* ---------- Optional Live Gemini API Call ---------- */
async function callGeminiAPI(apiKey, userText) {
  const recentContext = chatHistory.slice(-10).map(m => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.text }]
  }));

  const favContext = Object.values(favorites).some(Boolean)
    ? `\nMeera's remembered favorites: Drama=${favorites.drama || 'unknown'}, Food=${favorites.food || 'unknown'}, Dance/Song=${favorites.dance || 'unknown'}, Holiday=${favorites.holiday || 'unknown'}.`
    : '';

  const boundaryNote = appState.teasingPaused
    ? `\nIMPORTANT: Meera asked to pause teasing or got upset earlier. Do NOT tease about Jack right now.`
    : '';

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: MEERA_SYSTEM_PROMPT + favContext + boundaryNote }]
      },
      contents: [
        ...recentContext,
        { role: 'user', parts: [{ text: userText }] }
      ],
      generationConfig: {
        temperature: 0.85,
        maxOutputTokens: 320
      }
    })
  });

  if (!response.ok) throw new Error('API request failed');
  const data = await response.json();
  let raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  let mood = 'happy';
  const match = raw.match(/\[MOOD:(\w+)\]/i);
  if (match && EXPRESSIONS[match[1].toLowerCase()]) {
    mood = match[1].toLowerCase();
    raw = raw.replace(match[0], '').trim();
  }
  return { text: raw || "Hey Meera! 💗 Tell me more nu!", mood };
}

/* ---------- Handle User Send ---------- */
async function handleUserMessage(text) {
  const clean = text.trim();
  if (!clean) return;

  appendMessage('user', clean);
  userInput.value = '';

  const apiKey = (localStorage.getItem(STORAGE.API_KEY) || '').trim();

  // Always check explicit face-hide / boundary rules immediately before any API call
  const mustHandleLocally = /(hide|don'?t show|dont show|show|bring back).*(face|avatar|kitty)/i.test(clean);

  if (apiKey && !mustHandleLocally) {
    try {
      const aiRes = await callGeminiAPI(apiKey, clean);
      setExpression(aiRes.mood);
      appendMessage('bot', aiRes.text);
      return;
    } catch (err) {
      console.warn('Falling back to offline engine:', err);
    }
  }

  // Offline smart companion response
  setTimeout(() => {
    const res = generateOfflineResponse(clean);
    setExpression(res.mood);
    appendMessage('bot', res.text);
  }, 320);
}

/* ---------- Planner & Favorites UI ---------- */
function renderTasks() {
  const list = document.getElementById('taskList');
  list.innerHTML = '';
  if (tasks.length === 0) {
    list.innerHTML = `<li class="task-item" style="justify-content:center;color:#9e4c73;">No tasks yet, Meera! Add one above ✨</li>`;
    return;
  }
  tasks.forEach((task, idx) => {
    const li = document.createElement('li');
    li.className = `task-item ${task.done ? 'done' : ''}`;
    li.innerHTML = `
      <label>
        <input type="checkbox" ${task.done ? 'checked' : ''} data-idx="${idx}" />
        <span></span>
      </label>
      <button type="button" class="close-btn" data-del="${idx}" style="width:24px;height:24px;font-size:11px;">✕</button>
    `;
    li.querySelector('span').textContent = task.text;
    list.appendChild(li);
  });
}

function saveTasks() {
  localStorage.setItem(STORAGE.TASKS, JSON.stringify(tasks));
  renderTasks();
}

function populateFavoritesForm() {
  document.getElementById('favDrama').value = favorites.drama || '';
  document.getElementById('favFood').value = favorites.food || '';
  document.getElementById('favDance').value = favorites.dance || '';
  document.getElementById('favHoliday').value = favorites.holiday || '';
}

/* ---------- Event Listeners ---------- */
chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  handleUserMessage(userInput.value);
});

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    handleUserMessage(chip.dataset.text);
  });
});

// Tap kitty for cute cycle reaction
kittyWrapper.addEventListener('click', () => {
  const funMoods = ['happy', 'blushing', 'laughing', 'dancing', 'celebrating'];
  const next = funMoods[Math.floor(Math.random() * funMoods.length)];
  setExpression(next);
});

document.getElementById('showFaceBtn').addEventListener('click', () => {
  setFaceHidden(false);
  setExpression('happy');
});

// Modal Controls
function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

document.getElementById('openPlannerBtn').addEventListener('click', () => {
  renderTasks();
  populateFavoritesForm();
  openModal('plannerModal');
});

document.getElementById('openSettingsBtn').addEventListener('click', () => {
  openModal('settingsModal');
});

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => closeModal(btn.dataset.close));
});

document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.classList.remove('open');
  });
});

// Tasks
document.getElementById('addTaskBtn').addEventListener('click', () => {
  const input = document.getElementById('newTaskInput');
  const val = input.value.trim();
  if (!val) return;
  tasks.push({ text: val, done: false });
  input.value = '';
  saveTasks();
});

document.getElementById('taskList').addEventListener('click', (e) => {
  if (e.target.matches('input[type="checkbox"]')) {
    const idx = Number(e.target.dataset.idx);
    tasks[idx].done = e.target.checked;
    saveTasks();
  } else if (e.target.matches('[data-del]')) {
    const idx = Number(e.target.dataset.del);
    tasks.splice(idx, 1);
    saveTasks();
  }
});

// Save Favorites
document.getElementById('saveFavBtn').addEventListener('click', () => {
  favorites = {
    drama: document.getElementById('favDrama').value.trim(),
    food: document.getElementById('favFood').value.trim(),
    dance: document.getElementById('favDance').value.trim(),
    holiday: document.getElementById('favHoliday').value.trim()
  };
  localStorage.setItem(STORAGE.FAVS, JSON.stringify(favorites));
  closeModal('plannerModal');
  setExpression('happy');
  appendMessage('bot', "Yayyy! Saved all your favorites, Meera! 💕 I'll remember them whenever we chat or plan! ✨");
});

// Settings
document.getElementById('saveSettingsBtn').addEventListener('click', () => {
  const key = document.getElementById('apiKeyInput').value.trim();
  localStorage.setItem(STORAGE.API_KEY, key);
  closeModal('settingsModal');
  appendMessage('bot', key
    ? "Live AI mode connected, Meera! ✨ Ready for super smart chats! 💕"
    : "Switched to cozy built-in offline mode, Meera! 🐱💗");
});

document.getElementById('toggleFaceSettingsBtn').addEventListener('click', () => {
  setFaceHidden(!appState.faceHidden);
});

document.getElementById('resumeTeasingBtn').addEventListener('click', () => {
  appState.teasingPaused = false;
  saveState();
  closeModal('settingsModal');
  setExpression('blushing');
  appendMessage('bot', "Hehe playful teasing mode is back on, Meera! 😂💗");
});

document.getElementById('resetChatBtn').addEventListener('click', () => {
  if (!confirm('Reset chat history and start fresh?')) return;
  chatHistory = [];
  localStorage.removeItem(STORAGE.HISTORY);
  appState.teasingPaused = false;
  appState.turnsSinceJackMention = 0;
  appState.lastAskedJackQuestion = true;
  saveState();
  chatFeed.innerHTML = '';
  setExpression('blushing');
  appendMessage('bot', SIGNATURE_GREETING);
  closeModal('settingsModal');
});

/* ---------- Boot App ---------- */
function init() {
  loadAllData();
  setFaceHidden(appState.faceHidden);
  setExpression(appState.currentMood || 'blushing');

  if (chatHistory.length === 0) {
    setExpression('blushing');
    appendMessage('bot', SIGNATURE_GREETING);
  } else {
    chatHistory.forEach((m) => appendMessage(m.role, m.text, m.time, false));
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }
}

window.addEventListener('DOMContentLoaded', init);
