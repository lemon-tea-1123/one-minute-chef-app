# 🍳 One Minute Chef

Turn the ingredients you already have into a quick, practical recipe — powered by AI.

**Live demo:** [downright-chocolate-chapters--ohsalahouelhadj.replit.app](https://downright-chocolate-chapters--ohsalahouelhadj.replit.app/)

## What it does

Tell One Minute Chef what ingredients you have on hand, and it suggests a recipe you can actually make — no grocery run required. The app understands and responds in whatever language you write in, so ingredients entered in Arabic get a recipe back in Arabic, French in French, English in English, and so on.

## Features

- 🥕 Add ingredients one at a time through a simple form
- 🤖 AI-generated recipe suggestions based on what's available
- 🌍 Multi-language support — responds in the same language you write in
- 📝 Recipes rendered in clean, readable Markdown


## Tech Stack

- **React** (Vite) — frontend framework
- **AI API** — recipe generation (Gemini)
- **react-markdown** — renders formatted recipe output

## Getting Started

\`\`\`bash
git clone https://github.com/lemon-tea-1123/one-minute-chef-app.git
cd one-minute-chef-app
npm install
\`\`\`

Create a `.env` file in the root with your API key:
\`\`\`
 VITE_GEMINI_API_KEY=your_key_here
\`\`\`

Then run the dev server:
\`\`\`bash
npm run dev
\`\`\`

## What I learned

Building this project involved working with external AI APIs directly from the frontend, handling provider/model configuration, debugging environment variable setup, and managing API rate limits and quotas in a real-world deployment.
