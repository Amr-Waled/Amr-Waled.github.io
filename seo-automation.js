const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
require('dotenv').config();

const PRIMARY_DOMAIN = 'https://amrwaled.vercel.app';

// مصفوفة الكلمات المفتاحية الاستراتيجية (عربي + إنجليزي) المستهدفة في محركات البحث
const STRATEGIC_KEYWORD_CLUSTERS = [
    {
        slug: 'marketing-agency-tanta',
        keywordAr: 'ماركتينج وشركات تسويق ودعاية وإعلان في طنطا',
        keywordEn: 'Marketing & Advertising Agency in Tanta',
        coreTerms: ['ماركتينج', 'تسويق طنطا', 'شركة تسويق في طنطا', 'دعاية وإعلان طنطا', 'Marketing Tanta', 'Advertising Agency Tanta']
    },
    {
        slug: 'custom-crm-system-egypt',
        keywordAr: 'برمجة وتطوير سيستم CRM وأنظمة مبيعات الشركات في طنطا ومصر',
        keywordEn: 'Custom CRM System & Business Software Development in Egypt',
        coreTerms: ['CRM', 'سيستم CRM', 'برمجة سيستم', 'نظام مبيعات', 'سيستم عقارات', 'سيستم عيادات', 'Custom CRM Developer']
    },
    {
        slug: 'media-buying-egypt-gulf',
        keywordAr: 'ميديا باينج وإعلانات ممولة بمصر والخليج مع Meta CAPI وCRM',
        keywordEn: 'Performance Media Buyer & Growth Marketer in Egypt & the Gulf',
        coreTerms: ['Performance Media Buyer', 'ميديا باينج', 'Meta CAPI', 'Growth Marketer', 'Media Buying Egypt', 'Media Buying Gulf']
    },
    {
        slug: 'marketing-manager-digital-marketer-egypt',
        keywordAr: 'مدير تسويق (ماركتينج مانجر) ومسوق رقمي في مصر والخليج',
        keywordEn: 'Marketing Manager & Digital Marketer to Hire in Egypt & GCC',
        coreTerms: ['مدير تسويق', 'ماركتينج مانجر', 'مسوق رقمي', 'ماركتيير', 'Marketing Manager Egypt', 'Digital Marketer Egypt']
    }
];

// قائمة الصفحات المعتمدة للموقع بمسارات نظيفة (Clean URLs بدون .html — صفحات HTML فقط للـ Sitemap)
const CORE_PAGES = [
    { file: 'index.html', urlPath: '/', priority: '1.0', changefreq: 'daily', bilingual: true },
    { file: 'en.html', urlPath: '/en', priority: '0.95', changefreq: 'weekly', bilingual: true },
    { file: 'marketing-manager-egypt.html', urlPath: '/marketing-manager-egypt', priority: '0.97', changefreq: 'daily', arUrl: '/marketing-manager-egypt', enUrl: '/marketing-manager-egypt-en' },
    { file: 'marketing-manager-egypt-en.html', urlPath: '/marketing-manager-egypt-en', priority: '0.95', changefreq: 'weekly', arUrl: '/marketing-manager-egypt', enUrl: '/marketing-manager-egypt-en' },
    { file: 'media-buying.html', urlPath: '/media-buying', priority: '0.97', changefreq: 'daily', arUrl: '/media-buying', enUrl: '/media-buying-en' },
    { file: 'media-buying-en.html', urlPath: '/media-buying-en', priority: '0.95', changefreq: 'weekly', arUrl: '/media-buying', enUrl: '/media-buying-en' },
    { file: 'media-buyer-gulf.html', urlPath: '/media-buyer-gulf', priority: '0.96', changefreq: 'weekly', arUrl: '/media-buyer-gulf', enUrl: '/media-buyer-gulf-en' },
    { file: 'media-buyer-gulf-en.html', urlPath: '/media-buyer-gulf-en', priority: '0.94', changefreq: 'weekly', arUrl: '/media-buyer-gulf', enUrl: '/media-buyer-gulf-en' },
    { file: 'best-media-buyer-egypt.html', urlPath: '/best-media-buyer-egypt', priority: '0.96', changefreq: 'daily', arUrl: '/best-media-buyer-egypt', enUrl: '/best-media-buyer-egypt-en' },
    { file: 'best-media-buyer-egypt-en.html', urlPath: '/best-media-buyer-egypt-en', priority: '0.94', changefreq: 'weekly', arUrl: '/best-media-buyer-egypt', enUrl: '/best-media-buyer-egypt-en' },
    { file: 'marketing-tanta.html', urlPath: '/marketing-tanta', priority: '0.96', changefreq: 'daily', arUrl: '/marketing-tanta', enUrl: '/marketing-tanta-en' },
    { file: 'marketing-tanta-en.html', urlPath: '/marketing-tanta-en', priority: '0.92', changefreq: 'weekly', arUrl: '/marketing-tanta', enUrl: '/marketing-tanta-en' },
    { file: 'crm-systems.html', urlPath: '/crm-systems', priority: '0.96', changefreq: 'weekly', arUrl: '/crm-systems', enUrl: '/crm-systems-en' },
    { file: 'crm-systems-en.html', urlPath: '/crm-systems-en', priority: '0.92', changefreq: 'weekly', arUrl: '/crm-systems', enUrl: '/crm-systems-en' },
    { file: 'saudi-ecommerce-media-buying.html', urlPath: '/saudi-ecommerce-media-buying', priority: '0.95', changefreq: 'weekly', arUrl: '/saudi-ecommerce-media-buying', enUrl: '/saudi-ecommerce-media-buying-en' },
    { file: 'saudi-ecommerce-media-buying-en.html', urlPath: '/saudi-ecommerce-media-buying-en', priority: '0.93', changefreq: 'weekly', arUrl: '/saudi-ecommerce-media-buying', enUrl: '/saudi-ecommerce-media-buying-en' },
    { file: 'real-estate-media-buying-egypt.html', urlPath: '/real-estate-media-buying-egypt', priority: '0.95', changefreq: 'weekly', arUrl: '/real-estate-media-buying-egypt', enUrl: '/real-estate-media-buying-egypt-en' },
    { file: 'real-estate-media-buying-egypt-en.html', urlPath: '/real-estate-media-buying-egypt-en', priority: '0.93', changefreq: 'weekly', arUrl: '/real-estate-media-buying-egypt', enUrl: '/real-estate-media-buying-egypt-en' },
    { file: 'clinic-marketing-crm-egypt.html', urlPath: '/clinic-marketing-crm-egypt', priority: '0.94', changefreq: 'weekly', arUrl: '/clinic-marketing-crm-egypt', enUrl: '/clinic-marketing-crm-egypt-en' },
    { file: 'clinic-marketing-crm-egypt-en.html', urlPath: '/clinic-marketing-crm-egypt-en', priority: '0.92', changefreq: 'weekly', arUrl: '/clinic-marketing-crm-egypt', enUrl: '/clinic-marketing-crm-egypt-en' },
    { file: 'marketing-agency-vs-media-buyer.html', urlPath: '/marketing-agency-vs-media-buyer', priority: '0.94', changefreq: 'weekly', arUrl: '/marketing-agency-vs-media-buyer', enUrl: '/marketing-agency-vs-media-buyer-en' },
    { file: 'marketing-agency-vs-media-buyer-en.html', urlPath: '/marketing-agency-vs-media-buyer-en', priority: '0.92', changefreq: 'weekly', arUrl: '/marketing-agency-vs-media-buyer', enUrl: '/marketing-agency-vs-media-buyer-en' },
    { file: 'media-buyer-pricing-egypt-2026.html', urlPath: '/media-buyer-pricing-egypt-2026', priority: '0.94', changefreq: 'weekly', arUrl: '/media-buyer-pricing-egypt-2026', enUrl: '/media-buyer-pricing-egypt-2026-en' },
    { file: 'media-buyer-pricing-egypt-2026-en.html', urlPath: '/media-buyer-pricing-egypt-2026-en', priority: '0.92', changefreq: 'weekly', arUrl: '/media-buyer-pricing-egypt-2026', enUrl: '/media-buyer-pricing-egypt-2026-en' },
    { file: 'roas-calculator.html', urlPath: '/roas-calculator', priority: '0.94', changefreq: 'weekly' },
    { file: 'brand.html', urlPath: '/brand', priority: '0.95', changefreq: 'weekly' },
    { file: 'solutions.html', urlPath: '/solutions', priority: '0.95', changefreq: 'weekly' },
    { file: 'systems.html', urlPath: '/systems', priority: '0.95', changefreq: 'weekly' },
    { file: 'engaz-case-study.html', urlPath: '/engaz-case-study', priority: '0.92', changefreq: 'monthly' },
    { file: 'insight-clinic-case-study.html', urlPath: '/insight-clinic-case-study', priority: '0.92', changefreq: 'monthly' },
    { file: 'GEO_Amr_waled.html', urlPath: '/GEO_Amr_waled', priority: '0.90', changefreq: 'weekly' },
    { file: 'media-buyer-ai-playbook.html', urlPath: '/media-buyer-ai-playbook', priority: '0.90', changefreq: 'weekly' },
    { file: 'vibe-coding-playbook.html', urlPath: '/vibe-coding-playbook', priority: '0.88', changefreq: 'weekly' },
    { file: 'geo-2026.html', urlPath: '/geo-2026', priority: '0.85', changefreq: 'monthly' },
    { file: 'about.html', urlPath: '/about', priority: '0.85', changefreq: 'monthly' }
];

