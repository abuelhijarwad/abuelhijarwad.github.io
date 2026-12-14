/**
 * People shown on the Team page. Edit this file; no other code needs to change.
 *
 * - Names, roles and bios are per language: { en, he, ar }. Please check the Hebrew and Arabic spellings.
 * - photo: put an image in /public/team/ (for example '/team/rwad.jpg', a portrait about 800 x 1000)
 *   and set the path here. While it is empty, a placeholder with the Axiom mark is shown.
 * - links: anything left empty is hidden.
 *
 * The founder's bio text lives in the language files (src/i18n/*.js, under team.ceo).
 */
export const ceo = {
  name: { en: 'Rwad Abuelhija', he: 'רואד אבו אלהיג׳ה', ar: 'رواد أبو الهيجاء' },
  photo: '',
  links: { linkedin: '', github: '' },
}

export const members = [
  {
    name: { en: 'Alaa Abuelhija', he: 'עלאא אבו אלהיג׳ה', ar: 'علاء أبو الهيجاء' },
    role: { en: 'CEO and Head of AI and Automation', he: 'מנכ״ל וראש תחום בינה מלאכותית ואוטומציה', ar: 'المدير التنفيذي ومسؤول قسم الذكاء الاصطناعي والأتمتة' },
    study: { en: 'Information systems and computer vision.', he: 'מערכות מידע וראייה ממוחשבת.', ar: 'نظم المعلومات والرؤية الحاسوبية.' },
    bio: {
      en: 'Leads the company and its AI and automation, so repetitive work in your business runs by itself.',
      he: 'מוביל את החברה ואת תחום הבינה המלאכותית והאוטומציה, כדי שעבודה חוזרת בעסק שלכם תרוץ מעצמה.',
      ar: 'يقود الشركة ومعها الذكاء الاصطناعي والأتمتة، لتعمل المهام المتكررة في عملكم من تلقاء نفسها.',
    },
    photo: '',
  },
  {
    name: { en: 'Nael Abu Romi', he: 'נאיל אבו רומי', ar: 'نائل أبو رومي' },
    role: { en: 'Head of Systems Architecture and Development', he: 'ראש תחום ארכיטקטורת מערכות ופיתוח', ar: 'مسؤول قسم هندسة الأنظمة والتطوير' },
    study: { en: 'Computer scientist.', he: 'מדען מחשב.', ar: 'عالم حاسوب.' },
    bio: {
      en: 'Designs how the parts of a system fit together and leads its development, from the first prototype to a system ready to install.',
      he: 'מתכנן איך החלקים של המערכת משתלבים ומוביל את הפיתוח שלה, מהאב־טיפוס הראשון ועד מערכת מוכנה להתקנה.',
      ar: 'يصمّم كيف تتكامل أجزاء النظام ويقود تطويره، من النموذج الأول حتى نظام جاهز للتركيب.',
    },
    photo: '',
  },
]
