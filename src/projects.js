/**
 * Projects shown on the Work page (/work). Edit this file; no other code needs to change.
 *
 * To add a project, copy one block below to the end of the list and change it:
 *
 * - id:        a short unique word, used internally.
 * - theme:     the colours of its card: 'gates' (blue), 'bakery' (amber), 'restaurant' (coral),
 *              'warehouse' (green), 'retail' (violet) or 'queue' (pink). See scenes/shared.jsx.
 * - scene:     the drawing: 'gates', 'kitchen', 'booking' or 'shop'. Leave it out (or use any other word)
 *              and a generic screen-and-phone drawing in the project's colours is shown, so a new project
 *              can go live with text only. For a drawing of its own: add a component in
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
    kind: { en: 'Smart gates and plate recognition', he: 'שערים חכמים וזיהוי לוחיות', ar: 'بوابات ذكية وتعرّف على اللوحات' },
    status: { en: 'In development', he: 'בפיתוח', ar: 'قيد التطوير' },
    text: {
      en: 'A camera at the gate reads the license plate, and the gate opens by itself for registered cars. You can also open it from your phone over Bluetooth. The owner manages who can enter from one dashboard, and guests get a link.',
      he: 'מצלמה בשער קוראת את לוחית הרישוי, והשער נפתח מעצמו לרכבים רשומים. אפשר גם לפתוח אותו מהטלפון דרך בלוטות׳. הבעלים מנהל מי יכול להיכנס מלוח בקרה אחד, ואורחים מקבלים קישור.',
      ar: 'كاميرا عند البوابة تقرأ لوحة السيارة، فتُفتح البوابة تلقائيًا للسيارات المسجّلة. ويمكن أيضًا فتحها من الهاتف عبر البلوتوث. يدير المالك من يستطيع الدخول من لوحة واحدة، ويحصل الضيوف على رابط.',
    },
    points: {
      en: ['Reads the license plate', 'Opens from the phone too', 'Works without internet'],
      he: ['קורא את לוחית הרישוי', 'נפתח גם מהטלפון', 'עובד גם בלי אינטרנט'],
      ar: ['يقرأ لوحة السيارة', 'يُفتح أيضًا من الهاتف', 'يعمل بلا إنترنت'],
    },
  },
  {
    id: 'bakery-orders',
    theme: 'bakery',
    scene: 'kitchen',
    instagram: '',
    name: { en: 'Bakery ordering system', he: 'מערכת הזמנות למאפייה', ar: 'نظام طلبات لمخبز' },
    kind: { en: 'Ordering and kitchen printing', he: 'הזמנות והדפסה למטבח', ar: 'الطلبات والطباعة للمطبخ' },
    status: { en: 'Running at the bakery', he: 'פועל במאפייה', ar: 'يعمل في المخبز' },
    text: {
      en: 'Orders are tapped in on an iPad at the counter and print in the kitchen, clear and easy to read. A small server on the bakery’s own network connects the two, so nothing depends on the internet.',
      he: 'ההזמנות מוקלדות באייפד בדלפק ומודפסות במטבח, בצורה ברורה וקריאה. שרת קטן ברשת של המאפייה מחבר ביניהם, כך שאין תלות באינטרנט.',
      ar: 'تُسجَّل الطلبات على آيباد عند الصندوق وتُطبع في المطبخ بشكل واضح وسهل القراءة. يربط بينهما خادم صغير على شبكة المخبز نفسها، فلا شيء يعتمد على الإنترنت.',
    },
    points: {
      en: ['One simple screen at the counter', 'Prints straight in the kitchen', 'Runs on the bakery’s own network'],
      he: ['מסך אחד פשוט בדלפק', 'מדפיס ישר במטבח', 'רץ על הרשת של המאפייה'],
      ar: ['شاشة واحدة بسيطة عند الصندوق', 'تطبع مباشرة في المطبخ', 'تعمل على شبكة المخبز'],
    },
  },
  {
    id: 'salon-sites',
    theme: 'queue',
    scene: 'booking',
    instagram: '',
    name: { en: 'Websites for salons and bookings', he: 'אתרים לסלונים ולקביעת תורים', ar: 'مواقع للصالونات والحجوزات' },
    kind: { en: 'Custom website', he: 'אתר בהתאמה אישית', ar: 'موقع حسب الطلب' },
    status: { en: 'Available now', he: 'זמין עכשיו', ar: 'متاح الآن' },
    text: {
      en: 'A website built for your salon, with your look and your services. Customers pick a service and a time and book by themselves, and every booking reaches you in one place.',
      he: 'אתר שנבנה במיוחד לסלון שלכם, בעיצוב שלכם ועם השירותים שלכם. הלקוחות בוחרים שירות ושעה וקובעים תור בעצמם, וכל התורים מגיעים אליכם במקום אחד.',
      ar: 'موقع يُبنى خصيصًا لصالونكم، بتصميمكم وخدماتكم. يختار الزبون الخدمة والموعد ويحجز بنفسه، وتصلكم كل الحجوزات في مكان واحد.',
    },
    points: {
      en: ['Online booking by day and time', 'Your services and prices', 'Fits phones and computers'],
      he: ['קביעת תור אונליין ביום ובשעה', 'השירותים והמחירים שלכם', 'מתאים לטלפון ולמחשב'],
      ar: ['حجز موعد عبر الإنترنت', 'خدماتكم وأسعاركم', 'مناسب للهاتف والحاسوب'],
    },
  },
  {
    id: 'shop-sites',
    theme: 'retail',
    scene: 'shop',
    instagram: '',
    name: { en: 'Online stores and ordering sites', he: 'חנויות אונליין ואתרי הזמנות', ar: 'متاجر إلكترونية ومواقع طلبات' },
    kind: { en: 'Custom website', he: 'אתר בהתאמה אישית', ar: 'موقع حسب الطلب' },
    status: { en: 'Available now', he: 'זמין עכשיו', ar: 'متاح الآن' },
    text: {
      en: 'An online store or an ordering site built around your business: your products, a cart, and every order sent straight to you.',
      he: 'חנות אונליין או אתר הזמנות שנבנה סביב העסק שלכם: המוצרים שלכם, עגלת קניות, וכל הזמנה מגיעה ישר אליכם.',
      ar: 'متجر إلكتروني أو موقع طلبات يُبنى حول نشاطكم: منتجاتكم وسلة مشتريات، وكل طلب يصلكم مباشرة.',
    },
    points: {
      en: ['Products and a cart', 'Orders sent straight to you', 'Fits phones and computers'],
      he: ['מוצרים ועגלת קניות', 'ההזמנות מגיעות ישר אליכם', 'מתאים לטלפון ולמחשב'],
      ar: ['منتجات وسلة مشتريات', 'الطلبات تصلكم مباشرة', 'مناسب للهاتف والحاسوب'],
    },
  },
]