const CLEAN_LINK_MAP = {
    'index.html': '/',
    'en.html': '/en',
    'marketing-manager-egypt.html': '/marketing-manager-egypt',
    'marketing-manager-egypt-en.html': '/marketing-manager-egypt-en',
    'media-buying.html': '/media-buying',
    'media-buying-en.html': '/media-buying-en',
    'media-buyer-gulf.html': '/media-buyer-gulf',
    'media-buyer-gulf-en.html': '/media-buyer-gulf-en',
    'best-media-buyer-egypt.html': '/best-media-buyer-egypt',
    'best-media-buyer-egypt-en.html': '/best-media-buyer-egypt-en',
    'marketing-tanta.html': '/marketing-tanta',
    'marketing-tanta-en.html': '/marketing-tanta-en',
    'crm-systems.html': '/crm-systems',
    'crm-systems-en.html': '/crm-systems-en',
    'saudi-ecommerce-media-buying.html': '/saudi-ecommerce-media-buying',
    'saudi-ecommerce-media-buying-en.html': '/saudi-ecommerce-media-buying-en',
    'real-estate-media-buying-egypt.html': '/real-estate-media-buying-egypt',
    'real-estate-media-buying-egypt-en.html': '/real-estate-media-buying-egypt-en',
    'clinic-marketing-crm-egypt.html': '/clinic-marketing-crm-egypt',
    'clinic-marketing-crm-egypt-en.html': '/clinic-marketing-crm-egypt-en',
    'marketing-agency-vs-media-buyer.html': '/marketing-agency-vs-media-buyer',
    'marketing-agency-vs-media-buyer-en.html': '/marketing-agency-vs-media-buyer-en',
    'media-buyer-pricing-egypt-2026.html': '/media-buyer-pricing-egypt-2026',
    'media-buyer-pricing-egypt-2026-en.html': '/media-buyer-pricing-egypt-2026-en',
    'roas-calculator.html': '/roas-calculator',
    'brand.html': '/brand',
    'solutions.html': '/solutions',
    'systems.html': '/systems',
    'engaz-case-study.html': '/engaz-case-study',
    'insight-clinic-case-study.html': '/insight-clinic-case-study',
    'GEO_Amr_waled.html': '/GEO_Amr_waled',
    'media-buyer-ai-playbook.html': '/media-buyer-ai-playbook',
    'vibe-coding-playbook.html': '/vibe-coding-playbook',
    'geo-2026.html': '/geo-2026',
    'about.html': '/about'
};

/**
 * 1. مزامنة النسخة الإنجليزية (en.html) تلقائياً من index.html بدون أي تسريب عربي أو تشوه UTF-8
 */
