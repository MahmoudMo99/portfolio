import { AboutData } from '../models/about.model';

export const ABOUT_DATA: AboutData = {
  story: {
    title: {
      en: 'Engineering with purpose.',
      ar: 'هندسة برمجية ذات هدف.',
    },
    paragraphs: [
      {
        en: "I'm a Software Engineer specializing in Angular development, with a strong interest in frontend architecture, product thinking, and artificial intelligence.",
        ar: 'أنا مهندس برمجيات متخصص في تطوير تطبيقات Angular، ولدي اهتمام ببنية تطبيقات الواجهات الأمامية، وفهم المنتجات الرقمية، والذكاء الاصطناعي.',
      },
      {
        en: "Alongside software development, I teach at the Information Technology Institute (ITI) and pursue my master's degree in Computer Science, combining engineering practice with academic research.",
        ar: 'إلى جانب تطوير البرمجيات، أعمل مدربًا بمعهد تكنولوجيا المعلومات (ITI)، وأواصل دراسة الماجستير في علوم الحاسب، جامعًا بين الممارسة الهندسية والبحث الأكاديمي.',
      },
    ],
  },

  principles: [
    {
      id: 'structure',
      title: {
        en: 'Clean and maintainable architecture',
        ar: 'بنية برمجية منظمة وقابلة للصيانة',
      },
    },
    {
      id: 'product',
      title: {
        en: 'Product-oriented thinking',
        ar: 'التفكير من منظور المنتج',
      },
    },
    {
      id: 'experience',
      title: {
        en: 'Built for real-world use',
        ar: 'تطوير يراعي الاستخدام الفعلي',
      },
    },
  ],

  education: [
    {
      id: 'master',
      date: {
        en: '2025 — Present',
        ar: '2025 — حتى الآن',
      },
      title: {
        en: "Master's in Computer Science",
        ar: 'ماجستير في علوم الحاسب',
      },
      details: [
        {
          en: 'Faculty of Computers and Information',
          ar: 'كلية الحاسبات والمعلومات',
        },
        {
          en: 'Assiut University',
          ar: 'جامعة أسيوط',
        },
      ],
    },
    {
      id: 'iti',
      date: {
        en: '12/2024 — 05/2025',
        ar: '12/2024 — 05/2025',
      },
      title: {
        en: 'Intensive Training Program — MEARN Stack',
        ar: 'برنامج التدريب المكثف — MEARN Stack',
      },
      details: [
        {
          en: 'Full-Stack Web Development',
          ar: 'تطوير تطبيقات الويب المتكاملة',
        },
        {
          en: 'Information Technology Institute (ITI)',
          ar: 'معهد تكنولوجيا المعلومات (ITI)',
        },
      ],
    },
    {
      id: 'bachelor',
      date: {
        en: '2020 — 2024',
        ar: '2020 — 2024',
      },
      title: {
        en: "Bachelor's Degree in Computers & Information",
        ar: 'بكالوريوس الحاسبات والمعلومات',
      },
      details: [
        {
          en: 'Computer Science Department',
          ar: 'قسم علوم الحاسب',
        },
        {
          en: 'South Valley University',
          ar: 'جامعة جنوب الوادي',
        },
      ],
    },
  ],
};
