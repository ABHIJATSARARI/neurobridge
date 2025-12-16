<div align="center">

<img src="./logo.png" alt="NeuroBridge Logo" width="600"/>

# 🧠 NeuroBridge

### *Learning Without Barriers*

[![Made with React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Powered by Gemini AI](https://img.shields.io/badge/Gemini_AI-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](./LICENSE)

**Transform any educational content into personalized, accessible lessons for neurodivergent learners.**

[![🌐 Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Try_Now-4CAF50?style=for-the-badge)](https://abhijatsarari.github.io/neurobridge/)
[![🎥 Watch Demo](https://img.shields.io/badge/🎥_YouTube-Watch_Demo-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/5-f0zznVYTs)

[✨ Features](#-features) • [🚀 Quick Start](#-quick-start) • [🎯 How It Works](#-how-it-works) • [🛠️ Tech Stack](#️-tech-stack)

---

</div>

## 🌟 The Problem We're Solving

<table>
<tr>
<td width="33%" align="center">
<img src="https://img.icons8.com/fluency/96/000000/reading.png" alt="Dyslexia"/>
<h3>📖 Dyslexia</h3>
<p><em>Dense text, complex fonts, and lack of visual structure create reading barriers</em></p>
</td>
<td width="33%" align="center">
<img src="https://img.icons8.com/fluency/96/000000/lightning-bolt.png" alt="ADHD"/>
<h3>⚡ ADHD</h3>
<p><em>Long passages and monotonous content make focus nearly impossible</em></p>
</td>
<td width="33%" align="center">
<img src="https://img.icons8.com/fluency/96/000000/infinity.png" alt="Autism"/>
<h3>♾️ Autism</h3>
<p><em>Ambiguous language and sensory overload hinder comprehension</em></p>
</td>
</tr>
</table>

**Traditional educational content is a one-size-fits-all approach that leaves millions of neurodivergent learners behind.** NeuroBridge changes that.

---

## ✨ Features

<details open>
<summary><b>🎭 Personalized Learning Profiles</b></summary>
<br>

Four distinct modes tailored to different learning needs:

- **🔵 Dyslexia Support** - OpenDyslexic-friendly fonts, high contrast, visual aids, and clear text-to-speech
- **🟠 ADHD Focus** - Gamified content, bite-sized chunks, energetic narration, and dopamine-friendly design
- **🟢 Autism Support** - Literal language, structured routines, calming visuals, and predictable patterns
- **⚪ General Learning** - Balanced adaptive learning for neurotypical students

</details>

<details open>
<summary><b>🤖 AI-Powered Content Adaptation</b></summary>
<br>

Using Google's Gemini 2.0 Flash model with structured output:

```typescript
Input: Any lesson text or image
Output: {
  ✓ Simplified, profile-specific text
  ✓ Interactive mind maps
  ✓ Gamified narratives
  ✓ Adaptive quizzes
  ✓ Concept summaries
}
```

</details>

<details open>
<summary><b>🎧 Intelligent Text-to-Speech</b></summary>
<br>

Five voice options optimized for different neurological profiles:
- **Puck** - Gentle & Reassuring (Autism)
- **Charon** - Deep & Steady
- **Kore** - Crisp & Articulate (Dyslexia)
- **Fenrir** - Energetic & Fast (ADHD)
- **Zephyr** - Balanced & Friendly (General)

*Built with Gemini's advanced TTS API for natural, expressive audio*

</details>

<details open>
<summary><b>🎨 Interactive Visualizations</b></summary>
<br>

- **Mind Maps** - D3.js force-directed graphs for visual concept connections
- **Progress Charts** - Recharts-powered analytics for teachers
- **Dark Mode** - Reduced eye strain with system-aware theming
- **Responsive Design** - Mobile-first, accessible on all devices

</details>

<details open>
<summary><b>📊 Teacher Dashboard</b></summary>
<br>

Track student progress with:
- Weekly retention scores
- Quiz performance analytics
- Profile-specific insights
- Engagement metrics

</details>

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Google AI Studio API Key ([Get one here](https://aistudio.google.com/app/apikey))

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/neurobridge.git
cd neurobridge

# Install dependencies
npm install

# Set up environment variables
echo "API_KEY=your_gemini_api_key_here" > .env.local

# Start development server
npm run dev
```

Visit `http://localhost:5173` and start transforming lessons! 🎉

### Deploying to GitHub Pages

1. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/neurobridge.git
   git push -u origin main
   ```

2. **Add API Key Secret**
   - Go to **Settings** → **Secrets and variables** → **Actions**
   - Create new secret: `VITE_API_KEY` with your Gemini API key

3. **Enable GitHub Pages**
   - Go to **Settings** → **Pages**
   - Set **Source** to **GitHub Actions**
   - Workflow will auto-deploy on every push!

Your app will be live at `https://YOUR_USERNAME.github.io/neurobridge/`

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

---

## 🎯 How It Works

```mermaid
graph LR
    A[Student Selects Profile] --> B[Input Lesson Content]
    B --> C[Gemini AI Processing]
    C --> D[Simplified Text]
    C --> E[Mind Map]
    C --> F[Gamified Narrative]
    C --> G[Adaptive Quiz]
    D --> H[Text-to-Speech]
    E --> I[Interactive Visualization]
    F --> H
    G --> J[Progress Tracking]
    
    style A fill:#60A5FA
    style C fill:#F97316
    style H fill:#10B981
    style J fill:#8B5CF6
```

### Step-by-Step User Flow

1. **🎭 Profile Setup**
   - Student selects their neurological profile
   - Chooses a preferred voice assistant
   - System saves preferences locally

2. **📝 Content Input**
   - Teacher/student pastes lesson text OR uploads an image
   - Supports any subject: science, history, math, literature

3. **⚡ AI Transformation**
   - Gemini AI analyzes content with profile-specific instructions
   - Generates tailored outputs in <5 seconds
   - Caches audio for instant replay

4. **📚 Interactive Learning**
   - Switch between text, visual, and quiz modes
   - Listen with optimized text-to-speech
   - Explore mind maps with force-directed physics
   - Test understanding with adaptive questions

5. **📈 Progress Monitoring**
   - Teachers view retention trends
   - System tracks quiz performance
   - Insights inform future adaptations

---

## 🛠️ Tech Stack

<table>
<tr>
<td align="center" width="20%">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="60"/>
<br><b>React 19</b>
<br><em>UI Framework</em>
</td>
<td align="center" width="20%">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="60"/>
<br><b>TypeScript</b>
<br><em>Type Safety</em>
</td>
<td align="center" width="20%">
<img src="https://www.vectorlogo.zone/logos/google_gemini/google_gemini-icon.svg" width="60"/>
<br><b>Gemini 2.0</b>
<br><em>AI Engine</em>
</td>
<td align="center" width="20%">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/d3js/d3js-original.svg" width="60"/>
<br><b>D3.js</b>
<br><em>Visualizations</em>
</td>
<td align="center" width="20%">
<img src="https://raw.githubusercontent.com/vitejs/vite/main/docs/public/logo.svg" width="60"/>
<br><b>Vite</b>
<br><em>Build Tool</em>
</td>
</tr>
</table>

### Key Libraries

| Library | Purpose | Version |
|---------|---------|---------|
| `@google/genai` | Gemini AI integration | ^1.33.0 |
| `d3` | Force-directed mind maps | ^7.9.0 |
| `recharts` | Progress analytics | ^3.6.0 |
| `lucide-react` | Icon system | ^0.561.0 |
| `tailwindcss` | Utility-first styling | *(via CDN)* |

---

## 🎓 Educational Impact

<div align="center">

### By the Numbers

| Metric | Impact |
|--------|--------|
| **🌍 Target Audience** | 15-20% of students worldwide are neurodivergent |
| **⚡ Processing Speed** | <5 seconds for full lesson adaptation |
| **🎯 Personalization** | 4 distinct learning profiles |
| **🎧 Voice Options** | 5 optimized TTS voices |
| **📊 Quiz Adaptation** | Profile-specific question difficulty |

</div>

### Real-World Use Cases

- **👨‍🏫 Teachers** - Instantly adapt curriculum for diverse classrooms
- **🏠 Homeschooling** - Personalized lessons at home
- **🎒 Special Education** - Targeted support for IEP students
- **🌐 Remote Learning** - Accessible education anywhere
- **🏥 Therapy Centers** - Cognitive training and support

---

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Required: Google AI Studio API Key
API_KEY=your_gemini_api_key_here
```

### Customizing Profiles

Edit [constants.ts](constants.ts) to add new profiles or modify existing ones:

```typescript
export const PROFILES = [
  {
    id: NeuroProfile.CUSTOM,
    label: "Custom Profile",
    description: "Your custom learning adaptation",
    icon: YourIcon,
    color: "bg-purple-100 text-purple-700 border-purple-300"
  }
];
```

---

## 🧪 Development

```bash
# Run development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Project Structure

```
neurobridge/
├── components/          # React components
│   ├── AdaptationView.tsx   # Main results display
│   ├── ProfileSetup.tsx     # Profile selection
│   ├── InputArea.tsx        # Content input
│   ├── MindMap.tsx          # D3.js visualization
│   ├── SplashScreen.tsx     # Intro animation
│   └── TourGuide.tsx        # First-time tutorial
├── services/
│   └── geminiService.ts     # AI API integration
├── types.ts             # TypeScript definitions
├── constants.ts         # App configuration
├── App.tsx              # Main application
└── index.tsx            # Entry point
```

---

## 🌈 Accessibility Features

NeuroBridge is built with **WCAG 2.1 AA** compliance in mind:

- ♿ **Keyboard Navigation** - Full support for keyboard-only users
- 🎨 **Color Contrast** - 4.5:1 minimum ratio in all modes
- 🔊 **Screen Reader** - Semantic HTML and ARIA labels
- 🌙 **Dark Mode** - Reduced eye strain and energy consumption
- 📱 **Responsive** - Mobile-first design, works on all devices
- 🎯 **Focus Indicators** - Clear visual feedback for navigation

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **🐛 Report Bugs** - Open an issue with detailed reproduction steps
2. **💡 Suggest Features** - Share ideas for new profiles or features
3. **🔧 Submit PRs** - Fork, branch, commit, and create a pull request
4. **📖 Improve Docs** - Help make this README even better

### Development Guidelines

- Follow TypeScript strict mode
- Use semantic commit messages
- Test across different profiles
- Ensure accessibility standards
- Update documentation for new features

---

## 📜 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🔗 Links & Resources

<div align="center">

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Visit_Now-4CAF50?style=for-the-badge)](https://abhijatsarari.github.io/neurobridge/)
[![API Reference](https://img.shields.io/badge/🔌_API-Reference-FF9800?style=for-the-badge)](https://ai.google.dev/gemini-api/docs)

### Learn More About Neurodiversity

- [Understood.org](https://www.understood.org/) - Neurodiversity resources
- [CHADD](https://chadd.org/) - ADHD support and education
- [Autism Society](https://www.autism-society.org/) - Autism awareness
- [International Dyslexia Association](https://dyslexiaida.org/) - Dyslexia resources

</div>

---

<div align="center">

### 💙 Built with love for every learner

**If this project helps even one student, it's a success.**

*Star ⭐ this repo if you believe in accessible education for all!*

---

**Developed by [Abhijat Sarari](https://github.com/ABHIJATSARARI)**

*Building technology that empowers, not excludes.*

</div>