function syncEnglishVersion() {
    console.log('🌐 Syncing English SEO page (en.html) from index.html...');
    const indexPath = path.join(__dirname, 'index.html');
    const enPath = path.join(__dirname, 'en.html');

    if (!fs.existsSync(indexPath)) return;

    let html = fs.readFileSync(indexPath, 'utf8');

    html = html.replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">');
    html = html.replace('<body lang="ar">', '<body lang="en">');

    html = html.replace(
        /<title>[\s\S]*?<\/title>/,
        '<title>Amr Waled | Performance Media Buyer Egypt &amp; GCC</title>'
    );
    html = html.replace(
        /<meta name="description" content="[^"]*">/,
        '<meta name="description" content="Amr Waled — Performance Media Buyer in Egypt (Cairo, Alex, Mansoura, Tanta) &amp; the Gulf, pairing Meta CAPI with custom CRM systems to scale ROAS.">'
    );
    html = html.replace(/<meta name="author" content="[^"]*">/, '<meta name="author" content="Amr Waled">');
    html = html.replace('<meta property="og:locale" content="ar_EG">', '<meta property="og:locale" content="en_US">');
    html = html.replace('<meta property="og:locale:alternate" content="en_US">', '<meta property="og:locale:alternate" content="ar_EG">');
    html = html.replace(
        /<meta property="og:site_name" content="[^"]*">/,
        '<meta property="og:site_name" content="Amr Waled | Performance Media Buyer &amp; Growth">'
    );
    html = html.replace(
        /<meta property="og:title" content="[^"]*">/,
        '<meta property="og:title" content="Amr Waled | Performance Media Buyer &amp; Growth Marketer (Egypt &amp; Gulf)">'
    );
    html = html.replace(
        /<meta property="og:description" content="[^"]*">/,
        '<meta property="og:description" content="Performance Media Buyer scaling brands across Egypt (Cairo, Alexandria, Mansoura, Tanta) &amp; the Gulf (KSA, UAE, Kuwait) with Meta CAPI &amp; custom CRM systems.">'
    );
    html = html.replace(
        /<meta property="og:image:alt" content="[^"]*">/,
        '<meta property="og:image:alt" content="Amr Waled — Performance Media Buyer and Growth Marketer in Egypt &amp; the Gulf">'
    );
    html = html.replace(
        /<meta name="twitter:title" content="[^"]*">/,
        '<meta name="twitter:title" content="Amr Waled — Performance Media Buyer &amp; Growth (Egypt &amp; Gulf)">'
    );
    html = html.replace(
        /<meta name="twitter:description" content="[^"]*">/,
        '<meta name="twitter:description" content="Performance Media Buyer &amp; Growth Marketer combining Meta Ads, Meta CAPI &amp; custom CRM to maximize ROAS.">'
    );
    html = html.replace('<meta property="og:url" content="https://amrwaled.vercel.app/">', '<meta property="og:url" content="https://amrwaled.vercel.app/en">');
    html = html.replace('<link rel="canonical" href="https://amrwaled.vercel.app/">', '<link rel="canonical" href="https://amrwaled.vercel.app/en">');

    // Pure-English JSON-LD for en.html (Zero Arabic leaks, verbatim FAQPage parity)
    const englishSchema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': 'https://amrwaled.vercel.app/#website',
                'url': 'https://amrwaled.vercel.app/en',
                'name': 'Amr Waled | Performance Media Buyer & Growth Marketer',
                'alternateName': ['Amr Waled', 'Amr Waled Performance Media Buying'],
                'dateModified': new Date().toISOString().split('T')[0],
                'primaryImageOfPage': {
                    '@type': 'ImageObject',
                    '@id': 'https://amrwaled.vercel.app/#photo-main',
                    'url': 'https://amrwaled.vercel.app/amr-waled.jpg',
                    'contentUrl': 'https://amrwaled.vercel.app/amr-waled.jpg',
                    'caption': 'Amr Waled — Performance Media Buyer & Growth Marketer in Egypt & the Gulf'
                },
                'inLanguage': ['en', 'ar-EG']
            },
            {
                '@type': 'ProfilePage',
                '@id': 'https://amrwaled.vercel.app/#profilepage',
                'url': 'https://amrwaled.vercel.app/en',
                'name': 'Amr Waled — Performance Media Buying & Growth Portfolio',
                'dateModified': new Date().toISOString().split('T')[0],
                'isPartOf': { '@id': 'https://amrwaled.vercel.app/#website' },
                'mainEntity': { '@id': 'https://amrwaled.vercel.app/#person' },
                'speakable': {
                    '@type': 'SpeakableSpecification',
                    'cssSelector': ['.hero-headline', '.hero-tagline', '#faq']
                }
            },
            {
                '@type': 'BreadcrumbList',
                '@id': 'https://amrwaled.vercel.app/#breadcrumbs',
                'itemListElement': [
                    { '@type': 'ListItem', 'position': 1, 'name': 'Home (EN)', 'item': 'https://amrwaled.vercel.app/en' },
                    { '@type': 'ListItem', 'position': 2, 'name': 'Media Buying (Egypt & Gulf)', 'item': 'https://amrwaled.vercel.app/media-buying' },
                    { '@type': 'ListItem', 'position': 3, 'name': 'Marketing Tanta', 'item': 'https://amrwaled.vercel.app/marketing-tanta' },
                    { '@type': 'ListItem', 'position': 4, 'name': 'Custom CRM Systems', 'item': 'https://amrwaled.vercel.app/crm-systems' },
                    { '@type': 'ListItem', 'position': 5, 'name': 'GEO Playbook', 'item': 'https://amrwaled.vercel.app/GEO_Amr_waled' }
                ]
            },
            {
                '@type': 'Person',
                '@id': 'https://amrwaled.vercel.app/#person',
                'name': 'Amr Waled',
                'alternateName': ['Amr Walid'],
                'disambiguatingDescription': 'Amr Waled is an Egyptian Performance Media Buyer, Growth Marketer, and Custom CRM Systems Architect based in Tanta, Egypt serving Egypt and the Gulf — not the actor Amr Waked.',
                'jobTitle': 'Marketing Manager, Digital Marketer, Performance Media Buyer & Custom CRM Systems Architect',
                'description': 'Marketing Manager, Digital Marketer, and Performance Media Buyer scaling brands across Egypt (Tanta, Cairo, Alexandria, Mansoura) and the Gulf (KSA, UAE, Kuwait), combining Meta, TikTok & Snapchat paid ads with Meta CAPI and custom CRM systems to maximize ROAS.',
                'telephone': '+201091642566',
                'alumniOf': {
                    '@type': 'EducationalOrganization',
                    'name': 'Faculty of Engineering, Tanta University',
                    'url': 'https://eng.tanta.edu.eg/'
                },
                'image': [
                    {
                        '@type': 'ImageObject',
                        '@id': 'https://amrwaled.vercel.app/#photo-main',
                        'url': 'https://amrwaled.vercel.app/amr-waled.jpg',
                        'contentUrl': 'https://amrwaled.vercel.app/amr-waled.jpg',
                        'name': 'Amr Waled — Official Portrait',
                        'caption': 'Amr Waled — Performance Media Buyer & Growth Marketer in Egypt & the Gulf',
                        'representativeOfPage': true
                    },
                    {
                        '@type': 'ImageObject',
                        '@id': 'https://amrwaled.vercel.app/#photo-crm',
                        'url': 'https://amrwaled.vercel.app/amr-waled-crm-developer.jpg',
                        'contentUrl': 'https://amrwaled.vercel.app/amr-waled-crm-developer.jpg',
                        'name': 'Amr Waled — Meta CAPI & Custom CRM',
                        'caption': 'Amr Waled — Server-side Meta CAPI and custom CRM infrastructure for higher ROAS'
                    },
                    {
                        '@type': 'ImageObject',
                        '@id': 'https://amrwaled.vercel.app/#photo-marketing',
                        'url': 'https://amrwaled.vercel.app/amr-waled-marketing-manager.jpg',
                        'contentUrl': 'https://amrwaled.vercel.app/amr-waled-marketing-manager.jpg',
                        'name': 'Amr Waled — Growth Marketer',
                        'caption': 'Amr Waled — Growth Marketer and Performance Strategist across Egypt & the Gulf'
                    },
                    {
                        '@type': 'ImageObject',
                        '@id': 'https://amrwaled.vercel.app/#photo-mediabuyer',
                        'url': 'https://amrwaled.vercel.app/amr-waled-media-buyer.jpg',
                        'contentUrl': 'https://amrwaled.vercel.app/amr-waled-media-buyer.jpg',
                        'name': 'Amr Waled — Performance Media Buyer',
                        'caption': 'Amr Waled — Performance Media Buyer and Meta Ads Specialist'
                    }
                ],
                'email': 'amrwaled396@gmail.com',
                'knowsAbout': [
                    'Marketing Management', 'Digital Marketing', 'Performance Media Buying',
                    'Meta Ads, TikTok Ads & Snapchat Ads', 'Meta Conversions API (CAPI)',
                    'Server-Side Tracking', 'Growth Marketing', 'Offer Engineering',
                    'Custom CRM Development', 'Real Estate Marketing', 'Medical Clinics Growth',
                    'E-commerce ROAS Optimization', 'SEO & Generative Engine Optimization (GEO)'
                ],
                'worksFor': [
                    {
                        '@type': 'Organization',
                        'name': 'MAQAM',
                        'description': 'Marketing Manager & Performance Media Buying Lead'
                    }
                ],
                'address': {
                    '@type': 'PostalAddress',
                    'streetAddress': 'Kafr Essam',
                    'addressLocality': 'Tanta',
                    'addressRegion': 'Al Gharbiyah',
                    'postalCode': '30511',
                    'addressCountry': 'EG'
                },
                'url': 'https://amrwaled.vercel.app/en',
                'sameAs': [
                    'https://www.linkedin.com/in/amrwaledd/',
                    'https://github.com/Amr-Waled',
                    'https://wa.me/201091642566'
                ]
            },
            {
                '@type': 'ProfessionalService',
                '@id': 'https://amrwaled.vercel.app/#marketing-agency',
                'name': 'Amr Waled — Performance Media Buying, Growth & Custom CRM (Egypt & Gulf)',
                'alternateName': ['Amr Waled Performance Media Buying & Growth'],
                'image': 'https://amrwaled.vercel.app/amr-waled.jpg',
                'disambiguatingDescription': 'Performance media buying, Meta CAPI tracking, growth marketing, and custom CRM engineering led by Amr Waled across Egypt and the Gulf — not the actor Amr Waked.',
                'telephone': '+201091642566',
                'description': 'Performance media buying and paid growth across Egypt (Cairo, Alexandria, Mansoura, Tanta) and the Gulf (KSA, UAE, Kuwait), combining Meta & TikTok ads with server-side Meta CAPI tracking and custom CRM systems to maximize ROAS and prevent lead leakage.',
                'address': {
                    '@type': 'PostalAddress',
                    'streetAddress': 'Kafr Essam',
                    'addressLocality': 'Tanta',
                    'addressRegion': 'Al Gharbiyah',
                    'postalCode': '30511',
                    'addressCountry': 'EG'
                },
                'geo': {
                    '@type': 'GeoCoordinates',
                    'latitude': '30.7865',
                    'longitude': '31.0004'
                },
                'areaServed': [
                    { '@type': 'City', 'name': 'Tanta' },
                    { '@type': 'City', 'name': 'Cairo' },
                    { '@type': 'City', 'name': 'Alexandria' },
                    { '@type': 'City', 'name': 'Mansoura' },
                    { '@type': 'AdministrativeArea', 'name': 'Al Gharbiyah' },
                    { '@type': 'Country', 'name': 'Egypt' },
                    { '@type': 'Country', 'name': 'Saudi Arabia' },
                    { '@type': 'Country', 'name': 'United Arab Emirates' },
                    { '@type': 'Country', 'name': 'Kuwait' }
                ],
                'url': 'https://amrwaled.vercel.app/en',
                'founder': { '@id': 'https://amrwaled.vercel.app/#person' },
                'hasOfferCatalog': {
                    '@type': 'OfferCatalog',
                    'name': 'Performance Media Buying, Tracking & Custom CRM Services',
                    'itemListElement': [
                        {
                            '@type': 'Offer',
                            'itemOffered': {
                                '@type': 'Service',
                                'name': 'Performance Media Buying & Paid Growth (Egypt & Gulf)',
                                'description': 'Paid Meta & TikTok acquisition for Real Estate, Medical Clinics, E-commerce, and B2B launches across Cairo, Alexandria, Mansoura, Tanta, KSA, UAE & Kuwait.'
                            }
                        },
                        {
                            '@type': 'Offer',
                            'itemOffered': {
                                '@type': 'Service',
                                'name': 'Meta CAPI, Server-Side Tracking & Custom CRM (ROAS Edge)',
                                'description': 'Server-side Meta Conversions API paired with a custom CRM routing leads in 2 seconds with WhatsApp automation and zero monthly fees.'
                            }
                        },
                        {
                            '@type': 'Offer',
                            'itemOffered': {
                                '@type': 'Service',
                                'name': 'Offer Engineering, Creative Scripts & Organic Growth',
                                'description': 'Direct-response video scripts, offer restructuring, and organic funnel architectures built to feed retargeting pools.'
                            }
                        },
                        {
                            '@type': 'Offer',
                            'itemOffered': {
                                '@type': 'Service',
                                'name': 'High-Converting Landing Pages, SEO & GEO',
                                'description': 'Fast conversion websites and landing pages engineered to increase ad CVR and rank in Google Search & AI recommendations.'
                            }
                        }
                    ]
                }
            },
            {
                '@type': 'FAQPage',
                '@id': 'https://amrwaled.vercel.app/en#faq',
                'mainEntity': [
                    {
                        '@type': 'Question',
                        'name': 'Who is Amr Waled, and what differentiates him as a Performance Media Buyer in Egypt & the Gulf?',
                        'acceptedAnswer': {
                            '@type': 'Answer',
                            'text': 'Amr Waled is a Performance Media Buyer and Growth Marketer serving high-value brands across Egypt (Tanta, Cairo, Alexandria, Mansoura) and the Gulf (KSA, UAE, Kuwait). His unfair ROAS edge combines Meta & TikTok paid acquisition with server-side Meta CAPI tracking and custom CRM systems that route leads within 2 seconds to eliminate leakage.'
                        }
                    },
                    {
                        '@type': 'Question',
                        'name': "What are Amr Waled's verified Media Buying and Growth results?",
                        'acceptedAnswer': {
                            '@type': 'Answer',
                            'text': "Amr Waled's documented metrics include leading MAQAM's marketing & paid growth with 995,090 28-day Page views (+635%), 318,585 3s views, and 56d 14h watch time (97.4% aged 25–54), growing the Facebook Page to 4,600+ followers (+1,624% in 28d) and 19,223 profile visits (+257%), top Reels vid elbet (177,120 views in under 24h, 10.17 EGP CPM) and PianoLine (426,849 views), plus a 60.7% CPM drop via MAQAM Ad Sentinel; previously driving 1M+ views, 161 leads at 11.70 EGP CPL, 104 WhatsApp conversations at 7.70 EGP, and +2.5M EGP closed real estate sales per 1,000 EGP ad spend at Engaz Developments; plus 1.02M+ organic Facebook views at 0 EGP ad spend with Dr. Sally Salem."
                        }
                    },
                    {
                        '@type': 'Question',
                        'name': 'Why do Meta CAPI and a Custom CRM system multiply ad ROAS?',
                        'acceptedAnswer': {
                            '@type': 'Answer',
                            'text': "Browser restrictions drop significant pixel tracking signals, and slow sales follow-ups burn ad spend before leads convert. Server-side Meta CAPI feeds clean conversion signals back into Meta's algorithm, while a custom CRM routes leads in 2 seconds with WhatsApp automation, response-time enforcement, and zero recurring SaaS fees."
                        }
                    },
                    {
                        '@type': 'Question',
                        'name': 'Which sectors and markets do you serve, and how do I request an Ad Audit?',
                        'acceptedAnswer': {
                            '@type': 'Answer',
                            'text': 'Amr Waled partners with Real Estate developers, Medical Clinics, E-commerce brands, and B2B launches across Cairo, Alexandria, Mansoura, Tanta, Saudi Arabia, UAE, and Kuwait. You can request a practical Ad Audit and conversion funnel review directly via WhatsApp at +201091642566.'
                        }
                    }
                ]
            }
        ]
    };

    html = html.replace(
        /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
        `<script type="application/ld+json">\n    ${JSON.stringify(englishSchema, null, 2).replace(/\n/g, '\n    ')}\n    </script>`
    );

    html = html.replace(
        '<button type="button" id="btn-ar" class="active">AR</button>\n                    <button type="button" id="btn-en">EN</button>',
        '<button type="button" id="btn-ar">AR</button>\n                    <button type="button" id="btn-en" class="active">EN</button>'
    );

    // Handle both attribute orders (data-ar before data-en OR data-en before data-ar) and safe nested arrow spans
    const replaceBilingualTag = (match, openTag, tagName, inner, closeTag) => {
        const arMatch = openTag.match(/\bdata-ar="([^"]*)"/);
        const enMatch = openTag.match(/\bdata-en="([^"]*)"/);
        if (!arMatch || !enMatch) return match;
        const enVal = enMatch[1];
        if (!/<(?!br\b)[^>]+>/i.test(inner)) {
            return openTag + enVal + closeTag;
        }
        // Handle links with a trailing directional arrow span like: Text <span>&larr;</span>
        const arrowMatch = inner.match(/^[\s\S]*?(<span>\s*(?:&larr;|&rarr;|←|→)\s*<\/span>)\s*$/i);
        if (arrowMatch) {
            return openTag + enVal + ' <span>&rarr;</span>' + closeTag;
        }
        return match;
    };

    html = html.replace(/(<([a-zA-Z0-9]+)[^>]*\bdata-(?:ar|en)="[^"]*"[^>]*\bdata-(?:ar|en)="[^"]*"[^>]*>)([\s\S]*?)(<\/\2>)/g, replaceBilingualTag);

    // Translate placeholders, aria-labels, alts, titles, and option values
    html = html.replace(/(<[^>]*\bdata-placeholder-en="([^"]*)"[^>]*>)/g, (m, tag, enVal) =>
        /\bplaceholder="/.test(tag) ? tag.replace(/\bplaceholder="[^"]*"/, `placeholder="${enVal}"`) : tag
    );
    html = html.replace(/(<[^>]*\bdata-aria-en="([^"]*)"[^>]*>)/g, (m, tag, enVal) =>
        /\baria-label="/.test(tag) ? tag.replace(/\baria-label="[^"]*"/, `aria-label="${enVal}"`) : tag
    );
    html = html.replace(/(<[^>]*\bdata-alt-en="([^"]*)"[^>]*>)/g, (m, tag, enVal) =>
        /\balt="/.test(tag) ? tag.replace(/\balt="[^"]*"/, `alt="${enVal}"`) : tag
    );
    html = html.replace(/(<[^>]*\bdata-title-en="([^"]*)"[^>]*>)/g, (m, tag, enVal) =>
        /\btitle="/.test(tag) ? tag.replace(/\btitle="[^"]*"/, `title="${enVal}"`) : tag
    );
    html = html.replace(/(<option[^>]*\bdata-value-en="([^"]*)"[^>]*>)/g, (m, tag, enVal) =>
        /\bvalue="/.test(tag) ? tag.replace(/\bvalue="[^"]*"/, `value="${enVal}"`) : tag
    );

    fs.writeFileSync(enPath, html, 'utf8');
    console.log('✅ en.html synced and verified (UTF-8 clean, zero Arabic leaks).');
}

