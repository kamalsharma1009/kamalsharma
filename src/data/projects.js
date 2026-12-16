export const BUILDING_FLOORS = [
  {
    id: 'second',
    code: 'L-02',
    label: 'SECOND FLOOR — INNOVATION',
    shortLabel: 'SECOND FLOOR',
    subtitle: 'INNOVATION LAB',
    y: 162,
    h: 112,
  },
  {
    id: 'first',
    code: 'L-01',
    label: 'FIRST FLOOR — INTELLIGENCE',
    shortLabel: 'FIRST FLOOR',
    subtitle: 'INTELLIGENCE OPERATIONS',
    y: 286,
    h: 124,
  },
  {
    id: 'ground',
    code: 'L-00',
    label: 'GROUND FLOOR — OPERATIONAL SYSTEMS',
    shortLabel: 'GROUND FLOOR',
    subtitle: 'OPERATIONAL SYSTEMS',
    y: 422,
    h: 138,
  },
  {
    id: 'basement',
    code: 'B-01',
    label: 'BASEMENT — FINANCIAL OPERATIONS',
    shortLabel: 'BASEMENT',
    subtitle: 'FINANCIAL OPERATIONS',
    y: 590,
    h: 106,
  },
];

export const PROJECTS = [
  {
    id: 'op-01',
    number: '01',
    code: 'OP-01',
    title: 'PUNCH-APP',
    subtitle: 'Smart Attendance & Geofencing Platform',
    category: 'Mobile & Web Systems',
    floorId: 'ground',
    floorLabel: 'GROUND FLOOR — OPERATIONAL SYSTEMS',
    roomCode: 'WING G-WEST // BAY 01',
    hotspot: { x: 170, y: 444, w: 120, h: 94 },
    anchor: { x: 230, y: 491 },
    shortDescription:
      'Multi-platform attendance management system with GPS geofencing, selfie verification, and offline sync.',
    overview:
      'Multi-platform attendance solution featuring an employee mobile application and an administrative web dashboard with role-based access for employees, HR, and administrators.',
    problem:
      'Manual and legacy attendance workflows suffer from proxy check-ins, lack of real-time location verification, and connectivity failures in field environments.',
    solution:
      'Engineered a React Native (Expo) mobile app paired with a React.js admin dashboard backed by Firebase Firestore, enforcing GPS geofence boundaries, selfie capture, and offline queueing.',
    architecture:
      'React Native (Expo) Client & React.js Admin Dashboard → Redux Toolkit State & Offline Queue → Firebase Authentication & Cloud Firestore Real-Time Sync.',
    stack: ['React Native', 'Expo', 'React.js', 'Firebase', 'Firestore', 'Redux Toolkit', 'Geofencing'],
    features: [
      'GPS-based attendance with configurable geofencing perimeters',
      'Selfie verification at check-in and check-out',
      'Role-based access control for employees, HR, and administrators',
      'Offline queueing with automatic Firebase Firestore synchronization',
    ],
    githubUrl: 'https://github.com/kamalsharma1009/Punch-App',
    liveUrl: '',
  },
  {
    id: 'op-02',
    number: '02',
    code: 'OP-02',
    title: 'CAFEFLOW',
    subtitle: 'Cafe Management System',
    category: 'Full-Stack Web Platform',
    floorId: 'ground',
    floorLabel: 'GROUND FLOOR — OPERATIONAL SYSTEMS',
    roomCode: 'WING G-EAST // BAY 02',
    hotspot: { x: 830, y: 444, w: 120, h: 94 },
    anchor: { x: 890, y: 491 },
    shortDescription:
      'Full-stack cafe platform with POS billing, inventory management, order tracking, and sales analytics.',
    overview:
      'End-to-end cafe operations platform built with React.js, Node.js, Express.js, and PostgreSQL via Prisma ORM, deployed across Vercel and Railway.',
    problem:
      'Independent cafes often rely on disconnected billing tools and manual stock sheets, causing order delays and inaccurate daily revenue reconciliation.',
    solution:
      'Built a unified POS billing, live order tracking, and inventory management system backed by strongly typed Prisma models and JWT-secured REST APIs.',
    architecture:
      'React.js + Vite + Tailwind CSS Frontend (Vercel) → Express.js REST API + JWT Auth (Railway) → PostgreSQL + Prisma ORM.',
    stack: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'JWT'],
    features: [
      'Fast POS billing workflow with order status tracking',
      'Inventory management and item stock updates',
      'Administrative dashboards with sales reports and analytics',
      'JWT-authenticated backend APIs with Prisma ORM',
    ],
    githubUrl: 'https://github.com/kamalsharma1009/Cafe-Management-System',
    liveUrl: '',
  },
  {
    id: 'op-03',
    number: '03',
    code: 'OP-03',
    title: 'SLOTIFY',
    subtitle: 'AI Timetable Generator',
    category: 'AI & Optimization',
    floorId: 'first',
    floorLabel: 'FIRST FLOOR — INTELLIGENCE OPERATIONS',
    roomCode: 'WING 1-WEST // BAY 03',
    hotspot: { x: 248, y: 306, w: 112, h: 86 },
    anchor: { x: 304, y: 349 },
    shortDescription:
      'Genetic Algorithm-powered academic timetable optimization system that eliminates scheduling conflicts.',
    overview:
      'AI-based timetable optimization system built with Python and Flask that automatically generates balanced academic schedules while respecting institutional constraints.',
    problem:
      'Constructing conflict-free academic timetables across faculty, rooms, batches, and time slots manually is error-prone and time-consuming.',
    solution:
      'Implemented a Genetic Algorithm solver that iteratively evolves candidate schedules, penalizing clashes and optimizing constraint satisfaction before persisting results via SQLAlchemy.',
    architecture:
      'Flask Web Interface → Genetic Algorithm Constraint Solver Engine → SQLAlchemy ORM → Relational Schedule Database.',
    stack: ['Python', 'Flask', 'SQLAlchemy', 'Genetic Algorithm'],
    features: [
      'Genetic Algorithm-driven automated timetable generation',
      'Hard and soft academic constraint handling',
      'Conflict detection and schedule optimization',
      'Persistent schedule storage via SQLAlchemy',
    ],
    githubUrl: 'https://github.com/kamalsharma1009/timetable-generator',
    liveUrl: '',
  },
  {
    id: 'op-04',
    number: '04',
    code: 'OP-04',
    title: 'MEDISCANAI',
    subtitle: 'Cancer Prediction System',
    category: 'Machine Learning',
    floorId: 'first',
    floorLabel: 'FIRST FLOOR — INTELLIGENCE OPERATIONS',
    roomCode: 'WING 1-EAST // BAY 04',
    hotspot: { x: 760, y: 306, w: 112, h: 86 },
    anchor: { x: 816, y: 349 },
    shortDescription:
      'Academic machine-learning-based cancer prediction workflow integrated into a Django web application.',
    overview:
      'Academic web application exploring machine-learning-based cancer prediction, integrating a trained prediction pipeline directly into a Django web interface.',
    problem:
      'Bridging academic machine learning models with an accessible, structured web workflow for interactive prediction evaluation.',
    solution:
      'Built a Python and Django web application encapsulating data input handling and ML model inference in a clean request-response flow.',
    architecture:
      'Django Views & Templates → Python Preprocessing & ML Inference Pipeline → Structured Prediction Output.',
    stack: ['Python', 'Django', 'Machine Learning'],
    features: [
      'Machine-learning-based prediction workflow',
      'Integrated Django web application interface',
      'Structured academic ML evaluation pipeline',
    ],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'op-05',
    number: '05',
    code: 'OP-05',
    title: 'ATEMATE',
    subtitle: 'AI Food Recommendation Application',
    category: 'Mobile & Generative AI',
    badge: 'PATENT ACCEPTED',
    floorId: 'second',
    floorLabel: 'SECOND FLOOR — INNOVATION LAB',
    roomCode: 'LAB 2-CENTRAL // BAY 05',
    hotspot: { x: 486, y: 178, w: 148, h: 82 },
    anchor: { x: 560, y: 219 },
    shortDescription:
      'AI-powered food recommendation mobile app using React Native, Firebase, and Gemini API (patent accepted).',
    overview:
      'AI-powered food recommendation mobile application delivering personalized meal suggestions through Gemini API integration, Firebase Authentication, and Cloud Firestore.',
    problem:
      'Generic food discovery apps overwhelm users with static menus rather than adapting recommendations to individual preferences.',
    solution:
      'Integrated Google Gemini API with a React Native mobile interface and Firebase backend to generate context-aware, personalized food recommendations.',
    architecture:
      'React Native Mobile App → Firebase Authentication & Firestore → Gemini API Recommendation Engine.',
    stack: ['React Native', 'Firebase', 'Gemini API'],
    features: [
      'Personalized food suggestions powered by Gemini API',
      'Firebase Authentication & Cloud Firestore data layer',
      'Patent application accepted (certificate awaited)',
    ],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'op-06',
    number: '06',
    code: 'OP-06',
    title: 'POULTRY FARM BILLING SYSTEM',
    subtitle: 'Billing & Management Software',
    category: 'Financial & Full-Stack Systems',
    floorId: 'basement',
    floorLabel: 'BASEMENT — FINANCIAL OPERATIONS',
    roomCode: 'VAULT B-01 // BAY 06',
    hotspot: { x: 446, y: 604, w: 228, h: 78 },
    anchor: { x: 560, y: 643 },
    shortDescription:
      'Full-stack billing app with server-side PDF invoices, WhatsApp sharing, and dues tracking.',
    overview:
      'Production-grade billing and ledger management system featuring customer management, automated invoice generation, payment tracking, outstanding dues management, and financial reporting.',
    problem:
      'Manual paper billing in agricultural supply chains leads to calculation errors, duplicate entries, lost invoices, and delayed payment follow-ups.',
    solution:
      'Engineered a full-stack React + Express + PostgreSQL platform with server-side Puppeteer PDF invoices, WhatsApp bill sharing, backend calculation validation, and duplicate-submission protection.',
    architecture:
      'React.js + Tailwind CSS (Vercel) → Express.js + JWT + Puppeteer PDF Engine (Railway) → PostgreSQL + Prisma ORM.',
    stack: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'JWT', 'Puppeteer'],
    features: [
      'Server-side PDF invoice generation via Puppeteer',
      'One-click WhatsApp bill sharing with customers',
      'Backend calculation validation & duplicate-submission protection',
      'Customer ledger, payment tracking, and outstanding dues reporting',
    ],
    githubUrl: 'https://github.com/kamalsharma1009/poultry-farm-billing',
    liveUrl: '',
  },
  {
    id: 'op-07',
    number: '07',
    code: 'OP-07',
    title: 'RESUMEAI',
    subtitle: 'AI Resume Screening & Career Analysis',
    category: 'NLP & Machine Learning',
    floorId: 'second',
    floorLabel: 'SECOND FLOOR — INNOVATION LAB',
    roomCode: 'LAB 2-WEST // BAY 07',
    hotspot: { x: 244, y: 178, w: 122, h: 82 },
    anchor: { x: 305, y: 219 },
    shortDescription:
      'AI-assisted resume screening and career analysis using TF-IDF similarity and NLTK.',
    overview:
      'AI-assisted resume screening and career analysis application using text processing and TF-IDF similarity for job matching and skill-gap insights.',
    problem:
      'Evaluating resume alignment against job descriptions manually is slow and misses structured skill-gap feedback.',
    solution:
      'Built a FastAPI + MySQL + Scikit-learn pipeline using NLTK text preprocessing and TF-IDF cosine similarity to score job match and surface missing skills.',
    architecture:
      'FastAPI REST Service → NLTK Preprocessing + Scikit-learn TF-IDF Vectorizer → MySQL + SQLAlchemy.',
    stack: ['Python', 'FastAPI', 'MySQL', 'SQLAlchemy', 'Scikit-learn', 'NLTK'],
    features: [
      'TF-IDF similarity scoring for resume-to-job matching',
      'Automated skill-gap insights and keyword extraction',
      'FastAPI backend with SQLAlchemy & MySQL persistence',
    ],
    githubUrl: 'https://github.com/kamalsharma1009/ResumeAI',
    liveUrl: '',
  },
  {
    id: 'op-08',
    number: '08',
    code: 'OP-08',
    title: 'MOCKMATE',
    subtitle: 'AI-Powered Mock Interview Platform',
    category: 'Collaborative Generative AI',
    badge: 'COLLABORATIVE PROJECT',
    floorId: 'second',
    floorLabel: 'SECOND FLOOR — INNOVATION LAB',
    roomCode: 'LAB 2-EAST // BAY 08',
    hotspot: { x: 754, y: 178, w: 122, h: 82 },
    anchor: { x: 815, y: 219 },
    shortDescription:
      'Team-built AI mock interview platform with Whisper speech-to-text and Groq Llama 3.1 evaluation.',
    overview:
      'Collaborative team project: AI-powered mock interview platform using Django, Groq API (Llama 3.1) for question generation and answer evaluation, OpenAI Whisper for speech-to-text, and FFmpeg audio normalization. Contributed to backend interview workflows, LLM integration, and audio processing.',
    problem:
      'Candidates practicing technical interviews lack realistic, resume-tailored questioning and structured spoken-response evaluation.',
    solution:
      'Collaborated on a Django platform combining resume-oriented question generation, FFmpeg audio normalization, Whisper transcription, and Groq Llama 3.1 evaluation.',
    architecture:
      'Django Web App → FFmpeg Audio Normalization → OpenAI Whisper STT → Groq API (Llama 3.1) Evaluation.',
    stack: ['Python', 'Django', 'OpenAI Whisper', 'Groq API', 'Llama 3.1', 'FFmpeg'],
    features: [
      'Collaborative team build (hosted under collaborator repository)',
      'Resume-oriented automated interview question generation',
      'Spoken answer transcription via OpenAI Whisper & FFmpeg',
      'LLM-based response evaluation using Groq API (Llama 3.1)',
    ],
    githubUrl: 'https://github.com/parshv09/MockMate',
    liveUrl: '',
  },
];
