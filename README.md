🤖 Sushil AI Chat

A modern React-based AI chat application integrated with a local Ollama LLM backend.
The app features a full-screen chat UI, festive Happy New Year theme with confetti 🎉, and can be converted into an Android APK using Capacitor.

🚀 Features

✅ Full-screen responsive chat interface

✅ Modern chat bubbles with auto-scroll

✅ Happy New Year logo & animated confetti 🎆

✅ React + Axios frontend

✅ Local Ollama LLM backend support

✅ Android APK build using Capacitor

✅ Works via LAN IP or proxy server

✅ Clean and simple UI/UX

🛠️ Tech Stack

Frontend

React.js

Axios

Inline CSS styling

react-confetti

Backend

Ollama (Local LLM)

Node.js / Python proxy server (to expose Ollama)

Mobile

Capacitor

Android Studio

📂 Project Structure
sushil-ai-chat/
│
├── client/                # React frontend
│   ├── src/
│   │   └── App.js
│   └── package.json
│
├── server/                # Proxy server (Node / Python)
│   └── server.js
│
├── android/               # Android build (Capacitor)
│
└── README.md

⚙️ Setup Instructions
1️⃣ Clone Repository
git clone https://github.com/your-username/sushil-ai-chat.git
cd sushil-ai-chat

2️⃣ Start Ollama (Local LLM)

Make sure Ollama is running:

ollama run llama2


Ollama runs on http://127.0.0.1:11434 by default.

3️⃣ Run Proxy Server (Required for Mobile/APK)

Ollama cannot be accessed directly from mobile, so a proxy is required.

cd server
npm install
node server.js


Server will run on:

http://0.0.0.0:5000/chat

4️⃣ Run React Client
cd client
npm install
npm start


Open browser:

http://localhost:3000

📱 Convert to Android APK
1️⃣ Install Capacitor
npm install @capacitor/core @capacitor/cli
npx cap init

2️⃣ Build React App
npm run build

3️⃣ Add Android Platform
npx cap add android
npx cap copy

4️⃣ Open Android Studio
npx cap open android


Then:

Build → Build APK


APK Path:

android/app/build/outputs/apk/debug/app-debug.apk

🌐 Network Notes (IMPORTANT)

❌ localhost or 127.0.0.1 will NOT work in APK

✅ Use LAN IP (e.g. 192.168.x.x)

✅ Or expose backend using Ngrok

✅ Proxy server is mandatory for Ollama access