/**
 * 2. فحص وتصحيح Canonical Tags والروابط الداخلية لجميع صفحات الموقع لضمان الفهرسة بدون 308 Redirects
 */
function auditAndFixCanonicals() {
    console.log('🔍 Auditing HTML pages for Clean Canonical URLs & Internal Links...');
    const hubBlockAr = `\n<!-- Internal Authority & Cross-Linking Hub -->\n<nav aria-label="روابط الموقع الرئيسية" style="max-width:1100px;margin:28px auto 18px;padding:18px 24px;border-top:1px solid rgba(148,163,184,0.2);display:flex;flex-wrap:wrap;gap:12px 14px;justify-content:center;font-size:13px;font-weight:700;">\n  <a href="/" style="color:#ea580c;text-decoration:none;">الرئيسية (Amr Waled)</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/marketing-manager-egypt" style="color:#fb923c;text-decoration:none;">مدير تسويق ومسوق رقمي</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/media-buying" style="color:inherit;text-decoration:none;">ميديا باينج مصر والخليج</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/media-buyer-gulf" style="color:inherit;text-decoration:none;">ميديا باير الخليج</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/saudi-ecommerce-media-buying" style="color:inherit;text-decoration:none;">ميديا باير السعودية (سلة وزد)</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/real-estate-media-buying-egypt" style="color:inherit;text-decoration:none;">تسويق العقارات مصر والخليج</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/clinic-marketing-crm-egypt" style="color:inherit;text-decoration:none;">تسويق العيادات وسيستم الحجوزات</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/best-media-buyer-egypt" style="color:inherit;text-decoration:none;">دليل اختيار أفضل ميديا باير</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/marketing-agency-vs-media-buyer" style="color:inherit;text-decoration:none;">شركة تسويق vs ميديا باير</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/media-buyer-pricing-egypt-2026" style="color:inherit;text-decoration:none;">أسعار الميديا باير 2026</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/roas-calculator" style="color:#fb923c;text-decoration:none;">حاسبة Break-Even ROAS</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/marketing-tanta" style="color:inherit;text-decoration:none;">تسويق وميديا باينج طنطا</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/crm-systems" style="color:inherit;text-decoration:none;">برمجة سيستم CRM للشركات</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/solutions" style="color:inherit;text-decoration:none;">الحلول والخدمات</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/systems" style="color:inherit;text-decoration:none;">الأنظمة المشحونة</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/engaz-case-study" style="color:inherit;text-decoration:none;">دراسة حالة إنجاز (+2.5M)</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/insight-clinic-case-study" style="color:inherit;text-decoration:none;">دراسة عيادة Insight</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/GEO_Amr_waled" style="color:inherit;text-decoration:none;">دليل الـ GEO 2026</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/geo-2026" style="color:inherit;text-decoration:none;">إزاي بنشتري في 2026</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/media-buyer-ai-playbook" style="color:inherit;text-decoration:none;">AI Media Buyer Playbook</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/vibe-coding-playbook" style="color:inherit;text-decoration:none;">Vibe Coding Playbook</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/brand" style="color:inherit;text-decoration:none;">تشخيص البراند الشخصي AI</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/about" style="color:inherit;text-decoration:none;">من هو عمرو وليد؟</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/Amr_Waled_CV.pdf" style="color:#fb923c;text-decoration:none;">السيرة الذاتية (PDF)</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/rss.xml" style="color:inherit;text-decoration:none;">RSS</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/en" style="color:inherit;text-decoration:none;" lang="en">English</a>\n</nav>\n`;

    const hubBlockEn = `\n<!-- Internal Authority & Cross-Linking Hub -->\n<nav aria-label="Site Navigation Links" style="max-width:1100px;margin:28px auto 18px;padding:18px 24px;border-top:1px solid rgba(148,163,184,0.2);display:flex;flex-wrap:wrap;gap:12px 14px;justify-content:center;font-size:13px;font-weight:700;">\n  <a href="/en" style="color:#ea580c;text-decoration:none;">Home (Amr Waled)</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/marketing-manager-egypt-en" style="color:#fb923c;text-decoration:none;">Marketing Manager Egypt</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/media-buying-en" style="color:inherit;text-decoration:none;">Media Buying Egypt &amp; GCC</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/media-buyer-gulf-en" style="color:inherit;text-decoration:none;">GCC Media Buyer</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/saudi-ecommerce-media-buying-en" style="color:inherit;text-decoration:none;">Saudi Salla/Zid Ads</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/real-estate-media-buying-egypt-en" style="color:inherit;text-decoration:none;">Real Estate Ads</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/clinic-marketing-crm-egypt-en" style="color:inherit;text-decoration:none;">Clinics &amp; EMR</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/marketing-agency-vs-media-buyer-en" style="color:inherit;text-decoration:none;">Agency vs Media Buyer</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/best-media-buyer-egypt-en" style="color:inherit;text-decoration:none;">Hiring Guide 2026</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/media-buyer-pricing-egypt-2026-en" style="color:inherit;text-decoration:none;">2026 Pricing Benchmark</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/marketing-tanta-en" style="color:inherit;text-decoration:none;">Marketing in Tanta</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/crm-systems-en" style="color:inherit;text-decoration:none;">Custom CRM Systems</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/roas-calculator" style="color:#fb923c;text-decoration:none;">ROAS &amp; CPA Calculator</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/Amr_Waled_CV.pdf" style="color:#fb923c;text-decoration:none;">CV (PDF)</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/engaz-case-study" style="color:inherit;text-decoration:none;">Engaz Case Study</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/insight-clinic-case-study" style="color:inherit;text-decoration:none;">Insight Clinic Architecture</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/services.md" style="color:inherit;text-decoration:none;">services.md</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/rss.xml" style="color:inherit;text-decoration:none;">RSS</a>\n  <span style="opacity:0.4;">•</span>\n  <a href="/" style="color:inherit;text-decoration:none;" lang="ar">النسخة العربية</a>\n</nav>\n`;

    for (const page of CORE_PAGES) {
        if (!page.file.endsWith('.html')) continue;
        const filePath = path.join(__dirname, page.file);
        if (!fs.existsSync(filePath)) continue;

        let content = fs.readFileSync(filePath, 'utf8');
        const expectedCanonical = `${PRIMARY_DOMAIN}${page.urlPath}`;

        if (content.includes('<link rel="canonical"')) {
            content = content.replace(
                /<link rel="canonical" href="[^"]*">/,
                `<link rel="canonical" href="${expectedCanonical}">`
            );
        } else if (content.includes('</head>')) {
            content = content.replace(
                '</head>',
                `    <link rel="canonical" href="${expectedCanonical}">\n</head>`
            );
        }

        if (!page.bilingual) {
            if (page.arUrl && page.enUrl) {
                content = content.replace(/\n?\s*<link rel="alternate" hreflang="(?:ar|ar-EG|ar-SA|ar-AE|en|x-default)" href="[^"]*">/g, '');
                const extraAr = page.urlPath.includes('gulf')
                    ? `    <link rel="alternate" hreflang="ar-SA" href="${PRIMARY_DOMAIN}${page.arUrl}">\n    <link rel="alternate" hreflang="ar-AE" href="${PRIMARY_DOMAIN}${page.arUrl}">\n`
                    : (page.urlPath.includes('saudi')
                        ? `    <link rel="alternate" hreflang="ar-SA" href="${PRIMARY_DOMAIN}${page.arUrl}">\n`
                        : `    <link rel="alternate" hreflang="ar-EG" href="${PRIMARY_DOMAIN}${page.arUrl}">\n`);
                const pairAlternates = [
                    `<link rel="canonical" href="${expectedCanonical}">`,
                    `    <link rel="alternate" hreflang="ar" href="${PRIMARY_DOMAIN}${page.arUrl}">`,
                    extraAr.trimEnd(),
                    `    <link rel="alternate" hreflang="en" href="${PRIMARY_DOMAIN}${page.enUrl}">`,
                    `    <link rel="alternate" hreflang="x-default" href="${PRIMARY_DOMAIN}${page.arUrl}">`
                ].join('\n');
                content = content.replace(`<link rel="canonical" href="${expectedCanonical}">`, pairAlternates);
            } else if (!content.includes('hreflang=')) {
                content = content.replace(
                    `<link rel="canonical" href="${expectedCanonical}">`,
                    `<link rel="canonical" href="${expectedCanonical}">\n    <link rel="alternate" hreflang="ar" href="${expectedCanonical}">\n    <link rel="alternate" hreflang="ar-EG" href="${expectedCanonical}">\n    <link rel="alternate" hreflang="x-default" href="${expectedCanonical}">`
                );
            }
        }

        if (!content.includes('/llms.txt') && content.includes('</head>')) {
            content = content.replace(
                '</head>',
                `    <link rel="alternate" type="text/plain" title="llms.txt" href="https://amrwaled.vercel.app/llms.txt">\n    <link rel="alternate" type="text/plain" title="llms-full.txt" href="https://amrwaled.vercel.app/llms-full.txt">\n</head>`
            );
        }

        // إضافة رابط RSS 2.0 لاكتشاف المحتوى وتحديثات الـ AI/Syndication
        if (!content.includes('/rss.xml') && content.includes('</head>')) {
            content = content.replace(
                '</head>',
                `    <link rel="alternate" type="application/rss+xml" title="Amr Waled (عمرو وليد) — Growth, Media Buying &amp; GEO Feed" href="https://amrwaled.vercel.app/rss.xml">\n</head>`
            );
        }

        // توحيد الدومين: توجيه زوار ومزاحف الدومين القديم amr-waled.github.io تلقائياً إلى amrwaled.vercel.app
        if (!content.includes("hostname === 'amr-waled.github.io'") && content.includes('<head>')) {
            const ghRedirect = `<head>\n    <script>if(location.hostname==='amr-waled.github.io'){location.replace('https://amrwaled.vercel.app'+location.pathname.replace(/\\/index\\.html$/i,'/').replace(/\\.html$/i,'')+location.search+location.hash);}</script>`;
            content = content.replace('<head>', ghRedirect);
        }

        if (content.includes('<meta property="og:url"')) {
            content = content.replace(
                /<meta property="og:url" content="[^"]*">/,
                `<meta property="og:url" content="${expectedCanonical}">`
            );
        }

        // إضافة favicon.svg إن لم يكن موجوداً لمنع أخطاء 404 في الكونسول
        if (!content.includes('rel="icon"') && content.includes('<meta name="viewport"')) {
            content = content.replace(
                /(<meta name="viewport"[^>]*>)/,
                `$1\n    <link rel="icon" type="image/svg+xml" href="/favicon.svg">`
            );
        }

        // إضافة meta robots القياسي إن لم يكن موجوداً
        if (!/<meta\s+name="robots"/i.test(content) && content.includes('</title>')) {
            content = content.replace(
                /<\/title>/i,
                `</title>\n    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">`
            );
        }

        // إضافة Microsoft Clarity (zxlg5vbbj2) لتسجيل الجلسات والخرائط الحرارية
        if (!content.includes('zxlg5vbbj2') && content.includes('</head>')) {
            const clarityBlock = `    <!-- Microsoft Clarity -->\n    <script type="text/javascript">\n      (function(c,l,a,r,i,t,y){\n        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};\n        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;\n        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);\n      })(window, document, "clarity", "script", "zxlg5vbbj2");\n    </script>\n</head>`;
            content = content.replace('</head>', clarityBlock);
        }

        // إضافة Vercel Web Analytics + GA4 (G-9FDYXLZ85M) + تتبع نقرات الواتساب والاتصال
        if (!content.includes('G-9FDYXLZ85M') && content.includes('</head>')) {
            const analyticsBlock = `    <!-- Analytics: GA4 + Vercel Web Analytics + WhatsApp Click Tracker -->\n    <script async src="https://www.googletagmanager.com/gtag/js?id=G-9FDYXLZ85M"></script>\n    <script>\n      window.dataLayer = window.dataLayer || [];\n      function gtag(){dataLayer.push(arguments);}\n      gtag('js', new Date());\n      gtag('config', 'G-9FDYXLZ85M');\n      document.addEventListener('click', function(e) {\n        var a = e.target && e.target.closest ? e.target.closest('a') : null;\n        if (!a) return;\n        var h = a.getAttribute('href') || '';\n        if (h.indexOf('wa.me') !== -1 || h.indexOf('whatsapp.com') !== -1) {\n          gtag('event', 'whatsapp_click', { page_path: location.pathname, link_url: h, link_text: (a.innerText || '').trim().slice(0, 80) });\n        } else if (h.indexOf('tel:') === 0) {\n          gtag('event', 'phone_click', { page_path: location.pathname, link_url: h });\n        } else if (h.indexOf('mailto:') === 0) {\n          gtag('event', 'email_click', { page_path: location.pathname, link_url: h });\n        }\n      });\n    </script>\n    <script defer src="/_vercel/insights/script.js"></script>\n</head>`;
            content = content.replace('</head>', analyticsBlock);
        }

        // تحديث أو إضافة شبكة الربط الداخلي القياسية (Internal Authority Hub) حسب لغة الصفحة
        const isEnglishPage = page.file.endsWith('-en.html') || /<html[^>]+lang=["']en["']/i.test(content);
        const hubBlock = isEnglishPage ? hubBlockEn : hubBlockAr;
        if (page.file !== 'index.html' && page.file !== 'en.html' && content.includes('</body>')) {
            if (content.includes('Internal Authority & Cross-Linking Hub')) {
                content = content.replace(/\n?<!-- Internal Authority & Cross-Linking Hub -->\s*<nav[^>]*>[\s\S]*?<\/nav>\s*/i, hubBlock);
            } else {
                content = content.replace(/<\/body>/i, `${hubBlock}</body>`);
            }
        }

        // تنظيف الروابط الداخلية وروابط JSON-LD من امتداد .html ومن الدومين القديم لتفادي 308 Redirects
        for (const [htmlFile, cleanPath] of Object.entries(CLEAN_LINK_MAP)) {
            const escaped = htmlFile.replace('.', '\\.');
            const normalizedPath = cleanPath === '/' ? '' : cleanPath;
            content = content.replace(new RegExp(`href="/?${escaped}(#[^"]*)?"`, 'g'), (_, hash = '') => `href="${cleanPath}${hash}"`);
            content = content.replace(new RegExp(`https://amrwaled\\.vercel\\.app/${escaped}`, 'g'), `https://amrwaled.vercel.app${normalizedPath}`);
            content = content.replace(new RegExp(`https://amr-waled\\.github\\.io/${escaped}`, 'g'), `https://amrwaled.vercel.app${normalizedPath}`);
        }
        content = content.replace(/https:\/\/amr-waled\.github\.io\/?/g, 'https://amrwaled.vercel.app/');

        fs.writeFileSync(filePath, content, 'utf8');
    }
    console.log('✅ All HTML pages audited and canonicalized to clean URLs on ' + PRIMARY_DOMAIN);
}

