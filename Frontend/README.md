# HireReady AI

GenAI-powered adaptive placement preparation platform built modularly using **HTML5**, **CSS3**, and **vanilla JavaScript**.

## Project Structure

```text
Project/
├── index.html              # HireReady AI Landing Page
├── README.md               # Project architecture guide
├── assets/
│   ├── icons/              # SVG icons for UI and module cards
│   └── images/
│       └── hero-illustration.svg # Futuristic AI & student hero visual
├── css/
│   ├── variables.css       # Design tokens (dark navy #030712, purple/blue neon gradients)
│   ├── global.css          # Reset, base typography, glass cards, neon buttons
│   ├── landing.css         # Landing page styles (navbar, hero, stats, features, modal)
│   ├── auth.css            # Login & Registration glassmorphism form styles
│   ├── dashboard.css       # Student Dashboard sidebar, header, stats, chart & panels
│   ├── company-prep.css    # Company directory cards, filters & 7-section detail styles
│   ├── aptitude.css        # Aptitude category cards, quiz interface & results styles
│   ├── technical-prep.css  # Technical subjects, topic cards, code blocks & MCQ quiz styles
│   ├── dsa-coding.css      # Dark IDE layout, Monaco host, filters & progress styles
│   ├── mock-interview.css  # Interview-room, voice UI, simulated feedback & report styles
│   ├── layout.css          # App shell layout for upcoming internal pages
│   └── components/         # Styles for reusable components and feature modules
├── js/
│   ├── main.js             # App entry point, global namespace, navbar menu & toast helper
│   ├── utils/
│   │   └── validation.js   # Reusable email/field validation & password toggle helpers
│   └── modules/
│       ├── landing.js        # Landing page interactions (scroll reveal, counters, demo modal)
│       ├── login.js          # Login validation, Remember Me & Forgot Password demo
│       ├── register.js       # Registration validation & password strength meter
│       ├── dashboard.js      # Student Dashboard rendering, Chart.js & interactions
│       ├── company-prep.js   # Company search, filtering, selection & progress tracking
│       ├── aptitude.js       # Aptitude quiz navigation, timer, review & scoring
│       ├── technical-prep.js # Technical subject search, topic progress & MCQ scoring
│       ├── dsa-coding.js     # DSA IDE, Monaco Editor, multi-filtering & demo Run/Submit
│       └── mock-interview.js # Mock interview setup, timer, voice input & simulated report
├── data/
│   ├── dashboard-data.js      # Dummy student dashboard metrics, goals, activity & chart data
│   ├── companies-data.js      # Dummy data for 8 target companies & categorized questions
│   ├── aptitude-data.js       # Dummy aptitude questions (4 categories × 6 questions)
│   ├── technical-data.js      # Sample technical subjects (12 subjects across 3 categories)
│   ├── dsa-data.js            # Sample DSA problems across 13 topics (Java/Python/C++)
│   └── mock-interview-data.js # Sample interview questions & keyword follow-up prompts
└── pages/
    ├── login.html          # Student Login page
    ├── register.html       # Student Registration page
    ├── dashboard.html      # Student Dashboard page
    ├── company-prep.html   # Company Preparation directory & detail page
    ├── aptitude.html       # Aptitude Practice & Quiz page
    ├── technical-prep.html # Technical Preparation learning & quiz page
    ├── dsa-coding.html     # DSA & Coding Practice IDE page
    └── mock-interview.html # AI Mock Interview Room & Report page
```

## Planned Modules (Step-by-Step)
1. **Dashboard & Core Components**
2. **Company-Specific Preparation**
3. **Aptitude Practice**
4. **Technical Learning**
5. **DSA & Coding**
6. **AI Tutoring**
7. **Resume Analysis**
8. **AI Mock Interviews**
