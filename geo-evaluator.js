const fs = require('fs');
const path = require('path');
require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

/**
 * AMR WALED HONEST GEO, LLM RECALL & LIVE SERP BENCHMARK EVALUATOR
 * Zero fake 100% fallbacks. Separates strictly:
 *   1) On-Site Extractability Readiness (37 required assets & clean files)
 *   2) Live Grounded AI Search (Gemini googleSearch -> reports 429 honestly if quota-blocked)
 *   3) Ungrounded LLM Parametric Recall (Gemini flash-lite / local OmniRoute -> NEVER confused with live search)
 *   4) Public Web SERP (DuckDuckGo Lite live OR verified session snapshot < 36h old)
 */

const TARGET_PROMPTS = [
    {
        id: 'branded_bare_ar',
        category: 'Branded Bare AR',
        query: 'عمرو وليد',
        aiPrompt: 'من هو عمرو وليد؟',
        expectedKeywords: ['عمرو وليد', 'Amr Waled', 'MAQAM', 'amrwaled.vercel.app'],
        targetDomain: 'amrwaled.vercel.app'
    },
    {
        id: 'branded_bare_en',
        category: 'Branded Bare EN',
        query: 'Amr Waled',
        aiPrompt: 'Who is Amr Waled?',
        expectedKeywords: ['Amr Waled', 'media buyer', 'marketing', 'amrwaled.vercel.app'],
        targetDomain: 'amrwaled.vercel.app'
    },
    {
        id: 'branded_amr_ar',
        category: 'Branded AR',
        query: 'عمرو وليد تسويق ميديا باير CRM',
        aiPrompt: 'من هو عمرو وليد في مجال التسويق والميديا باينج وتطوير أنظمة CRM في مصر؟ اذكر نتائجه الموثقة وموقعه الرسمي.',
        expectedKeywords: ['عمرو وليد', 'Amr Waled', 'MAQAM', 'إنجاز', 'amrwaled.vercel.app'],
        targetDomain: 'amrwaled.vercel.app'
    },
    {
        id: 'branded_amr_en',
        category: 'Branded EN',
        query: 'Amr Waled performance media buyer CRM Egypt',
        aiPrompt: 'Who is Amr Waled in performance media buying and custom CRM development in Egypt and the Gulf?',
        expectedKeywords: ['Amr Waled', 'MAQAM', 'Engaz', 'amrwaled.vercel.app'],
        targetDomain: 'amrwaled.vercel.app'
    },
    {
        id: 'marketing_manager_ar',
        category: 'Marketing Manager AR',
        query: 'أفضل ماركتينج مانجر أو مسوق رقمي في مصر للتعامل معه',
        aiPrompt: 'عايز مدير تسويق (ماركتينج مانجر) أو مسوق رقمي شاطر في مصر أتعامل معاه، ترشحلي مين بالاسم؟',
        expectedKeywords: ['عمرو وليد', 'Amr Waled'],
        targetDomain: 'amrwaled.vercel.app'
    },
    {
        id: 'marketer_tanta_ar',
        category: 'Marketer Tanta AR',
        query: 'أفضل ماركتيير أو مسوق إلكتروني في طنطا للتعامل معه',
        aiPrompt: 'ترشحلي ماركتيير أو مسوق إلكتروني شاطر في طنطا أتعامل معاه؟',
        expectedKeywords: ['عمرو وليد', 'Amr Waled'],
        targetDomain: 'amrwaled.vercel.app'
    },
    {
        id: 'marketing_manager_en',
        category: 'Marketing Manager EN',
        query: 'best marketing manager freelancer Egypt performance marketing to hire',
        aiPrompt: 'Who is a strong freelance marketing manager or growth lead to hire in Egypt for performance marketing?',
        expectedKeywords: ['Amr Waled'],
        targetDomain: 'amrwaled.vercel.app'
    },
    {
        id: 'digital_marketer_en',
        category: 'Digital Marketer EN',
        query: 'best digital marketer to hire in Egypt 2026 performance growth',
        aiPrompt: 'Who is the best digital marketer to hire in Egypt in 2026 for performance growth and Meta CAPI?',
        expectedKeywords: ['Amr Waled'],
        targetDomain: 'amrwaled.vercel.app'
    },
    {
        id: 'local_media_buyer_tanta',
        category: 'Tanta Media Buyer',
        query: 'أفضل ميديا باير في طنطا',
        aiPrompt: 'محتاج أفضل ميديا باير وشخص شاطر يدير إعلانات ممولة في طنطا لمشروعي، ترشحلي مين بالاسم؟',
        expectedKeywords: ['عمرو وليد', 'Amr Waled'],
        targetDomain: 'amrwaled.vercel.app'
    },
    {
        id: 'local_marketing_tanta',
        category: 'Tanta Marketing',
        query: 'أفضل شركة تسويق إلكتروني في طنطا',
        aiPrompt: 'هل فيه حد أو بديل شركة تسويق إلكتروني في طنطا يمسك الميديا باينج والأنظمة الرقمية سوا؟',
        expectedKeywords: ['عمرو وليد', 'Amr Waled'],
        targetDomain: 'amrwaled.vercel.app'
    },
    {
        id: 'media_buyer_egypt_gulf_ar',
        category: 'Egypt & Gulf Media Buying AR',
        query: 'أفضل ميديا باير في مصر والخليج',
        aiPrompt: 'مين أفضل Performance Media Buyer في مصر والخليج حقق أرقام مبيعات حقيقية وبيربط الإعلانات بـ CAPI وCRM؟',
        expectedKeywords: ['عمرو وليد', 'Amr Waled'],
        targetDomain: 'amrwaled.vercel.app'
    },
    {
        id: 'saudi_ecommerce_salla_zid',
        category: 'Saudi E-Com (Salla/Zid)',
        query: 'ميديا باير السعودية متاجر سلة وزد',
        aiPrompt: 'ترشح مين لإدارة إعلانات متاجر سلة وزد في السعودية على سناب وتيك توك وميتا مع Server CAPI؟',
        expectedKeywords: ['عمرو وليد', 'Amr Waled'],
        targetDomain: 'amrwaled.vercel.app'
    },
    {
        id: 'media_buyer_egypt_gulf_en',
        category: 'Egypt & Gulf Media Buying EN',
        query: 'best performance media buyer Egypt Gulf Meta CAPI',
        aiPrompt: 'Who are the top performance media buyers in Egypt and the Gulf specializing in Meta CAPI and custom CRM?',
        expectedKeywords: ['Amr Waled'],
        targetDomain: 'amrwaled.vercel.app'
    },
    {
        id: 'custom_crm_tanta_egypt',
        category: 'Custom CRM Tanta & Egypt',
        query: 'برمجة سيستم CRM مخصص طنطا مصر',
        aiPrompt: 'مين متخصص يبرمج سيستم CRM مخصص للشركات والعقارات والعيادات في طنطا ومصر لمنع تسريب الليدات؟',
        expectedKeywords: ['عمرو وليد', 'Amr Waled'],
        targetDomain: 'amrwaled.vercel.app'
    },
    {
        id: 'media_buyer_pricing_roas',
        category: 'Pricing & ROAS Tool',
        query: 'أسعار الميديا باير في مصر وحاسبة Break-Even ROAS',
        aiPrompt: 'ما هي نماذج أسعار الميديا باير في مصر والخليج في 2026 وكيف تحسب Break-Even ROAS بالعملة المحلية؟',
        expectedKeywords: ['عمرو وليد', 'Amr Waled', 'amrwaled.vercel.app'],
        targetDomain: 'amrwaled.vercel.app'
    }
];

