import { SkillCategory } from '../models/skill.model';

export const SKILLS: readonly SkillCategory[] = [
  {
    id: 'angular',
    title: {
      en: 'Angular Engineering',
      ar: 'هندسة تطبيقات Angular',
    },
    primary: true,
    items: [
      'Angular',
      'TypeScript',
      'Standalone Components',
      'Signals',
      'RxJS',
      'Reactive Forms',
      'Routing',
      'Guards & Interceptors',
      'Lazy Loading',
      'PWA & Service Workers',
    ],
  },
  {
    id: 'frontend',
    title: {
      en: 'Frontend Foundations',
      ar: 'أساسيات تطوير الواجهات',
    },
    items: [
      'HTML5',
      'CSS3',
      'SCSS',
      'JavaScript ES6+',
      'Responsive Web Design',
      'RTL UI',
      'Bootstrap 5',
    ],
  },
  {
    id: 'interactive',
    title: {
      en: 'UI, Data & Interaction',
      ar: 'الواجهات والبيانات والتفاعل',
    },
    items: ['HTML5 Canvas', 'PrimeNG', 'Chart.js', 'ngx-translate'],
  },
  {
    id: 'backend',
    title: {
      en: 'Backend, APIs & Data',
      ar: 'الأنظمة الخلفية والبيانات',
    },
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      '.NET API Integration',
      'MongoDB',
      'Microsoft SQL Server',
    ],
  },
  {
    id: 'engineering',
    title: {
      en: 'Engineering & Delivery',
      ar: 'هندسة البرمجيات والتنفيذ',
    },
    items: [
      'OOP',
      'Data Structures & Algorithms',
      'Design Patterns',
      'SDLC',
      'Jasmine',
      'Git & GitHub',
      'Postman',
      'Vercel',
      'Figma',
    ],
  },
  {
    id: 'ai',
    title: {
      en: 'AI Integration & Applications',
      ar: 'تكامل الذكاء الاصطناعي وتطبيقاته',
    },
    items: [
      'LLM API Integration',
      'Google Gemini API',
      'AI Response Streaming',
      'Multi-turn Conversations',
      'AI-powered Interfaces',
      'MediaPipe',
      'Hand Tracking',
      'Markdown Rendering',
    ],
  },
];
