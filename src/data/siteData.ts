import {
  HardHat,
  Anchor,
  ShieldCheck,
  AlertTriangle,
  Users,
  Cog,
  MessageCircle,
  User,
  Briefcase,
  HelpCircle,
  FileText,
  Gamepad2,
  Construction,
} from 'lucide-react';
import type {
  Sector,
  Stat,
  HSEPoint,
  FAQItem,
  ContactNumber,
  JourneyStep,
  Course,
  Machine,
} from '@/types';
import { Images } from '@/assets/images';

export const SITE_INFO = {
  brand: 'Dzair Formation',
  fullBrand: 'Dzair Formation & Services',
  phone: '0770526454',
  whatsappNumber: '213770526454',
  email: 'Contact@dzair-formation.com',
  address: 'الجزائر',
  socials: {
    facebook: 'https://web.facebook.com/forsa.tech.formations',
    whatsapp: 'https://wa.me/213770526454',
    tiktok: 'https://www.tiktok.com/@dzair.formations',
    instagram: 'https://www.instagram.com/dzair.formations',
  },
} as const;

export const STATS: Stat[] = [
  { id: 1, value: '1200', label: 'ساعة تدريب سنوية', suffix: '+' },
  { id: 2, value: '98', label: 'نسبة النجاح', suffix: '%' },
  { id: 3, value: '24', label: 'آلة ومحاكي', suffix: '' },
  { id: 4, value: '85', label: 'نسبة التوظيف بعد التخرج', suffix: '%' },
];

