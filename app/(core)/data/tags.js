export const COLORS = {
  green: { primary: "#00c62e", secondary: "#00ff3c" },
  lightorange: { primary: "#ffc823", secondary: "#ffb300" },
  red: { primary: "#dc3545", secondary: "#ff0019" },
  bluesky: { primary: "#007bff", secondary: "#00cfff" },
  purple: { primary: "#8e44ad", secondary: "#c678dd" },
  orange: { primary: "#fd7e14", secondary: "#ffb07c" },
  cyan: { primary: "#20c997", secondary: "#00ffb3" },
  grey: { primary: "#6c757d", secondary: "#adb5bd" },
  pink: { primary: "#e83e8c", secondary: "#ff6fba" },
  coral: { primary: "#ff6f61", secondary: "#ff9a8d" },
  navy: { primary: "#2c3e50", secondary: "#34495e" },
  gold: { primary: "#f1c40f", secondary: "#f39c12" },
  lime: { primary: "#a2d149", secondary: "#badc58" },
  indigo: { primary: "#6610f2", secondary: "#8f5fe8" },
  teal: { primary: "#17a2b8", secondary: "#20c997" },
  maroon: { primary: "#800000", secondary: "#a52a2a" },
};

// Persian build: names are the reader-facing labels in the filter chips.
const TAGS = {
  PHYSICS: {
    name: "فیزیک",
    color: "cyan",
  },
  MATH: {
    name: "ریاضیات",
    color: "green",
  },
  KINEMATICS: {
    name: "سینماتیک",
    color: "green",
  },
  ACCELERATION: {
    name: "شتاب",
    color: "cyan",
  },
  VECTORS: {
    name: "بردارها",
    color: "lightorange",
  },
  FORCES: {
    name: "نیروها",
    color: "red",
  },
  GRAVITY: {
    name: "گرانش",
    color: "grey",
  },
  FRICTION: {
    name: "اصطکاک",
    color: "grey",
  },
  COLLISION: {
    name: "برخورد",
    color: "bluesky",
  },
  ENERGY: {
    name: "انرژی",
    color: "coral",
  },
  OSCILLATIONS: {
    name: "نوسان",
    color: "pink",
  },
  SPRINGS: {
    name: "فنر",
    color: "orange",
  },
  WAVES: {
    name: "موج",
    color: "indigo",
  },
  THERMODYNAMICS: {
    name: "ترمودینامیک",
    color: "maroon",
  },
  ELECTROMAGNETISM: {
    name: "الکترومغناطیس",
    color: "gold",
  },
  FLUIDS: {
    name: "سیالات",
    color: "teal",
  },
  OPTICS: {
    name: "اپتیک",
    color: "lime",
  },
  RELATIVITY: {
    name: "نسبیت",
    color: "navy",
  },
  QUANTUM: {
    name: "کوانتوم",
    color: "purple",
  },
  ANIMATIONS: {
    name: "انیمیشن",
    color: "purple",
  },
  INTERACTIVE: {
    name: "تعاملی",
    color: "coral",
  },
  EXPERIMENTAL: {
    name: "آزمایشگاهی",
    color: "lightorange",
  },
  DYNAMICS: {
    name: "دینامیک",
    color: "red",
  },
  TRIGONOMETRY: {
    name: "مثلثات",
    color: "purple",
  },
  BENCHMARK: {
    name: "سنجه",
    color: "grey",
  },
  PERFORMANCE: {
    name: "کارایی",
    color: "navy",
  },
  PROGRAMMING: {
    name: "برنامه‌نویسی",
    color: "grey",
  },
};

// School levels. Ordered deliberately: Elementary → Undergraduate, then Tool.
// `equivalents` lists the most widely recognised international correspondences
// (US grades, UK key stages, Cambridge, IB) — shown as helper text in the UI.
export const LEVELS = {
  elementary: {
    id: "elementary",
    name: "دبستان",
    age: "۶ تا ۱۱ سال",
    equivalents: ["پایه‌های ۱ تا ۵", "ابتدایی"],
    color: "green",
  },
  lowerSecondary: {
    id: "lowerSecondary",
    name: "متوسطه اول",
    age: "۱۱ تا ۱۴ سال",
    equivalents: ["پایه‌های ۶ تا ۸", "متوسطه اول"],
    color: "teal",
  },
  upperSecondary: {
    id: "upperSecondary",
    name: "دبیرستان",
    age: "۱۴ تا ۱۸ سال",
    equivalents: ["پایه‌های ۹ تا ۱۲", "دبیرستان"],
    color: "bluesky",
  },
  undergraduate: {
    id: "undergraduate",
    name: "دانشگاه",
    age: "۱۸ سال به بالا",
    equivalents: ["سال اول دانشگاه", "المپیاد فیزیک"],
    color: "purple",
  },
  tool: {
    id: "tool",
    name: "ابزار / نمایش",
    age: "غیردرسی",
    equivalents: ["مرجع و سرگرمی"],
    color: "grey",
  },
};

export const LEVEL_ORDER = [
  LEVELS.elementary,
  LEVELS.lowerSecondary,
  LEVELS.upperSecondary,
  LEVELS.undergraduate,
  LEVELS.tool,
];

// Difficulty *within* a school level, replacing the old Easy/Medium/Advanced.
export const DIFFICULTIES = {
  core: { id: "core", name: "پایه", color: "green" },
  extended: { id: "extended", name: "گسترده", color: "lightorange" },
  advanced: { id: "advanced", name: "پیشرفته", color: "red" },
};

export default TAGS;