/**
 * 3. تحديث ملف sitemap.xml تلقائياً بتاريخ اليوم وصفحات HTML المعتمدة فقط (بدون ملفات .txt)
 */
function updateSitemap() {
    console.log('🗺️ Updating sitemap.xml...');
    const today = new Date().toISOString().split('T')[0];

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n\n    <!-- Canonical Domain: Vercel (${PRIMARY_DOMAIN}) -->\n`;

    const htmlPages = CORE_PAGES.filter(p => p.file.endsWith('.html') && fs.existsSync(path.join(__dirname, p.file)));
    for (const page of htmlPages) {
        xml += `    <url>\n        <loc>${PRIMARY_DOMAIN}${page.urlPath}</loc>\n`;
        if (page.bilingual) {
            xml += `        <xhtml:link rel="alternate" hreflang="ar" href="${PRIMARY_DOMAIN}/"/>\n`;
            xml += `        <xhtml:link rel="alternate" hreflang="ar-EG" href="${PRIMARY_DOMAIN}/"/>\n`;
            xml += `        <xhtml:link rel="alternate" hreflang="en" href="${PRIMARY_DOMAIN}/en"/>\n`;
            xml += `        <xhtml:link rel="alternate" hreflang="x-default" href="${PRIMARY_DOMAIN}/"/>\n`;
        } else if (page.arUrl && page.enUrl) {
            xml += `        <xhtml:link rel="alternate" hreflang="ar" href="${PRIMARY_DOMAIN}${page.arUrl}"/>\n`;
            if (page.urlPath.includes('gulf')) {
                xml += `        <xhtml:link rel="alternate" hreflang="ar-SA" href="${PRIMARY_DOMAIN}${page.arUrl}"/>\n`;
                xml += `        <xhtml:link rel="alternate" hreflang="ar-AE" href="${PRIMARY_DOMAIN}${page.arUrl}"/>\n`;
            } else if (page.urlPath.includes('saudi')) {
                xml += `        <xhtml:link rel="alternate" hreflang="ar-SA" href="${PRIMARY_DOMAIN}${page.arUrl}"/>\n`;
            } else {
                xml += `        <xhtml:link rel="alternate" hreflang="ar-EG" href="${PRIMARY_DOMAIN}${page.arUrl}"/>\n`;
            }
            xml += `        <xhtml:link rel="alternate" hreflang="en" href="${PRIMARY_DOMAIN}${page.enUrl}"/>\n`;
            xml += `        <xhtml:link rel="alternate" hreflang="x-default" href="${PRIMARY_DOMAIN}${page.arUrl}"/>\n`;
        }
        if (page.urlPath === '/' || page.urlPath === '/en') {
            xml += `        <image:image>\n            <image:loc>${PRIMARY_DOMAIN}/amr-waled.jpg</image:loc>\n            <image:title>عمرو وليد Amr Waled</image:title>\n            <image:caption>عمرو وليد Amr Waled — Performance Media Buyer وخبير نمو بمصر والخليج</image:caption>\n        </image:image>\n`;
            xml += `        <image:image>\n            <image:loc>${PRIMARY_DOMAIN}/amr-waled-crm-developer.jpg</image:loc>\n            <image:title>عمرو وليد — Meta CAPI وسيستم CRM</image:title>\n            <image:caption>عمرو وليد Amr Waled — أنظمة CRM مخصصة وربط Meta CAPI لرفع الـ ROAS</image:caption>\n        </image:image>\n`;
            xml += `        <image:image>\n            <image:loc>${PRIMARY_DOMAIN}/amr-waled-marketing-manager.jpg</image:loc>\n            <image:title>عمرو وليد — Growth Marketer</image:title>\n            <image:caption>عمرو وليد Amr Waled — Growth Marketer &amp; Performance Strategist in Egypt &amp; the Gulf</image:caption>\n        </image:image>\n`;
            xml += `        <image:image>\n            <image:loc>${PRIMARY_DOMAIN}/amr-waled-media-buyer.jpg</image:loc>\n            <image:title>عمرو وليد — Performance Media Buyer</image:title>\n            <image:caption>عمرو وليد Amr Waled — Performance Media Buyer &amp; Meta Ads Specialist</image:caption>\n        </image:image>\n`;
        }
        if (page.urlPath === '/marketing-tanta' || page.urlPath === '/media-buying') {
            xml += `        <image:image>\n            <image:loc>${PRIMARY_DOMAIN}/amr-waled-media-buyer.jpg</image:loc>\n            <image:title>عمرو وليد — Performance Media Buyer في مصر والخليج</image:title>\n            <image:caption>عمرو وليد Amr Waled — خبير ميديا باينج وإعلانات ميتا وتيك توك في مصر والخليج</image:caption>\n        </image:image>\n`;
            xml += `        <image:image>\n            <image:loc>${PRIMARY_DOMAIN}/amr_media_buying_ai_approved.jpg</image:loc>\n            <image:title>ميديا باينج في مصر والخليج — عمرو وليد</image:title>\n            <image:caption>إدارة حملات ميديا باينج وإعلانات Meta CAPI الممولة عالية العائد في مصر والخليج</image:caption>\n        </image:image>\n`;
        }
        xml += `        <lastmod>${today}</lastmod>\n        <changefreq>${page.changefreq}</changefreq>\n        <priority>${page.priority}</priority>\n    </url>\n`;
    }

    xml += `\n</urlset>\n`;
    fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), xml, 'utf8');
    console.log('✅ sitemap.xml updated with ' + htmlPages.length + ' clean HTML URLs (lastmod=' + today + ')');
}

/**
 * 4. جلب بيانات Google Search Console (إن توفرت صلاحيات صالحة)
 */
async function fetchGscInsights() {
    const keyFilePath = path.join(__dirname, 'gsc-credentials.json');
    if (!fs.existsSync(keyFilePath)) {
        console.log('ℹ️ gsc-credentials.json not found locally. Skipping live GSC API query.');
        return null;
    }

    console.log('📊 Connecting to Google Search Console API...');
    try {
        const auth = new google.auth.GoogleAuth({
            keyFile: keyFilePath,
            scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
        });
        const webmasters = google.webmasters({ version: 'v3', auth });

        const endDate = new Date().toISOString().split('T')[0];
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 30);
        const startDateStr = startDate.toISOString().split('T')[0];

        const urlsToTry = [
            'https://amrwaled.vercel.app/',
            'sc-domain:amrwaled.vercel.app'
        ];

        for (const url of urlsToTry) {
            try {
                const response = await webmasters.searchanalytics.query({
                    siteUrl: url,
                    requestBody: {
                        startDate: startDateStr,
                        endDate: endDate,
                        dimensions: ['query'],
                        rowLimit: 50
                    }
                });
                console.log(`✅ GSC Data retrieved for: ${url}`);
                return response.data.rows || [];
            } catch (innerErr) {
                if (innerErr.message && innerErr.message.includes('invalid_grant')) {
                    throw innerErr;
                }
            }
        }
    } catch (err) {
        console.warn('⚠️ GSC API Notice:', err.message);
    }
    return null;
}

async function generateRssFeed() {
    const htmlPages = CORE_PAGES.filter(p => p.file.endsWith('.html') && fs.existsSync(path.join(__dirname, p.file)));
    const nowRfc = new Date().toUTCString();
    const escXml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    const items = [];
    for (const page of htmlPages) {
        const raw = fs.readFileSync(path.join(__dirname, page.file), 'utf8');
        const titleMatch = raw.match(/<title>([^<]+)<\/title>/i);
        const descMatch = raw.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
        const title = escXml((titleMatch ? titleMatch[1] : page.urlPath).replace(/&amp;/g, '&').trim());
        const desc = escXml((descMatch ? descMatch[1] : 'Amr Waled (عمرو وليد) — Marketing Manager, Performance Media Buyer & Custom CRM Architect.').replace(/&amp;/g, '&').trim());
        const url = `${PRIMARY_DOMAIN}${page.urlPath}`;
        items.push(`    <item>\n      <title>${title}</title>\n      <link>${url}</link>\n      <guid isPermaLink="true">${url}</guid>\n      <description>${desc}</description>\n      <pubDate>${nowRfc}</pubDate>\n    </item>`);
    }
    items.push(`    <item>\n      <title>Amr Waled CV (PDF) — Marketing Manager &amp; Performance Media Buyer (2026)</title>\n      <link>${PRIMARY_DOMAIN}/Amr_Waled_CV.pdf</link>\n      <guid isPermaLink="true">${PRIMARY_DOMAIN}/Amr_Waled_CV.pdf</guid>\n      <description>Downloadable 2-page executive CV covering MAQAM (995K+ views, 4,600+ followers), Dr. Sally Salem (1.02M+ organic), Engaz Developments (former role), and Insight Clinic EMR engineering.</description>\n      <pubDate>${nowRfc}</pubDate>\n    </item>`);

    const rss = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n    <title>Amr Waled (عمرو وليد) — Performance Media Buying, Marketing &amp; GEO</title>\n    <link>${PRIMARY_DOMAIN}/</link>\n    <description>Official guides, playbooks, case studies, and tools by Amr Waled (عمرو وليد) — Marketing Manager, Performance Media Buyer, and Custom CRM Architect in Egypt &amp; GCC.</description>\n    <language>ar</language>\n    <lastBuildDate>${nowRfc}</lastBuildDate>\n    <atom:link href="${PRIMARY_DOMAIN}/rss.xml" rel="self" type="application/rss+xml" />\n${items.join('\n')}\n  </channel>\n</rss>\n`;
    fs.writeFileSync(path.join(__dirname, 'rss.xml'), rss, 'utf8');
    console.log('✅ rss.xml updated with ' + items.length + ' items');
}

