// All site content lives here. Edit text in this file; components only lay it out.
// House style: British English, short sentences, no em dashes.

export type Category = "decision" | "strategy" | "digital" | "ai";

export const categories: Record<Category, { label: string; stamp: string }> = {
  decision: { label: "Decision support", stamp: "DECISION SUPPORT" },
  strategy: { label: "Strategy", stamp: "STRATEGY" },
  digital: { label: "Digital services", stamp: "DIGITAL SERVICES" },
  ai: { label: "AI in practice", stamp: "AI IN PRACTICE" },
};

export const identity = {
  name: "Phaneendra Yeminedi",
  shortName: "P. Yeminedi",
  location: "Glasgow, Scotland",
  email: "phaneendra.one@gmail.com",
  linkedin: "https://www.linkedin.com/in/yeminedi-phaneendra",
  linkedinLabel: "linkedin.com/in/yeminedi-phaneendra",
  github: "https://github.com/coldness-25",
  githubLabel: "github.com/coldness-25",
  headline: "Business Analyst | Decision support for public services | Ex-Accenture",
  lookingFor: "Business Analyst, consulting and product roles in the UK.",
  languages: "English, Hindi, Telugu",
  // TODO: add a cleaned CV (no phone number or address) at public/Phaneendra_Yeminedi_CV.pdf
  cv: "/Phaneendra_Yeminedi_CV.pdf",
  photo: {
    png: "/photo/Phaneendra_Yeminedi_Portrait.png",
    webp: "/photo/Phaneendra_Yeminedi_Portrait.webp",
    alt: "Portrait of Phaneendra Yeminedi",
  },
};

export const cover = {
  fileLabel: "PERSONNEL FILE · PY-2026 · STATUS: OPEN TO ROLES",
  headline: "Every number has a source. Every recommendation has a reason.",
  lines: [
    "Business Analyst in Glasgow. Over two years as a QA Test Engineer at Accenture.",
    "MSc Business Analysis and Consulting, University of Strathclyde, expected Distinction.",
    "Most recently: helped NHS Lanarkshire decide how to close a 19-point deprivation gap in bowel screening.",
  ],
  caption: "SUBJECT: P. YEMINEDI · GLASGOW · 2026",
  backNote:
    "Business analyst. Ex-Accenture. MSc Strathclyde, expected Distinction. Ask me about the NHS screening project.",
  backStamp: "FILED · GLASGOW · 2026",
  stamp: "MSc · EXPECTED DISTINCTION",
};

export const letter = {
  dateLine: "Glasgow, December 2026",
  salutation: "To whom it may concern,",
  paragraphs: [
    "I'm a business analyst based in Glasgow. For over two years at Accenture I worked as a QA Test Engineer on an enterprise pricing platform, between business users and developers, making sure what shipped matched what was asked for. I am now completing an MSc in Business Analysis and Consulting at Strathclyde Business School, where I am on track for a Distinction. My final project helped NHS Lanarkshire's public health team decide how to raise bowel screening uptake in its most deprived areas.",
    "I started with a B.Com (Computers) in Hyderabad, which mixed commerce with computing. At Accenture I learned that the gap between what stakeholders ask for and what gets built lands on the tester's desk first. I rebuilt our UAT around how business users actually priced and approved deals, and business approval turnaround fell by about 30%. I won the Bright Beginners Award in my first quarter.",
    "I came to Glasgow on an £11,000 merit scholarship, the Dean's Excellence Scholarship. The MSc gave me a toolkit for structuring problems and deciding under uncertainty, and a run of client-style projects in public health, public sector digital services, manufacturing and strategy.",
    "Alongside my studies I work at a 24/7 McDonald's, and I have worked on a food production line and as a steward at Hampden Park and Murrayfield. That work taught me pace, pressure and how operations really run. One rota problem became an MSc project.",
    "I'm looking for Business Analyst, consulting and product roles in the UK.",
  ],
  closing: "Yours faithfully,",
  signature: "Phaneendra Yeminedi",
  signatureTitle: "Business Analyst · Glasgow",
};

export type LedgerEntry = {
  dates: string;
  role: string;
  organisation: string;
  place: string;
  summary?: string;
  bullets: string[];
  lesson?: string;
  tools?: string;
  award?: { label: string; documentId: string };
};