export const SECTORS: Sector[] = [
  {
    id: 'public-works',
    title: 'الأشغال العمومية والبناء',
    description: 'تدريب مكثف على آلات الحفر والرفع في بيئات عمرانية وصحراوية معقدة.',
    extraDescription:
      'مسار تكويني مخصص لمعدات الأشغال العمومية: رافعات برجية، رافعات مجنزرة، حفارات، وجرافات. يتعلم المتدرب التحكم الدقيق، إجراءات الأمان، قراءة مخططات العمل، والتعامل مع البيئات المعقدة داخل المحاكاة والميدان.',
    icon: HardHat,
    color: 'bg-yellow-600',
    backgroundImage: Images.PublicWorksBg,
    machines: [
      {
        id: 'tracked-excavator',
        name: 'حفّارة مجنزرة',
        shortDescription:
          'تكوين عملي على تشغيل الحفارات المجنزرة في أعمال الحفر العميق والتفريغ داخل الورشات والبيئات الصعبة.',
        imageUrl: Images.TrackedExcavatorImg,
        highlight: 'التحكم الدقيق في الذراع والدلو على تضاريس غير مستقرة',
        longDescription:
          'برنامج تدريبي شامل يغطي تقنيات الحفر المتقدمة، بما في ذلك حفر الخنادق، تسوية الأراضي، والتعامل مع التربة الصخرية والطينية، مع التركيز على التنسيق بين حركة الجنزير ودوران المقصورة.',
        simulatorType: 'Backhoe',
        audience: 'Intermediate',
      },
      {
        id: 'wheel-loader',
        name: 'لودر بعجلات',
        shortDescription:
          'مناولة ونقل المواد الردمية بسرعة وكفاءة، مع التحكم في الرفع والتفريغ داخل المساحات الضيقة.',
        imageUrl: Images.WheelLoaderImg,
        highlight: 'التوازن أثناء الرفع والمناورة تحت الحمولة',
        longDescription:
          'تعلم فنون المناورة باللودر ذي العجلات، بدءاً من تحميل الشاحنات بدقة وسرعة، وصولاً إلى إدارة مخزون المواد الأولية في المحاجر ومواقع البناء وتقنيات القيادة الاقتصادية.',
        simulatorType: 'Other',
        audience: 'Intermediate',
      },
      {
        id: 'backhoe-loader',
        name: 'الحفار الخلفي (Retro-Chargeur)',
        highlight: 'التحكم الدقيق في الذراع والدلو على تضاريس غير مستقرة',
        shortDescription:
          'تكوين متكامل على قيادة وتشغيل الحفار الخلفي لتدريب المبتدئين والمحترفين على الحفر والتحميل.',
        longDescription:
          'برنامج تدريب شامل على الحفار الخلفي (Retro-Chargeur) للمبتدئين والمشغلين ذوي الخبرة، يركز على استقرار المركبة، والعمل في ظروف الرؤية المنخفضة، وأعمال الردم والتسوية وحفر الخنادق بدقة وإنتاجية عالية.',
        simulatorType: 'Backhoe',
        audience: 'Professional',
        imageUrl: Images.BackhoeLoaderImg,
      },
    ],
  },
  {
    id: 'mining',
    title: 'المناجم والمحاجر',
    description: 'التعامل مع المعدات الثقيلة التي تتطلب دقة متناهية ووعياً عالياً بالسلامة.',
    extraDescription:
      'تدريب على معدات الحفر والاستخراج في المناجم والمحاجر، مع التركيز على العمل في البيئات الخطرة وتحليل المخاطر والتحكم في الآلات الثقيلة تحت الضغط.',
    icon: Cog,
    color: 'bg-stone-700',
    backgroundImage: Images.MiningBg,
    machines: [
      {
        id: 'motor-grader',
        name: 'آلة تسوية الطرق (Niveleuse)',
        highlight: 'تمهيد وتسوية الطرق بدقة عالية',
        shortDescription:
          'برنامج متخصص في قيادة الممهدة لتدريب المبتدئين والمحترفين على أعمال التسوية وتمهيد الطرق.',
        longDescription:
          'دورة احترافية على آلة تسوية الطرق (Motor Grader) تركز على المناورات المعقدة، وإدارة آليات المفصل، والعمل في التضاريس الوعرة بالتنسيق مع الشاحنات القلابة.',
        simulatorType: 'Other',
        audience: 'Professional',
        imageUrl: Images.MotorGraderImg,
      },
      {
        id: 'mining-shovel',
        name: 'حفّارة منجمية (Shovel)',
        shortDescription:
          'تشغيل حفارات التعدين الكبيرة لاقتلاع ونقل الكتل الصخرية بكفاءة وأمان.',
        imageUrl: Images.MiningShovelImg,
        highlight: 'التحكم في الذراع والدلو داخل بيئات ضيقة',
        longDescription:
          'التخصص في تشغيل حفارات التعدين الكبيرة، واستراتيجيات التحميل الفعال للشاحنات المنجمية، وإدارة واجهة الحفر وتقليل زمن الدورة لزيادة الإنتاجية.',
        simulatorType: 'FrontShovel',
        audience: 'Professional',
      },
    ],
  },
  {
    id: 'logistics_port',
    title: 'اللوجستيات والموانئ',
    description: 'السرعة والدقة في نقل الحاويات والبضائع داخل الموانئ والمخازن الكبرى.',
    extraDescription:
      'تكوين متخصص في معدات المناولة داخل الموانئ والمستودعات، من الرافعات الشوكية إلى رافعات الحاويات وتنظيم الحركة وفق بروتوكولات السلامة.',
    icon: Anchor,
    color: 'bg-blue-800',
    backgroundImage: Images.LogisticsBg,
    machines: [
      {
        id: 'forklift',
        name: 'الرافعة الشوكية (Chariot Élévateur)',
        shortDescription: 'المناورة الدقيقة، التكديس العمودي الآمن، وإدارة المخزون.',
        imageUrl: Images.ForkliftImg,
        highlight: 'تحدي المساحات الضيقة',
        longDescription:
          'أساسيات وعمليات الرافعات الشوكية في المستودعات الحديثة، التعامل مع الأحمال غير المستقرة، التكديس في الرفوف العالية، والمناورة في الممرات الضيقة بأمان.',
        simulatorType: 'Other',
        audience: 'Beginner',
      },
      {
        id: 'empty-container',
        name: 'رافعة الحاويات الفارغة',
        shortDescription:
          'تدريب عملي على تشغيل رافعات الحاويات الفارغة داخل ساحات التخزين مع التكديس العالي والمناورة الدقيقة.',
        imageUrl: Images.EmptyContainerImg,
        highlight: 'دقة الاصطفاف وتثبيت الحاوية عند الارتفاع',
        longDescription:
          'احتراف مناولة الحاويات الفارغة في الموانئ الجافة والبحرية، التكديس العمودي المتعدد المستويات، ومراعاة استقرار الأكداس وظروف الرياح.',
        simulatorType: 'Other',
        audience: 'Professional',
      },
    ],
  },
];

