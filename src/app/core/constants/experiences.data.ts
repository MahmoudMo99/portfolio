import { WorkExperience } from '../models/experience.model';

export const EXPERIENCES: readonly WorkExperience[] = [
  {
    id: 'iti',
    title: {
      en: 'External Instructor',
      ar: 'External Instructor',
    },
    organization: {
      en: 'Information Technology Institute (ITI)',
      ar: 'معهد تكنولوجيا المعلومات ITI',
    },
    date: {
      en: '07/2025 — Present',
      ar: '07/2025 — حتى الآن',
    },
    type: {
      en: 'Part-Time',
      ar: 'Part-Time',
    },
    current: true,
    descriptions: [
      {
        en: 'Deliver hands-on web development training across the MEARN Stack, including Angular, React, Node.js, Express.js, MongoDB, HTML, CSS, and JavaScript.',
        ar: 'أقدم تدريبًا عمليًا في تطوير الويب عبر تقنيات MEARN Stack، بما يشمل Angular وReact وNode.js وExpress.js وMongoDB وHTML وCSS وJavaScript.',
      },
      {
        en: 'Mentor trainees through projects, debugging, code reviews, and practical implementation of web application features.',
        ar: 'أرشد المتدربين خلال المشاريع والـ debugging ومراجعة الكود والتطبيق العملي لخصائص تطبيقات الويب.',
      },
    ],
  },
  {
    id: 'educationPlatform',
    title: {
      en: 'Freelance Angular Developer',
      ar: 'Freelance Angular Developer',
    },
    organization: {
      en: 'Confidential Client',
      ar: 'عميل خاص',
    },
    date: {
      en: '08/2026',
      ar: '08/2026',
    },
    type: {
      en: 'Online Examination Platform',
      ar: 'منصة امتحانات ومحاكاة',
    },
    descriptions: [
      {
        en: 'Developed the complete Angular frontend for an Online Examination & Mock Exam Platform, covering admin dashboards, subject and exam management, and student examination workflows.',
        ar: 'طورت واجهة Angular بالكامل لمنصة Online Examination وMock Exams، تشمل لوحات الإدارة وإدارة المواد والامتحانات وتدفقات أداء الطلاب للامتحانات.',
      },
      {
        en: 'Implemented exam simulations and attempt management interfaces, reusable Angular components, Reactive Forms, routing, and REST API integration with a .NET backend.',
        ar: 'نفذت واجهات محاكاة الامتحانات وإدارة المحاولات، ومكونات Angular قابلة لإعادة الاستخدام، وReactive Forms وRouting والتكامل مع REST APIs وBackend مبني باستخدام .NET.',
      },
    ],
  },
  {
    id: 'webflow',
    title: {
      en: 'Freelance Webflow Developer',
      ar: 'Freelance Webflow Developer',
    },
    organization: {
      en: 'Mostaql',
      ar: 'مستقل',
    },
    date: {
      en: '12/2025 — 01/2026',
      ar: '12/2025 — 01/2026',
    },
    type: {
      en: 'Website Enhancement',
      ar: 'تطوير وتحسين موقع',
    },
    descriptions: [
      {
        en: 'Redesigned and enhanced a Webflow website, improving UI/UX, mobile responsiveness, and on-page SEO across key pages.',
        ar: 'أعدت تصميم وتحسين موقع Webflow مع تطوير تجربة المستخدم والتجاوب على الموبايل وتحسين الـ On-Page SEO في الصفحات الرئيسية.',
      },
      {
        en: 'Improved layout structure, spacing, typography, navigation, CTA behavior, and overall visual consistency.',
        ar: 'حسّنت بنية الصفحات والمسافات والخطوط والتنقل وسلوك الـ CTAs والاتساق البصري للموقع.',
      },
    ],
  },
  {
    id: 'eyouth',
    title: {
      en: 'Freelancing Coach — Software Development',
      ar: 'Freelancing Coach — Software Development',
    },
    organization: {
      en: 'EYouth',
      ar: 'EYouth',
    },
    date: {
      en: '10/2024 — 04/2025',
      ar: '10/2024 — 04/2025',
    },
    type: {
      en: 'DEPI Initiative',
      ar: 'مبادرة DEPI',
    },
    descriptions: [
      {
        en: 'Mentored participants in freelancing, portfolio building, client communication, project presentation, and preparation for freelance opportunities.',
        ar: 'أرشدت المشاركين في العمل الحر وبناء الـ Portfolio والتواصل مع العملاء وعرض المشاريع والاستعداد لفرص Freelance.',
      },
      {
        en: 'Provided practical mentoring and career guidance as part of the Digital Egypt Pioneers Initiative (DEPI).',
        ar: 'قدمت إرشادًا عمليًا ومهنيًا ضمن مبادرة رواد مصر الرقمية DEPI.',
      },
    ],
  },
  {
    id: 'booking',
    title: {
      en: 'Freelance Angular Developer',
      ar: 'Freelance Angular Developer',
    },
    organization: {
      en: 'Mostaql',
      ar: 'مستقل',
    },
    date: {
      en: '11/2024 — 01/2025',
      ar: '11/2024 — 01/2025',
    },
    type: {
      en: 'Booking Web Application',
      ar: 'تطبيق إدارة حجوزات',
    },
    descriptions: [
      {
        en: 'Developed the frontend of a booking management application covering bookings, services, employees, and availability.',
        ar: 'طورت Frontend لتطبيق إدارة حجوزات يشمل الحجوزات والخدمات والموظفين وإدارة المواعيد المتاحة.',
      },
      {
        en: 'Built responsive Angular interfaces using reusable components, Reactive Forms, routing, guards, interceptors, and REST API integration.',
        ar: 'بنيت واجهات Angular متجاوبة باستخدام مكونات قابلة لإعادة الاستخدام وReactive Forms وRouting وGuards وInterceptors والتكامل مع REST APIs.',
      },
    ],
    reviewLink: 'https://mostaql.com/u/Mahmoud_7oda_9/reviews/8202653',
  },
  {
    id: 'ux',
    title: {
      en: 'Freelance UI/UX & SRS Consultant',
      ar: 'Freelance UI/UX & SRS Consultant',
    },
    organization: {
      en: 'Mostaql',
      ar: 'مستقل',
    },
    date: {
      en: '09/2024',
      ar: '09/2024',
    },
    type: {
      en: 'Documentation & UX Design',
      ar: 'توثيق وتصميم UX',
    },
    descriptions: [
      {
        en: 'Created an SRS document and UX wireframes defining user flows, application screens, and core system requirements.',
        ar: 'أنشأت مستند SRS وUX wireframes لتحديد تدفقات المستخدم وشاشات التطبيق والمتطلبات الأساسية للنظام.',
      },
    ],
    reviewLink: 'https://mostaql.com/u/Mahmoud_7oda_9/reviews/8076027',
  },
];
