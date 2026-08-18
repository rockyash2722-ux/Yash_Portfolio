# Yash Chaudhary — Personal Portfolio

A modern, high-performance developer portfolio website built for **Yash Chaudhary**, 3rd-Year B.Tech Computer Science & Engineering (AI-ML) student at **GLA University**.

Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio.

### 3. Build for Production
```bash
npm run build
npm run start
```

---

## 📁 Project Structure

```
Portfolio/
├── app/
│   ├── layout.tsx         # Root layout with SEO and metadata
│   ├── page.tsx           # Assembled portfolio page
│   └── globals.css        # Tailwind directives and custom animations
├── components/
│   ├── Navbar.tsx         # Sticky glassmorphism navigation
│   ├── Hero.tsx           # Hero section with interactive AI node visual
│   ├── About.tsx          # Academic overview and goals
│   ├── Skills.tsx         # Verified skills and pipeline
│   ├── Education.tsx      # Timeline for GLA University, 12th & 10th
│   ├── Projects.tsx       # Reusable project card architecture & empty state
│   ├── Experience.tsx     # Conditional experience component
│   ├── Certifications.tsx # Conditional certifications component
│   ├── Achievements.tsx   # Conditional achievements component
│   ├── CodingProfiles.tsx # Dynamic coding platform links
│   ├── Contact.tsx        # Email contact and direct message handler
│   ├── Footer.tsx         # Brand footer with copyright
│   └── MouseGlow.tsx      # Subtle ambient cursor trail
├── data/
│   └── portfolio.ts       # Centralized portfolio data
├── public/
│   ├── images/            # Project screenshots and assets
│   └── resume/            # Future resume PDF placement
├── package.json
└── tsconfig.json
```

---

## 🛠️ How to Update Information

All personal details, skills, education, projects, certifications, and coding profiles are managed centrally in:
👉 [`data/portfolio.ts`](data/portfolio.ts)

### Adding a Project
To add a new project, edit `portfolio.projects` in `data/portfolio.ts`:
```ts
projects: [
  {
    id: "project-1",
    title: "AI Voice Assistant",
    description: "Desktop assistant capable of voice recognition and command execution.",
    problem: "Automates repetitive desktop actions using speech processing.",
    technologies: ["Python", "MySQL"],
    features: [
      "Speech-to-text recognition",
      "Automated system commands",
      "Query logging with MySQL"
    ],
    github: "https://github.com/your-username/assistant",
    liveDemo: "",
    image: "/images/assistant.png"
  }
]
```

### Adding Your Resume
1. Place your PDF in `public/resume/resume.pdf`
2. Update `resumeUrl: "/resume/resume.pdf"` in `data/portfolio.ts`
3. The **Download Resume** button will appear automatically on the hero section.

---

## 📬 Contact
- **Email:** [yashchaudhary2726@gmail.com](mailto:yashchaudhary2726@gmail.com)
- **Institution:** GLA University, B.Tech CSE (AI-ML)
