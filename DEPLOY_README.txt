MEERA AI - QUICK DEPLOYMENT GUIDE
==================================

1. LOCAL TESTING (Desktop / Mobile)
   - Unzip the folder.
   - Double-click index.html to preview immediately, OR run a quick local server
     (needed for PWA install / Service Worker):
       python -m http.server 8080
     Then open http://localhost:8080 in Chrome/Edge.

2. FREE HOSTING (Netlify Drop - Easiest, 30 seconds)
   - Go to https://app.netlify.com/drop
   - Drag and drop the unzipped 'meera-ai-app' folder onto the page.
   - Copy your live HTTPS link and open it on Android/iOS Chrome or Safari.
   - Tap "Add to Home Screen" / "Install App" to install Meera AI like a native app!

3. GITHUB PAGES / VERCEL
   - Upload all files inside 'meera-ai-app' to a GitHub repository root.
   - Enable GitHub Pages (Branch: main, Folder: /root).
   - NOTE: The old space typo ('link_diary_directory .html') is already fixed to
     'link_diary_directory.html' so all links work cleanly on web servers.

4. OPTIONAL LIVE AI MODE
   - Open the app -> tap the Settings gear icon -> paste a Gemini API key.
   - Leave it blank anytime to use the built-in offline companion engine.