export const ledger: LedgerEntry[] = [
  {
    dates: "Aug 2023 to Dec 2025",
    role: "QA Test Engineer",
    organisation: "Accenture (Advanced Technology Centers India)",
    place: "Hyderabad",
    summary: "Enterprise pricing platform, in a cross-functional Agile team.",
    bullets: [
      "Supported delivery of 15 consecutive releases in a cross-functional Agile team.",
      "Rebuilt the UAT script set around how business users price and approve deals; business approval turnaround fell by about 30%.",
      "Wrote 200+ test cases; raised, triaged and closed 60+ defects in Azure DevOps, prioritised by business exposure.",
      "Documented requirements, user stories and acceptance criteria with the BA team, and kept the requirements traceability matrix current as change requests came in.",
      "Traced pricing mismatches logged as interface faults to their data root cause using SQL data mapping and reconciliation.",
      "Validated REST APIs in Postman; built Excel models to check pricing calculations before business sign-off.",
      "Ran stakeholder workshops; produced as-is and to-be process maps and gap analysis.",
    ],
    lesson:
      "On one change, the updated formulas never reached testing. The numbers didn't match and the release slipped. That is why I care about requirements reaching everyone.",
    tools: "SQL, Azure DevOps, JIRA, Postman, Excel, Power BI, ServiceNow, AWS, Agile/Scrum",
    award: { label: "BRIGHT BEGINNERS · FY'24 Q1", documentId: "ace" },
  },
];

export const additionalWork: LedgerEntry[] = [
  {
    dates: "Jun 2026 to present",
    role: "Crew Member",
    organisation: "McDonald's",
    place: "Glasgow",
    bullets: [
      "Works every station on a 24/7 site, on all shifts including overnights.",
      "Named Employee of the Month within four months.",
      "The restaurant's rota became the basis of an MSc staff scheduling project.",
    ],
  },
  {
    dates: "May 2026",
    role: "Production Operative",
    organisation: "ABP Food Group",
    place: "Glasgow",
    bullets: [
      "Full 8-hour shifts on a meat processing and packing line, in a −8°C cold environment.",
      "Manual loading and unloading at the truck bay.",
      "Strict hygiene and food safety standards.",
    ],
  },
  {
    dates: "Apr to Jun 2026",
    role: "Event Steward and Bar Staff",
    organisation: "hap Solutions",
    place: "Glasgow and Edinburgh",
    bullets: [
      "Stewarding at Hampden Park and Murrayfield.",
      "Festival bars at Glasgow Summer Sessions.",
    ],
  },
];

export type KeyFigure = { value: string; label: string };

export type CaseVisual =
  | "tsmc-scenarios"
  | "mad-forecast"
  | "solar-model"
  | "llm-verification"
  | "fixfx-severity"
  | "wb-chain"
  | "amazon-ranking";

export type CaseImage = { src: string; alt: string; caption: string; wide?: boolean };

// Every case is told the same way: the situation, the question, how it was
// approached, what it delivered and why it matters for a BA or consultant.
// All facts come from the submitted reports listed in the profile's source register.
export type CaseFile = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: Category;
  method: string;
  priority?: boolean;
  setting: string;
  hook: string;
  problem: string[];
  question?: string;
  approach: { title: string; text: string }[];
  outcomes: string[];
  recommendations?: string[];
  baLens: { skill: string; text: string }[];
  figures?: KeyFigure[];
  images?: CaseImage[];
  visual?: CaseVisual;
  tools?: string;
  exhibit?: { label: string; href: string };
  // Written for the hiring manager: why this case is on the site at all.
  fit: { headline: string; shows: string[]; facts: { label: string; value: string }[] };
  deliverables: string[];
};

