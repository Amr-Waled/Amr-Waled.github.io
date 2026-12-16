const fs = require('fs');
const path = require('path');
require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

/**
 * AMR WALED GEO & LIVE VISIBILITY EVALUATOR (No Fake 100% Fallbacks)
 * Evaluates both:
 *   1) Live AI Search (Gemini Google Search grounding or OmniRoute if available)
 *   2) Live Public Web SERP + On-Site GEO Extractability Readiness
 */

const TARGET_PROMPTS = [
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
        id: 'media_buyer_gulf_ar',
        category: 'Gulf Media Buying AR',
        query: 'ميديا باير السعودية الإمارات الكويت',
        aiPrompt: 'أرشح مين كـ ميديا باير يدير حملات إعلانية في السعودية والإمارات والكويت بربط CAPI؟',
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
            signal: AbortSignal.timeout(12000)
        });
        const html = await res.text();
        if (!res.ok || html.includes('anomaly.js') || html.includes('If this error persists')) {
            return { ok: false, reason: `HTTP_${res.status || 'blocked'}`, results: [] };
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
        return { ok: results.length > 0, reason: results.length > 0 ? 'ok' : 'no_results_parsed', results };
    } catch (e) {
        return { ok: false, reason: e.message, results: [] };
    }
}

async function queryGeminiLive(prompt) {
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey) return { ok: false, status: 'missing_key', text: '' };
    const ai = new GoogleGenAI({ apiKey });
    const models = ['gemini-3.5-flash-lite', 'gemini-3.8-flash'];
    let lastErr = '';
    for (const model of models) {
        try {
            const response = await ai.models.generateContent({
                model,
                contents: [{ role: 'user', parts: [{ text: `${prompt}\n\nأجب بالاعتماد على بحث الويب الحي واذكر الأسماء والروابط الحقيقية فقط.` }] }],
                config: { tools: [{ googleSearch: {} }] }
            });
            const text = (response.text || '').trim();
            if (text) return { ok: true, status: `live (${model})`, text };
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

function checkOnSiteReadiness() {
    const requiredFiles = [
        'index.html', 'en.html', 'media-buying.html', 'media-buying-en.html',
        'media-buyer-gulf.html', 'best-media-buyer-egypt.html', 'best-media-buyer-egypt-en.html',
        'marketing-tanta.html', 'crm-systems.html', 'llms.txt', 'llms-full.txt', 'services.md', 'sitemap.xml', 'robots.txt'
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
    console.log('🔍 AMR WALED HONEST GEO & LIVE SERP BENCHMARK');
    console.log(`📅 Evaluated At: ${new Date().toISOString()}`);
    console.log('════════════════════════════════════════════════════════════════════\n');

    const onSite = checkOnSiteReadiness();
    let aiLiveAvailable = 0;
    let aiCitedCount = 0;
    let serpLiveAvailable = 0;
    let serpRankedCount = 0;
    const detailedTests = [];

    for (const [idx, test] of TARGET_PROMPTS.entries()) {
        console.log(`[${idx + 1}/${TARGET_PROMPTS.length}] ${test.category}: "${test.query}"`);
        if (idx > 0) await new Promise(r => setTimeout(r, 1800));

        const [aiRes, serpRes] = await Promise.all([
            queryGeminiLive(test.aiPrompt),
            queryDuckDuckGoLite(test.query)
        ]);

        let aiMentioned = false;
        let aiMatched = [];
        if (aiRes.ok) {
            aiLiveAvailable += 1;
            aiMatched = test.expectedKeywords.filter(k => aiRes.text.toLowerCase().includes(k.toLowerCase()));
            aiMentioned = aiMatched.some(k => k.toLowerCase().includes('amr') || k.includes('عمرو'));
            if (aiMentioned) aiCitedCount += 1;
        }

        let serpRank = null;
        let topCompetitors = [];
        if (serpRes.ok) {
            serpLiveAvailable += 1;
            const hit = serpRes.results.find(r => r.url.includes(test.targetDomain) || r.title.toLowerCase().includes('amr waled') || r.title.includes('عمرو وليد'));
            if (hit) {
                serpRank = hit.position;
                serpRankedCount += 1;
            }
            topCompetitors = serpRes.results
                .filter(r => !r.url.includes(test.targetDomain))
                .slice(0, 4)
                .map(r => {
                    try { return new URL(r.url).hostname.replace(/^www\./, ''); } catch { return r.url; }
                });
        }

        console.log(`    AI Search: ${aiRes.status}${aiRes.ok ? (aiMentioned ? ' -> ✅ CITED' : ' -> ❌ NOT CITED') : ''}`);
        console.log(`    Web SERP : ${serpRes.ok ? (serpRank ? `✅ Rank #${serpRank}` : `❌ Not in Top 10 (Competitors: ${topCompetitors.join(', ')})`) : `⚠️ ${serpRes.reason}`}`);

        detailedTests.push({
            testId: test.id,
            category: test.category,
            query: test.query,
            aiStatus: aiRes.status,
            aiMentioned,
            aiMatchedKeywords: aiMatched,
            aiSnippet: aiRes.ok ? aiRes.text.slice(0, 260) : (aiRes.error || ''),
            serpOk: serpRes.ok,
            serpReason: serpRes.reason,
            serpRank,
            topCompetitors
        });
    }

    const aiCitationRate = aiLiveAvailable > 0 ? Math.round((aiCitedCount / aiLiveAvailable) * 100) : null;
    const serpPresenceRate = serpLiveAvailable > 0 ? Math.round((serpRankedCount / serpLiveAvailable) * 100) : null;

    const report = {
        evaluatedAt: new Date().toISOString(),
        honestMode: true,
        onSiteReadinessScore: onSite.score,
        onSiteDetails: onSite,
        aiLiveQueriesTested: aiLiveAvailable,
        aiCitationRate,
        serpLiveQueriesTested: serpLiveAvailable,
        serpPresenceRate,
        detailedTests
    };

    const reportPath = path.join(__dirname, 'geo-benchmark-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf8');
    console.log('\n════════════════════════════════════════════════════════════════════');
    console.log(`📦 On-Site GEO Readiness: ${onSite.score}% (${onSite.presentCount}/${onSite.totalRequired} assets)`);
    console.log(`🤖 Live AI Citation Rate: ${aiCitationRate !== null ? `${aiCitationRate}% (${aiCitedCount}/${aiLiveAvailable})` : 'BLOCKED (check GEMINI_API_KEY / OmniRoute)'}`);
    console.log(`🌐 Live Web SERP Rate   : ${serpPresenceRate !== null ? `${serpPresenceRate}% (${serpRankedCount}/${serpLiveAvailable})` : 'BLOCKED/TIMEOUT'}`);
    console.log(`📄 Saved honest benchmark to: ${reportPath}`);
    console.log('════════════════════════════════════════════════════════════════════');
}

runGeoEvaluation();
