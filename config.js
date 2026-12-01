/*
 * config.js
 * -----------------------------------------------------------------
 * كل حاجة ممكن تغيرها في الموقع موجودة هنا. عدّل القيم وارفع الملف تاني.
 * Everything you may change lives here. Edit the values and redeploy.
 *
 * ملاحظة: القيم اللي جنبها [PLACEHOLDER] لازم تتغير قبل ما تبدأ إعلانات.
 * Note: values marked [PLACEHOLDER] must be replaced before running ads.
 * -----------------------------------------------------------------
 */
window.WARTA_CONFIG = {
  /* ---------------- السعر / Price ---------------- */

  // سعر العلبة الواحدة (رقم بس، من غير عملة) [PLACEHOLDER]
  // Price of one box (number only)
  price: 350,

  // السعر القديم اللي هيظهر متشطب. سيبه null لو مفيش خصم.
  // Old price shown struck through. Use null for no discount.
  oldPrice: null,

  // العملة اللي بتظهر جنب الأسعار
  // Currency label shown next to prices
  currency: "ج.م",

  /* ---------------- الواتساب والتوصيل / WhatsApp & delivery ---------------- */

  // رقم الواتساب بالصيغة الدولية من غير + ولا مسافات، مثال: 201001234567 [PLACEHOLDER]
  // طالما فاضي، زرار الطلب هيقول إن الطلبات مش متاحة لسه.
  // WhatsApp number, international format, digits only (e.g. 201001234567).
  // While empty, order buttons show a "not available yet" notice instead of opening WhatsApp.
  whatsappNumber: "",

  // مصاريف الشحن الافتراضية لأي محافظة [PLACEHOLDER]
  // Default delivery fee for any governorate
  deliveryFee: 60,

  // مصاريف شحن مختلفة لمحافظات معينة (اختياري). الاسم لازم يطابق القائمة في app.js.
  // Optional per-governorate delivery fee overrides. Names must match the list in app.js.
  // مثال / Example: { "القاهرة": 50, "الجيزة": 50, "أسوان": 90 }
  deliveryFeeOverrides: {},

  // مناطق التوصيل (بتظهر في الأسئلة الشائعة وتحت الفورم) [PLACEHOLDER]
  // Delivery areas text (shown in FAQ and under the form)
  deliveryAreas: "بنوصّل لكل محافظات مصر.",

  // مدة التوصيل [PLACEHOLDER]
  // Delivery time text
  deliveryTime: "من 2 لـ 4 أيام عمل في القاهرة والجيزة، ومن 3 لـ 6 أيام عمل لباقي المحافظات.",

  /* ---------------- السوشيال / Social links ---------------- */

  // سيب أي لينك فاضي عشان يختفي من الفوتر [PLACEHOLDER]
  // Leave any link empty to hide it from the footer
  social: {
    instagram: "",
    tiktok: "",
    facebook: ""
  },

  /* ---------------- البيكسل / Tracking pixels ---------------- */

  // Meta (Facebook/Instagram) Pixel ID. فاضي = مقفول.
  // Meta Pixel ID. Empty = off (the script is not loaded at all).
  metaPixelId: "",

  // TikTok Pixel ID. فاضي = مقفول.
  // TikTok Pixel ID. Empty = off (the script is not loaded at all).
  tiktokPixelId: "",

  /* ---------------- الهيرو / Hero ---------------- */

  // السطر اللي تحت العنوان الرئيسي
  // Sub-line under the main headline
  heroSubline: "30 كارت صراحة وتحدي.. والخاسر يشيل الورطة الكبرى",

  /* ---------------- جوه العلبة / What's in the box ---------------- */

  // بتظهر كشريط متحرك في الصفحة الرئيسية / Shown as the moving strip on the home page
  boxItems: [
    { title: "30 كارت", text: "صراحة وتحدي بالترتيب" },
    { title: "شخصيتين", text: "لكل واحد مهارة سرية" },
    { title: "لاعبين اتنين", text: "وش لوش" },
    { title: "للمرتبطين والصحاب", text: "أي اتنين عندهم جرأة" }
  ],

  /* ---------------- كروت التجربة / Sample cards ---------------- */

  // دي الكروت الوحيدة اللي بتظهر في الموقع. متحطش كل الـ30 هنا.
  // These are the ONLY cards ever shown on the site. Never put the full deck here.
  // character: "baraey" (برعي) أو / or "basyouni" (بسيوني)
  // type: "truth" (صراحة) أو / or "dare" (تحدي)
  // image: صورة وش الكارت في public/image/ (5:7). الكلام (text) بيستخدم كـ alt للصورة.
  // image: photo of the card face in public/image/ (5:7). "text" is used as the image alt.
  sampleCards: [
    { number: 2, character: "baraey", type: "truth", image: "card-2.jpg", text: "إيه أكتر موقف حسيت فيه بكسفة أو إحراج قدامي ومش قادر تنساه؟" },
    { number: 3, character: "basyouni", type: "dare", image: "card-3.jpg", text: "اتكلم دقيقة كاملة من غير ما تقفل بؤك أو تضحك قدام التاني." },
    { number: 4, character: "baraey", type: "truth", image: "card-4.jpg", text: "لو رجع بيك الزمن، إيه الحاجة الوحيدة اللي ممكن تغيرها في تعاملك معايا؟" },
    { number: 5, character: "basyouni", type: "dare", image: "card-5.jpg", text: "ابعت آخر صورة موجودة عندك في الجاليري حالا لآخر شخص كلمته." },
    { number: 6, character: "baraey", type: "truth", image: "card-6.jpg", text: "إيه أكتر صفة فيا بتعصبك بس مش بتقولي؟" },
    { number: 7, character: "basyouni", type: "dare", image: "card-7.jpg", text: "اعمل 10 تمارين ضغط أو سكووات قدامي دلوقتي." }
  ],

  /* ---------------- الأسئلة الشائعة / FAQ ---------------- */

  // {DELIVERY_TIME} و {DELIVERY_AREAS} بيتبدلوا تلقائي بالقيم اللي فوق.
  // {DELIVERY_TIME} and {DELIVERY_AREAS} are replaced automatically with the values above.
  // راجع الإجابات اللي عليها [PLACEHOLDER] / Review answers marked [PLACEHOLDER]
  faq: [
    { q: "الأوردر بيوصل إمتى؟", a: "{DELIVERY_TIME}" },
    { q: "هدفع إزاي؟", a: "الدفع كاش عند الاستلام. مش هتدفع أي حاجة غير لما العلبة توصل في إيدك." },
    { q: "بتوصلوا فين؟", a: "{DELIVERY_AREAS}" },
    { q: "اللعبة لكام لاعب؟", a: "لاعبين اتنين بالظبط: واحد برعي وواحد بسيوني." },
    { q: "مناسبة لسن كام؟", a: "[PLACEHOLDER] مناسبة من 16 سنة وطالع، لأن فيها أسئلة صراحة شخصية." }
  ],

  /* ---------------- آراء العملاء / Reviews ---------------- */

  // فاضية = القسم كله ولينكه في القائمة مش بيظهروا خالص.
  // متكتبش آراء من عندك. حط بس سكرينات أو كلام حقيقي من عملاء.
  // Empty = the whole section and its nav link are not rendered.
  // Only real customer messages. Never invent reviews.
  // شكل كل عنصر / Item shape: { image: "review-1.jpg", quote: "...", name: "..." } (كله اختياري / all optional)
  // الصور بتتقري من public/image/ / Images are read from public/image/
  reviews: []
};