export const HSE_POINTS: HSEPoint[] = [
  {
    title: 'السلامة قبل المهارة',
    description: 'نعلمك أن زر التوقف الطارئ أهم من عصا التشغيل.',
    icon: ShieldCheck,
  },
  {
    title: 'محاكاة المخاطر',
    description: 'تدريب افتراضي على الحرائق، الانقلاب، والأحوال الجوية السيئة.',
    icon: AlertTriangle,
  },
  {
    title: 'أخلاقيات المشغل',
    description: 'المسؤولية، الانضباط في المواعيد، والحفاظ على معدات الشركة.',
    icon: Users,
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'هل الشهادة معترف بها من طرف الدولة؟',
    answer: 'نعم، شهاداتنا معتمدة وتؤهلك للعمل مباشرة في كبرى الشركات الوطنية والخاصة.',
  },
  {
    question: 'ليس لدي خبرة سابقة، هل يمكنني التسجيل؟',
    answer: 'بالتأكيد. برامجنا مصممة لتبدأ معك من الصفر حتى الاحتراف.',
  },
  {
    question: 'كم مدة التكوين؟',
    answer: 'تختلف حسب التخصص، وتتراوح عادة بين 5 إلى 20 يوماً للمكثف أو حسب المسار التطبيقي.',
  },
  {
    question: 'هل توفرون الإقامة للقادمين من ولايات أخرى؟',
    answer: 'نعم، لدينا اتفاقيات مع مراكز إيواء قريبة بأسعار مناسبة للمتربصين.',
  },
  {
    question: 'كيف يتم التدريب العملي؟',
    answer: 'نبدأ بالمحاكاة الافتراضية ثم ننتقل للآلات الحقيقية في حقل تجارب مغلق وآمن.',
  },
];

export const CONTACT_NUMBERS: ContactNumber[] = [
  { id: '0', label: 'الإدارة العامة', number: '0770526454', icon: MessageCircle, color: 'text-yellow-400' },
  { id: '1', label: 'قسنطينة - خنشلة', number: '0556584780', icon: HelpCircle, color: 'text-green-400' },
  { id: '2', label: 'قسنطينة', number: '0658220079', icon: User, color: 'text-green-400' },
  { id: '3', label: 'قسنطينة', number: '0799322981', icon: User, color: 'text-blue-400' },
  { id: '4', label: 'خنشلة', number: '0799322981', icon: Briefcase, color: 'text-purple-400' },
  { id: '5', label: 'خنشلة', number: '0555344925', icon: Briefcase, color: 'text-purple-400' },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 1,
    title: 'التسجيل (Dossier)',
    desc: 'قدّم ملفك الإداري. لا يشترط مستوى دراسي عالٍ، الأهم هو الرغبة في التعلم.',
    icon: FileText,
    color: 'bg-slate-700',
  },
  {
    id: 2,
    title: 'المحاكاة (Simulation)',
    desc: 'تعلم أساسيات القيادة، التحكم في الأذرع، والسلامة داخل قمرة قيادة افتراضية.',
    icon: Gamepad2,
    color: 'bg-blue-600',
  },
  {
    id: 3,
    title: 'التطبيق الميداني',
    desc: 'انتقل إلى الآلة الحقيقية في الميدان لترسيخ ما تعلمته في المحاكاة.',
    icon: Construction,
    color: 'bg-yellow-600',
  },
  {
    id: 4,
    title: 'الشهادة والعمل',
    desc: 'احصل على شهادة معتمدة وابدأ مسارك المهني في الشركات الوطنية والخاصة.',
    icon: Briefcase,
    color: 'bg-emerald-600',
  },
];

export const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'دورة قيادة الرافعة الشوكية',
    startDate: 'الدفعة القادمة — كل أسبوع',
    wilaya: 'الجزائر العاصمة',
    academyName: 'أكاديمية الجزائر الكبرى',
    duration: '5 أيام',
    status: 'open',
  },
  {
    id: 'c2',
    title: 'دورة الحفارة الهيدروليكية',
    startDate: 'التسجيل جارٍ',
    wilaya: 'وهران',
    academyName: 'مركز الغرب للتكوين',
    duration: '10 أيام',
    status: 'closing_soon',
  },
  {
    id: 'c3',
    title: 'دورة الشاحنات والآلات المنجمية',
    startDate: 'بداية الشهر المقبل',
    wilaya: 'حاسي مسعود',
    academyName: 'معهد الجنوب للتكوين',
    duration: '15 يوماً',
    status: 'open',
  },
  {
    id: 'c4',
    title: 'دورة الرافعات البرجية',
    startDate: 'يُعلن قريباً',
    wilaya: 'سطيف',
    academyName: 'مدرسة الهضاب العليا',
    duration: 'أسبوعان',
    status: 'full',
  },
];

