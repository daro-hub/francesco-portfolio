export const en = {
  nav: {
    about: "About",
    amuseApp: "amuseapp",
    projects: "Projects",
    experience: "Experience",
    education: "Education",
    contact: "Contact",
  },
  hero: {
    statement: "I build across the whole stack, from payment terminals to language models.",
    seeking: "Looking for an on-site Erasmus+ traineeship in 2026–27, anywhere in Europe: AI engineering, full-stack or IoT.",
    ctaResume: "See CV",
    emailMe: "Email me",
    linkedin: "LinkedIn",
    github: "GitHub",
    email: "Email",
    phone: "Phone",
    photoComingSoon: "Photo coming soon",
    bar: {
      open: "Open to Erasmus+ 2026–27",
      scroll: "Scroll",
    },
    // Il "concetto" della pagina: lo stack intero, dall'hardware al modello.
    // Ogni livello dice solo cose già nei contenuti (content.ts).
    stackLabel: "The stack I work across",
    stack: [
      {
        id: "ai",
        name: "AI",
        note: "Second Brain, Longevity and Scolastica: RAG, agents with human approval, evals.",
        tech: ["Claude Agent SDK", "OpenAI", "pgvector", "MCP"],
      },
      {
        id: "mobile",
        name: "Mobile",
        note: "Features for the visitor companion app on iOS and Android.",
        tech: ["React Native", "Expo"],
      },
      {
        id: "web",
        name: "Web",
        note: "The backoffice console where curators run their museums, and the visitor webapp.",
        tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      },
      {
        id: "backend",
        name: "Backend",
        note: "APIs, payments, audio generation and the automations behind them.",
        tech: ["Xano", "Supabase", "FastAPI", "Stripe", "AWS"],
      },
      {
        id: "hardware",
        name: "Hardware",
        note: "Android kiosk software for museum ticket totems, talking to payment terminals.",
        tech: ["Kotlin", "Android", "Bluetooth LE"],
      },
    ],
  },
  about: {
    title: "About",
    heading: ["Across the whole stack,", "and the hardware under it."],
    whoAmI: "Who I am",
    whatIDo: "What I do",
    lookingFor: "What I'm looking for",
    skillsTitle: "Technical skills",
  },
  amuseApp: {
    title: "amuseapp",
    heading: ["Four products in production,", "end to end."],
  },
  projects: {
    title: "Projects",
    heading: ["Built on my own,", "from idea to deploy."],
    viewDetails: "View project",
    caseStudy: "Read the case study",
    spotlight: "Flagship project",
    empty: "Featured projects coming soon.",
    backToProjects: "Back to projects",
    concept: "The idea",
    highlights: "What it does",
    highlightsHeading: ["What it does,", "piece by piece."],
    nextProject: "Next project",
    role: "My role",
    liveDemo: "Live demo",
    source: "Source",
    chat: {
      title: "Aira",
      badge: "Example chat",
      typing: "Aira is typing",
      // Conversazione d'esempio: mostra due funzioni reali (agenda dal
      // calendario e dai dati di salute, modifica di un evento).
      messages: [
        { from: "me", text: "What's tomorrow looking like?" },
        {
          from: "aira",
          text: "Two lectures in the morning, a call at 15:00 and leg day at 18:30. You slept under six hours, so maybe keep the gym light.",
          sources: ["Calendar", "Apple Health", "Workouts"],
        },
        { from: "me", text: "Move the gym to 19:00" },
        { from: "aira", text: "Done, it's at 19:00 now. Nothing else clashes.", sources: ["Calendar"] },
      ],
    },
  },
  experience: {
    title: "Experience",
    heading: ["From the workshop floor", "to production code."],
    present: "Present",
  },
  education: {
    title: "Education",
    heading: ["Computer Science in Udine,", "finishing in 2027."],
    languagesTitle: "Languages",
    volunteerTitle: "Volunteer experience",
  },
  contact: {
    heading: ["Have a traineeship in mind?", "Let's talk."],
    copy: "Copy",
    copied: "Copied",
    backToTop: "Back to top",
  },
  cv: {
    download: "Download PDF",
    downloading: "Preparing PDF…",
    back: "Close",
  },
  notFound: {
    sign: "Error 404",
    heading: ["This page", "isn't here."],
    text: "The link may be old, or the page moved. Everything else is on the home page.",
    home: "Back to the home page",
  },
} as const;

export type Dictionary = typeof en;