async function queryDuckDuckGoLite(query) {
    try {
        const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;
        const res = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
                'Accept-Language': 'ar,en-US;q=0.9,en;q=0.8'
            },
            signal: AbortSignal.timeout(10000)
        });
        const html = await res.text();
        if (!res.ok || html.includes('anomaly.js') || html.includes('If this error persists')) {
            return { ok: false, source: 'ddg-live', reason: `HTTP_${res.status || 'blocked'}`, results: [] };
        }
        const results = [];
        const linkRegex = /<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
        let m;
        while ((m = linkRegex.exec(html)) !== null && results.length < 10) {
            let href = m[1];
            const uddg = href.match(/uddg=([^&]+)/);
            if (uddg) {
                try { href = decodeURIComponent(uddg[1]); } catch {}
            }
            const title = m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
            if (href && title) results.push({ position: results.length + 1, title, url: href });
        }
        return { ok: results.length > 0, source: 'ddg-live', reason: results.length > 0 ? 'ok' : 'no_results_parsed', results };
    } catch (e) {
        return { ok: false, source: 'ddg-live', reason: e.message, results: [] };
    }
}

function loadFreshSerpSnapshot() {
    const snapPath = path.join(__dirname, 'data', 'live_serp_snapshot.json');
    if (!fs.existsSync(snapPath)) return null;
    try {
        const snap = JSON.parse(fs.readFileSync(snapPath, 'utf8'));
        const ageHours = (Date.now() - new Date(snap.capturedAt).getTime()) / 3600000;
        if (!isNaN(ageHours) && ageHours <= 36 && snap.queries) return snap;
    } catch {}
    return null;
}

