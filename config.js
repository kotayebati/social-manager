// ============================================================
// إعدادات تطبيق إدارة حسابات التواصل الاجتماعي
// ------------------------------------------------------------
// هذا الملف يُحمَّل قبل التطبيق (index.html) ويقرأه التطبيق من
// window.APP_CONFIG. القيم الافتراضية أدناه عناصر نائبة (placeholder)
// واضحة تبدأ بـ YOUR- : ما دامت كذلك يعمل التطبيق محليًا بالكامل
// عبر localStorage دون أي خادم.
//
// لربط النسخة المستضافة لاحقًا:
//  1) أنشئ مشروع Supabase وشغّل ملف supabase/migration-001.sql
//     ثم ضع رابط المشروع ومفتاح anon أدناه.
//  2) انشر وسيط Gemini من worker/gemini-proxy.js على Cloudflare
//     Worker ثم ضع رابطه أدناه.
//
// تنبيه أمني مهم: لا تضع مفتاح Gemini (GEMINI_API_KEY) هنا أبدًا،
// ولا في أي ملف يُرسل إلى المتصفح. المفتاح سرّي ويُحفظ فقط في
// إعدادات Cloudflare Worker (سرّ بيئة). مفتاح Supabase anon عام
// بطبيعته وآمن هنا لأن الحماية تتم عبر RLS والدوال الآمنة.
// ============================================================
window.APP_CONFIG = {
  // رابط مشروع Supabase — مثال: https://abcdefghijklmnop.supabase.co
  SUPABASE_URL: "https://levgwmdftvpckcqpewgl.supabase.co",

  // مفتاح anon/public من: Supabase Dashboard → Settings → API
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxldmd3bWRmdHZwY2tjcXBld2dsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwNjYzODcsImV4cCI6MjExMTY0MjM4N30.1EHvYaprZtDj5OQZ5IQPfZ_4ngI95HMttJdGzlCMBrk",

  // رابط وسيط Gemini بعد نشره — مثال: https://gemini-proxy.your-name.workers.dev
  GEMINI_PROXY_URL: "https://gemini-proxy.adnanea207.workers.dev",

  // ربط ميتا الحقيقي (فيسبوك/إنستغرام) عبر OAuth الرسمي:
  // META_APP_ID: معرّف تطبيق المطوّر المسجّل لدى ميتا
  //   (developers.facebook.com → تطبيقي) — معرّف عام وليس سرًّا.
  // SOCIAL_WORKER_URL: رابط وسيط الربط worker/social-connect.js بعد
  //   نشره على Cloudflare — مثال: https://social-connect.your-name.workers.dev
  // يُملآن معًا بعد تسجيل تطبيق المطوّر ونشر الوسيط وتشغيل
  // supabase/migration-002.sql؛ ما دام أحدهما null يبقى الربط داخل
  // التطبيق كما هو الآن: شرح + ربط تجريبي (محاكاة) موسوم بوضوح.
  // تنبيه: سرّ تطبيق ميتا (META_APP_SECRET) لا يوضع هنا أبدًا —
  // مكانه أسرار بيئة الوسيط على Cloudflare فقط.
  META_APP_ID: "1082591081506290",
  SOCIAL_WORKER_URL: "https://social-connect.adnanea207.workers.dev",
  // META_CONFIG_ID: معرّف إعداد «Facebook Login for Business» الذي يضمّ الصلاحيات السبع
  META_CONFIG_ID: "29700379939557243",

  // معرّف حساب المالك داخل التطبيق (auth.users.id لحساب مالك التطبيق):
  // تُرسَل رسائل «تواصل معنا» من كل المستخدمين إلى هذا الحساب وحده،
  // وهو وحده من يراها في «صندوق رسائل المالك». يُملأ لاحقًا بعد إنشاء
  // حساب المالك؛ ما دام null يعرض التطبيق في نموذج التواصل ملاحظة أن
  // الإرسال غير مفعّل بعد (بدل إرسال وهمي).
  OWNER_ID: "cdef2621-9cf7-4d76-99cb-ee54a9216dd9",

  // اسم التطبيق كما يظهر في الواجهة
  APP_NAME: "إدارة حسابات التواصل الاجتماعي"
};
