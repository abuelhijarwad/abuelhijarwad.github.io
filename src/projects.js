/**
 * Projects shown on the Work page (/work). Edit this file; no other code needs to change.
 *
 * To add a project, copy one block below to the end of the list and change it:
 *
 * - id:        a short unique word, used internally.
 * - theme:     the colours of its card: 'gates' (blue), 'bakery' (amber), 'restaurant' (coral),
 *              'warehouse' (green), 'retail' (violet) or 'queue' (pink). See scenes/shared.jsx.
 * - scene:     the drawing: 'gates' or 'khabbaz'. Leave it out (or use any other word) and a generic
 *              screen-and-phone drawing in the project's colours is shown, so a new project can go
 *              live with text only. A project of its own drawing: add a component in
 *              components/scenes/ and list it in components/scenes/registry.js.
 * - instagram: the full link, for example 'https://www.instagram.com/axiom/'. While it is empty the
 *              Instagram button is shown dimmed and does nothing.
 * - name, kind, status, text, points: per language { en, he, ar }. Please check the Hebrew and Arabic.
 *   kind = a short line above the name, status = a small tag, points = up to three short chips.
 */
export const projects = [
  {
    id: 'gates',
    theme: 'gates',
    scene: 'gates',
    instagram: '',
    name: { en: 'Axiom Gates', he: 'Axiom Gates', ar: 'Axiom Gates' },
    kind: { en: 'Smart gate access', he: 'פתיחת שערים חכמה', ar: 'فتح بوابات ذكي' },
    status: { en: 'In development', he: 'בפיתוח', ar: 'قيد التطوير' },
    text: {
      en: 'Open a gate from your phone. A small controller at the gate listens over Bluetooth and opens it, even when there is no internet. The owner sees and manages who can enter from one dashboard, and guests get a link.',
      he: 'פותחים שער מהטלפון. בקר קטן בשער מאזין דרך בלוטות׳ ופותח אותו, גם כשאין אינטרנט. הבעלים רואה ומנהל מי יכול להיכנס מלוח בקרה אחד, ואורחים מקבלים קישור.',
      ar: 'تفتحون البوابة من الهاتف. جهاز تحكم صغير عند البوابة يستمع عبر البلوتوث ويفتحها، حتى بلا إنترنت. يرى المالك ويدير من يستطيع الدخول من لوحة واحدة، ويحصل الضيوف على رابط.',
    },
    points: {
      en: ['Opens by phone over Bluetooth', 'Works without internet', 'Guest links and a dashboard'],
      he: ['נפתח מהטלפון בבלוטות׳', 'עובד גם בלי אינטרנט', 'קישורי אורחים ולוח בקרה'],
      ar: ['يُفتح من الهاتف عبر البلوتوث', 'يعمل بلا إنترنت', 'روابط للضيوف ولوحة تحكم'],
    },
  },
  {
    id: 'khabbaz',
    theme: 'bakery',
    scene: 'khabbaz',
    instagram: '',
    name: { en: 'Al-Khabbaz Bakery', he: 'מאפיית אל־ח׳באז', ar: 'مخبز الخباز' },
    kind: { en: 'Ordering and kitchen printing', he: 'הזמנות והדפסה למטבח', ar: 'الطلبات والطباعة للمطبخ' },
    status: { en: 'Running at the bakery', he: 'פועל במאפייה', ar: 'يعمل في المخبز' },
    text: {
      en: 'Orders are tapped in on an iPad at the counter and print in the kitchen, in Arabic and easy to read. A small server on the bakery’s own network connects the two, so nothing depends on the internet.',
      he: 'ההזמנות מוקלדות באייפד בדלפק ומודפסות במטבח, בערבית ובצורה קריאה. שרת קטן ברשת של המאפייה מחבר ביניהם, כך שאין תלות באינטרנט.',
      ar: 'تُسجَّل الطلبات على آيباد عند الصندوق وتُطبع في المطبخ بالعربية وبشكل واضح. يربط بينهما خادم صغير على شبكة المخبز نفسها، فلا شيء يعتمد على الإنترنت.',
    },
    points: {
      en: ['One simple screen at the counter', 'Prints in Arabic in the kitchen', 'Runs on the bakery’s own network'],
      he: ['מסך אחד פשוט בדלפק', 'מדפיס בערבית במטבח', 'רץ על הרשת של המאפייה'],
      ar: ['شاشة واحدة بسيطة عند الصندوق', 'تطبع بالعربية في المطبخ', 'تعمل على شبكة المخبز'],
    },
  },
]
