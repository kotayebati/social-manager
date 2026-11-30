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
  GEMINI_PROXY_URL: "https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev",

  // معرّف حساب المالك داخل التطبيق (auth.users.id لحساب مالك التطبيق):
  // تُرسَل رسائل «تواصل معنا» من كل المستخدمين إلى هذا الحساب وحده،
  // وهو وحده من يراها في «صندوق رسائل المالك». يُملأ لاحقًا بعد إنشاء
  // حساب المالك؛ ما دام null يعرض التطبيق في نموذج التواصل ملاحظة أن
  // الإرسال غير مفعّل بعد (بدل إرسال وهمي).
  OWNER_ID: null,

  // اسم التطبيق كما يظهر في الواجهة
  APP_NAME: "إدارة حسابات التواصل الاجتماعي"
};