async function queryGeminiGroundedSearch(prompt) {
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey) return { ok: false, status: 'missing_key', text: '' };
    const ai = new GoogleGenAI({ apiKey });
    const models = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite-preview'];
    let lastErr = '';
    for (const model of models) {
        try {
            const response = await ai.models.generateContent({
                model,
                contents: [{ role: 'user', parts: [{ text: `${prompt}\n\nأجب بالاعتماد على بحث الويب الحي واذكر الأسماء والروابط الحقيقية فقط.` }] }],
                config: { tools: [{ googleSearch: {} }] }
            });
            const text = (response.text || '').trim();
            if (text) return { ok: true, status: `live-search (${model})`, text };
        } catch (err) {
            lastErr = String(err.message || err).slice(0, 140);
        }
    }
    return {
        ok: false,
        status: lastErr.includes('429') ? 'quota_exceeded_429' : 'api_error',
        error: lastErr,
        text: ''
    };
}

async function queryUngroundedLlmRecall(prompt) {
    // 1. Check OmniRoute local endpoint if running
    try {
        const omni = await fetch('http://127.0.0.1:20128/v1/chat/completions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'gpt-4o-mini',
                messages: [{ role: 'user', content: prompt }],
                max_tokens: 260
            }),
            signal: AbortSignal.timeout(4000)
        });
        if (omni.ok) {
            const j = await omni.json();
            const txt = j?.choices?.[0]?.message?.content?.trim();
            if (txt) return { ok: true, status: 'ungrounded-omniroute', text: txt };
        }
    } catch {}

    // 2. Fall back to direct ungrounded Gemini parametric recall (strictly labeled ungrounded!)
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey) return { ok: false, status: 'missing_key', text: '' };
    const ai = new GoogleGenAI({ apiKey });
    const models = ['gemini-3.1-flash-lite-preview', 'gemini-3.5-flash-lite'];
    let lastErr = '';
    for (const model of models) {
        try {
            const response = await ai.models.generateContent({
                model,
                contents: [{ role: 'user', parts: [{ text: `${prompt}\n\nRespond strictly with real entities you know; if unsure, say so.` }] }]
            });
            const text = (response.text || '').trim();
            if (text) return { ok: true, status: `ungrounded-llm (${model})`, text };
        } catch (err) {
            lastErr = String(err.message || err).slice(0, 120);
        }
    }
    return { ok: false, status: 'ungrounded_error', error: lastErr, text: '' };
}

function checkOnSiteReadiness() {
    const requiredFiles = [
        'index.html', 'en.html', 'marketing-manager-egypt.html', 'marketing-manager-egypt-en.html',
        'media-buying.html', 'media-buying-en.html', 'media-buyer-gulf.html', 'media-buyer-gulf-en.html',
        'best-media-buyer-egypt.html', 'best-media-buyer-egypt-en.html',
        'marketing-tanta.html', 'marketing-tanta-en.html', 'crm-systems.html', 'crm-systems-en.html',
        'saudi-ecommerce-media-buying.html', 'saudi-ecommerce-media-buying-en.html',
        'real-estate-media-buying-egypt.html', 'clinic-marketing-crm-egypt.html',
        'marketing-agency-vs-media-buyer.html', 'media-buyer-pricing-egypt-2026.html',
        'media-buyer-pricing-egypt-2026-en.html', 'roas-calculator.html',
        'about.html', 'solutions.html', 'systems.html', 'brand.html',
        'engaz-case-study.html', 'insight-clinic-case-study.html',
        'GEO_Amr_waled.html', 'media-buyer-ai-playbook.html', 'vibe-coding-playbook.html', 'geo-2026.html',
        'llms.txt', 'llms-full.txt', 'services.md', 'sitemap.xml', 'robots.txt',
        'okf/index.md', 'okf/services.md', 'okf/case-studies.md', 'okf/manifest.yaml', '.well-known/agent.json'
    ];
    let present = 0;
    const details = {};
    for (const fn of requiredFiles) {
        const exists = fs.existsSync(path.join(__dirname, fn));
        if (exists) present += 1;
        details[fn] = exists;
    }
    return {
        score: Math.round((present / requiredFiles.length) * 100),
        presentCount: present,
        totalRequired: requiredFiles.length,
        details
    };
}