export const caseFiles: CaseFile[] = [
  {
    id: "nhs",
    number: "01",
    title: "Closing the Gap: bowel screening decision support for NHS Lanarkshire",
    shortTitle: "NHS bowel screening",
    category: "decision",
    method: "CATWOE · Slope index of inequality · Scenario model · Monte Carlo · MCDA + SMAA",
    priority: true,
    setting: "MSc dissertation · client project for NHS Lanarkshire's Department of Public Health · November 2026",
    hook: "Screening uptake was lowest, and falling furthest, in the poorest areas. I built the evidence for where the board should act first.",
    problem: [
      "Scotland posts a home bowel screening test to everyone aged 50 to 74 every two years. Catching cancer early depends on people actually doing it. In NHS Lanarkshire only 62.5% did in 2023/25, tenth of eleven mainland boards, and uptake fell steeply with deprivation: 72.5% in the least deprived areas against 53.2% in the most.",
      "The public health team wanted to know whether a 75% target was worth chasing, what it would mean for diagnoses and colonoscopy capacity, and which actions to try first. Invitations, kits and reminders are run nationally, so the board could only act around them.",
    ],
    question:
      "What would raising uptake from about 65% to 75% mean for cancer stage, deaths and colonoscopy demand, and how could the board get there?",
    approach: [
      {
        title: "Frame the system",
        text: "CATWOE showed who owns each part of the pathway. That narrowed the board's real levers to reminders, follow-up after a positive test and local outreach.",
      },
      {
        title: "Measure the gap honestly",
        text: "Deprivation gap and slope index of inequality across three rounds, benchmarked against the 11 mainland boards. I reproduced Public Health Scotland's published figures exactly before trusting my own.",
      },
      {
        title: "Size the target",
        text: "A scenario model of what 75% would take and bring: extra tests, extra colonoscopies, earlier diagnoses and deaths averted, using randomised trial evidence.",
      },
      {
        title: "Model the options",
        text: "An intervention model by deprivation quintile with Monte Carlo uncertainty, tornado sensitivity and 11 structural scenarios.",
      },
      {
        title: "Rank what to do first",
        text: "MCDA on health gain, equity, strength of evidence and staff effort, stress-tested with SMAA across 20,000 random weight sets.",
      },
      {
        title: "Make every number checkable",
        text: "58 Python scripts, a live Excel workbook and 340 automated consistency checks, so any figure in the report traces back to its source.",
      },
    ],
    outcomes: [
      "Uptake was 62.5% against 65.2% for Scotland, and the deprivation gap widened from 17.2 to 19.3 points over three rounds.",
      "Only 71.9% of people with a positive test went on to colonoscopy (Scotland 75.4%). People were being lost after the test, not only before it.",
      "Reaching 75% means about 30,000 more tests and 670 to 950 more colonoscopies a round, about 5 earlier diagnoses a round and about 3 fewer deaths a year in the long run. No Scottish board reaches 75% today.",
      "Four realistic actions would lift uptake to about 64% and narrow the gap to about 14 points.",
      "A targeted reminder or enhanced follow-up after a positive test came first under 86% of weightings.",
      "Rated Excellent on every criterion by both the supervisor and the second marker.",
    ],
    recommendations: [
      "Add a practical-barriers contact to follow-up after a positive test, and record the reasons people give.",
      "Send practice-endorsed reminders to non-responders in the most deprived areas.",
      "Trial the reminder and a telephone call locally (about 11,900 and 640 people per arm), with results by sex.",
      "Adopt a floor-and-gap milestone alongside 75%, and agree colonoscopy capacity first.",
      "Collect the data that would sharpen the next decision, starting with practice-level uptake.",
    ],
    baLens: [
      { skill: "Problem framing", text: "Turned a broad target into three decisions the client actually owned, and scoped out what the board could not control." },
      { skill: "Evidence you can audit", text: "Reproduced the official statistics before extending them, and built 340 checks so a sceptical reader can trace any number." },
      { skill: "Decisions under uncertainty", text: "Showed where to start rather than overclaiming how much each action would achieve." },
      { skill: "Client-ready reporting", text: "A decision report for a public health consultant, with an appendix that lets the team set its own priorities." },
    ],
    figures: [
      { value: "62.5%", label: "uptake, 2023/25" },
      { value: "19.3 pts", label: "deprivation gap" },
      { value: "20,000", label: "weight sets tested" },
      { value: "340", label: "automated checks" },
    ],
    images: [
      {
        src: "/cases/nhs-inequality.webp",
        alt: "Charts showing uptake by deprivation quintile and sex, and the gap between most and least deprived areas widening over three rounds",
        caption: "Uptake falls with deprivation, and the gap is widening.",
        wide: true,
      },
      {
        src: "/cases/nhs-model.webp",
        alt: "Flow diagram of the screening pathway from 239,105 invitations to 154 cancers found, showing where each option acts",
        caption: "The pathway, and where each option acts in the model.",
      },
      {
        src: "/cases/nhs-routes.webp",
        alt: "Chart comparing the extra tests and resulting gap for each route to 75% against the modelled local actions",
        caption: "Reaching 75% needs about eight times what the modelled actions could deliver.",
      },
    ],
    fit: {
      headline:
        "A real client, a real decision and every number traceable. Of everything on this site, it is the closest to a BA or consulting engagement: a brief from a public health team, scoped to what the client controls, and a recommendation they can act on.",
      shows: ["Client engagement", "Problem scoping", "Options appraisal", "Quality assurance", "Decision reporting"],
      facts: [
        { label: "Client", value: "NHS Lanarkshire, Department of Public Health" },
        { label: "Type", value: "MSc client project (dissertation)" },
        { label: "Audience", value: "A public health consultant" },
        { label: "Delivered", value: "November 2026" },
      ],
    },
    deliverables: [
      "A decision report for the Department of Public Health, with recommendations in priority order.",
      "A scenario model of what a 75% uptake target would take and what it would bring.",
      "An intervention model by deprivation quintile, with Monte Carlo uncertainty and sensitivity testing.",
      "An MCDA ranking of the options, stress-tested with SMAA across 20,000 weight sets.",
      "A design for a local trial, with the sample size needed in each arm.",
      "A live Excel workbook, 58 Python scripts and 340 automated checks, so the team can trace any figure or set its own priorities.",
    ],
    tools: "Python (NumPy, matplotlib), Excel, CATWOE, slope index of inequality, Monte Carlo, MCDA, SMAA",
  },
  {
    id: "census",
    number: "02",
    title: "Census 2031 Digital Inclusion Prioritisation",
    shortTitle: "Census 2031 inclusion",
    category: "decision",
    method: "Weighted risk model · Realised Risk Score · Persona · Journey map · Impact/feasibility matrix",
    setting: "Brief set by Hippo Digital for the Office for National Statistics · June 2026",
    hook: "The first model pointed ONS at boroughs already returning 95% online. Rebuilding it found the five places Census 2031 could really lose.",
    problem: [
      "In Census 2021, 88.3% of households in England and Wales answered online, but local authorities ranged from 53.1% to 96.5%. ONS has a finite digital inclusion budget for 2031 and needs to know where to spend it before the gap repeats.",
      "Funding the worst performers from last time would be circular. The model had to explain why communities are at risk, so ONS could anticipate 2031 rather than replay 2021.",
    ],
    question: "Where should a finite digital inclusion budget go so that Census 2031 leaves no community behind?",
    approach: [
      {
        title: "Audit the data first",
        text: "Joined ONS online response shares with four Census topic tables for all 328 authorities. Paper-first status tracked online share almost perfectly (r = −0.982), so it was treated as an outcome, not a predictor.",
      },
      {
        title: "Weight the risks, and justify each weight",
        text: "A demographic risk index: age 65+ (40%), deprivation (30%), limited English (20%) and non-White British (10%), each weight argued from how it actually stops someone answering online.",
      },
      {
        title: "Challenge the first answer",
        text: "Four of the top five raw scores were boroughs already above 95% online. Rather than defend the model, we rebuilt it as a Realised Risk Score that scales demographic risk by the real response gap.",
      },
      {
        title: "Test that the ranking holds",
        text: "Re-ranked under four weighting scenarios. Blaenau Gwent and Boston stayed among the priorities in all four.",
      },
      {
        title: "Put a person behind the numbers",
        text: "A persona, Marta, a Polish-speaking packhouse worker in Boston, and a five-stage journey showing exactly where the census process loses her.",
      },
      {
        title: "Prioritise the fixes",
        text: "Six interventions scored on an impact/feasibility matrix, and three recommended with their trade-offs stated.",
      },
    ],
    outcomes: [
      "Five priority authorities: Blaenau Gwent, Boston, Gwynedd, Denbighshire and Conwy, all more than 3 standard deviations above the mean Realised Risk (6.99 to 7.68 against 1.85).",
      "Boston is the only English authority on the list and its risk is driven by language, so a strategy shaped around the Welsh authorities would miss it.",
      "The journey showed the first stage, getting set up with access, is where most people are lost.",
    ],
    recommendations: [
      "Send every household an SMS access code and let them complete the census on a multilingual mobile portal.",
      "Use employer-mediated outreach to reach migrant communities in Boston and similar areas.",
      "Develop a Welsh-language digital census and review every paper-first area by 2028.",
    ],
    baLens: [
      { skill: "Data audit before modelling", text: "Understood what each column meant and how variables related before weighting anything." },
      { skill: "Challenging your own model", text: "Noticed when a defensible method gave the wrong answer, said so, and fixed the logic rather than the story." },
      { skill: "Personas and journey mapping", text: "Turned 328 rows of data into one person's failure points, which is what stakeholders act on." },
      { skill: "Prioritisation with trade-offs", text: "Recommended three actions and was explicit about what each one costs and leaves out." },
    ],
    figures: [
      { value: "328", label: "local authorities" },
      { value: "5", label: "priority authorities" },
      { value: "> 3 SD", label: "above the mean" },
    ],
    images: [
      {
        src: "/cases/census-response.webp",
        alt: "Bar chart of online response rates for the top 10 priority authorities against the national mean of 88.3%",
        caption: "Online response in the top 10 priority authorities against the 88.3% national mean.",
      },
      {
        src: "/cases/census-priority.webp",
        alt: "Bar chart of priority scores for the top 10 authorities, with Blaenau Gwent highest at 0.823",
        caption: "Priority score for the top 10 authorities. Blaenau Gwent leads.",
      },
    ],
    fit: {
      headline:
        "Deciding where a public budget should go, then putting a person behind the numbers. It is public sector BA work in miniature: audit the data, challenge the first answer, map the user journey and prioritise the fixes with their trade-offs stated.",
      shows: ["Data audit", "Prioritisation", "Personas and journeys", "Challenging assumptions", "Stakeholder pitch"],
      facts: [
        { label: "Brief", value: "Set by Hippo Digital for the Office for National Statistics" },
        { label: "Scope", value: "All 328 local authorities in England and Wales" },
        { label: "Decision", value: "Where to spend a finite digital inclusion budget" },
        { label: "Delivered", value: "June 2026" },
      ],
    },
    deliverables: [
      "A joined dataset for all 328 local authorities: ONS online response shares with four Census topic tables.",
      "A demographic risk index, with a stated reason for every weight.",
      "A Realised Risk Score and a shortlist of five priority authorities.",
      "A sensitivity test of the ranking across four weighting scenarios.",
      "A persona and a five-stage citizen journey showing where the census loses people.",
      "An impact/feasibility matrix of six interventions, and three recommendations with their trade-offs.",
    ],
    tools: "Excel, weighting and sensitivity testing, personas, journey mapping, impact/feasibility matrix",
  },
  {
    id: "globaltech",
    number: "03",
    title: "GlobalTech Intranet Accessibility Audit and Redesign",
    shortTitle: "GlobalTech accessibility",
    category: "digital",
    method: "MCDA · Fault tree analysis · WCAG 2.2 AA redesign · Automated and manual testing",
    setting: "Case set by J.P. Morgan · a 400,000-employee organisation",
    hook: "Four internal sites rated Red for accessibility. Ranked, diagnosed, rebuilt to WCAG 2.2 AA and proven with zero automated violations.",
    problem: [
      "GlobalTech's General Intranet, HR Portal, Technology Support and Training sites were rated Red for failing the Web Content Accessibility Guidelines. Disabled staff struggled to reach HR information, IT help and training, and the firm was exposed under the Equality Act 2010.",
      "The cost of doing nothing went beyond legal risk. In the UK, disabled workers leave their jobs at 10.1% a year against 4.6% for non-disabled workers, and a lack of adjustments is one of the main reasons.",
    ],
    question: "Which platform should be fixed first, and what does it take to reach WCAG 2.2 AA?",
    approach: [
      {
        title: "Decide where to start",
        text: "MCDA across the four platforms on impact, number of issues, legal and stress risk, and effort. Training & Learning ranked first, then the HR Portal.",
      },
      {
        title: "Find causes, not symptoms",
        text: "A fault tree traced the failures to poor colour contrast, visual clutter, complex navigation and reliance on colour, and to audit findings that had been raised but never fixed.",
      },
      {
        title: "Redesign all four platforms",
        text: "Plain-language structure, high contrast, skip links and an accessibility toolbar for everyone: listen, high contrast, underlined links, reading ruler, text size and language.",
      },
      {
        title: "Prove it, by machine and by hand",
        text: "axe DevTools, WAVE and Lighthouse, then keyboard-only use, 200% zoom, and the NVDA and Narrator screen readers.",
      },
    ],
    outcomes: [
      "Zero violations in axe DevTools, WAVE and Lighthouse.",
      "Text contrast of 8.59:1, beyond the WCAG AAA threshold.",
      "All four platforms usable by keyboard and screen reader.",
      "A live prototype stakeholders can click through, not just a report.",
    ],
    baLens: [
      { skill: "Building the business case", text: "Framed accessibility as legal exposure plus staff retention, the language a budget holder responds to." },
      { skill: "Prioritising with MCDA", text: "Gave a defensible order of work across four platforms instead of fixing whatever was loudest." },
      { skill: "Root cause analysis", text: "Used a fault tree to separate design causes from governance causes." },
      { skill: "Testing against acceptance criteria", text: "Treated WCAG 2.2 AA as the acceptance standard and proved conformance with evidence, a direct carry-over from UAT." },
    ],
    figures: [
      { value: "4", label: "platforms rebuilt" },
      { value: "0", label: "automated violations" },
      { value: "400,000", label: "employees" },
    ],
    images: [
      {
        src: "/cases/globaltech-live.webp",
        alt: "The redesigned GlobalTech intranet homepage with an accessibility toolbar and a skip to main content link",
        caption: "The redesigned intranet, with the accessibility toolbar built in for everyone.",
        wide: true,
      },
      { src: "/cases/globaltech-axe.webp", alt: "axe DevTools results showing 0 total issues against WCAG 2.2 AA", caption: "axe DevTools: 0 issues." },
      { src: "/cases/globaltech-wave.webp", alt: "WAVE results showing 0 errors and 0 contrast errors", caption: "WAVE: 0 errors, 0 contrast errors." },
      { src: "/cases/globaltech-lighthouse.webp", alt: "Google Lighthouse report with scores of 100", caption: "Lighthouse: 100 across the board." },
    ],
    fit: {
      headline:
        "From audit to a working prototype, tested against a standard. It shows the full BA loop in one case: a business case a budget holder understands, a defensible order of work, root causes, and proof of acceptance, the same discipline as UAT.",
      shows: ["Business case", "Prioritisation", "Root cause analysis", "Acceptance criteria", "Prototyping"],
      facts: [
        { label: "Brief", value: "Case set by J.P. Morgan" },
        { label: "Organisation", value: "A 400,000-employee firm" },
        { label: "Scope", value: "Four internal platforms rated Red" },
        { label: "Standard", value: "WCAG 2.2 AA" },
      ],
    },
    deliverables: [
      "An MCDA ranking of the four platforms, setting the order of work.",
      "A fault tree separating design causes from governance causes.",
      "A redesign of all four platforms to WCAG 2.2 AA.",
      "A live prototype stakeholders can click through.",
      "Test evidence from axe DevTools, WAVE and Lighthouse, plus keyboard-only, 200% zoom, NVDA and Narrator checks.",
    ],
    tools: "axe DevTools, WAVE, Lighthouse, NVDA, Narrator, Lovable",
    exhibit: { label: "Open the live prototype", href: "https://accessibility-demo.lovable.app" },
  },
  {
    id: "wballoys",
    number: "04",
    title: "WB Alloys Document Control and Information Architecture",
    shortTitle: "WB Alloys documents",
    category: "strategy",
    method: "Ishikawa · McKinsey 7S · Options appraisal · Phased roadmap",
    setting: "UK manufacturer of gas-safety-critical hose assemblies · £25m turnover · 72 staff · 8 legal entities",
    hook: "Four document-control complaints turned out to be one design failure, costing about £149,000 a year and threatening the accreditations that win contracts.",
    problem: [
      "WB Alloys assembles and certifies gas-safety-critical hoses under four ISO certifications, plus nuclear and aerospace supply-chain accreditations that carry much of its contract revenue. Its document system was a manually kept hyperlink directory that had grown piece by piece.",
      "An open ISO 9001 Clause 7.5 non-conformity put those certifications at risk. The brief listed four problems: slow retrieval, duplication, broken version control and audit exposure.",
    ],
    question: "Why does document control keep failing, and what should the business do about it?",
    approach: [
      {
        title: "Trace the chain",
        text: "Showed the four problems were not parallel but a chain: no design leads to retrieval failure, workarounds create duplication, duplication breaks version control, and that creates audit risk.",
      },
      {
        title: "Diagnose with frameworks",
        text: "Ishikawa root cause analysis and McKinsey 7S placed the cause in structure and governance, not in the software.",
      },
      {
        title: "Put a price on friction",
        text: "50 staff losing about 20 minutes a day at a loaded £35 an hour is about £149,000 a year. The assumption was flagged clearly, with a staff survey to validate it before any business case.",
      },
      {
        title: "Appraise three paths",
        text: "A structured SharePoint QMS, a purpose-built eQMS, or a hybrid of SharePoint with a lightweight eQMS layer, compared on compliance rigour against cost and risk.",
      },
      {
        title: "Plan the route",
        text: "A 28 to 32 week roadmap in three phases, each ending in a hard gate with defined evidence.",
      },
    ],
    outcomes: [
      "One root cause: a repository that was assembled rather than designed.",
      "Recommended the hybrid path, starting with a four to six week document audit sprint before buying anything, because no software fixes broken cross-references.",
      "Three phases: audit sprint, platform build and migration, then embed and verify, each ending in a hard gate with defined evidence.",
      "A risk framework covering risk appetite, control ownership and escalation routes.",
    ],
    baLens: [
      { skill: "Root cause over symptoms", text: "Reframed four complaints as one system design problem, which changed what the fix should be." },
      { skill: "Cost of doing nothing", text: "Quantified the problem in money, and was open about which numbers were assumptions." },
      { skill: "Options appraisal", text: "Compared conservative, aggressive and hybrid paths instead of jumping to a product." },
      { skill: "Roadmaps with governance", text: "Sequenced change with gates and owners that a 72-person firm can run without a transformation team." },
    ],
    figures: [
      { value: "£149k", label: "cost a year" },
      { value: "1", label: "root cause" },
      { value: "28 to 32", label: "week roadmap" },
    ],
    visual: "wb-chain",
    fit: {
      headline:
        "Classic consulting: four symptoms, one root cause, a price on the problem and a gated plan the client can run. It shows I reframe a brief before solving it, and recommend a path a 72-person firm can run without a transformation team.",
      shows: ["Problem reframing", "Root cause analysis", "Cost of doing nothing", "Options appraisal", "Roadmaps and governance"],
      facts: [
        { label: "Client", value: "UK manufacturer of gas-safety-critical hose assemblies" },
        { label: "Size", value: "£25m turnover · 72 staff · 8 legal entities" },
        { label: "Trigger", value: "An open ISO 9001 Clause 7.5 non-conformity" },
        { label: "At stake", value: "Four ISO certifications and supply-chain accreditations" },
      ],
    },
    deliverables: [
      "A problem chain showing how four reported complaints follow from one design failure.",
      "An Ishikawa and McKinsey 7S diagnosis of the root cause.",
      "A cost-of-doing-nothing estimate of about £149,000 a year, with the assumption flagged and a survey to validate it.",
      "An options appraisal of three paths: SharePoint QMS, purpose-built eQMS, or a hybrid.",
      "A 28 to 32 week roadmap in three phases, each ending in a hard gate with defined evidence.",
      "A risk framework covering risk appetite, control ownership and escalation routes.",
    ],
    tools: "Ishikawa, McKinsey 7S, options appraisal, roadmap planning",
  },
];