export const WILAYAS = [
  'أدرار', 'الشلف', 'الأغواط', 'أم البواقي', 'باتنة', 'بجاية', 'بسكرة', 'بشار',
  'البليدة', 'البويرة', 'تمنراست', 'تبسة', 'تلمسان', 'تيارت', 'تيزي وزو', 'الجزائر',
  'الجلفة', 'جيجل', 'سطيف', 'سعيدة', 'سكيكدة', 'سيدي بلعباس', 'عنابة', 'قالمة',
  'قسنطينة', 'المدية', 'مستغانم', 'المسيلة', 'معسكر', 'ورقلة', 'وهران', 'البيض',
  'إليزي', 'برج بوعريريج', 'بومرداس', 'الطارف', 'تندوف', 'تيسمسيلت', 'الوادي', 'خنشلة',
  'سوق أهراس', 'تيبازة', 'ميلة', 'عين الدفلى', 'النعامة', 'عين تموشنت', 'غرداية', 'غليزان',
  'تيميمون', 'برج باجي مختار', 'أولاد جلال', 'بني عباس', 'عين صالح', 'عين قزام',
  'تقرت', 'جانت', 'المغير', 'المنيعة',
] as const;

export const machines: Machine[] = [
  {
    id: 'tracked-excavator',
    name: 'الحفار المجنزر (Pelle sur Chenilles)',
    highlight: 'الحفر العميق والعمل في التضاريس الصعبة',
    shortDescription:
      'برنامج متكامل لتدريب المبتدئين والمحترفين على تشغيل الحفارات المجنزرة في مواقع البناء والأشغال العمومية.',
    longDescription:
      'برنامج تدريبي متسلسل لتعليم المناورات المعقدة خطوة بخطوة، مع التركيز على سلامة المكونات، احترام مناطق الحفر المحددة، تحديد موضع الهيكل والدلو الصحيحين، والوعي بمحيط العمل.',
    simulatorType: 'FrontShovel',
    audience: 'Professional',
    imageUrl: Images.TrackedExcavatorImg,
    gallery: Images.TrackedExcavatorGallery,
    videoUrl: 'https://www.youtube.com/watch?v=W9CkeXCMrq0',
    parallaxAsset: Images.TrackedExcavatorImg,
    showInHomepage: true,
    featured: true,
    durationDays: 10,
    difficultyLevel: 'intermediate',
    skills: [
      'معرفة مكونات الآلة وفحصها قبل التشغيل',
      'كفاءة ودقة الحفر في الخنادق والأساسات',
      'التنسيق بين حركة الذراع والدوران',
      'الامتثال لمعايير السلامة المهنية HSE',
      'التفريغ الدقيق على الشاحنات',
      'المناورة الآمنة في المنحدرات',
    ],
    certificate: true,
    simulationType: 'cockpit',
    suitableForCompanies: true,
    seoTitle: 'تكوين سياقة الحفار المجنزر | Dzair Formation',
    seoDescription:
      'تدريب متقدم على الحفار المجنزر بالمحاكاة والميدان مع شهادة معتمدة.',
  },
  {
    id: 'wheel-excavator',
    name: 'الحفار ذو العجلات (Pelle sur Pneus)',
    highlight: 'التنقل السريع والعمل في المشاريع الحضرية',
    shortDescription:
      'تكوين متخصص على قيادة وتشغيل الحفار ذي العجلات في الورشات الحضرية وشبكات الطرق.',
    longDescription:
      'برنامج تدريبي يركز على المناورات الحضرية الدقيقة، تثبيت الركائز، التحكم في نقطة التوازن، والالتزام بمناطق الحفر المحددة بأعلى درجات الأمان.',
    simulatorType: 'FrontShovel',
    audience: 'Professional',
    imageUrl: Images.WheelExcavatorImg,
    gallery: Images.WheelExcavatorGallery,
    parallaxAsset: Images.WheelExcavatorImg,
    showInHomepage: false,
    featured: false,
    durationDays: 10,
    difficultyLevel: 'intermediate',
    skills: [
      'تشغيل الركائز وتثبيت الآلة',
      'الحفر الدقيق قرب الشبكات الحضرية',
      'التنقل الآمن في مواقع البناء',
      'التحكم في نقطة التوازن والحمولة',
      'الالتزام بقواعد السلامة',
    ],
    certificate: true,
    simulationType: 'cockpit',
    suitableForCompanies: true,
    seoTitle: 'تكوين الحفار ذو العجلات | Dzair Formation',
    seoDescription:
      'تدريب متقدم على الحفار ذي العجلات في الأشغال العمومية والحضرية.',
  },
  {
    id: 'wheel-loader',
    name: 'اللودر بعجلات (Chargeur sur Pneus)',
    shortDescription:
      'مناولة ونقل المواد الردمية بسرعة وكفاءة، مع التحكم في الرفع والتفريغ داخل المساحات الضيقة.',
    imageUrl: Images.WheelLoaderImg,
    highlight: 'التوازن أثناء الرفع والمناورة تحت الحمولة',
    longDescription:
      'تعلم فنون المناورة باللودر ذي العجلات، من تحميل الشاحنات بدقة وسرعة إلى إدارة مخزون المواد الأولية في المحاجر ومواقع البناء والقيادة الاقتصادية.',
    simulatorType: 'Other',
    audience: 'Intermediate',
    gallery: Images.WheelLoaderGallery,
    durationDays: 10,
    certificate: true,
  },
  {
    id: 'backhoe-loader',
    name: 'الحفار الخلفي (Retro-Chargeur)',
    highlight: 'الجمع بين الحفر الخلفي والتحميل الأمامي',
    shortDescription:
      'تكوين شامل على الحفار الخلفي لتدريب المبتدئين والمحترفين على أعمال الحفر والتحميل والتسوية.',
    longDescription:
      'يركز التدريب على استقرار المركبة، العمل بالذراع الخلفي والجرافة الأمامية، الردم والتسوية وحفر الخنادق مع قياس دقة المناورة والإنتاجية.',
    simulatorType: 'Backhoe',
    audience: 'Professional',
    imageUrl: Images.BackhoeLoaderImg,
    gallery: Images.BackhoeLoaderGallery,
    parallaxAsset: Images.BackhoeLoaderImg,
    showInHomepage: true,
    featured: true,
    durationDays: 10,
    difficultyLevel: 'intermediate',
    skills: [
      'استخدام الجرافة الأمامية والذراع الخلفي',
      'المناورة الدقيقة في المساحات الضيقة',
      'الردم والتسوية وحفر الخنادق',
      'تثبيت الركائز الجانبية بأمان',
      'رفع الإنتاجية وتقليل استهلاك الوقود',
    ],
    certificate: true,
    simulationType: 'cockpit',
    suitableForCompanies: true,
    seoTitle: 'تكوين الحفار الخلفي Retro-Chargeur | Dzair Formation',
    seoDescription:
      'تدريب عملي ومحاكاة متقدمة على الحفار الخلفي بأعلى معايير السلامة.',
  },
  {
    id: 'bulldozer',
    name: 'الجرافة (Bulldozer)',
    highlight: 'دفع التربة وتسوية المساحات الكبرى',
    shortDescription:
      'تكوين عملي على تشغيل الجرافة للمبتدئين والمشغلين ذوي الخبرة في أعمال تسوية التربة والمنحدرات.',
    longDescription:
      'يركز التدريب على المناورات المعقدة، التحكم الدقيق في زاوية وارتفاع الشفرة، وفهم التعامل مع التربة الصخرية والمنحدرات بأمان وكفاءة.',
    simulatorType: 'Other',
    audience: 'Professional',
    imageUrl: Images.BulldozerImg,
    parallaxAsset: Images.BulldozerImg,
    showInHomepage: true,
    featured: false,
    durationDays: 10,
    difficultyLevel: 'intermediate',
    skills: [
      'معرفة أنظمة التشغيل والشفرة',
      'المناورة الدقيقة على المنحدرات',
      'ضبط مستوى التسوية والقطع',
      'الصعود والنزول من الناقل (Porte-char) بأمان',
    ],
    certificate: true,
    simulationType: 'cockpit',
    suitableForCompanies: true,
    seoTitle: 'تكوين سياقة الجرافة Bulldozer | Dzair Formation',
    seoDescription:
      'تدريب واقعي على الجرافة لتسوية التربة والعمل الآمن في مواقع البناء.',
  },
  {
    id: 'motor-grader',
    name: 'آلة تسوية الطرق (Niveleuse)',
    highlight: 'تمهيد الطرق وتسوية الطبقات بدقة',
    shortDescription:
      'تدريب متخصص في تشغيل آلة تسوية الطرق لأعمال البنية التحتية وتمهيد المسارات.',
    longDescription:
      'يركز البرنامج على التحكم في المفصل الوسطي والشفرة الدوارة، ضبط الميلان، والعمل في التضاريس الوعرة بالتنسيق مع فريق الطريق.',
    simulatorType: 'Other',
    audience: 'Professional',
    imageUrl: Images.MotorGraderImg,
    gallery: Images.MotorGraderGallery,
    parallaxAsset: Images.MotorGraderImg,
    showInHomepage: false,
    featured: false,
    durationDays: 10,
    difficultyLevel: 'intermediate',
    skills: [
      'التحكم في زاوية الشفرة ودوران التاج',
      'تسوية طبقات الطرق بدقة',
      'استخدام المفصل الوسطي في المنعطفات',
      'قراءة مستويات الميلان والأرض',
    ],
    certificate: true,
    simulationType: 'cockpit',
    suitableForCompanies: true,
    seoTitle: 'تكوين آلة تسوية الطرق Niveleuse | Dzair Formation',
    seoDescription:
      'تدريب متقدم على آلة تسوية الطرق لأشغال البناء والطرقات.',
  },
  {
    id: 'forklift',
    name: 'الرافعة الشوكية (Chariot Élévateur)',
    highlight: 'المناولة الآمنة داخل المستودعات والمصانع',
    shortDescription:
      'تدريب السائقين على المناولة الآمنة والفعالة، التكديس العمودي، والقيادة داخل الممرات الضيقة.',
    longDescription:
      'برنامج يشمل وحدات الرافعة الشوكية المتوازنة ورافعة الوصول، ويركز على التعامل مع العوائق، قراءة مخططات الحمولة (RCI)، والوقاية من الحوادث داخل المخازن.',
    simulatorType: 'Other',
    audience: 'Professional',
    imageUrl: Images.ForkliftImg,
    gallery: Images.ForkliftGallery,
    parallaxAsset: Images.ForkliftImg,
    showInHomepage: true,
    featured: true,
    durationDays: 7,
    difficultyLevel: 'beginner',
    skills: [
      'المناورة الآمنة في الممرات الضيقة',
      'قراءة مخططات سعة الحمولة (RCI)',
      'توازن الشوكة والأحمال المرتفعة',
      'التقاط ووضع البضائع بدقة',
      'الامتثال لمعايير السلامة اللوجستية',
    ],
    certificate: true,
    simulationType: 'hybrid',
    suitableForCompanies: true,
    seoTitle: 'تكوين سياقة الرافعة الشوكية | Dzair Formation',
    seoDescription:
      'تدريب معتمد على الرافعة الشوكية للمستودعات والوحدات الصناعية.',
  },
  {
    id: 'empty-container',
    name: 'رافعة الحاويات الفارغة',
    shortDescription:
      'تدريب عملي على تشغيل رافعات الحاويات الفارغة داخل ساحات التخزين، مع التركيز على التكديس العالي والمناورة الدقيقة.',
    imageUrl: Images.EmptyContainerImg,
    gallery: Images.EmptyContainerGallery,
    highlight: 'دقة الاصطفاف وتثبيت الحاوية عند الارتفاع',
    longDescription:
      'احتراف مناولة الحاويات الفارغة في الموانئ الجافة والبحرية، مع التركيز على سرعة المناولة والتكديس العمودي واستقرار الأكداس.',
    simulatorType: 'Other',
    audience: 'Professional',
    durationDays: 10,
    certificate: true,
  },
  {
    id: 'mining-shovel',
    name: 'حفّارة منجمية (Shovel)',
    shortDescription:
      'تشغيل حفارات التعدين الكبيرة لاقتلاع ونقل الكتل الصخرية بكفاءة وأمان.',
    imageUrl: Images.MiningShovelImg,
    gallery: Images.MiningShovelGallery,
    highlight: 'التحكم في الذراع والدلو داخل بيئات ضيقة',
    longDescription:
      'التخصص في تشغيل حفارات التعدين الكبيرة، استراتيجيات التحميل الفعال للشاحنات المنجمية، وإدارة واجهة الحفر لزيادة الإنتاجية.',
    simulatorType: 'FrontShovel',
    audience: 'Professional',
    durationDays: 15,
    certificate: true,
  },
];
