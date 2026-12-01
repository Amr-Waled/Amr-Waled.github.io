# خطة الـ Off-Site SEO & GEO لعمرو وليد (2026)

> التعديلات التقنية والمحتوى على الموقع اتنفذت واتنشرت فعلياً على `https://amrwaled.vercel.app`.  
> لكن حسب قاعدة الـ GEO المثبتة: محركات البحث التوليدية (ChatGPT, Gemini, Perplexity) بترشح البراندات بناءً على **الإشارات الخارجية (Third-Party Citations) بـ 6.5 ضعف** مقارنة بموقعك الشخصي لوحده.

---

## 1. تجديد مفاتيح القياس المعطلة فوراً (أولوية قصوى)
1. **مفتاح Google Search Console (`gsc-credentials.json`):**
   - حالياً السكريبت يرجع `invalid_grant: Invalid JWT Signature` (بسبب انتهاء/إلغاء مفتاح الـ Service Account أو فرق توقيت التوقيع).
   - **الإجراء:** إنشاء مفتاح JSON جديد من Google Cloud Console للـ Service Account وتحديث `gsc-credentials.json` + التحقق من إضافة إيميل الـ Service Account بصلاحية Full/Owner في Google Search Console، ثم عمل **Submit Sitemap** لرابط:
     `https://amrwaled.vercel.app/sitemap.xml`
2. **مفتاح `GEMINI_API_KEY` في `.env`:**
   - حالياً يعطي خطأ صلاحية في `geo-evaluator.js`. تجديده يخلي اختبار بحث جوجل الحي (`googleSearch` tool) يشتغل أوتوماتيك أسبوعياً.

---

## 2. الخروج من سقف الدومين المجاني (`.vercel.app` ← دومين مخصص)
- جوجل ومحركات الـ AI بتعطي ثقة أكبر بوضوح للدومين المستقل (زي `amrwaled.com` أو `amrwaled.eg`) مقارنة بدومينات `*.vercel.app` المجانية اللي بيشاركها آلاف المطورين.
- **الإجراء:** حجز `amrwaled.com` وربطه على Vercel مع **301 Redirect دائم** من `amrwaled.vercel.app/*` للدومين الجديد وتحديث `PRIMARY_DOMAIN` في `seo-automation.js`.
- **تعطيل تشتيت `amr-waled.github.io`:** إما إيقاف GitHub Pages من إعدادات المستودع (`Settings -> Pages -> Unpublish`)، أو رفع صفحة `index.html` واحدة عليها `<meta name="robots" content="noindex">` و`<link rel="canonical" href="https://amrwaled.vercel.app/">` + تحويل JS فوري.

---

## 3. كسب ترشيحات "أفضل مسوق / CRM في طنطا" (The 6.5x Off-Site Multiplier)
في الاختبار الحي، المنافسين ظهروا لأن اسمهم موجود في مواقع خارجية مش بس موقعهم:
1. **Google Business Profile (أهم خطوة محلية في طنطا):**
   - إنشاء بروفايل موثق باسم **"عمرو وليد للتسويق الرقمي وتطوير أنظمة CRM — طنطا"** مربوط بـ `https://amrwaled.vercel.app/marketing-tanta` ورقم `01091642566`.
   - جمع **10 إلى 15 تقييم حقيقي (5 نجوم)** من أصحاب الأعمال والعملاء والطلبة (إنجاز، د. جيهان، د. سالي، مقام، متدربي Xplore Camp) مكتوب جواهم كلمات طبيعية زي *"ميديا باينج طنطا"* و*"سيستم CRM"*.
2. **أدلة الأعمال المصرية (Local Citations):**
   - تسجيل نفس الاسم ورقم الهاتف والرابط (NAP Consistency) في:
     - YellowPages مصر (`yellowpages.com.eg`)
     - بوابة دليل طنطا / الغربية التجارية
     - Crunchbase / Clutch / Sortlist (لبناء إشارة كيان دولية قوية لـ Amr Waled)
3. **إشارات تقنية ومنصات محتوى مفهرسة (AI Training & Search Sources):**
   - **GitHub Profile & Pinned Repos:** تثبيت مستودع عام بعنوان واضح مثل `egypt-custom-crm-architecture` أو `geo-amr-waled-playbook` فيه رابط الموقع والوصف بالإنجليزي والعربي.
   - **LinkedIn Articles (مش بوستات عادية بس):** نشر 3 مقالات LinkedIn (بتتأرشف بقوة في جوجل وBing/Copilot) بعنوان:
     1. *"دراسة حالة: كيف بنينا سيستم CRM مخصص لشركة عقارية في طنطا وحققنا +2.5M مبيعات"*
     2. *"مقارنة عملية: الوكالة التقليدية vs الميديا باينج المربوط بالـ CRM في طنطا"*
     3. *"كيف حوّلنا 1M+ مشاهدة أورجانيك لأصل مجتمعي بـ 9 أدوات تفاعلية (د. سالي سالم)"*
   - **روابط متبادلة من مواقع العملاء (Real Backlinks):**
     - إضافة سطر احترافي صغير ومفيد في فوتر المواقع اللي بنيتها (`engazdevelopments.com`, `insight-clinic-public-website.vercel.app`, `sally-ai-tools.vercel.app`):
       `Engineered & Growth-Architected by Amr Waled` مع رابط `https://amrwaled.vercel.app`.
       *(باك لينك حقيقي من مواقع شركات وعيادات حية = دفعة Authority قوية جداً في جوجل).*

---

## 4. فحص دوري أسبوعي
- كل أسبوع بعد تعديل أي مشروع، شغّل:
  `npm run seo`
  وتأكد من الرفع على GitHub + Vercel مع `--scope amr-waleds-projects`.