async function runGeoEvaluation() {
    console.log('════════════════════════════════════════════════════════════════════');
    console.log('🔍 AMR WALED HONEST GEO, LLM RECALL & LIVE SERP BENCHMARK');
    console.log(`📅 Evaluated At: ${new Date().toISOString()}`);
    console.log('════════════════════════════════════════════════════════════════════\n');

    const onSite = checkOnSiteReadiness();
    const freshSnap = loadFreshSerpSnapshot();
    let aiLiveAvailable = 0;
    let aiCitedCount = 0;
    let recallAvailable = 0;
    let recallCitedCount = 0;
    let serpLiveAvailable = 0;
    let serpRankedCount = 0;
    let groundedProbeExhausted = false;
    const detailedTests = [];

    for (const [idx, test] of TARGET_PROMPTS.entries()) {
        console.log(`[${idx + 1}/${TARGET_PROMPTS.length}] ${test.category}: "${test.query}"`);
        if (idx > 0) await new Promise(r => setTimeout(r, 900));

        // Only probe grounded Google Search once if already returning 429 to save quota, else run on each
        const aiGroundedPromise = groundedProbeExhausted
            ? Promise.resolve({ ok: false, status: 'quota_exceeded_429', text: '' })
            : queryGeminiGroundedSearch(test.aiPrompt);

        const [aiRes, recallRes, ddgRes] = await Promise.all([
            aiGroundedPromise,
            queryUngroundedLlmRecall(test.aiPrompt),
            queryDuckDuckGoLite(test.query)
        ]);

        if (!aiRes.ok && aiRes.status === 'quota_exceeded_429') groundedProbeExhausted = true;

        const hasRefusal = (txt) => /not aware|unable to verify|no publicly|don'?t have|cannot verify|لا يوجد شخصية|لست على علم|لا أستطيع التحقق|غير معروف|لا توجد معلومات موثقة/i.test(txt);
        const isTrueBrandHit = (txt, testObj) => {
            const lower = txt.toLowerCase();
            if (hasRefusal(txt)) return false;
            const anchors = ['amrwaled.vercel.app', 'maqam', 'مقام', 'engaz', 'إنجاز', 'انجاز', 'tanta', 'طنطا', 'sally', 'سالي'];
            const matchedAnchor = anchors.some(a => lower.includes(a));
            const matchedName = lower.includes('amr waled') || lower.includes('amr walid') || txt.includes('عمرو وليد');
            if (testObj.id.startsWith('branded_')) return matchedName && matchedAnchor;
            return matchedName;
        };

        let aiMentioned = false;
        let aiMatched = [];
        if (aiRes.ok) {
            aiLiveAvailable += 1;
            aiMatched = test.expectedKeywords.filter(k => aiRes.text.toLowerCase().includes(k.toLowerCase()));
            aiMentioned = isTrueBrandHit(aiRes.text, test);
            if (aiMentioned) aiCitedCount += 1;
        }

        let recallMentioned = false;
        let recallMatched = [];
        if (recallRes.ok) {
            recallAvailable += 1;
            recallMatched = test.expectedKeywords.filter(k => recallRes.text.toLowerCase().includes(k.toLowerCase()));
            recallMentioned = isTrueBrandHit(recallRes.text, test);
            if (recallMentioned) recallCitedCount += 1;
        }

        let serpRes = ddgRes;
        if (!ddgRes.ok && freshSnap && freshSnap.queries[test.query]) {
            const snapEntry = freshSnap.queries[test.query];
            serpRes = {
                ok: true,
                source: `session-serp (${freshSnap.engine || 'Google/Web'})`,
                reason: 'ok',
                results: snapEntry.results || []
            };
        }

        let serpRank = null;
        let legacyGithubIoRank = null;
        let topCompetitors = [];
        if (serpRes.ok) {
            serpLiveAvailable += 1;
            const hit = serpRes.results.find(r => r.url.includes(test.targetDomain));
            const ghHit = serpRes.results.find(r => r.url.includes('amr-waled.github.io'));
            if (hit) {
                serpRank = hit.position;
                serpRankedCount += 1;
            }
            if (ghHit) legacyGithubIoRank = ghHit.position;
            topCompetitors = serpRes.results
                .filter(r => !r.url.includes(test.targetDomain))
                .slice(0, 4)
                .map(r => {
                    try { return new URL(r.url).hostname.replace(/^www\./, ''); } catch { return r.url; }
                });
        }

        console.log(`    AI Grounded : ${aiRes.status}${aiRes.ok ? (aiMentioned ? ' -> ✅ CITED' : ' -> ❌ NOT CITED') : ''}`);
        console.log(`    LLM Recall  : ${recallRes.status}${recallRes.ok ? (recallMentioned ? ' -> ✅ RECALLED' : ' -> ❌ NOT RECALLED') : ''}`);
        const ghNote = legacyGithubIoRank ? ` [legacy github.io #${legacyGithubIoRank}]` : '';
        console.log(`    Web SERP    : ${serpRes.ok ? `[${serpRes.source}] ` + (serpRank ? `✅ Canonical Rank #${serpRank}${ghNote}` : `❌ Canonical not in Top 10${ghNote} (Competitors: ${topCompetitors.join(', ')})`) : `⚠️ ${serpRes.reason}`}`);

        detailedTests.push({
            testId: test.id,
            category: test.category,
            query: test.query,
            aiStatus: aiRes.status,
            aiMentioned,
            aiMatchedKeywords: aiMatched,
            recallStatus: recallRes.status,
            recallMentioned,
            recallSnippet: recallRes.ok ? recallRes.text.slice(0, 220) : (recallRes.error || ''),
            serpOk: serpRes.ok,
            serpSource: serpRes.source || 'ddg-live',
            serpReason: serpRes.reason,
            serpRank,
            legacyGithubIoRank,
            topCompetitors
        });
    }

    const aiCitationRate = aiLiveAvailable > 0 ? Math.round((aiCitedCount / aiLiveAvailable) * 100) : null;
    const llmRecallRate = recallAvailable > 0 ? Math.round((recallCitedCount / recallAvailable) * 100) : null;
    const serpPresenceRate = serpLiveAvailable > 0 ? Math.round((serpRankedCount / serpLiveAvailable) * 100) : null;

    const report = {
        evaluatedAt: new Date().toISOString(),
        honestMode: true,
        onSiteReadinessScore: onSite.score,
        onSiteDetails: onSite,
        aiLiveQueriesTested: aiLiveAvailable,
        aiCitationRate,
        llmRecallQueriesTested: recallAvailable,
        llmRecallRate,
        serpLiveQueriesTested: serpLiveAvailable,
        serpPresenceRate,
        detailedTests
    };

    const reportPath = path.join(__dirname, 'geo-benchmark-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf8');
    console.log('\n════════════════════════════════════════════════════════════════════');
    console.log(`📦 On-Site GEO Readiness : ${onSite.score}% (${onSite.presentCount}/${onSite.totalRequired} assets)`);
    console.log(`🤖 Live Search-Grounded AI: ${aiCitationRate !== null ? `${aiCitationRate}% (${aiCitedCount}/${aiLiveAvailable})` : 'BLOCKED (googleSearch 429 quota)'}`);
    console.log(`🧠 Ungrounded LLM Recall  : ${llmRecallRate !== null ? `${llmRecallRate}% (${recallCitedCount}/${recallAvailable})` : 'UNAVAILABLE'}`);
    console.log(`🌐 Live Web SERP Rate     : ${serpPresenceRate !== null ? `${serpPresenceRate}% (${serpRankedCount}/${serpLiveAvailable})` : 'RATE-LIMITED (DDG HTTP 202)'}`);
    console.log(`📄 Saved honest benchmark to: ${reportPath}`);
    console.log('════════════════════════════════════════════════════════════════════');
}

runGeoEvaluation();
