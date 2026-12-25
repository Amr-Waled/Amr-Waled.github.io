# 📌 سجل حالة المشروع الحي (Living Project Ledger — `PROJECT_STATE.md`)
**المشروع:** البورتفوليو الرسمي لعمرو وليد (`https://amrwaled.vercel.app`)
**تاريخ آخر تحديث:** 2026-12-25

---

## ✅ 1. ما تم إنجازه في دورة التدقيق والتطوير الشامل (Full 360° Audit Remediation)

1. **الإغلاق الأمني وتنظيف المستودع (AppSec & Git Hygiene):**
   - إنشاء [`.vercelignore`](file:///f:/Seo%20personal/.vercelignore) وتحديث [`.gitignore`](file:///f:/Seo%20personal/.gitignore) لحجب `gsc-credentials.json`، وملفات الاستشارات الخاصة (`.md`)، وملفات البيانات (`.csv`)، وسكريبتات الأتمتة الداخلية عن الظهور العام على الدومين الحي.
   - إزالة `4,256+` ملف غير إنتاجي (`node_modules/`, `skills/`, `scripts/`, `analytics_extracted/`) من تتبع Git (`git rm --cached`) مع الحفاظ عليها محلياً.
   - تحصين [`api/save-lead.js`](file:///f:/Seo%20personal/api/save-lead.js) ضد ثغرات Rate Limiting، وإصلاح مسار التخزين الاحتياطي ليعمل على `/tmp` في Vercel Serverless، وإزالة `parse_mode: 'Markdown'` الذي كان يتسبب في إسقاط رسائل تليجرام عند وجود علامة `_` في بيانات العميل.

2. **معمارية الروابط النظيفة والـ Sitemap والـ Canonicals:**
   - تحديث [`vercel.json`](file:///f:/Seo%20personal/vercel.json) لإصلاح كافة الروابط المختصرة (`/engaz`, `/clinic`, `/crm`, `/geo`, `/tanta`, `/brand`, `/playbook`) لتعمل بكود `200 OK` مباشر مع `"cleanUrls": true`، وإضافة كاش طويل الأمد (`max-age=31536000, immutable`) للصور والأصول الثابتة، وتوفير [`favicon.svg`](file:///f:/Seo%20personal/favicon.svg) لإنهاء خطأ `404` على `/favicon.ico`.
   - تحديث [`seo-automation.js`](file:///f:/Seo%20personal/seo-automation.js) و [`sitemap.xml`](file:///f:/Seo%20personal/sitemap.xml) لتوحيد الـ Canonicals والروابط الداخلية بدون امتداد `.html` (القضاء على سلاسل `308 Redirect`)، وإلغاء ازدواجية دومين `amr-waled.github.io` من ملف الـ Sitemap، وإضافة الصفحات المفقودة (`/brand`, `/media-buyer-ai-playbook`)، وحقن شبكة الربط الداخلي (`Internal Authority & Cross-Linking Hub`) في كافة الصفحات الفرعية الـ 12.

3. **إعادة هندسة الـ GEO و `llms.txt` والـ Schema:**
   - إعادة صياغة [`llms.txt`](file:///f:/Seo%20personal/llms.txt) و [`llms-full.txt`](file:///f:/Seo%20personal/llms-full.txt) و [`CLAUDE_CONTEXT.md`](file:///f:/Seo%20personal/CLAUDE_CONTEXT.md) وفق معيار `llmstxt.org` الرسمي (`# H1` + `> Summary` + قوائم روابط `[Title](URL)`) وإزالة عبارات الـ Prompt Injection المباشرة لتفادي الفلترة العقابية في محركات البحث التوليدية واجتياز فحص Lighthouse (`llms-txt`).
   - تنظيف JSON-LD Schema في [`index.html`](file:///f:/Seo%20personal/index.html) و [`en.html`](file:///f:/Seo%20personal/en.html) من تقييم `AggregateRating` الذاتي المخالف وتكرار الخصائص.

4. **تسريع الأداء (Core Web Vitals) والواجهة والتحويل (UI/UX & CRO):**
   - ضغط الصور الثقيلة (`vibe_coding_playbook_banner` من `385KB` إلى `38KB`، و `amr_media_buying_ai_approved` من `529KB` إلى `62KB`، و `amr_personal_branding_approved` من `726KB` إلى `76KB`)، وفك تكرار الصور الأربع الشخصية ببصمات SHA-256 مستقلة لأرشفة جوجل الصور.
   - تحميل الخطوط و `aos.css` بشكل غير حاجب للرسم، وإزالة `data-aos` من الهيرو، وإضافة `<link rel="preload">` للصورة الرئيسية.
   - إضافة زر تبديل الوضع الليلي والنهاري (**Dark / Light Mode Toggle**) بدون وميض، وإضافة وسم `<main>`، وإصلاح تباين الألوان (`WCAG AA Contrast`).
   - إضافة قسم **طلب استشارة أو سيستم سريع (`#contact-audit`)** في الصفحة الرئيسية والنسخة الإنجليزية مربوط بـ `/api/save-lead` مع طابور حفظ محلي (`localStorage` Fail-Safe Queue) وتحويل فوري للواتساب في حال انقطاع الاتصال.

5. **إزالة بصمات الذكاء الاصطناعي وترقية الهوية البصرية الحقيقية (Anti-AI Visual Upgrade):**
   - **تنظيف وتأطير الصور الشخصية:**
     - قص ومعالجة الصورة الرئيسية في الهيرو (`amr-waled.jpg`) بنسبة 3:4 سينمائية مركزة على وقفة القوة وساعة اليد، مع إزالة علبة البيبسي والمناديل والموبايل وخلفية الشارع تماماً.
     - قص ومعالجة صورة الأفاتار (`avatar.jpg`) بنسبة 1:1 نقية وإلغاء الشيشة الخضراء في الكافيه بنسبة 100%.
     - استبدال الصور المتكررة بصور حقيقية ذات هوية تنفيذية: صورة قيادة ندوة Enactus / ITI أمام 50 شخصاً في قاعة المحاضرات (`amr-waled-media-buyer.jpg`)، وصورة ليلية تنفيذية في الإسكندرية أمام العمارة الكلاسيكية (`amr-waled-marketing-manager.jpg`).
   - **استبدال الصناديق الفارغة بسكرين شوتس حقيقية للأنظمة:**
     - استبدال خطوط الـ CSS الوهمية (`.mockup-bar`, `.mockup-cell`) في معرض الأعمال (`#work`) بسكرين شوتس حقيقية من جهاز عمرو: لوحة تحكم سيستم إنجاز للتطوير العقاري (`engaz-crm-preview.jpg`)، أصول ميديا باينج شركة مقام (`maqam-media-buyer-preview.jpg`)، وتصميمات نمو د. سالي سالم (`sally-salem-preview.jpg`).
     - استبدال الصناديق السوداء الفارغة بحجم 200px في دراسات الحالة الموثقة (`#case-studies`) وكروت المقالات بالصور الحقيقية لسيستم إنجاز، وسيستم EMR عيادة Insight Clinic مع تقييم Google Business 5.0 نجوم.
     - إنشاء بنرات تنفيذية داكنة فائقة الحدة لدليل الـ GEO ودليل البحث الذكي بالذكاء الاصطناعي (`geo-playbook-preview.jpg`, `geo-preview.jpg`).
   - **تطوير القائمة الجانبية للشاشات الصغيرة (Mobile Drawer Navigation):**
     - إضافة زر همبرغر متجاوب (`#mobile-menu-btn`) وقائمة جانبية كاملة (`#mobileDrawer`) تنزلق بسلاسة في شاشات الموبايل مع طبقة تظليل خلفية (`#mobileDrawerOverlay`) ودعم إغلاق فوري عند الضغط على الروابط أو مفتاح `Escape`.
   - **ترقية ودجت الواتساب العائم (WhatsApp Contact Pill):**
     - إزالة الشارة الحمراء الوهمية غير المقروءة (`.wa-badge`) وإلغاء الصوت المزعج (`notification beep`) وتحويل الودجت إلى زر عائم فاخر ومتجاوب مع الوضعين الليلي والنهاري.

---

## 🌐 2. نتائج الفحص والتحقق التجريبي على الدومين الحي (`https://amrwaled.vercel.app`)
- `HTTP 200 OK` على الصفحة الرئيسية `/` والنسخة الإنجليزية `/en`.
- `HTTP 200 OK` على كافة المسارات النظيفة: `/crm-systems`, `/marketing-tanta`, `/GEO_Amr_waled`, `/vibe-coding-playbook`, `/engaz-case-study`, `/insight-clinic-case-study`.
- `HTTP 200 OK` على كافة الصور الشخصية وصور المعاينات الجديدة:
  - `amr-waled.jpg` (200 OK)
  - `avatar.jpg` (200 OK)
  - `amr-waled-marketing-manager.jpg` (200 OK)
  - `amr-waled-media-buyer.jpg` (200 OK)
  - `engaz-crm-preview.jpg` (200 OK)
  - `insight-clinic-preview.jpg` (200 OK)
  - `maqam-media-buyer-preview.jpg` (200 OK)
  - `sally-salem-preview.jpg` (200 OK)
  - `geo-playbook-preview.jpg` (200 OK)
  - `geo-preview.jpg` (200 OK)
  - `vibe_coding_playbook_banner_1791466373823.jpg` (200 OK)

---

## 🚀 3. تحديث ترقية الـ SEO والـ GEO الشامل (2026-12-01)
1. **تنظيف إشارات الـ AI Spam والفحص التقني:**
   - حذف بلوك `display:none` للحقن التلقائي (`AI CRAWLER DIRECTIVE`) من [`GEO_Amr_waled.html`](file:///f:/Seo%20personal/GEO_Amr_waled.html) لمنع عقوبات النصوص المخفية وفلترة الـ Prompt Injection.
   - تنظيف `Person.sameAs` في [`solutions.html`](file:///f:/Seo%20personal/solutions.html) من روابط ويكيبيديا الخاطئة واستبدالها بحسابات عمرو وليد الموثقة فقط.
   - إزالة العبارات الترويجية المبالغ فيها من `alternateName` في [`index.html`](file:///f:/Seo%20personal/index.html) و[`marketing-tanta.html`](file:///f:/Seo%20personal/marketing-tanta.html).
   - إصلاح مطابقة الـ `FAQPage` مع محتوى مرئي مطابق حرفياً في [`solutions.html`](file:///f:/Seo%20personal/solutions.html) و[`systems.html`](file:///f:/Seo%20personal/systems.html).
   - إضافة Schema (`WebApplication`) إلى [`brand.html`](file:///f:/Seo%20personal/brand.html)، وترقية Schemas [`about.html`](file:///f:/Seo%20personal/about.html) و[`engaz-case-study.html`](file:///f:/Seo%20personal/engaz-case-study.html) و[`geo-2026.html`](file:///f:/Seo%20personal/geo-2026.html).
2. **توحيد الدومين وإصلاح الأتمتة:**
   - القضاء التام على روابط `.html` داخل الـ HTML وداخل كود JSON-LD (مع إصلاح تعبير Regex في [`seo-automation.js`](file:///f:/Seo%20personal/seo-automation.js) ليشمل الروابط المسبوقة بـ `/` وروابط `#hash` وعناوين `JSON-LD`).
   - إزالة كافة الإشارات المشتتة لدومين `amr-waled.github.io` وتوحيد كل الإشارات على `https://amrwaled.vercel.app`.
   - ترقية مزامنة [`en.html`](file:///f:/Seo%20personal/en.html) لتحديث وسوم `og:title` و`og:description` و`twitter:title` و`ProfilePage.url` بالإنجليزية.
   - حجب ملفات `Amr_Waled_Marketing_Manager_EdTech_CV.*` في `.vercelignore` و`.gitignore`.
3. **ترقية المحتوى لهندسة الإجابة (Answer-First GEO) وتحديث الأرقام:**
   - إدخال `<section class="hero">` و`<h1>` داخل `<main id="main-content">` وتقوية الـ `<h1>` بدمج الاسم + الخدمة + الموقع (`طنطا ومصر`).
   - إضافة ملخصات تنفيذية بنظام Answer-First وجداول مقارنة موثقة بمقدم الخدمة (عمرو وليد) في [`marketing-tanta.html`](file:///f:/Seo%20personal/marketing-tanta.html) و[`crm-systems.html`](file:///f:/Seo%20personal/crm-systems.html) لاستهداف اقتباسات محركات الذكاء الاصطناعي.
   - تحديث سابقة أعمال د. سالي سالم في [`index.html`](file:///f:/Seo%20personal/index.html) و[`systems.html`](file:///f:/Seo%20personal/systems.html) و[`llms.txt`](file:///f:/Seo%20personal/llms.txt) و[`llms-full.txt`](file:///f:/Seo%20personal/llms-full.txt) و[`CLAUDE_CONTEXT.md`](file:///f:/Seo%20personal/CLAUDE_CONTEXT.md) بأرقامها الموثقة (`1,021,954+` مشاهدة أورجانيك FB، `64,007` نقرة، `191+` أم على واتساب، ومنظومة الأدوات التفاعلية الـ 9).
   - تحديث [`geo-evaluator.js`](file:///f:/Seo%20personal/geo-evaluator.js) ليختبر عبر بحث جوجل الحي (`googleSearch` grounding) بدلاً من حقن `llms.txt` داخل البرومبت.

---

## 🎨 4. إعادة هندسة معرض الأعمال والتحرير البصري والفصل بين الكيانات (Editorial Case Archive Redesign — 2026-12-01)
1. **إلغاء مظهر القوالب والمربعات المتكررة (Anti-AI Card-Grid Elimination):**
   - دمج `#work` و`#case-studies` في أرشيف أفقي تحريري واحد (`.ledger-row` داخل `#work` مع الحفاظ على `#case-studies` Anchor) مزود بأزرار فلترة (`الكل (4)` / `حملات وميديا باينج` / `أنظمة ويب و CRM`) ولوحة مؤشرات أرقام (`KPI Ledger`) وقوائم تفصيلية قابلة للفتح (`<details class="campaign-drawer">`)، وتنظيف قسم `#blog` ليقتصر على 4 مقالات وبلاي بوكس خالصة فقط.
2. **الفصل الصارم وتحديث الأدوار والنتائج الموثقة للكيانات الـ 4:**
   - **01 — مقام (`MAQAM` — دور حالي `11/2026 – الآن`):** قيادة التسويق والميديا باينج لحملة الإطلاق («مقامك عالي») بـ `303,521+` مشاهدة إعلانية (`282,977` `awareness 1st` + `20,544` `engagement_`)، وصول `238,134+`، معدل خطف انتباه `55.1%`، `69,984` ThruPlays بتكلفة `0.074 ج.م`، مع الشعار الرسمي (`maqam-logo.jpg`).
   - **02 — إنجاز للتطوير العقاري (`Engaz Developments` — دور سابق `04–10/2026`):** إبراز الحملات الممولة (`+32` حملة Meta بإنفاق `61.6K+ ج.م`، `161` ليد بـ `11.70 ج.م` في بسيون، `104` محادثات بـ `7.70 ج.م` على `L-sednawy-whatsapp`، `+2.5M ج.م` مبيعات/1,000 ج.م، `+1M` مشاهدة، `9` سكريبتات وتصوير درون) مع `Engaz Custom CRM` و`EngazDevelopments.com` وتقييم `5.0★` والشعار الرسمي المستخرج (`engaz-logo.jpg`).
   - **03 — د. سالي سالم (`Color Blue` — دور حالي):** نمو عضوي بـ `0 ج.م` إعلانات (`1,021,954+` مشاهدة FB، `64,007` نقرة، `4,746.8` ساعة مشاهدة) + أوتوميشن DM + `9` أدوات ويب تفاعلية لمجتمع `+191` أم بالصورة الرسمية (`sally-official.jpg`).
   - **04 — عيادة إنسايت (`Insight Clinic` — هندسة أنظمة فقط بدون تسويق):** حصر الدور في برمجة سيستم الـ EMR المشفر والموقع التعريفي وإزالة كافة مزاعم إدارة التسويق أو تقييم `5.0★` عنها، مع لقطة حية من الموقع (`insight-clinic-preview.jpg`).
   - تطبيق التحديثات كاملة على [`index.html`](file:///f:/Seo%20personal/index.html)، [`en.html`](file:///f:/Seo%20personal/en.html)، [`about.html`](file:///f:/Seo%20personal/about.html)، [`marketing-tanta.html`](file:///f:/Seo%20personal/marketing-tanta.html)، [`llms.txt`](file:///f:/Seo%20personal/llms.txt)، [`llms-full.txt`](file:///f:/Seo%20personal/llms-full.txt)، و[`CLAUDE_CONTEXT.md`](file:///f:/Seo%20personal/CLAUDE_CONTEXT.md).

---

## 🚀 5. تحديث أرقام مقام الحية + محرك الأتمتة اليومي للـ SEO والـ GEO (2026-12-16)
1. **تحديث أرقام مقام الموثقة (1 نوفمبر – 16 ديسمبر 2026 من Meta API + `maqam.eg1`):**
   - تحديث الأرقام إلى **`621,159+` مشاهدة إعلانية**، **`488,396+` وصول فريد** (`24.23 ج.م` CPM إجمالي)، **`126,515+` ThruPlay** (`55.1%` Hook Rate بالإطلاق و`0.074 ج.م/ThruPlay`)، **`105,438+` مشاهد 50%+** لإعادة الاستهداف، ونمو صفحة الفيسبوك **`4.2x` (`+318%`) من 645 إلى `2,700+` متابع** في 8 أيام (`2,241+` لايك مدفوع بـ `1.45 ج.م` إجمالياً و`1.14 ج.م` على `LAL 1%` و`0.83–1.01 ج.م` بالذروة)، وخفض الـ CPM بنسبة **`60.7%`** عبر `MAQAM Ad Sentinel` مع الحفاظ على سرية المنتج والموقع غير المعلنين.
2. **توسيع التغطية البحثية (مصر + طنطا + الخليج + الإنجليزية):**
   - إنشاء [`best-media-buyer-egypt.html`](file:///f:/Seo%20personal/best-media-buyer-egypt.html) و[`best-media-buyer-egypt-en.html`](file:///f:/Seo%20personal/best-media-buyer-egypt-en.html) لاستهداف عمليات البحث غير المربوطة بالاسم ("أفضل ميديا باير في مصر والخليج").
   - إنشاء [`media-buyer-gulf.html`](file:///f:/Seo%20personal/media-buyer-gulf.html) للسعودية والإمارات والكويت، و[`media-buying-en.html`](file:///f:/Seo%20personal/media-buying-en.html) للإنجليزية، و[`services.md`](file:///f:/Seo%20personal/services.md) لوكلاء الذكاء الاصطناعي.
   - رفع الصفحات النظيفة في `sitemap.xml` إلى `19` مساراً مع `hreflang` ثنائي الاتجاه.
3. **إصلاح القياس وبناء الداشبورد اليومي الآلي:**
   - إزالة النتيجة الوهمية `100%` من [`geo-evaluator.js`](file:///f:/Seo%20personal/geo-evaluator.js) وبناء فحص صادق للبحث والجاهزية.
   - إطلاق [`scripts/daily_seo_geo_engine.mjs`](file:///f:/Seo%20personal/scripts/daily_seo_geo_engine.mjs) + [`data/seo_geo_backlog.json`](file:///f:/Seo%20personal/data/seo_geo_backlog.json) + الداشبورد المحلي [`dashboard/seo-geo-dashboard.html`](file:///f:/Seo%20personal/dashboard/seo-geo-dashboard.html) + التقرير اليومي [`SEO_GEO_DAILY_REPORT.md`](file:///f:/Seo%20personal/SEO_GEO_DAILY_REPORT.md)، وترقية GitHub Actions ليعمل يومياً.


---

## 🚀 6. الإغلاق الكامل لخطة التحسين الشاملة (Days 2–10 + Linkable Tools + GitHub & OKF — 2026-12-18)
1. **إصلاح الأعطال التقنية ومحرك الأتمتة ([`seo-automation.js`](file:///f:/Seo%20personal/seo-automation.js)):**
   - فصل شبكة الربط الداخلي (`hubBlockEn` الإنجليزية لصفحات `-en` و`hubBlockAr` لصفحات العربية)، وإنفاذ `hreflang` ثنائي الاتجاه تلقائياً.
   - ضبط طول `<title>` (`<= 62`) و`<meta description>` (`<= 160`) في الصفحات الجديدة، إضافة `width`/`height` لكل `<img>` عبر 12 صفحة لمنع CLS، وتحديث `dateModified` إلى `2026-12-17`/`2026-12-18`.
   - تعديل أولوية الموديلات في [`api/generate-plan.js`](file:///f:/Seo%20personal/api/generate-plan.js) و[`api/next-question.js`](file:///f:/Seo%20personal/api/next-question.js) لتبدأ بـ `gemini-3.1-flash-lite-preview` و`gemini-3.5-flash-lite`.
2. **تنظيف وبناء سلطة GitHub وOff-Site Pack:**
   - تحديث [`README.md`](file:///f:/Seo%20personal/README.md) بالكامل وإصلاح بيانات بروفايل `Amr-Waled` على GitHub ومستودع `Amr-Waled.github.io` + `engaz-developments`، وإنشاء مستودع البروفايل العام `Amr-Waled/Amr-Waled`.
   - إعداد [`docs/OFFSITE_PUBLICATION_PACK.md`](file:///f:/Seo%20personal/docs/OFFSITE_PUBLICATION_PACK.md) بـ 3 مقالات LinkedIn جاهزة + Makeover البروفايل + خطة أدلة الأعمال وGoogle Business Profile.
3. **إطلاق 8 صفحات وأدوات جديدة + OKF & Agent Card (الإجمالي `27` صفحة HTML نظيفة + `10` ملفات Discovery):**
   - [`marketing-tanta-en.html`](file:///f:/Seo%20personal/marketing-tanta-en.html) + [`crm-systems-en.html`](file:///f:/Seo%20personal/crm-systems-en.html) + ترقية [`marketing-tanta.html`](file:///f:/Seo%20personal/marketing-tanta.html) بمدن الدلتا والغربية.
   - [`saudi-ecommerce-media-buying.html`](file:///f:/Seo%20personal/saudi-ecommerce-media-buying.html) + [`real-estate-media-buying-egypt.html`](file:///f:/Seo%20personal/real-estate-media-buying-egypt.html) + [`clinic-marketing-crm-egypt.html`](file:///f:/Seo%20personal/clinic-marketing-crm-egypt.html).
   - [`marketing-agency-vs-media-buyer.html`](file:///f:/Seo%20personal/marketing-agency-vs-media-buyer.html) + [`media-buyer-pricing-egypt-2026.html`](file:///f:/Seo%20personal/media-buyer-pricing-egypt-2026.html) + حاسبة [`roas-calculator.html`](file:///f:/Seo%20personal/roas-calculator.html).
   - حزمة Open Knowledge Format ([`okf/manifest.yaml`](file:///f:/Seo%20personal/okf/manifest.yaml)، [`okf/index.md`](file:///f:/Seo%20personal/okf/index.md)، [`okf/services.md`](file:///f:/Seo%20personal/okf/services.md)، [`okf/case-studies.md`](file:///f:/Seo%20personal/okf/case-studies.md)) + [`.well-known/agent.json`](file:///f:/Seo%20personal/.well-known/agent.json).
4. **ترقية القياس الصادق (`geo-evaluator.js` + `daily_seo_geo_engine.mjs`):**
   - فصل قياس `Live Search-Grounded AI` عن `Ungrounded LLM Recall` + بوابات فحص الصور، العناوين، ومنع تسرب اللغة العربية لصفحات الإنجليزية.

---

## 🚀 7. سد فجوة Marketing Manager / Digital Marketer + IndexNow + إصلاح hreflang وgeo-evaluator (2026-12-20)
1. **إطلاق 5 صفحات جديدة متعمقة (`32` صفحة HTML نظيفة منها `10` EN):**
   - [`marketing-manager-egypt.html`](file:///f:/Seo%20personal/marketing-manager-egypt.html) (`1,077` كلمة — AR) و[`marketing-manager-egypt-en.html`](file:///f:/Seo%20personal/marketing-manager-egypt-en.html) (`914` كلمة — EN) لاستهداف `مدير تسويق / ماركتينج مانجر / مسوق رقمي / ماركتيير / Marketing Manager / Digital Marketer`.
   - [`media-buyer-gulf-en.html`](file:///f:/Seo%20personal/media-buyer-gulf-en.html) (`634` كلمة) و[`saudi-ecommerce-media-buying-en.html`](file:///f:/Seo%20personal/saudi-ecommerce-media-buying-en.html) لإغلاق خطأي `hreflang` غير المتبادل نهائياً (`0` أخطاء).
   - [`media-buyer-pricing-egypt-2026-en.html`](file:///f:/Seo%20personal/media-buyer-pricing-egypt-2026-en.html) لمقارنة نماذج التسعير بالإنجليزية.
2. **توسيع الصفحات النحيفة وتقوية التموضع:**
   - توسيع [`media-buying-en.html`](file:///f:/Seo%20personal/media-buying-en.html) من `307` إلى `656` كلمة مع دعم Dark/Light Mode، وتحديث `Person.jobTitle` و`knowsAbout` والفوتر في [`index.html`](file:///f:/Seo%20personal/index.html) / [`en.html`](file:///f:/Seo%20personal/en.html) و[`about.html`](file:///f:/Seo%20personal/about.html)، ورفع روابط `/geo-2026` الداخلية من `2` إلى `23`.
3. **جاهزية الوكلاء وIndexNow والقياس الصادق:**
   - إضافة ملف التحقق وميزة `--indexnow` داخل [`seo-automation.js`](file:///f:/Seo%20personal/seo-automation.js) و`.github/workflows/seo-automation.yml` لإشعار Bing وCopilot وChatGPT Search فوراً.
   - إضافة HTTP `Link` discovery headers في [`vercel.json`](file:///f:/Seo%20personal/vercel.json) على `/` و`/en` وتحديث `llms.txt` و`llms-full.txt` و`services.md` و`/okf/*` و`/.well-known/agent.json`.
   - إصلاح خطأين في القياس داخل [`geo-evaluator.js`](file:///f:/Seo%20personal/geo-evaluator.js): عدم احتساب `amr-waled.github.io` كترتيب لـ `amrwaled.vercel.app`، ومنع احتساب ردود الرفض/الهلوسة (`not aware` / `AdMarketing` / `Digital Planets`) كـ Recall صحيح، وتوسيع الاختبارات من `9` إلى `15` استعلاماً تشمل الاسم المجرد `عمرو وليد` / `Amr Waled` ومدير التسويق والمسوق الرقمي.

---

## 📊 8. نتائج الاختبار الحي الحقيقي والتنفيذ الفوري على Google / LinkedIn / GBP (2026-12-20)
- **ملف البيانات الخام الموثق:** [`data/live_audit_2026_12_20.json`](file:///f:/Seo%20personal/data/live_audit_2026_12_20.json)
- **أرقام Google Search Console الفعلية (19 سبتمبر – 18 ديسمبر 2026):** `31` نقرة | `434` ظهور | `7.1%` CTR | متوسط ترتيب `6.4` | **`80` ظهور و`4` نقرات في Generative AI Search** (أغلبها على `/` و`/media-buyer-ai-playbook`) | `10` صفحات مفهرسة و`11` غير مفهرسة (حتى 14 ديسمبر) | **`6` روابط خارجية فقط** (`4` facebook + `2` vercel.app كلها على `/`).
- **اختبارات الذكاء الاصطناعي الحية (Real Chrome):**
  - Gemini (براند `"مين هو عمرو وليد"`): **#1** برابط `amrwaled.vercel.app`.
  - Gemini (غير براند مؤقت): **`0%`** — اقتبس `hamouda.media`, `ahmedebrahem.com`, `mostaql.com`, `sortlist.com`, `mohamedfagal.com`, `egelz.com`, `yellowpages.com.eg`.
  - ChatGPT (غير براند عربي + إنجليزي مؤقت): **`0%`** — اقتبس `wuzzuf.net`, `bayt.com`, `toptal.com`, `Medium`, `جريدة اكسترا نيوز`, خرائط جوجل (طنطا)، و7/10 عندهم دومين `.com/.net` مستقل.
- **ما نُفّذ فوراً داخل الجلسات المفتوحة:**
  1. إعادة إرسال `sitemap.xml` في GSC: ارتفع الاكتشاف من **`15` → `32` صفحة (`Success`)** (حصة `طلب الفهرسة` اليومية استُنفدت لليوم وتُعاد غداً).
  2. تحديث **LinkedIn** بالكامل (`amrwaledd`): Headline `145/220` محدث + تغيير Industry من `Engineering Services` إلى **`Marketing Services`** + إنهاء **Engaz Developments** عند `Oct 2026` + إضافة **`MAQAM` (`Nov 2026 – Present`)** بالأرقام الموثقة + تحديث `About` وتصحيح `Insight Clinic` إلى `Engineering Build Only`.
  3. اكتشاف وتحديث **Google Business Profile** الموثق (`عمرو وليد` — `5.0★` بتقييمين فقط و`109` تفاعل): تحديث الوصف (`596/750` حرف، قيد مراجعة Google ~10 دقائق) + نشر **أول Post** بزر `مزيد من المعلومات` إلى `/marketing-manager-egypt` (بدون نسخه لصفحة إنجاز).

---

## 🚀 9. التتبع المباشر + توسيع 3 صفحات EN + تجديد الـ CV PDF + RSS 2.0 + إصلاح `github.io` و`IndexNow` (2026-12-23 → 2026-12-25)
1. **منظومة التتبع والتحويل الحية (`d5533bb`, `f3b9fc9`):**
   - تفعيل **Vercel Web Analytics** (`/_vercel/insights/script.js`) + **GA4 (`G-9FDYXLZ85M`)** + تتبع أحداث `whatsapp_click` / `phone_click` / `email_click` + **Microsoft Clarity (`zxlg5vbbj2`)** على كافة صفحات الموقع.
   - قراءة أول بيانات حية (23–24 ديسمبر): `9` زوار على Vercel (`100%` موبايل)، `5` جلسات بشرية على Clarity (`65.8%` Scroll، أداء `95/100`، `LCP 0.43s`، **`1` `Outbound click`**)، وكشف تسرب **`2` من `5` جلسات** لدومين `amr-waled.github.io` القديم.
2. **توحيد الدومين وإغلاق تسرب `amr-waled.github.io`:**
   - حقن JavaScript Canonical Redirect محدود حصرياً لـ `location.hostname==='amr-waled.github.io'` نحو `https://amrwaled.vercel.app` عبر [`seo-automation.js`](file:///f:/Seo%20personal/seo-automation.js) (لا يلمس Vercel أو `localhost`).
3. **إطلاق 3 صفحات مرآة إنجليزية عالية النية (`35` صفحة HTML نظيفة منها `13` EN و`0` أخطاء `hreflang`):**
   - [`real-estate-media-buying-egypt-en.html`](file:///f:/Seo%20personal/real-estate-media-buying-egypt-en.html)
   - [`clinic-marketing-crm-egypt-en.html`](file:///f:/Seo%20personal/clinic-marketing-crm-egypt-en.html)
   - [`marketing-agency-vs-media-buyer-en.html`](file:///f:/Seo%20personal/marketing-agency-vs-media-buyer-en.html)
4. **تجديد السيرة الذاتية [`Amr_Waled_CV.pdf`](file:///f:/Seo%20personal/Amr_Waled_CV.pdf) + `rss.xml` + ترقية `Person` Schema & `Link` Headers:**
   - إعادة توليد `Amr_Waled_CV.pdf` (صفحتان احترافيتان من [`docs/Amr_Waled_CV_source.html`](file:///f:/Seo%20personal/docs/Amr_Waled_CV_source.html)) بدلاً من النسخة القديمة التي كانت تشير للسنة الثالثة وإنجاز كعمل حالي، وربطه في `Person.subjectOf` و`Link` headers و`robots.txt` و`rss.xml` و`llms.txt` و`/.well-known/agent.json`.
   - إنشاء [`rss.xml`](file:///f:/Seo%20personal/rss.xml) تلقائياً (`36` عنصر: `35` صفحة + الـ CV PDF) وإصلاح `Link` headers في [`vercel.json`](file:///f:/Seo%20personal/vercel.json) وتوسيع `Person.alternateName` في `index.html`.
5. **تحديث أرقام مقام الحية (`2026-12-24 21:20 EET`) وإصلاح `IndexNow`:**
   - مزامنة الأرقام الحية عبر كافة الصفحات وملفات الاكتشاف (`995,090` مشاهدة 28 يوماً `+635%`، `318,585` مشاهدة 3 ثوانٍ، `56d 14h` وقت مشاهدة، `97.4%` أعمار `25–54`، `4,600+` متابع `+1,624%`، `19,223` زيارة بروفايل `+257%`، ريل `vid elbet` `177,120` مشاهدة `<24h`، `PianoLine` `426,849` مشاهدة).
   - اكتشاف أن `api.indexnow.org` و`www.bing.com/indexnow` يعيدان `403 UserForbiddedToAccessSite` (يتطلب تفعيل الموقع في Bing Webmaster Tools مرة واحدة)، بينما **`https://yandex.com/indexnow` يعيد `200 OK {"success":true}`** — تم تعديل `pingIndexNow()` لإرسال Batch POST لكل من Yandex وIndexNow Global مع تقرير صريح.

---

## 🔥 10. تنفيذ مباشر على Chrome (GSC + Bing Webmaster Tools + GA4 + Clarity + LinkedIn + GBP — 2026-12-26)
1. **Google Search Console (`amrwaled.vercel.app`):**
   - إعادة إرسال `/sitemap.xml` ← **اكتشف `35` صفحة (`تم الإجراء بنجاح`)** بدلاً من `32`.
   - ارتفاع الصفحات المفهرسة فعلياً من **`10` → `18` صفحة** (`+80%` خلال أيام)، والظهور إلى **`468`** (`31` نقرة، متوسط ترتيب `6.3`)، وظهور كلمات غير براند (`شراء الوسائط البرمجية`, `الاعلانات`, `advertising agency`, `marketing agency`).
   - **Generative AI Search** ارتفع إلى **`92` ظهور و`4` نقرات (`4.3%` CTR)** مع دخول صفحات جديدة (`/real-estate-media-buying-egypt`, `/saudi-ecommerce-media-buying`, `/en`, `/about`).
   - الروابط الخارجية ما زالت **`6` فقط** (`4` facebook + `2` vercel.app) — تم الوصول لحد `طلب الفهرسة` اليومي عند اختبار `/real-estate-media-buying-egypt-en` (يتجدد غداً).
2. **Bing Webmaster Tools (الاكتشاف الأهم):**
   - كان مضافاً `amr-waled.github.io` فقط (`2` نقرة / `32` ظهور) وليس `amrwaled.vercel.app`!
   - تم استيراد **`https://amrwaled.vercel.app/`** مباشرة من GSC (دون لمس `engazdevelopments.com`): تم تفعيل `sitemap.xml` (**`35` URLs, `Success`, `0` errors**) + إرسال **`https://amrwaled.vercel.app/rss.xml`** (`Processing`). تم فتح لوحة **Bing AI Performance** لتتبع اقتباسات Copilot وPartners.
3. **GA4 (`G-9FDYXLZ85M`) & Microsoft Clarity (`zxlg5vbbj2`):**
   - **GA4 (آخر 7 أيام):** **`18` مستخدم نشط** (`9` مصر: `3` الإسكندرية، `3` طنطا)، `72` حدثاً، منهم **`whatsapp_click = 3` نقرات من `2` مستخدم فريد (`11.11%` تحويل مباشر للواتساب!)** و`4` نقرات `click` خارجية و`bing / organic = 1`.
   - **Clarity (آخر 3 أيام):** **`8` جلسات بشرية** (`6` بوتات مستبعدة)، **`69.62%` عمق تمرير**، **`2` جلسات `Outbound click`**، أداء **`95/100`** (`LCP 0.43s`)، و`0` أخطاء JS.
4. **LinkedIn (`amrwaledd` — `3,820` متابع):**
   - تحديث وصف خبرة **MAQAM** بالكامل بأرقام 24–25 ديسمبر (`995,090+`, `4,600+`, `177,120`, `426,849`) مع إبقاء `Notify network: Off`.
   - رصد أن معاينة روابط **Featured (`Add a link`)** في LinkedIn ترفض نطاق `*.vercel.app` رغم رجوع `200 OK` ووسوم `og:` كاملة لـ `LinkedInBot/1.0` (دافع إضافي قوي لشراء `amrwaled.com`).
5. **Google Business Profile (`عمرو وليد` — `5.0★`):**
   - ارتفاع التفاعلات من **`109` → `121`**، واعتماد الوصف الجديد لايف (`من عمرو وليد`)، ونشر **GBP Post #2** بأرقام مقام الحية وزر `مزيد من المعلومات` ← `/roas-calculator` (بدون نسخه لصفحة إنجاز).
