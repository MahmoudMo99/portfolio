import { Testimonial } from '../models/testimonial.model';

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: 'booking',
    quote:
      'التعامل كان أكثر من رائع مع المهندس محمود وأبدى فهم كامل لمتطلبات المشروع وكأنه شريك فيه. كان متعاون في كل المراحل ويصلح ويربط كل حاجة انطلبت منه بشكل كامل. تم تسليم المشروع على أكمل وجه والحمدلله.',
    language: 'ar',
    client: {
      en: 'Mostaql Client',
      ar: 'عميل على مستقل',
    },
    project: {
      en: 'Angular Booking Web Application',
      ar: 'تطبيق إدارة حجوزات Angular',
    },
    platform: 'Mostaql',
    rating: 5,
    reviewLink: 'https://mostaql.com/u/Mahmoud_7oda_9/reviews/8202653',
  },
  {
    id: 'srs',
    quote:
      'الف شكر... احترافية في العمل ودقة عالية وسرعة في إنجاز المطلوب مع تقبل التعديلات والاضافات برحابة وتفهم وبإذن الله بداية للتعاون في أعمال قادمة',
    language: 'ar',
    client: {
      en: 'Mostaql Client',
      ar: 'عميل على مستقل',
    },
    project: {
      en: 'UI/UX & SRS Project',
      ar: 'مشروع UI/UX وSRS',
    },
    platform: 'Mostaql',
    rating: 5,
    reviewLink: 'https://mostaql.com/u/Mahmoud_7oda_9/reviews/8076027',
  },
];