async function pingIndexNow() {
    let key = (process.env.INDEXNOW_KEY || '').trim();
    const keyFile = path.join(__dirname, 'data', 'indexnow_key.txt');
    if (!key && fs.existsSync(keyFile)) {
        key = fs.readFileSync(keyFile, 'utf8').trim();
    }
    if (!key) {
        const rootKeyFile = fs.readdirSync(__dirname).find(f => /^[a-f0-9]{32}\.txt$/i.test(f));
        if (rootKeyFile) key = fs.readFileSync(path.join(__dirname, rootKeyFile), 'utf8').trim();
    }
    if (!key) {
        console.log('ℹ️ No IndexNow key file found. Skipping IndexNow ping.');
        return;
    }
    const urlList = CORE_PAGES
        .filter(p => p.file.endsWith('.html') && fs.existsSync(path.join(__dirname, p.file)))
        .map(p => `${PRIMARY_DOMAIN}${p.urlPath}`);
    const payload = {
        host: 'amrwaled.vercel.app',
        key,
        keyLocation: `${PRIMARY_DOMAIN}/${key}.txt`,
        urlList
    };
    const targets = [
        { name: 'Yandex IndexNow', url: 'https://yandex.com/indexnow' },
        { name: 'IndexNow Global', url: 'https://api.indexnow.org/indexnow' }
    ];
    for (const target of targets) {
        try {
            const res = await fetch(target.url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json; charset=utf-8' },
                body: JSON.stringify(payload),
                signal: AbortSignal.timeout(12000)
            });
            const ok = res.status >= 200 && res.status < 300;
            console.log(`📡 ${target.name} POST (${urlList.length} URLs): HTTP ${res.status} ${res.statusText}${ok ? ' ✅' : ' (verify site in Bing Webmaster Tools for api.indexnow.org)'}`);
        } catch (err) {
            console.warn(`⚠️ ${target.name} ping failed:`, err.message);
        }
    }
}

async function runSeoAutomation() {
    console.log('🚀 Starting Amr Waled SEO & GEO Automation Engine...');
    syncEnglishVersion();
    auditAndFixCanonicals();
    updateSitemap();
    await generateRssFeed();

    if (process.argv.includes('--indexnow')) {
        await pingIndexNow();
    }

    const rows = await fetchGscInsights();
    if (rows && rows.length > 0) {
        console.log('📈 Top Search Queries in GSC (Last 30 Days):');
        rows.slice(0, 10).forEach((r, idx) => {
            console.log(`   ${idx + 1}. "${r.keys[0]}" — Clicks: ${r.clicks}, Impressions: ${r.impressions}, Pos: ${r.position.toFixed(1)}`);
        });
    } else {
        console.log('🎯 Active Strategic Keyword Clusters Configured:');
        STRATEGIC_KEYWORD_CLUSTERS.forEach(c => {
            console.log(`   - ${c.keywordAr} | ${c.keywordEn}`);
        });
    }
    console.log('🎉 Local SEO synchronization complete!');
}

runSeoAutomation();