export type ArchiveDocument = {
  id: string;
  code: string;
  title: string;
  date?: string;
  kind: "pdf" | "image";
  file: string;
  alt?: string;
  // TODO: paste the public Microsoft Learn transcript or credential link
  verifyUrl?: string;
  // Details read from the credential itself.
  credential?: { holder: string; credentialId: string; earned: string; expires: string };
  // The saved PDF was printed in portrait and cuts the certificate in half, so
  // the viewer shows a credential record instead until a full copy is added.
  printIncomplete?: boolean;
  note?: string;
};

export const certificates: ArchiveDocument[] = [
  {
    id: "pl300",
    code: "PL-300",
    title: "Microsoft Power BI Data Analyst Associate",
    date: "Sep 2025",
    kind: "image",
    file: "/certificates/PL-300_Power_BI_Data_Analyst.webp",
    alt: "Microsoft certificate: Yeminedi Phaneendra has passed all requirements for Microsoft Certified: Power BI Data Analyst Associate, earned 27 September 2025, valid until 28 September 2027",
    verifyUrl: "",
    credential: { holder: "Yeminedi Phaneendra", credentialId: "F2EBBD50FF6B64EA", earned: "27 September 2025", expires: "28 September 2027" },
  },
  {
    id: "dp300",
    code: "DP-300",
    title: "Microsoft Azure Database Administrator Associate",
    date: "Sep 2025",
    kind: "image",
    file: "/certificates/DP-300_Azure_Database_Administrator.webp",
    alt: "Microsoft certificate: Yeminedi Phaneendra has passed all requirements for Microsoft Certified: Azure Database Administrator Associate, earned 5 September 2025, valid until 6 September 2027",
    verifyUrl: "",
    credential: { holder: "Yeminedi Phaneendra", credentialId: "972DAECC42F0933F", earned: "5 September 2025", expires: "6 September 2027" },
  },
  {
    id: "gh300",
    code: "GH-300",
    title: "Microsoft GitHub Copilot",
    date: "Oct 2025",
    kind: "image",
    file: "/certificates/GH-300_GitHub_Copilot.webp",
    alt: "Microsoft certificate: Yeminedi Phaneendra has passed all requirements for GitHub Copilot, earned 18 October 2025",
    verifyUrl: "",
    credential: { holder: "Yeminedi Phaneendra", credentialId: "8FA26A14139F8AD", earned: "18 October 2025", expires: "19 October 2027" },
  },
];

