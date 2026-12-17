import { PortfolioProject } from '../models/project.model';
import { RESEARCH_DATA } from './research.data';
export const PROJECTS: readonly PortfolioProject[] = [
  {
    id: 'qurb',
    title: {
      en: 'Qurb | قُرب',
      ar: 'قُرب | Qurb',
    },
    category: {
      en: 'Angular · PWA',
      ar: 'Angular · PWA',
    },
    description: {
      en: 'An Arabic-first Islamic PWA featuring Madinah Mushaf Quran reading with offline support, prayer times, azkar, hadith collections, daily Wird tracking, and personal favorites.',
      ar: 'تطبيق إسلامي عربي PWA يضم قراءة القرآن من مصحف المدينة مع دعم العمل دون اتصال، ومواقيت الصلاة، والأذكار، والأحاديث، والورد اليومي، والمفضلة.',
    },
    image: '/images/projects/qurb.png',
    skills: [
      'Angular 22',
      'TypeScript',
      'PWA',
      'Signals',
      'RxJS',
      'RTL',
      'Service Worker',
      'Offline Support',
    ],
    github: 'https://github.com/MahmoudMo99/qurb',
    live: 'https://qurb-islamic.vercel.app/home',
  },
  {
    id: 'air2app',
    title: {
      en: 'Air2App',
      ar: 'Air2App',
    },
    category: {
      en: 'Gesture-Powered Studio',
      ar: 'استوديو تفاعلي بإيماءات اليد',
    },
    description: {
      en: 'A gesture-powered creative studio with real-time hand tracking, shape recognition, interactive Canvas objects, physics, and a camera-free demo.',
      ar: 'استوديو إبداعي تفاعلي يعتمد على تتبّع حركة اليد للرسم في الهواء، والتعرّف على الأشكال وتحريكها وتدويرها، مع مؤثرات فيزيائية وتجربة بدون كاميرا.',
    },
    image: '/images/projects/air2app.png',
    skills: [
      'Angular 22',
      'TypeScript',
      'MediaPipe',
      'Canvas API',
      'Gesture Recognition',
      'Signals',
      'Physics',
      'SCSS',
    ],
    github: 'https://github.com/MahmoudMo99/air2app',
    live: 'https://air2app.vercel.app/',
  },
  {
    id: 'retailOps',
    title: {
      en: 'RetailOps Admin Dashboard',
      ar: 'RetailOps Admin Dashboard',
    },
    category: {
      en: 'Operations Dashboard',
      ar: 'لوحة إدارة وتشغيل',
    },
    description: {
      en: 'An Angular operations dashboard with authentication, permission-based RBAC, data management workflows, analytics, localization, and responsive RTL support.',
      ar: 'لوحة عمليات مبنية باستخدام Angular تشمل Authentication ونظام صلاحيات RBAC وإدارة البيانات والتحليلات ودعم اللغات وواجهات RTL المتجاوبة.',
    },
    image: '/images/projects/retail-ops.png',
    skills: [
      'Angular 22',
      'TypeScript',
      'RxJS',
      'PrimeNG',
      'REST APIs',
      'RBAC',
      'Chart.js',
      'i18n & RTL',
    ],
    github: 'https://github.com/MahmoudMo99/retail-ops',
    live: 'https://retail-ops-sigma.vercel.app/',
  },
  {
    id: 'touche',
    title: {
      en: 'Touché de Gateau',
      ar: 'Touché de Gateau',
    },
    category: {
      en: 'Arabic E-Commerce',
      ar: 'متجر إلكتروني عربي',
    },
    description: {
      en: 'A responsive Arabic RTL e-commerce frontend covering product discovery, filtering, cart and checkout flows, feature-based architecture, and Signals-driven state.',
      ar: 'واجهة متجر إلكتروني عربية وRTL تشمل استعراض المنتجات والفلترة والسلة والـ Checkout، مع Feature-Based Architecture وإدارة للحالة باستخدام Signals.',
    },
    image: '/images/projects/touche-de-gateau.png',
    skills: [
      'Angular 20',
      'TypeScript',
      'Signals',
      'Reactive Forms',
      'SCSS',
      'Angular Router',
      'RTL',
      'Local Storage',
    ],
    github: 'https://github.com/MahmoudMo99/touche-de-gateau-demo',
    live: 'https://touche-de-gateau-demo.vercel.app/',
  },
  {
    id: 'nova',
    title: {
      en: 'Nova AI Learning Assistant',
      ar: 'Nova AI Learning Assistant',
    },
    category: {
      en: 'AI · Full Stack',
      ar: 'AI · Full Stack',
    },
    description: {
      en: 'A full-stack AI learning assistant with Gemini response streaming, multi-turn conversations, Markdown rendering, local chat history, and a responsive Angular interface.',
      ar: 'مساعد تعليمي Full Stack مدعوم بالذكاء الاصطناعي مع Streaming لاستجابات Gemini، ومحادثات متعددة الرسائل، ودعم Markdown، وحفظ سجل المحادثات، وواجهة Angular متجاوبة.',
    },
    image: '/images/projects/nova-ai.png',
    skills: [
      'Angular',
      'TypeScript',
      'Node.js',
      'Express.js',
      'Gemini API',
      'Streaming',
      'REST APIs',
      'Markdown',
    ],
    github: 'https://github.com/MahmoudMo99/nova-ai',
  },
  {
    id: 'housing',
    title: {
      en: 'University Campus Housing Management',
      ar: 'University Campus Housing Management',
    },
    category: {
      en: 'Full Stack',
      ar: 'Full Stack',
    },
    description: {
      en: 'A university housing management system covering student workflows, room selection, availability, violations, reporting, and administrative operations.',
      ar: 'نظام لإدارة المدن الجامعية يغطي إجراءات الطلاب واختيار الغرف والتوافر والمخالفات والتقارير وعمليات الإدارة.',
    },
    image: '/images/projects/madina.jpg',
    skills: ['Angular', '.NET', 'SQL Server', 'REST APIs'],
    live: 'http://193.227.49.104/madina/login',
    video:
      'https://drive.google.com/file/d/1MvZCvKK9nqqJO3jpELBa6q4r7aUjEGPk/view?usp=sharing',
  },

  {
    id: 'researchJourney',
    title: {
      en: 'Research Journey',
      ar: 'Research Journey',
    },
    category: {
      en: 'Academic Platform · Angular',
      ar: 'منصة أكاديمية · Angular',
    },
    description: {
      en: 'A bilingual academic platform for documenting my master’s research through an interactive timeline, research journal, milestones, and structured research content. Built with feature-based architecture, lazy-loaded routes, RTL support, theme management, and SEO.',
      ar: 'منصة أكاديمية ثنائية اللغة لتوثيق رحلتي البحثية في الماجستير، من خلال خط زمني تفاعلي ويوميات بحثية ومراحل الإنجاز. تعتمد على بنية برمجية منظمة وLazy Loading ودعم RTL وإدارة الثيمات وتحسين محركات البحث.',
    },
    image: '/images/projects/research-journey.png',
    skills: [
      'Angular 22',
      'TypeScript',
      'Signals',
      'RxJS',
      'Lazy Loading',
      'Feature-Based Architecture',
      'i18n & RTL',
      'SEO',
      'SCSS',
    ],
    github: RESEARCH_DATA.github,
    live: RESEARCH_DATA.website,
  },
];
