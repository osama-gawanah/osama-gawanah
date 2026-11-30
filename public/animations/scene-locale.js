// The standalone browser scenes read the locale from the server-rendered document.
export const sceneEnglish = document.documentElement.lang === "en";
const english = new Map([
  [
    "السيرة الذاتية",
    "Résumé"
  ],
  [
    "نظام التصميم",
    "Design system"
  ],
  [
    "الاستكشافات",
    "Explorations"
  ],
  [
    "المهارات",
    "Skills"
  ],
  [
    "البريف",
    "Brief"
  ],
  [
    "الهدف والقيود والأجزاء",
    "Goals, constraints, and parts"
  ],
  [
    "توكنز",
    "Tokens"
  ],
  [
    "قيم بأسماء دلالية",
    "Values with semantic names"
  ],
  [
    "كمبوننت",
    "Component"
  ],
  [
    "التشريح والقياسات",
    "Anatomy and sizing"
  ],
  [
    "متغيرات",
    "Variants"
  ],
  [
    "أنماط الإجراء",
    "Action styles"
  ],
  [
    "حالات",
    "States"
  ],
  [
    "كل حالة تفاعل",
    "Every interaction state"
  ],
  [
    "توثيق",
    "Documentation"
  ],
  [
    "عقد المكوّن",
    "The component contract"
  ],
  [
    "تنفيذ بالـ AI",
    "AI implementation"
  ],
  [
    "توليد ثم مراجعة",
    "Generate, then review"
  ],
  [
    "بطاقة تعرّف بصاحبها في نظرة، وتقود إلى سيرته أو إلى التواصل معه.",
    "A card that introduces its owner at a glance and links to their résumé or contact details."
  ],
  [
    "القيد",
    "Constraint"
  ],
  [
    "عربية أولًا، وتتّسع لاسم طويل",
    "Works in both directions and fits a long name"
  ],
  [
    "أسامة جوانة",
    "Osama Gawanah"
  ],
  [
    "أسامة جوانة، مطوّر واجهات أمامية",
    "Osama Gawanah, frontend developer"
  ],
  [
    "مطوّر واجهات أمامية",
    "Frontend Developer"
  ],
  [
    "غزة، فلسطين",
    "Gaza, Palestine"
  ],
  [
    "عرض السيرة",
    "View résumé"
  ],
  [
    "الاسم",
    "Name"
  ],
  [
    "الدور",
    "Role"
  ],
  [
    "السيرة",
    "Résumé"
  ],
  [
    "التواصل",
    "Contact"
  ],
  [
    "الترتيب الرأسي يلفّ المسمّى العربي الطويل ويُبقي زر السيرة ظاهرًا.",
    "The vertical layout wraps the job title and keeps the résumé button visible."
  ],
  [
    "اضغط على التصميم لتترك رسالة",
    "Tap the design to send a message"
  ],
  [
    "مرّر للتكبير",
    "Hover to zoom"
  ],
  [
    "تخطَّ ملف التصميم إلى المهارات والأدوات",
    "Skip the design file to skills and tools"
  ],
  [
    "عادي",
    "Default"
  ],
  [
    "مرور",
    "Hover"
  ],
  [
    "ضغط",
    "Pressed"
  ],
  [
    "تركيز",
    "Focus"
  ],
  [
    "تعطيل",
    "Disabled"
  ],
  [
    "الكارد",
    "Card"
  ],
  [
    "دليل العملية",
    "Process guide"
  ],
  [
    "تواصل",
    "Contact"
  ],
  [
    "أ",
    "O"
  ],
  [
    "لون الإجراء",
    "Action color"
  ],
  [
    "اتجاه القراءة",
    "Reading direction"
  ],
  [
    "انحناء الزر",
    "Button radius"
  ],
  [
    "خصائص الزر",
    "Button properties"
  ],
  [
    "اللون والانحناء والاتجاه وخصائص الرابط",
    "Color, radius, direction, and link properties"
  ],
  [
    "الأجزاء",
    "Parts"
  ],
  [
    "انحناء الزوايا",
    "Corner radius"
  ],
  [
    "اختيار نمط الإجراء",
    "Choose an action style"
  ],
  [
    "إلزامي",
    "Required"
  ],
  [
    "«حوّل رموز لون الإجراء وانحنائه في المواصفة إلى متغيّرات CSS للبطاقة.»",
    "Turn the action color and radius tokens in the spec into CSS variables for the card."
  ],
  [
    "محاكاة التوليد",
    "Simulate generation"
  ],
  [
    "فحص التنفيذ",
    "Check implementation"
  ],
  [
    "عرض خبرتي",
    "See my experience"
  ],
  [
    "مراحل نظام التصميم",
    "Design system stages"
  ],
  [
    "المرحلة السابقة",
    "Previous stage"
  ],
  [
    "المرحلة التالية",
    "Next stage"
  ],
  [
    "أعمال مختارة.",
    "Selected work."
  ],
  [
    "صُنعت لتبقى.",
    "Built to last."
  ],
  [
    "قالوا عني",
    "Testimonials"
  ]
]);
export const sceneText = arabic => sceneEnglish ? (english.get(arabic) ?? arabic) : arabic.replaceAll("أسامة جوانة", "أسامة جعوانة");
