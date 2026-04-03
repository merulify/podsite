module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/Users/Juma/source/podsite/components/page-hero.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PageHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Users/Juma/source/podsite/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
function PageHero({ eyebrow, title, description, variant = 'default' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: `page-hero${variant === 'landing' ? ' page-hero--landing' : ''}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container",
            children: [
                eyebrow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "page-hero__eyebrow",
                    children: eyebrow
                }, void 0, false, {
                    fileName: "[project]/Users/Juma/source/podsite/components/page-hero.tsx",
                    lineNumber: 19,
                    columnNumber: 21
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "page-hero__headline",
                    children: title
                }, void 0, false, {
                    fileName: "[project]/Users/Juma/source/podsite/components/page-hero.tsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this),
                description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "page-hero__description",
                    children: description
                }, void 0, false, {
                    fileName: "[project]/Users/Juma/source/podsite/components/page-hero.tsx",
                    lineNumber: 22,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Users/Juma/source/podsite/components/page-hero.tsx",
            lineNumber: 18,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Users/Juma/source/podsite/components/page-hero.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
}),
"[project]/Users/Juma/source/podsite/lib/content-utils.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildFeaturedEpisodeView",
    ()=>buildFeaturedEpisodeView,
    "getFeaturedEpisode",
    ()=>getFeaturedEpisode,
    "getSortedEpisodes",
    ()=>getSortedEpisodes,
    "getSortedFaq",
    ()=>getSortedFaq,
    "validateAbout",
    ()=>validateAbout,
    "validateEpisodeCatalog",
    ()=>validateEpisodeCatalog,
    "validateFaq",
    ()=>validateFaq
]);
function getFeaturedEpisode(episodes) {
    const featured = episodes.find((ep)=>ep.isFeatured);
    if (featured) return featured;
    if (episodes.length === 0) throw new Error('Episode catalog is empty — cannot resolve featured episode.');
    return episodes[0];
}
function buildFeaturedEpisodeView(episodes) {
    return {
        episode: getFeaturedEpisode(episodes),
        highlightLabel: 'Featured Episode',
        primaryActionLabel: 'Browse All Episodes',
        primaryActionHref: '/episodes'
    };
}
function getSortedEpisodes(episodes) {
    return [
        ...episodes
    ].sort((a, b)=>b.episodeNumber - a.episodeNumber);
}
function getSortedFaq(items) {
    return [
        ...items
    ].sort((a, b)=>a.order - b.order);
}
function validateEpisodeCatalog(episodes) {
    if (episodes.length !== 20) {
        throw new Error(`Expected exactly 20 episodes, found ${episodes.length}.`);
    }
    const featuredCount = episodes.filter((ep)=>ep.isFeatured).length;
    if (featuredCount !== 1) {
        throw new Error(`Expected exactly 1 featured episode, found ${featuredCount}.`);
    }
    const slugs = episodes.map((ep)=>ep.slug);
    const uniqueSlugs = new Set(slugs);
    if (uniqueSlugs.size !== slugs.length) {
        throw new Error('Duplicate slugs found in episode catalog.');
    }
}
function validateFaq(items) {
    if (items.length < 5) {
        throw new Error(`Expected at least 5 FAQ items, found ${items.length}.`);
    }
}
function validateAbout(about) {
    const required = [
        'headline',
        'mission',
        'audience',
        'hostBio'
    ];
    for (const field of required){
        if (!about[field]) throw new Error(`About content is missing required field: ${field}`);
    }
}
}),
"[project]/Users/Juma/source/podsite/content/faq.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "faqItems",
    ()=>faqItems
]);
const faqItems = [
    {
        id: 'faq-what-is-the-show',
        order: 1,
        question: 'What is Signal & Noise about?',
        answer: 'Signal & Noise is a podcast for people who build software and products and care about doing it well. Each episode is a one-on-one conversation about a specific aspect of the craft — from engineering practices and product thinking to team dynamics and career decisions.'
    },
    {
        id: 'faq-how-often',
        order: 2,
        question: 'How often are new episodes released?',
        answer: 'New episodes are published every Friday morning. The full back-catalog is available at any time on the episodes page.'
    },
    {
        id: 'faq-episode-length',
        order: 3,
        question: 'How long are the episodes?',
        answer: 'Most episodes run between 30 and 65 minutes. The length depends on the topic — we keep conversations as long as they need to be and no longer.'
    },
    {
        id: 'faq-guest-suggestions',
        order: 4,
        question: 'Can I suggest a guest or topic?',
        answer: 'Yes. We genuinely read every suggestion. Right now the best way to reach us is through the contact details on the About page. We prioritize topics that come up repeatedly from different listeners.'
    },
    {
        id: 'faq-is-it-free',
        order: 5,
        question: 'Is the podcast free to listen to?',
        answer: 'Yes, Signal & Noise is completely free. The show is listener-supported and carries no advertising or sponsored integrations, so everything you hear is editorially independent.'
    },
    {
        id: 'faq-mock-content',
        order: 6,
        question: 'Is this a real podcast?',
        answer: 'The episodes shown on this site are mocked content created for demonstration purposes. The show concept, episode topics, and episode descriptions are illustrative examples and do not represent a real published podcast or real audio recordings.'
    },
    {
        id: 'faq-transcripts',
        order: 7,
        question: 'Are transcripts available?',
        answer: 'Full transcripts for every episode are a planned addition to the site. In the meantime, episode summaries on the episodes page cover the main topics and takeaways.'
    }
];
}),
"[project]/Users/Juma/source/podsite/app/faq/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FaqPage,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Users/Juma/source/podsite/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$components$2f$page$2d$hero$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Users/Juma/source/podsite/components/page-hero.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$lib$2f$content$2d$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Users/Juma/source/podsite/lib/content-utils.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$content$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Users/Juma/source/podsite/content/faq.ts [app-rsc] (ecmascript)");
;
;
;
;
const metadata = {
    title: 'FAQ',
    description: 'Frequently asked questions about Signal & Noise.'
};
function FaqPage() {
    const items = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$lib$2f$content$2d$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSortedFaq"])(__TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$content$2f$faq$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["faqItems"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$components$2f$page$2d$hero$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                eyebrow: "FAQ",
                title: "Common questions",
                description: "Everything you want to know about the show, and a few things you didn't know you wanted to ask."
            }, void 0, false, {
                fileName: "[project]/Users/Juma/source/podsite/app/faq/page.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "page-section",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                        className: "faq-list",
                        children: items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "faq-item",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        className: "faq-item__question",
                                        children: item.question
                                    }, void 0, false, {
                                        fileName: "[project]/Users/Juma/source/podsite/app/faq/page.tsx",
                                        lineNumber: 26,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$Juma$2f$source$2f$podsite$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "faq-item__answer",
                                        children: item.answer
                                    }, void 0, false, {
                                        fileName: "[project]/Users/Juma/source/podsite/app/faq/page.tsx",
                                        lineNumber: 27,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, item.id, true, {
                                fileName: "[project]/Users/Juma/source/podsite/app/faq/page.tsx",
                                lineNumber: 25,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Users/Juma/source/podsite/app/faq/page.tsx",
                        lineNumber: 23,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Users/Juma/source/podsite/app/faq/page.tsx",
                    lineNumber: 22,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Users/Juma/source/podsite/app/faq/page.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
"[project]/Users/Juma/source/podsite/app/faq/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Users/Juma/source/podsite/app/faq/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0n~8y_p._.js.map