export const otherDocuments: ArchiveDocument[] = [
  {
    id: "ace",
    code: "ACE",
    title: "Accenture Celebrates Excellence · Bright Beginners Award",
    date: "FY'24",
    kind: "image",
    file: "/certificates/Accenture_ACE_Bright_Beginners_Award.jpeg",
    alt: "Accenture Celebrates Excellence certificate: Bright Beginners Award, FY'24 Q1, awarded to Phaneendra Yeminedi",
  },
  {
    id: "leadership",
    code: "NPTEL",
    title: "Leadership Essentials · IIT Kharagpur",
    kind: "pdf",
    // TODO: add the certificate file and update this path if the name differs
    file: "/certificates/Leadership_Essentials_IIT_Kharagpur.pdf",
  },
];

export const plannedCertificates = [
  "BCS Foundation Certificate in Business Analysis",
  "Professional Scrum Product Owner I",
];

export type SkillCard = { skill: string; usedIn: string };
export type SkillDrawer = { id: string; label: string; cards: SkillCard[] };

export const catalogue: SkillDrawer[] = [
  {
    id: "ba",
    label: "Business analysis",
    cards: [
      { skill: "Requirements, user stories and acceptance criteria", usedIn: "Accenture" },
      { skill: "Requirements traceability matrix", usedIn: "Accenture" },
      { skill: "User acceptance testing", usedIn: "Accenture" },
      { skill: "As-is and to-be process mapping, gap analysis", usedIn: "Accenture" },
      { skill: "Personas and journey maps", usedIn: "Case 02 Census 2031" },
      { skill: "Stakeholder workshops", usedIn: "Accenture" },
    ],
  },
  {
    id: "decision",
    label: "Decision analysis",
    cards: [
      { skill: "CATWOE", usedIn: "Case 01 NHS bowel screening" },
      { skill: "SODA cognitive mapping", usedIn: "MSc Amazon" },
      { skill: "MCDA", usedIn: "Case 01 NHS, Case 03 GlobalTech, MSc Amazon" },
      { skill: "SMAA", usedIn: "Case 01 NHS bowel screening" },
      { skill: "Scenario planning (Intuitive Logics)", usedIn: "MSc TSMC" },
      { skill: "Resource-based view and VRIN", usedIn: "MSc TSMC" },
      { skill: "Root cause analysis (Ishikawa, fault tree)", usedIn: "Case 04 WB Alloys, Case 03 GlobalTech" },
      { skill: "Impact/feasibility matrix", usedIn: "Case 02 Census 2031" },
    ],
  },
  {
    id: "quant",
    label: "Quantitative methods",
    cards: [
      { skill: "Monte Carlo simulation", usedIn: "Case 01 NHS bowel screening" },
      { skill: "Sensitivity analysis", usedIn: "Case 01 NHS, Case 02 Census 2031" },
      { skill: "Forecasting (Holt-Winters)", usedIn: "MSc MAD Ltd" },
      { skill: "Linear and mixed-integer programming", usedIn: "MSc solar and scheduling models" },
      { skill: "Inequality metrics (slope index of inequality)", usedIn: "Case 01 NHS bowel screening" },
    ],
  },
  {
    id: "data",
    label: "Data and tools",
    cards: [
      { skill: "Python", usedIn: "Case 01 NHS bowel screening" },
      { skill: "Excel (Solver, VBA)", usedIn: "MSc MAD Ltd, Case 01 NHS, Accenture" },
      { skill: "SQL", usedIn: "Accenture" },
      { skill: "Power BI", usedIn: "PL-300, Accenture" },
      { skill: "Azure SQL", usedIn: "DP-300" },
      { skill: "Postman", usedIn: "Accenture" },
      { skill: "JIRA, Azure DevOps, ServiceNow", usedIn: "Accenture" },
      { skill: "AWS", usedIn: "Accenture" },
      { skill: "SharePoint", usedIn: "Accenture, Case 04 WB Alloys" },
    ],
  },
  {
    id: "delivery",
    label: "Delivery",
    cards: [
      { skill: "Agile/Scrum", usedIn: "Accenture" },
      { skill: "Release readiness", usedIn: "Accenture" },
      { skill: "Risk registers", usedIn: "Accenture" },
      { skill: "Phased roadmaps with gates", usedIn: "Case 04 WB Alloys" },
    ],
  },
  {
    id: "a11y",
    label: "Accessibility",
    cards: [
      { skill: "WCAG 2.2 AA", usedIn: "Case 03 GlobalTech" },
      { skill: "axe DevTools, WAVE, Lighthouse", usedIn: "Case 03 GlobalTech" },
      { skill: "NVDA and Narrator", usedIn: "Case 03 GlobalTech" },
      { skill: "Keyboard-only and 200% zoom testing", usedIn: "Case 03 GlobalTech" },
    ],
  },
  {
    id: "ai",
    label: "AI tools",
    cards: [
      { skill: "Claude Code", usedIn: "Case 01 NHS" },
      { skill: "GitHub Copilot", usedIn: "GH-300" },
      { skill: "Lovable", usedIn: "Case 03 GlobalTech" },
      { skill: "Critical evaluation of LLM output", usedIn: "MSc LLM scheduling" },
    ],
  },
];

