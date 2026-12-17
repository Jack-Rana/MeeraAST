# Meera AI 🐱💕

A cozy pink Hello Kitty themed Progressive Web App (PWA) companion, personal assistant, productivity planner, and link diary built for **Meera** (created by **Jack Rana**).

## Features
- **Updated Personality Rules:** Always calls the user *Meera* (never "Boss Meera"), uses lighthearted Tanglish (*nu, ah, enna, seri*), occasionally and randomly teases about Jack Rana with built-in cooldown & boundary protection, and includes the exact signature greeting and emotional responses.
- **9 Animated Character Expressions:** Happy/sparkling, blushing/excited, celebrating, emotional/caring, scared/apologetic, cute silent mode, laughing, weekend dancing, and playfully confused—plus a **Hide Face** mode triggered by chat or settings.
- **Works Offline + Optional Live AI Mode:** Ready to chat immediately offline, or plug in a Gemini API key under **⚙️ Settings** for open-ended AI responses using the built-in Meera AI system prompt.
- **Planner & Favorites Memory (`✨ Plan`):** Daily tasks, weekend/holiday checklist, and saved favorites (drama, food, dance song, holiday spot).
- **Link Diary (`link_diary_directory.html`):** Categorized bookmark diary matching the pink glassmorphism aesthetic.

## Project Files
```
meera-ai-app/
├── assets/
│   └── bg.jpg                 (Watermark-cropped cozy pink Hello Kitty room)
├── icons/
│   ├── icon-192.png           (PWA App Icon)
│   └── icon-512.png           (PWA Splash/Install Icon)
├── index.html                 (Main Meera AI Chat & Animated Character UI)
├── styles.css                 (Glassmorphism Theme & 9 Expression Animations)
├── app.js                     (Personality Rules, Reactions, Planner & AI Engine)
├── link_diary_directory.html  (Fixed filename without space; Link Diary)
├── manifest.json              (PWA Manifest)
├── service-worker.js          (Offline Caching Service Worker)
├── README.md
└── DEPLOY_README.txt
```
