import { ResearchData } from '../models/research.model';

export const RESEARCH_DATA: ResearchData = {
  title: {
    en: 'Towards more reliable Arabic AI.',
    ar: 'نحو ذكاء اصطناعي عربي أكثر موثوقية.',
  },

  description: {
    en: 'My master’s research explores the factual reliability of Arabic language models, focusing on hallucination detection and factual answer selection.',
    ar: 'يركز بحثي في الماجستير على موثوقية المعلومات التي تقدمها النماذج اللغوية باللغة العربية، من خلال اكتشاف الهلوسة وانتقاء الإجابات الصحيحة من الناحية الواقعية.',
  },

  topics: [
    {
      en: 'Arabic NLP',
      ar: 'معالجة اللغة العربية',
    },
    {
      en: 'Large Language Models',
      ar: 'النماذج اللغوية الكبيرة',
    },
    {
      en: 'Hallucination Detection',
      ar: 'اكتشاف الهلوسة',
    },
    {
      en: 'Factual Answer Selection',
      ar: 'انتقاء الإجابات الصحيحة',
    },
  ],

  website: 'https://mahmoud-research.vercel.app/',
  journal: 'https://mahmoud-research.vercel.app/journal',
  github: 'https://github.com/MahmoudMo99/research-journey',
};