export const education = {
  msc: {
    institution: "University of Strathclyde · Strathclyde Business School",
    award: "MSc Business Analysis and Consulting",
    result: "Distinction",
    expected: true,
    dates: "Jan 2026 to Jan 2027",
    scholarship: "£11,000 merit scholarship (Dean's Excellence Scholarship)",
    records: [
      { item: "Business Analytics", mark: "75" },
      { item: "Performance Measurement and Management", mark: "72" },
      { item: "Spreadsheet Modelling and Demand Forecasting", mark: "72" },
      { item: "Managing Business Operations", mark: "68" },
      { item: "Project proposal (TalkLinks)", mark: "75" },
      { item: "Client report (NHS Lanarkshire)", mark: "Excellent on every criterion" },
    ],
  },
  undergraduate: {
    institution: "Loyola Academy (affiliated to Osmania University) · Hyderabad",
    award: "B.Com (Computers)",
    result: "CGPA 8.78/10",
    // Indian 10-point CGPA. 8.78 sits in the top band, which UK universities
    // commonly read as equivalent to a UK First-Class Honours grade.
    ukEquivalent: "Equivalent to UK First-Class Honours",
    dates: "2020 to 2023",
  },
};

export const sections = [
  { id: "cover", label: "Cover" },
  { id: "about", label: "About" },
  { id: "ledger", label: "Ledger" },
  { id: "cases", label: "Case Files" },
  { id: "certificates", label: "Certificates" },
  { id: "catalogue", label: "Catalogue" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
