/** Categorized technical skills without invented proficiency percentages. */
window.PortfolioData = window.PortfolioData || {};
window.PortfolioData.skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    titleAr: "الواجهات الأمامية",
    description: "Responsive layouts & browser UI",
    descriptionAr: "تخطيطات متجاوبة وواجهات المستخدم",
    symbol: "</>",
    skills: [
      { name: "HTML5", nameAr: "HTML5" },
      { name: "CSS3", nameAr: "CSS3" },
      { name: "JavaScript", nameAr: "JavaScript" },
      { name: "Bootstrap", nameAr: "Bootstrap" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    titleAr: "البرمجة الخلفية",
    description: "Server-side logic & architecture",
    descriptionAr: "منطق الخادم وهيكلة التطبيقات",
    symbol: "{ }",
    skills: [
      { name: "PHP", nameAr: "PHP" },
      { name: "Laravel", nameAr: "Laravel" },
      { name: "OOP", nameAr: "OOP" },
      { name: "REST API", nameAr: "REST API", note: "Basic knowledge", noteAr: "معرفة أساسية" },
    ],
  },
  {
    id: "database",
    title: "Database",
    titleAr: "قواعد البيانات",
    description: "Relational storage & queries",
    descriptionAr: "تخزين البيانات المهيكلة والاستعلامات",
    symbol: "DB",
    skills: [
      { name: "MySQL", nameAr: "MySQL" },
      { name: "SQL", nameAr: "SQL" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    titleAr: "الأدوات",
    description: "Workflow, version control & testing",
    descriptionAr: "أدوات العمل وإدارة النسخ والاختبار",
    symbol: "⌘",
    skills: [
      { name: "Git & GitHub", nameAr: "Git & GitHub" },
      { name: "Postman", nameAr: "Postman" },
      { name: "Composer", nameAr: "Composer" },
      { name: "Vite", nameAr: "Vite" },
    ],
  },
];
