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
    "MSc Business Analysis and Consulting, Distinction, University of Strathclyde.",
    "Most recently: helped NHS Lanarkshire decide how to close a 19-point deprivation gap in bowel screening.",
  ],
  caption: "SUBJECT: P. YEMINEDI · GLASGOW · 2026",
  backNote:
    "Business analyst. Ex-Accenture. MSc Distinction, Strathclyde. Ask me about the NHS screening project.",
  backStamp: "FILED · GLASGOW · 2026",
  stamp: "MSc · DISTINCTION",
};

export const letter = {
  dateLine: "Glasgow, December 2026",
  salutation: "To whom it may concern,",
  paragraphs: [
    "I'm a business analyst based in Glasgow. For over two years at Accenture I worked as a QA Test Engineer on an enterprise pricing platform, between business users and developers, making sure what shipped matched what was asked for. I then completed an MSc in Business Analysis and Consulting at Strathclyde Business School with a Distinction. My final project helped NHS Lanarkshire's public health team decide how to raise bowel screening uptake in its most deprived areas.",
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
      "The restaurant's rota became the basis of an MSc staff scheduling project (Case 08).",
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
    tools: "axe DevTools, WAVE, Lighthouse, NVDA, Narrator, Lovable",
    exhibit: { label: "Open the live prototype", href: "https://accessibility-demo.lovable.app" },
  },
  {
    id: "tsmc",
    number: "04",
    title: "TSMC Strategy Review and Scenario Analysis",
    shortTitle: "TSMC strategy",
    category: "strategy",
    method: "Resource-based view · VRIN · Intuitive Logics scenarios",
    setting: "Strategy report addressed to TSMC's CEO · July 2026",
    hook: "TSMC makes 72% of the world's foundry revenue from one island. Can the advantage survive the geography that built it?",
    problem: [
      "TSMC earns 72.3% of global foundry revenue and more than 90% at 7nm and below. Nearly every AI accelerator depends on its fabs on Taiwan's west coast. That concentration is the source of its advantage and, as customers and governments demand supply from elsewhere, its biggest risk.",
      "Overseas fabs dilute gross margin by 2 to 4 points, and replicating everything fast would codify the tacit know-how that keeps rivals behind.",
    ],
    question: "Can TSMC's 72% foundry share survive geopolitical concentration risk?",
    approach: [
      {
        title: "Appraise the capabilities",
        text: "Resource-based view and a VRIN test of four core routines: process development, yield ramp, advanced packaging and the open innovation ecosystem.",
      },
      {
        title: "Find where the fit is breaking",
        text: "If concentration stays a passive asset, every VRIN dimension erodes at once and a core capability turns into a core rigidity.",
      },
      {
        title: "Weigh three real options",
        text: "Fortress Taiwan (change little), Global Foundry (replicate everything fast) and Distributed Excellence (a deliberate asymmetry).",
      },
      {
        title: "Stress-test with scenarios",
        text: "Six-stage Intuitive Logics: 23 driving forces scanned with STIRDEEPER, grouped into seven clusters, with the two critical uncertainties as axes for four futures to 2033.",
      },
      {
        title: "Reclassify what misleads",
        text: "Moore's Law moved to the predetermined trends; the 'silicon shield' treated as the live uncertainty rather than a settled deterrent.",
      },
    ],
    outcomes: [
      "Recommended Distributed Excellence: new nodes debut in Taiwan, overseas sites run one to two nodes behind, and process transfer becomes a repeatable capability no rival can match.",
      "Overseas fabs reframed from defensive concessions into options on alternative futures.",
      "Investment released in tranches against early-warning signposts, so the CEO commits as the future reveals itself.",
    ],
    baLens: [
      { skill: "Strategic framing", text: "Named the one integrated issue behind many symptoms before reaching for options." },
      { skill: "Options appraisal", text: "Laid out change-little, change-fast and a designed middle path, and argued the choice against clear criteria." },
      { skill: "Scenario planning", text: "Built futures from evidence and used them to test a recommendation, not decorate it." },
      { skill: "Executive communication", text: "Wrote for a CEO: a clear recommendation, the reasoning, and the signals to watch." },
    ],
    figures: [
      { value: "72%", label: "foundry share" },
      { value: "23", label: "driving forces" },
      { value: "4", label: "scenarios" },
    ],
    visual: "tsmc-scenarios",
    tools: "RBV, VRIN, Intuitive Logics scenario planning, STIRDEEPER",
  },
  {
    id: "wballoys",
    number: "05",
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
    tools: "Ishikawa, McKinsey 7S, options appraisal, roadmap planning",
  },
  {
    id: "madltd",
    number: "06",
    title: "MAD Ltd Demand Forecasting",
    shortTitle: "MAD Ltd forecasting",
    category: "decision",
    method: "Holt-Winters multiplicative · Excel Solver · VBA · ABC classification",
    setting: "Demand forecasting for a 600-product manufacturer",
    hook: "Forecast error cut from 24.8% to 7.9% by choosing a model that matches how demand actually behaves.",
    problem: [
      "MAD Ltd forecast every product with simple exponential smoothing. Product X1's sales were rising, from about 11 units a quarter in 2014 to about 41 in 2017, and peaked every fourth quarter with swings that grew as demand grew.",
      "Simple smoothing assumes demand moves around a flat average, so it could follow neither the trend nor the season. The errors showed up as stockouts and inventory problems.",
    ],
    question: "How should the business forecast a product with both trend and seasonality?",
    approach: [
      {
        title: "Read the data first",
        text: "A trend, plus seasonal swings that scale with the level of demand, pointed to a multiplicative model rather than an additive one.",
      },
      {
        title: "Build it in the open",
        text: "Holt-Winters in plain Excel formulas so operations staff can check the maths, with the VBA functions stored in the workbook for IT to automate later.",
      },
      {
        title: "Optimise and check for bias",
        text: "Solver tuned the three smoothing parameters by minimising mean squared error, and a tracking signal checked the forecasts were not biased.",
      },
      {
        title: "Scale with judgement",
        text: "An ABC classification across 600 products: Holt-Winters for high-value lines, simple smoothing kept where the extra complexity does not pay.",
      },
    ],
    outcomes: [
      "Mean absolute percentage error fell from 24.8% to 7.9%, and mean squared error from 119.88 to 5.20.",
      "Tracking signal of 3.84, inside the ±4 control limits, so the model is unbiased.",
      "2018 quarterly forecasts of 40.4, 47.4, 35.7 and 73.3 units, with a fourth-quarter seasonal index of 1.447.",
      "Advice to plan procurement and production around the fourth-quarter peak, about 45% above baseline.",
    ],
    baLens: [
      { skill: "Fit the method to the problem", text: "Diagnosed why the existing method failed before proposing a new one." },
      { skill: "Models people can audit", text: "Kept the logic in visible cells so the people using the forecast can trust it." },
      { skill: "From numbers to operations", text: "Turned accuracy statistics into a procurement plan." },
      { skill: "Proportionate rollout", text: "Matched effort to value across 600 products rather than applying one model everywhere." },
    ],
    figures: [
      { value: "24.8% → 7.9%", label: "MAPE" },
      { value: "119.88 → 5.20", label: "MSE" },
      { value: "600", label: "products in rollout" },
    ],
    visual: "mad-forecast",
    tools: "Excel, Solver, VBA",
  },
  {
    id: "solar",
    number: "07",
    title: "Solar-plus-Battery Investment Sizing",
    shortTitle: "Solar-plus-battery MILP",
    category: "decision",
    method: "Mixed-integer linear programming · Equivalent annual cost · Big-M fixed charge",
    setting: "A 10,000 m² UK distribution warehouse · individual assignment",
    hook: "How much solar and battery should a warehouse buy? A mixed-integer model that keeps 'install nothing' honestly on the table.",
    problem: [
      "A regional distribution warehouse pays about £0.26 per kWh for electricity and has a wide, flat, unused roof. Solar can offset imported power, and a battery can move surplus from low-value export into higher-value use on site.",
      "The firm has to choose how big a system to install within a £600,000 capital budget and the usable roof, against one-off project costs that make doing nothing a real option.",
    ],
    question: "What size of system minimises cost within the capital budget and the roof?",
    approach: [
      {
        title: "Define the decisions",
        text: "Five continuous variables (solar size, battery size, energy used on site, exported and imported) and two yes/no install decisions.",
      },
      {
        title: "Choose a fair objective",
        text: "Minimise equivalent annual cost, annualising capital with a capital recovery factor so one-off spend and yearly bills compare on the same basis.",
      },
      {
        title: "Write the constraints",
        text: "Energy balance, self-consumption with battery time-shifting, roof area, capital budget, big-M fixed-charge links, and 'battery only if solar'.",
      },
      {
        title: "Source every number",
        text: "Solar yield, installed costs, grid and export prices and roof density each taken from cited UK sources.",
      },
      {
        title: "Be honest about the model",
        text: "Proportionality, additivity, divisibility and determinism examined one by one, with where each breaks down.",
      },
    ],
    outcomes: [
      "A complete, solver-ready model instantiated with UK data.",
      "The battery's self-consumption term identified as the most optimistic simplification, and the first to refine.",
      "A clear next step: a multi-period version that tracks the battery's state of charge through the day.",
    ],
    baLens: [
      { skill: "Structuring a capital decision", text: "Turned 'should we go solar?' into explicit decisions, constraints and a single comparable cost." },
      { skill: "Explicit assumptions", text: "Wrote down where the model is wrong as well as where it is right." },
      { skill: "Evidence-based inputs", text: "Every parameter has a source a finance team can check." },
      { skill: "Translating for decision-makers", text: "Explained an optimisation model in terms of cost, risk and what to refine next." },
    ],
    figures: [
      { value: "7", label: "decision variables" },
      { value: "£600k", label: "capital budget" },
      { value: "10,000 m²", label: "warehouse" },
    ],
    visual: "solar-model",
    tools: "MILP formulation, capital recovery factor, investment appraisal",
  },
  {
    id: "mcdonalds",
    number: "08",
    title: "Staff Scheduling at a 24/7 McDonald's with an LLM",
    shortTitle: "LLM staff scheduling",
    category: "ai",
    method: "Optimisation formulation · Critical evaluation of AI output",
    setting: "The 24-hour Glasgow restaurant where I work · MSc Business Analytics",
    hook: "An AI wrote a textbook-perfect scheduling model that could not run a real Saturday. The lesson was about the cost of checking.",
    problem: [
      "Scheduling crew in a 24-hour restaurant is a classic optimisation problem with awkward details. Demand peaks inside shifts, shifts wrap past midnight, breaks take people off the floor, and stations need trained staff.",
      "We tested whether a general-purpose large language model could formulate it, using floor knowledge to check the answers. We used no internal rota documents, till reports or colleague names.",
    ],
    question: "Can a large language model formulate a usable staff scheduling model?",
    approach: [
      {
        title: "Start with almost nothing",
        text: "A minimal prompt to see what it would ask. It asked about the deliverable, never about the restaurant.",
      },
      {
        title: "Check the first answer against the floor",
        text: "A correct ten-constraint model came back. Twenty minutes against reality found no breaks, demand assumed flat across eight-hour shifts, and a need for hundreds of availability values that do not exist.",
      },
      {
        title: "Push back and ask it to argue",
        text: "It conceded and reframed the problem: set covering to decide how many staff are needed when, rostering later, and breaks built into each shift pattern.",
      },
      {
        title: "Test it under pressure",
        text: "We claimed, confidently and wrongly, that the answer could be rounded from a relaxed model. It refused, and explained why breaks inside shifts break the maths that would allow it. None of us knew that.",
      },
    ],
    outcomes: [
      "AI was strong where checking is cheap: model structure and textbook theory.",
      "It was silent where only floor knowledge can check the answer: real demand, breaks and station training.",
      "A working rule: before asking, decide whether the answer can be checked against a text or only against the operation.",
    ],
    baLens: [
      { skill: "Eliciting tacit requirements", text: "The hard part was knowledge that lives on the floor, not in documents. That is where a BA earns their keep." },
      { skill: "Critical evaluation of AI", text: "Used AI as a fast drafter and kept judgement on anything that could not be cheaply verified." },
      { skill: "Domain knowledge", text: "Working the floor made it possible to spot answers that were correct but unusable." },
      { skill: "Responsible data use", text: "Ran the whole exercise without internal data or names." },
    ],
    figures: [
      { value: "4", label: "extended exchanges" },
      { value: "10", label: "constraints in draft one" },
      { value: "24/7", label: "operation" },
    ],
    visual: "llm-verification",
    tools: "A general-purpose LLM, optimisation formulation",
  },
  {
    id: "amazon",
    number: "09",
    title: "Amazon Same-Day Delivery and Warehouse Worker Conditions",
    shortTitle: "Amazon same-day delivery",
    category: "strategy",
    method: "Stakeholder analysis · SODA cognitive mapping · MCDA",
    setting: "Decision support for the UK Secretary of State for Business and Trade",
    hook: "Same-day delivery, algorithmic targets and 622 reportable injuries. Mapping who wants what before asking what to do.",
    problem: [
      "Amazon UK warehouses run on algorithmic management: software sets the pace and flags underperformance. Freedom of Information requests by the GMB union found 622 RIDDOR-reportable incidents between 2016/17 and 2018/19, rising each year.",
      "Responsibility is fragmented. The Health and Safety Executive's core funding fell by about 45% in cash terms since 2010, councils depend on Amazon jobs, and consumers enjoy the speed without bearing the cost. Values conflict and no single intervention settles it.",
    ],
    question: "Where can the government act, and which option holds up when priorities change?",
    approach: [
      {
        title: "Map the stakeholders",
        text: "Five groups on a power-interest grid. The party most able to change the system has the least incentive to.",
      },
      {
        title: "Surface how each group sees it",
        text: "SODA cognitive maps for each group, then an aggregated map. Algorithmic targets were the keystone idea, appearing on more maps than anything else.",
      },
      {
        title: "Generate genuinely different options",
        text: "Four alternatives from the maps: a statutory cap on targets, expanded HSE inspection, a voluntary charter, and worker councils.",
      },
      {
        title: "Appraise transparently",
        text: "MCDA with worker wellbeing at 40%, economic viability 25%, governance and enforceability 20% and environment 15%, then sensitivity on the wellbeing weight.",
      },
    ],
    outcomes: [
      "The statutory cap ranked first in every weighting scenario, even with worker wellbeing weighted down to 20%.",
      "Expanded inspection and worker councils swap places as the weights move: the real trade-off is the chance of being caught against a voice in the workplace.",
      "The voluntary charter ranked last throughout.",
      "Advice without a verdict: the decision-maker sees where action is feasible and what each choice trades away.",
    ],
    baLens: [
      { skill: "Stakeholder analysis", text: "Made power and incentive visible, which explains why voluntary fixes stall." },
      { skill: "Soft systems thinking", text: "Used SODA to structure a contested problem before trying to solve it." },
      { skill: "MCDA with sensitivity", text: "Showed which conclusions hold and which depend on whose priorities win." },
      { skill: "Neutral advice", text: "Informed a political decision without making it." },
    ],
    figures: [
      { value: "622", label: "reportable incidents" },
      { value: "5", label: "stakeholder groups" },
      { value: "4", label: "options appraised" },
    ],
    images: [
      {
        src: "/cases/amazon-grid.webp",
        alt: "Stakeholder power-interest grid with Amazon management and the UK Government as key players",
        caption: "Power-interest grid: Amazon and government hold the levers.",
      },
      {
        src: "/cases/amazon-soda.webp",
        alt: "Aggregated SODA cognitive map showing the conflict between fair working conditions and shareholder returns",
        caption: "Aggregated SODA map: the conflict at the centre of the problem.",
      },
    ],
    visual: "amazon-ranking",
    tools: "Stakeholder analysis, SODA, MCDA",
  },
  {
    id: "fixfx",
    number: "10",
    title: "FixFX VFX Studio: Production Management System Analysis",
    shortTitle: "FixFX VFX studio",
    category: "digital",
    method: "Systems analysis · Process weakness diagnosis · Prototyping",
    setting: "Visual effects studio delivering for Netflix, Vox and PBS",
    hook: "Two spreadsheets ran a VFX studio's production. Seven weaknesses, four critical, and a prototype showing the fix.",
    problem: [
      "FixFX coordinates jobs, artists and delivery deadlines across two linked Google Sheets: one for job intake and assignment, one for capacity and scheduling. Both grew organically, without formal systems design.",
      "As volume and client compliance demands rose, manual entry across 14 or more fields per job, no validation and no live view created real risks: double-booked artists, overbooking, missed deadlines and shots filed against the wrong client.",
    ],
    question: "What is holding production back, how serious is each problem, and what should change first?",
    approach: [
      {
        title: "Examine the system critically",
        text: "Reviewed both tools using business systems analysis practice and ISO 31000 and ISO 27005 risk frameworks.",
      },
      {
        title: "Rate every weakness",
        text: "Seven deficiencies, each with its operational impact and a severity rating.",
      },
      {
        title: "Design the remedy",
        text: "Dashboards, validated dropdowns, status colours, automatic allocation with clash detection, and an analytics layer for throughput, on-time delivery and SLA compliance.",
      },
      {
        title: "Prototype it",
        text: "An Excel scheduling prototype with validation and workload logic, where assigning an artist updates capacity automatically.",
      },
    ],
    outcomes: [
      "Four critical weaknesses to fix immediately: manual data entry, no real-time visibility, inability to scale and weak data security.",
      "Three high-priority improvements: poor usability, missing automation logic and no performance monitoring.",
      "A phased, costed improvement plan and a working prototype.",
    ],
    baLens: [
      { skill: "As-is analysis", text: "Documented how the current tools really work and where they fail." },
      { skill: "Risk-based prioritisation", text: "Rated each weakness so the studio knows what to fix first." },
      { skill: "From requirements to solution", text: "Turned each weakness into a specific, buildable change." },
      { skill: "Prototyping", text: "Showed the fix working instead of only describing it." },
    ],
    figures: [
      { value: "7", label: "deficiencies" },
      { value: "4", label: "critical" },
    ],
    visual: "fixfx-severity",
    tools: "Excel, systems analysis, risk assessment",
  },
  {
    id: "erp",
    number: "11",
    title: "ERP Adoption in Service vs Manufacturing",
    shortTitle: "ERP adoption",
    category: "strategy",
    method: "Comparative analysis of information systems · Value chain",
    setting: "Rolls-Royce's SAP programme compared with higher education and professional services",
    hook: "Why the same ERP software lands so differently in a factory and a university, and what that means for choosing one.",
    problem: [
      "ERP promises to replace a tangle of departmental systems with one integrated platform on a common data model. But the software grew out of the factory, and its assumptions reflect a production line rather than a service encounter.",
      "Organisations adopting it need to know which choices to copy and which to resist.",
    ],
    question: "Why do ERP adoption and roll-out differ between manufacturing and services, and what should each do?",
    approach: [
      {
        title: "Anchor in real cases",
        text: "Rolls-Royce's SAP implementation for manufacturing; universities and professional service firms for services.",
      },
      {
        title: "Compare technological choices",
        text: "Depth of integration, customisation against configuration, and on-premise against cloud deployment.",
      },
      {
        title: "Compare economic choices",
        text: "Manufacturing justifies ERP in working capital and throughput; services in utilisation and labour productivity, which are harder to isolate.",
      },
      {
        title: "Add the sustainability lens",
        text: "Deployment choices are also carbon choices, because they decide whose data centres and energy mix the system runs on.",
      },
    ],
    outcomes: [
      "ERP is not one practice but two. Manufacturers integrate deeply and pay in cost and rigidity; services wrap ERP around the back office.",
      "There is no universally right way to adopt ERP, only choices that fit or do not fit the operating model.",
    ],
    recommendations: [
      "Manufacturing: a two-tier hybrid, with the production core on premise or private cloud and corporate and analytics layers on public cloud.",
      "Services: cloud-native ERP that treats people, time, projects and utilisation as first-class data, configured rather than customised.",
      "Both: build supply-chain traceability and Scope 3 emissions into the data model from the start.",
      "Both: judge ERP on sector-appropriate metrics rather than borrowed ones.",
      "Both: choose cloud regions and providers on grid carbon intensity.",
    ],
    baLens: [
      { skill: "Systems selection", text: "Matched the system to the operating model rather than the vendor's template." },
      { skill: "Value chain thinking", text: "Showed which activities ERP strengthens in each sector and which run elsewhere." },
      { skill: "Benefits measurement", text: "Argued for success measures that fit how each sector creates value." },
      { skill: "Sustainability in requirements", text: "Treated carbon as a design requirement, not an afterthought." },
    ],
    figures: [{ value: "2", label: "sectors compared" }],
    images: [
      {
        src: "/cases/erp-valuechain.webp",
        alt: "Value chain diagram showing ERP covering most activities in manufacturing but only support activities in services",
        caption: "ERP covers the core of manufacturing's value chain, but only the back office in services.",
        wide: true,
      },
    ],
    tools: "Comparative analysis, value chain analysis",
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
      { skill: "SODA cognitive mapping", usedIn: "Case 09 Amazon" },
      { skill: "MCDA", usedIn: "Case 01 NHS, Case 03 GlobalTech, Case 09 Amazon" },
      { skill: "SMAA", usedIn: "Case 01 NHS bowel screening" },
      { skill: "Scenario planning (Intuitive Logics)", usedIn: "Case 04 TSMC" },
      { skill: "Resource-based view and VRIN", usedIn: "Case 04 TSMC" },
      { skill: "Root cause analysis (Ishikawa, fault tree)", usedIn: "Case 05 WB Alloys, Case 03 GlobalTech" },
      { skill: "Impact/feasibility matrix", usedIn: "Case 02 Census 2031" },
    ],
  },
  {
    id: "quant",
    label: "Quantitative methods",
    cards: [
      { skill: "Monte Carlo simulation", usedIn: "Case 01 NHS bowel screening" },
      { skill: "Sensitivity analysis", usedIn: "Case 01 NHS, Case 02 Census 2031" },
      { skill: "Forecasting (Holt-Winters)", usedIn: "Case 06 MAD Ltd" },
      { skill: "Linear and mixed-integer programming", usedIn: "Case 07 Solar, Case 08 LLM scheduling" },
      { skill: "Inequality metrics (slope index of inequality)", usedIn: "Case 01 NHS bowel screening" },
    ],
  },
  {
    id: "data",
    label: "Data and tools",
    cards: [
      { skill: "Python", usedIn: "Case 01 NHS bowel screening" },
      { skill: "Excel (Solver, VBA)", usedIn: "Case 06 MAD Ltd, Case 01 NHS, Accenture" },
      { skill: "SQL", usedIn: "Accenture" },
      { skill: "Power BI", usedIn: "PL-300, Accenture" },
      { skill: "Azure SQL", usedIn: "DP-300" },
      { skill: "Postman", usedIn: "Accenture" },
      { skill: "JIRA, Azure DevOps, ServiceNow", usedIn: "Accenture" },
      { skill: "AWS", usedIn: "Accenture" },
      { skill: "SharePoint", usedIn: "Accenture, Case 05 WB Alloys" },
    ],
  },
  {
    id: "delivery",
    label: "Delivery",
    cards: [
      { skill: "Agile/Scrum", usedIn: "Accenture" },
      { skill: "Release readiness", usedIn: "Accenture" },
      { skill: "Risk registers", usedIn: "Accenture" },
      { skill: "Phased roadmaps with gates", usedIn: "Case 05 WB Alloys" },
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
      { skill: "Critical evaluation of LLM output", usedIn: "Case 08 LLM scheduling" },
    ],
  },
];

export const education = {
  msc: {
    institution: "University of Strathclyde · Strathclyde Business School",
    award: "MSc Business Analysis and Consulting",
    result: "Distinction",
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
