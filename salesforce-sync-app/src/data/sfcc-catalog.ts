import type { SfccProduct } from "@/types/commerce";

/**
 * Simulated Salesforce Commerce Cloud (SFCC) product catalog modeled on
 * live ISACA Store offerings (https://www.isaca.org/store2) across
 * Books, Bundles, and Frameworks.
 */
export const INITIAL_SFCC_CATALOG: SfccProduct[] = [
  // ── BOOKS ─────────────────────────────────────────────────────────────
  {
    sfccProductId: "sfcc-prod-cisa-rm-28",
    sku: "CRM28ED",
    name: "CISA Review Manual, 28th Edition",
    productType: "Book",
    category: "Exam Prep / Certification Manuals",
    shortDescription:
      "Comprehensive official reference guide aligned to the current CISA Exam Content Outline covering all five IS auditing domains.",
    descriptionHtml:
      "<p>The <strong>CISA Review Manual, 28th Edition</strong> is ISACA&rsquo;s official reference guide designed to help candidates prepare for the Certified Information Systems Auditor (CISA) exam and master IS audit, assurance, and control responsibilities across all five exam domains.</p>",
    memberPrice: 109,
    nonMemberPrice: 139,
    currency: "USD",
    storeUrl: "https://www.isaca.org/store2?category=books&sku=CRM28ED",
    availability: "In Stock",
    sfccLastModified: "2026-12-09T14:20:00Z",
    isbn: "978-1-60420-976-1",
    edition: "28th Edition",
    format: "Print & Digital eBook",
    pageCount: 548,
    publicationYear: "2024",
    languages: "English, French, German, Japanese, Spanish",
    certificationDomain: "CISA — Information Systems Auditing",
  },
  {
    sfccProductId: "sfcc-prod-cism-rm-16",
    sku: "CSRM16ED",
    name: "CISM Review Manual, 16th Edition",
    productType: "Book",
    category: "Exam Prep / Certification Manuals",
    shortDescription:
      "Authoritative study manual for Certified Information Security Manager (CISM) candidates covering information security governance, risk, and incident management.",
    descriptionHtml:
      "<p>Prepare to obtain the <strong>Certified Information Security Manager (CISM)</strong> certification with the 16th Edition Review Manual. Covers all four job practice domains with practical enterprise security management guidance.</p>",
    memberPrice: 109,
    nonMemberPrice: 139,
    currency: "USD",
    storeUrl: "https://www.isaca.org/store2?category=books&sku=CSRM16ED",
    availability: "In Stock",
    sfccLastModified: "2026-12-08T18:05:00Z",
    isbn: "978-1-60420-895-5",
    edition: "16th Edition",
    format: "Print & Digital eBook",
    pageCount: 412,
    publicationYear: "2024",
    languages: "English, Chinese, French, German, Japanese, Spanish",
    certificationDomain: "CISM — Information Security Management",
  },
  {
    sfccProductId: "sfcc-prod-crisc-rm-7",
    sku: "CRRM7ED",
    name: "CRISC Review Manual, 7th Edition",
    productType: "Book",
    category: "Exam Prep / Certification Manuals",
    shortDescription:
      "Official study resource for Certified in Risk and Information Systems Control (CRISC) focusing on enterprise IT risk identification, assessment, and response.",
    descriptionHtml:
      "<p>The <strong>CRISC Review Manual, 7th Edition</strong> equips IT risk and governance professionals with structured coverage of governance, IT risk assessment, risk response and reporting, and information technology security controls.</p>",
    memberPrice: 109,
    nonMemberPrice: 139,
    currency: "USD",
    storeUrl: "https://www.isaca.org/store2?category=books&sku=CRRM7ED",
    availability: "In Stock",
    sfccLastModified: "2026-12-07T11:30:00Z",
    isbn: "978-1-60420-828-3",
    edition: "7th Edition",
    format: "Print & Digital eBook",
    pageCount: 386,
    publicationYear: "2024",
    languages: "English, Japanese, Spanish",
    certificationDomain: "CRISC — Risk & Information Systems Control",
  },
  {
    sfccProductId: "sfcc-prod-aaism-rm-1",
    sku: "AAISM1ED",
    name: "ISACA AAISM Official Review Manual",
    productType: "Book",
    category: "AI Security & Emerging Tech",
    shortDescription:
      "Official reference manual for ISACA Advanced in AI Security Management (AAISM), covering AI governance, model risk, and enterprise AI security controls.",
    descriptionHtml:
      "<p>Master AI security governance and risk management with the <strong>ISACA AAISM Official Review Manual</strong>, built for security leaders safeguarding generative and enterprise AI deployments.</p>",
    memberPrice: 89,
    nonMemberPrice: 105,
    currency: "USD",
    storeUrl: "https://www.isaca.org/store2?category=books&sku=AAISM1ED",
    availability: "Digital Instant Access",
    sfccLastModified: "2026-12-10T09:15:00Z",
    isbn: "978-1-60420-991-4",
    edition: "1st Edition",
    format: "Digital eBook & Print",
    pageCount: 294,
    publicationYear: "2026",
    languages: "English, Japanese",
    certificationDomain: "AAISM — AI Security Management",
  },

  // ── BUNDLES ───────────────────────────────────────────────────────────
  {
    sfccProductId: "sfcc-prod-cisa-bundle-2026",
    sku: "BND-CISA-COMPLETE",
    name: "CISA Exam Prep Complete Bundle",
    productType: "Bundle",
    category: "Certification Exam Prep Bundles",
    shortDescription:
      "All-in-one CISA preparation package combining the Review Manual eBook, QAE Database, Online Review Course, and Exam Registration.",
    descriptionHtml:
      "<p>Save up to $333 with the <strong>CISA Exam Prep Complete Bundle</strong>. Includes the CISA Review Manual (28th Edition eBook), 1,070+ question QAE Database, self-paced Online Review Course, and CISA Certification Exam Registration.</p>",
    memberPrice: 1510,
    nonMemberPrice: 1860,
    currency: "USD",
    storeUrl: "https://www.isaca.org/store2?category=bundles&sku=BND-CISA-COMPLETE",
    availability: "Digital Instant Access",
    sfccLastModified: "2026-12-09T16:45:00Z",
    includedItems: [
      "CISA Review Manual, 28th Edition (eBook)",
      "CISA Questions, Answers & Explanations (QAE) Database — 1,070+ items",
      "CISA Online Review Course (40+ interactive modules)",
      "CISA Certification Exam Registration",
    ],
    bundleSavings: "$268 Member Savings / $333 Non-Member Savings",
    accessDuration: "12 Months Learning Access",
    includesExamRegistration: true,
    cpeCredits: "26.5 CPE",
    targetCredential: "CISA",
  },
  {
    sfccProductId: "sfcc-prod-cism-bundle-2026",
    sku: "BND-CISM-COMPLETE",
    name: "CISM Exam Prep Complete Bundle",
    productType: "Bundle",
    category: "Certification Exam Prep Bundles",
    shortDescription:
      "Complete CISM self-study and exam package with Review Manual eBook, 1,200+ item QAE Database, Online Review Course, and Exam Registration.",
    descriptionHtml:
      "<p>Accelerate your path to <strong>CISM certification</strong> with ISACA&rsquo;s complete bundle featuring the 16th Edition Review Manual eBook, CISM QAE Database, narrated Online Review Course, and official exam registration.</p>",
    memberPrice: 1510,
    nonMemberPrice: 1860,
    currency: "USD",
    storeUrl: "https://www.isaca.org/store2?category=bundles&sku=BND-CISM-COMPLETE",
    availability: "Digital Instant Access",
    sfccLastModified: "2026-12-09T16:50:00Z",
    includedItems: [
      "CISM Review Manual, 16th Edition (eBook)",
      "CISM Questions, Answers & Explanations (QAE) Database — 1,200+ items",
      "CISM Online Review Course (all 4 domains)",
      "CISM Certification Exam Registration",
    ],
    bundleSavings: "$268 Member Savings / $333 Non-Member Savings",
    accessDuration: "12 Months Learning Access",
    includesExamRegistration: true,
    cpeCredits: "20 CPE",
    targetCredential: "CISM",
  },
  {
    sfccProductId: "sfcc-prod-cobit7-bundle",
    sku: "BND-COBIT7-FND",
    name: "COBIT 7 Foundation Bundle",
    productType: "Bundle",
    category: "Governance & Framework Bundles",
    shortDescription:
      "Ultimate COBIT 7 readiness package uniting Premium Digital Framework Access, COBIT 7 Foundation Exam, Online Review Course, and Objectives Workbook.",
    descriptionHtml:
      "<p>Achieve full enterprise governance readiness with the <strong>COBIT 7 Foundation Bundle</strong>, pairing 12-month Premium Digital Platform access with structured exam prep, the Objectives Workbook, and the Foundation Exam.</p>",
    memberPrice: 895,
    nonMemberPrice: 1095,
    currency: "USD",
    storeUrl: "https://www.isaca.org/store2?category=bundles&sku=BND-COBIT7-FND",
    availability: "Digital Instant Access",
    sfccLastModified: "2026-12-10T08:00:00Z",
    includedItems: [
      "COBIT 7 Publishing Platform — Premium Access (12-Month Subscription)",
      "COBIT 7.0 Online Review Course",
      "COBIT 7 Objectives: Processes, Practices, and Activities Workbook",
      "COBIT 7 Foundation Certificate Exam",
    ],
    bundleSavings: "$215 Member Savings / $260 Non-Member Savings",
    accessDuration: "12 Months Platform & Course Access",
    includesExamRegistration: true,
    cpeCredits: "14 CPE",
    targetCredential: "COBIT 7 Foundation",
  },

  // ── FRAMEWORKS ────────────────────────────────────────────────────────
  {
    sfccProductId: "sfcc-prod-cobit7-premium",
    sku: "FW-COBIT7-PREM",
    name: "COBIT 7 Publishing Platform - Premium Access",
    productType: "Framework",
    category: "Enterprise I&T Governance Frameworks",
    shortDescription:
      "12-month digital subscription to the COBIT 7 framework featuring interactive governance tools, downloadable design toolkits, and three assessment levels.",
    descriptionHtml:
      "<p>Build, assess, and continuously improve enterprise governance of information and technology (EGIT) with <strong>COBIT 7 Publishing Platform - Premium Access</strong>. Includes full digital framework navigation, downloadable design tools, and three capability assessment levels.</p>",
    memberPrice: 295,
    nonMemberPrice: 395,
    currency: "USD",
    storeUrl: "https://www.isaca.org/store2?category=frameworks&sku=FW-COBIT7-PREM",
    availability: "Subscription Active",
    sfccLastModified: "2026-12-10T10:12:00Z",
    frameworkFamily: "COBIT 7",
    version: "7.0",
    accessTier: "Premium Digital Platform",
    subscriptionTerm: "12-Month Annual Subscription",
    governanceFocusArea: "Enterprise Governance of Information & Technology (EGIT)",
    deliveryFormat: "Cloud Digital Platform + Downloadable Toolkits",
  },
  {
    sfccProductId: "sfcc-prod-cobit2019-gmo",
    sku: "FW-COBIT19-GMO",
    name: "COBIT 2019 Framework: Governance and Management Objectives",
    productType: "Framework",
    category: "Enterprise I&T Governance Frameworks",
    shortDescription:
      "Core COBIT 2019 reference defining the 40 governance and management objectives, capability levels, and alignment to global IT standards.",
    descriptionHtml:
      "<p><strong>COBIT 2019 Framework: Governance &amp; Management Objectives</strong> details the 40 core governance and management objectives required to establish and sustain an enterprise I&amp;T governance system.</p>",
    memberPrice: 0,
    nonMemberPrice: 75,
    currency: "USD",
    storeUrl: "https://www.isaca.org/store2?category=frameworks&sku=FW-COBIT19-GMO",
    availability: "Digital Instant Access",
    sfccLastModified: "2026-12-05T13:10:00Z",
    frameworkFamily: "COBIT 2019",
    version: "2019",
    accessTier: "Core Framework Publication (Free for ISACA Members)",
    subscriptionTerm: "Perpetual Digital Download",
    governanceFocusArea: "40 Governance & Management Objectives",
    deliveryFormat: "Digital PDF & Print",
  },
  {
    sfccProductId: "sfcc-prod-cobit2019-design",
    sku: "FW-COBIT19-DG",
    name: "COBIT 2019 Design Guide: Designing an I&T Governance Solution",
    productType: "Framework",
    category: "Enterprise I&T Governance Frameworks",
    shortDescription:
      "Practical design guide explaining how to tailor a COBIT governance system using enterprise design factors, risk profiles, and compliance requirements.",
    descriptionHtml:
      "<p>Use the <strong>COBIT 2019 Design Guide</strong> to tailor enterprise governance of information and technology to your organization&rsquo;s strategy, threat landscape, regulatory profile, and technology adoption model.</p>",
    memberPrice: 50,
    nonMemberPrice: 75,
    currency: "USD",
    storeUrl: "https://www.isaca.org/store2?category=frameworks&sku=FW-COBIT19-DG",
    availability: "Digital Instant Access",
    sfccLastModified: "2026-12-06T15:40:00Z",
    frameworkFamily: "COBIT 2019",
    version: "2019",
    accessTier: "Practitioner Design Guide",
    subscriptionTerm: "Perpetual Digital Download",
    governanceFocusArea: "Governance System Design & Tailoring",
    deliveryFormat: "Digital PDF & Design Toolkit",
  },
];

/**
 * Simulates a fresh delta pull from Salesforce Commerce Cloud (e.g., seasonal
 * promotional price adjustment) so SEs can demo idempotent Sitecore updates.
 */
export function simulateSfccPriceRefresh(products: SfccProduct[]): {
  updatedCatalog: SfccProduct[];
  changedSkus: string[];
} {
  const now = new Date().toISOString();
  const changedSkus: string[] = [];

  const updatedCatalog = products.map((product) => {
    if (product.sku === "BND-CISA-COMPLETE") {
      changedSkus.push(product.sku);
      return {
        ...product,
        memberPrice: product.memberPrice === 1510 ? 1449 : 1510,
        sfccLastModified: now,
      };
    }
    if (product.sku === "FW-COBIT7-PREM") {
      changedSkus.push(product.sku);
      return {
        ...product,
        memberPrice: product.memberPrice === 295 ? 275 : 295,
        sfccLastModified: now,
      };
    }
    return product;
  });

  return { updatedCatalog, changedSkus };
}
