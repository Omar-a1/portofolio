export interface NavItem {
  id: string;
  label: string;
}

export interface PrincipleItem {
  title: string;
  desc: string;
}

export interface SkillItem {
  name: string;
  role: string;
}

export interface SkillColumnData {
  id: string;
  tag: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  category: string;
  problemSolved: string;
  tags: string[];
  demoUrl: string;
  demoLabel?: string;
  demoNote?: string;
  githubUrl: string;
  image: string;
}

export interface ContactChannel {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export const navItems: NavItem[] = [
  { id: "home", label: "الرئيسية" },
  { id: "about", label: "عني" },
  { id: "skills", label: "المهارات والتخصص" },
  { id: "projects", label: "مشاريعي" },
  { id: "contact", label: "تواصل معي" },
];

export const aboutPrinciples: PrincipleItem[] = [
  {
    title: "التصميم المريح والمدروس",
    desc: "الابتعاد عن الزخارف المشتتة والتركيز على التباين البصري السليم والراحة التامة للعين في كل شاشة.",
  },
  {
    title: "كود منظم وقابل للتوسع",
    desc: "بناء تطبيقات بهياكل واضحة ووثائق نظيفة تسمح بتطوير المشروع وصيانته على المدى الطويل بكل سهولة.",
  },
  {
    title: "سرعة التنفيذ والموثوقية",
    desc: "الالتزام الدقيق بالمواعيد والحلول الهندسية التي تخدم أهداف العمل مباشرة دون تعقيدات زائدة.",
  },
];

export const skillColumns: SkillColumnData[] = [
  {
    id: "frontend",
    tag: "FRONTEND ARCHITECTURE",
    title: "تطوير واجهات المستخدم",
    description: "تحويل التصاميم إلى واجهات تفاعلية سريعة، متوافقة ومريحة للمستخدم",
    items: [
      {
        name: "React.js & Next.js",
        role: "بناء واجهات متقدمة، سريعة التحميل، ومعمارية مكونات معيارية",
      },
      {
        name: "JavaScript (ES6+)",
        role: "برمجة المنطق التفاعلي ومعالجة البيانات على جانب العميل",
      },
      {
        name: "CSS3 / Pure Native CSS",
        role: "تصميم متجاوب دقيق لجميع الشاشات وتأثيرات انسيابية دون تبعيات زائدة",
      },
      {
        name: "HTML5 Semantic Standards",
        role: "هيكلة قياسية محسنة لمحركات البحث ومتاحة لكافة المستخدمين (A11y)",
      },
      {
        name: "أداء واستجابة الواجهات",
        role: "تقليل زمن التحميل وتحسين تجربة المستخدم وتقليل استهلاك الموارد",
      },
    ],
  },
  {
    id: "backend",
    tag: "BACKEND ENGINEERING",
    title: "تطوير الأنظمة الخلفية",
    description: "بناء مخدمات مستقرة، قواعد بيانات مهيكلة، وربط رقمي متين",
    items: [
      {
        name: "Node.js Environment",
        role: "بيئة تشغيل عالية الكفاءة قادرة على معالجة الطلبات المتزامنة",
      },
      {
        name: "Express.js Framework",
        role: "تصميم وهندسة واجهات برمجة التطبيقات (RESTful APIs) بسرعة وثبات",
      },
      {
        name: "Python",
        role: "أتمتة المهام، معالجة البيانات، وبناء السكربتات المساعدة الموثوقة",
      },
      {
        name: "Database Architecture",
        role: "تصميم وتنظيم قواعد البيانات العلائقية وغير العلائقية والعمليات الآمنة",
      },
      {
        name: "الأمان وهيكلة الـ APIs",
        role: "التحقق من البيانات، المصادقة (Auth)، وإدارة استجابة المخدم السليمة",
      },
    ],
  },
];

export const projectsList: ProjectItem[] = [
  {
    id: "zakker",
    num: "01",
    title: "مشروع ذكّر — تطبيق الأذكار والأدعية اليومية",
    category: "تطبيق ويب ديني متكامل",
    problemSolved:
      "توفير بيئة هادئة وبسيطة لقراءة ومتابعة الورد والأذكار اليومية بدون إعلانات مزعجة أو تشويش بصري، مع دعم التصفح السريع والعمل دون انقطاع.",
    tags: ["HTML", "CSS", "JavaScript", "Pure CSS", "Responsive"],
    demoUrl: "https://zakkerr.vercel.app",
    githubUrl: "https://github.com/Omar-a1/zakker",
    image: "/images/project-zakker.png",
  },
  {
    id: "customers",
    num: "02",
    title: "منصة تنظيم العملاء — Customers CRM",
    category: "نظام إدارة بيانات ومتابعة أعمال",
    problemSolved:
      "تنظيم سجلات العملاء والحالات والمهام في لوحة تحكم واحدة وسريعة، مما يقلل الوقت الضائع في المتابعات اليدوية ويزيد من دقة تتبع البيانات.",
    tags: ["JavaScript", "Node.js", "Express", "Database (Mongo DB)"],
    demoUrl: "https://mycustomers.vercel.app",
    demoLabel: "معاينة (يتطلب دخول)",
    demoNote: "التجربة المباشرة محمية بتسجيل دخول — يمكنك استعراض الكود المصدري على GitHub.",
    githubUrl: "https://github.com/Omar-a1/mycustomers",
    image: "/images/project-customers.png",
  },
  {
    id: "engz",
    num: "03",
    title: "منصة إنجز — Landing Page",
    category: "صفحة هبوط رقمية عالية التحويل",
    problemSolved:
      "صياغة صفحة هبوط تفاعلية لمنتج تقني توضح القيمة الجوهرية للخدمة وتشجع الزوار على اتخاذ الإجراء من خلال تجربة تصفح سلسة ومقنعة.",
    tags: ["HTML", "UI/UX", "Interactive Web", "CSS", "Performance"],
    demoUrl: "https://engz-app.vercel.app",
    githubUrl: "https://github.com/Omar-a1/engz-app",
    image: "/images/project-engz.png",
  },
  {
    id: "sohba",
    num: "04",
    title: "منصة صُحبة — شبكة تواصل وتعارف",
    category: "تطبيق ويب اجتماعي متكامل",
    problemSolved:
      "منصة اجتماعية تتيح للمستخدمين التعرّف على أشخاص جدد ومتابعة حساباتهم (Follow) والتفاعل معهم بسهولة عبر واجهة سريعة ومريحة.",
    tags: ["React", "Vite", "Express.js", "Node.js", "Full Stack"],
    demoUrl: "https://sohba-friends.vercel.app/",
    githubUrl: "https://github.com/Omar-a1/sohba",
    image: "/images/project-sohba-light.jpg",
  },
];

export interface GithubProfile {
  username: string;
  url: string;
  description: string;
  ctaLabel: string;
}

export const githubProfile: GithubProfile = {
  username: "Omar-a1",
  url: "https://github.com/Omar-a1",
  description: "يمكنك تصفح المزيد من المشاريع هنا",
  ctaLabel: "زيارة الحساب",
};

export const contactChannels: ContactChannel[] = [
  {
    label: "البريد الإلكتروني المباشر",
    value: "3ommar.mail@gmail.com",
    href: "mailto:3ommar.mail@gmail.com",
  },
  {
    label: "واتساب / الهاتف",
    value: "+20 1098473553",
    href: "https://wa.me/201098473553",
    external: true,
  },
];
