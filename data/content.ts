/**
 * All site copy lives here so pages stay presentational.
 * Swap any of these exports for a CMS fetch later without touching components.
 */

export type IconName = "Shield" | "Scale" | "FileText" | "Users" | "Globe" | "Briefcase" | "GraduationCap";

export type Service = {
  id: string;
  icon: IconName;
  title: string;
  description: string;
};

export type Credential = {
  title: string;
  detail?: string;
  link?: { label: string; href: string };
};

export type TrainingSession = {
  title: string;
  /** YYYY-MM-DD. The session disappears from the page the day after this date. */
  date: string;
  /** e.g. "10:00–12:30 (UK time)" */
  time: string;
  /** e.g. "Online (Microsoft Teams)" or "In person, Bristol" */
  format: string;
  /** Optional, e.g. "£95 per person" or "Free" */
  price?: string;
  description: string;
  /** Paid booking buttons, e.g. Stripe payment links. A ticket with `availableUntil`
   *  (YYYY-MM-DD) disappears after that date, e.g. an early-bird price. */
  tickets?: { label: string; url: string; availableUntil?: string }[];
  /** For free sessions: where people sign up (Google/Microsoft Forms, Zoom, etc.). */
  registerUrl?: string;
  // With no tickets and no registerUrl the page says "Registration opens soon".
};

export type Article = {
  title: string;
  publication: string;
  /** YYYY-MM-DD, or YYYY-MM / YYYY when the exact date isn't known */
  date: string;
  excerpt: string;
  link: string;
};

// ---------------------------------------------------------------------------
// 1. Global / meta
// ---------------------------------------------------------------------------

export const siteConfig = {
  siteName: "Joyee Praxis Advisory",
  siteUrl: "https://joyeepraxis.com",
  tagline: "HR, Employment Law & Regulatory Compliance",
  // Drives every "Book a Consultation" mailto link.
  contactEmail: "anupoma@joyeepraxis.com",
  callsNote: "All client calls are with the Principal Consultant",
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Training", href: "/training" },
    { label: "Publications", href: "/publications" },
  ],
  // Footer-only links (also listed in the sitemap).
  legalLinks: [{ label: "Regulatory information", href: "/regulatory-information" }],
  // Closing call-to-action band shown at the foot of each page.
  cta: {
    title: "Not sure where your gaps are?",
    body: "That is usually the right time to call. A short conversation will tell you whether you need a full onboarding package, a single piece of work, or nothing at all yet.",
  },
};

// What Google shows for each page: the blue link (title) and the snippet under it (description).
// Keep titles under ~60 characters and descriptions under ~155; " | Joyee Praxis Advisory" is
// added to every title except the homepage's.
export const pageSeo = {
  home: {
    title: "Joyee Praxis Advisory | HR & Employment Law Consultancy, UK",
    description:
      "Lawyer-led HR, employment law and regulatory compliance advice for UK employers, with a specialism in Ofsted-regulated children’s homes and supported accommodation.",
  },
  services: {
    title: "HR, Employment Law & Ofsted Compliance Services",
    description:
      "Employment law advice, HR support, Ofsted inspection readiness, sponsor licence compliance, policies and tender bids for UK employers. Fixed fees, no lock-in.",
  },
  about: {
    title: "About Our Lawyer-Led HR Consultancy",
    description:
      "One advisor who knows your business: a lawyer-led HR and employment law consultancy for UK employers, with hands-on experience in Ofsted-regulated care.",
  },
  publications: {
    title: "Employment Law & Labour Rights Publications",
    description:
      "Published commentary on employment law, labour rights, HR practice, regulation and compliance by Joyee Praxis Advisory’s Principal Consultant.",
  },
  training: {
    title: "Training for Managers",
    description:
      "Upcoming training sessions for managers on employment relations, investigations, disciplinary and LADO processes and handling disputes. Register online.",
  },
  regulatory: {
    title: "Regulatory Information",
    description:
      "How Joyee Praxis Advisory works with clients: our status as a consultancy, professional background, legal privilege, data handling and complaints.",
  },
};

// About the business and its principal, for search engines (not shown on the page).
export const businessProfile = {
  principal: {
    name: "Anupoma Joyeeta Joyee",
    jobTitle: "Principal Consultant",
    credentials: ["CIPD Level 7 Advanced Diploma", "Called to the Bar, The Honourable Society of Lincoln’s Inn"],
  },
  areaServed: "United Kingdom",
};

// ---------------------------------------------------------------------------
// 2. Homepage ( / )
// ---------------------------------------------------------------------------

export const homeContent = {
  hero: {
    headline: "HR and employment law, made practical",
    subheadline:
      "Independent legal, HR and compliance advice for businesses and organisations in the UK. Whether it is a workplace dispute, a regulatory inspection or a decision you cannot afford to get wrong, we help you find the right way forward.",
    cta_primary: "Book a Consultation",
    cta_secondary: "Explore Services",
  },
  what_we_do: {
    eyebrow: "What we do",
    title: "Three areas, one joined-up approach",
    description:
      "Regulatory compliance and employment practice are the same problem seen from two sides. We work across both, so your policies, your contracts and your evidence say the same thing.",
    areas: [
      {
        title: "Ofsted-registered supported accommodation & children’s homes",
        items: [
          "Gap analysis against the Regulations and Quality Standards",
          "Statement of Purpose drafting and review",
          "Core safeguarding and operational policy suites",
          "Notifications process and quality-monitoring framework",
          "Mock inspection and evidence-folder structure",
        ],
      },
      {
        title: "HR & UK employment law",
        items: [
          "Contracts of employment and staff handbooks",
          "Safer recruitment and pre-employment checks",
          "Probation, supervision and appraisal frameworks",
          "Disciplinary, grievance and capability casework",
          "Day-to-day advice on the awkward cases",
        ],
      },
      {
        title: "Staffing & employment businesses",
        items: [
          "Conduct Regulations and Agency Worker Regulations compliance",
          "Worker status, contracts and terms with hirers",
          "Right to work, vetting and onboarding processes",
          "Policy and process build-out for new agencies",
          "Ongoing advisory as you scale",
        ],
      },
    ],
  },
  how_it_works: {
    eyebrow: "How it works",
    title: "Fixed-fee onboarding, then custom retainers",
    description:
      "Most clients start with a one-off onboarding package so the foundations are in place, then move onto a monthly retainer for advice, updates and oversight.",
    steps: [
      {
        title: "Introductory call",
        detail:
          "Thirty minutes, no charge. You tell us where you are and what is coming: registration, inspection, growth or a problem that needs solving now.",
      },
      {
        title: "Proposal and fixed fee",
        detail:
          "A written proposal setting out deliverables, timeframe and a fixed price. You know the cost before anything starts.",
      },
      {
        title: "Onboarding package",
        detail:
          "Gap analysis, policies, HR pack and inspection readiness, delivered over an agreed number of weeks with revision rounds built in.",
      },
      {
        title: "Monthly retainer",
        detail:
          "Ongoing advisory hours, legislation alerts and scheduled check-ins. No minimum term: leave any time with one month’s notice.",
      },
    ],
  },
  fees: {
    eyebrow: "Fees",
    title: "Priced upfront, not by surprise",
    description:
      "Every engagement is quoted before it begins. The right level depends on the size of your service and what you already have in place.",
    items: [
      {
        label: "Onboarding package",
        detail: "One-off fixed fee. Three levels, from essential foundations through to full inspection readiness.",
      },
      {
        label: "Monthly retainer",
        detail: "Advisory hours, legislation alerts and annual policy review. No minimum term, one month’s notice.",
      },
      {
        label: "Project & ad hoc work",
        detail: "Single policies, investigations, restructures or one-off reviews, quoted before work starts.",
      },
    ],
  },
  flexible_terms: {
    title: "No lock-in contracts",
    points: [
      { title: "No long-term obligations", detail: "You are not tied into a lengthy contract." },
      { title: "Leave any time", detail: "End your retainer whenever you choose, with one month’s notice." },
      { title: "Easy to get out of", detail: "Our terms are simple, so stepping away is straightforward if your needs change." },
    ],
  },
  trust_badges: [
    { title: "CIPD Level 7", detail: "Strategic HR advice" },
    {
      title: "7+ Years Professional Expertise",
      detail: "HR support and legal experience across a vast range of matters and multiple jurisdictions",
    },
    {
      title: "Called to the Bar",
      detail: "The Honourable Society of Lincoln’s Inn.",
      link: { label: "Please see our regulatory information", href: "/regulatory-information" },
    },
  ] as Credential[],
};

// ---------------------------------------------------------------------------
// Footer (every page)
// ---------------------------------------------------------------------------

export const footerContent = {
  summary: "HR, employment law and regulatory compliance for UK providers.",
  abn: "ABN 43 383 972 915",
  disclaimers: [
    "Joyee Praxis Advisory operates from Australia.",
    "Joyee Praxis Advisory provides HR, employment and regulatory consultancy. It is not a firm of solicitors and does not carry out reserved legal activities or provide litigation or advocacy services in England and Wales.",
    "Advice is provided to support your compliance. Legal responsibility for meeting the applicable Regulations and Quality Standards remains with the registered provider.",
  ],
};

// ---------------------------------------------------------------------------
// Training ( /training )
// Add a session by copying the template below. Past sessions hide themselves automatically.
// ---------------------------------------------------------------------------

export const trainingContent: {
  header: string;
  subtitle: string;
  emptyMessage: string;
  enquiry: string;
  sessions: TrainingSession[];
} = {
  header: "Training for Managers",
  subtitle:
    "Demystifying employment relations: practical sessions on building an effective workforce, running investigations, disciplinary and LADO processes, and handling disputes.",
  emptyMessage: "No sessions are scheduled at the moment. New dates will be published here.",
  enquiry: "Interested in training for your team, or want to hear about new dates?",
  sessions: [
    {
      title: "Safer recruitment mistakes costing your Ofsted outcome",
      date: "2026-12-16",
      time: "10:00 (UK time)",
      format: "Online",
      price: "Free to attend",
      description:
        "A free session on the safer recruitment mistakes that can cost you at an Ofsted inspection, and how to avoid them.",
      registerUrl: "https://forms.gle/DcKRYoc6g6h1R3Df6",
    },
    // Unpublished for now (December 2026); remove the // to show it again.
    // {
    //   title: "Ofsted-compliant safer recruitment and HR files",
    //   date: "2027-01-19",
    //   time: "10:00–12:00 (UK time)",
    //   format: "Online",
    //   price: "£65 per person (early bird £55 if you register by 11 January)",
    //   description:
    //     "For managers who want to understand what Ofsted looks for in safer recruitment, and which HR files you should have ready before an inspection.",
    //   tickets: [
    //     { label: "Book early bird – £55", url: "https://buy.stripe.com/8x214gf5X0D35qo9vK38402", availableUntil: "2027-01-11" },
    //     { label: "Book – £65", url: "https://buy.stripe.com/dRm4gs7DvbhHdWU4bq38401" },
    //   ],
    // },
    // {
    //   title: "Running fair workplace investigations",
    //   date: "2027-01-20",
    //   time: "10:00–12:30 (UK time)",
    //   format: "Online (Microsoft Teams)",
    //   price: "£95 per person",
    //   description: "One or two sentences on what managers will learn.",
    //   registerUrl: "https://…",
    // },
  ],
};

// ---------------------------------------------------------------------------
// Regulatory information ( /regulatory-information )
// Any paragraph containing siteConfig.contactEmail shows it as a mail link.
// ---------------------------------------------------------------------------

export const regulatoryContent = {
  eyebrow: "Regulatory information",
  title: "How we work with you",
  intro:
    "Your matters are handled confidentially under a written client agreement. Where a matter calls for a regulated firm — litigation, advocacy, or advice that needs the protection of legal professional privilege — we will say so at the outset and refer you to one.",
  sections: [
    {
      id: "what-we-are",
      title: "What Joyee Praxis Advisory is",
      paragraphs: [
        "An independent HR, employment and regulatory consultancy. It is not a firm of solicitors, is not authorised or regulated by the Solicitors Regulation Authority, and does not carry out reserved legal activities, litigation or advocacy in England and Wales.",
      ],
    },
    {
      id: "professional-background",
      title: "Professional background",
      paragraphs: [
        "Anupoma Joyeeta Joyee was called to the Bar by The Honourable Society of Lincoln’s Inn and is an unregistered barrister. She does not hold a practising certificate and does not practise as a barrister: the work provided here is consultancy. She also holds the CIPD Level 7 Advanced Diploma.",
        "Because this work is not carried out as a practising barrister, the Bar Standards Board’s conduct rules for practising barristers do not apply to it, and complaints about it are handled by us rather than by the Bar Standards Board or the Legal Ombudsman. Our complaints procedure is below.",
      ],
    },
    {
      id: "privilege",
      title: "Legal professional privilege",
      paragraphs: [
        "Legal advice privilege applies to advice given by members of the legal profession acting in that capacity. As no practising certificate is held, advice from Joyee Praxis Advisory should not be assumed to attract legal advice privilege. Litigation privilege is a separate protection, and may still apply where the dominant purpose of a communication is actual or contemplated proceedings, including employment tribunal claims.",
        "In practice this matters less often than it first sounds. Much of what we do — building the process, drafting the documents, getting the records right — produces material that would be disclosable in any event, whoever advised on it. Where privilege is genuinely material to a decision you are taking, we will tell you and refer you to a regulated firm.",
        "Confidentiality is a separate thing, and it is unaffected. It is a contractual duty owed to you under the client agreement, and it applies whether or not privilege does.",
      ],
    },
    {
      id: "your-data",
      title: "Your data",
      paragraphs: [
        "Joyee Praxis Advisory operates from Australia and advises UK clients remotely. Personal data you provide is therefore accessed and processed outside the UK, under the UK International Data Transfer Agreement.",
      ],
    },
    {
      id: "responsibility",
      title: "Where responsibility sits",
      paragraphs: [
        "We advise; you decide. Legal responsibility for meeting the applicable Regulations and Quality Standards remains with the registered provider, and nothing in our engagement makes us your Registered Manager, responsible individual or designated safeguarding lead.",
      ],
    },
    {
      id: "complaints",
      title: "Complaints",
      paragraphs: [
        "If you are unhappy with anything, please tell us first, in writing, at anupoma@joyeepraxis.com. We will acknowledge within five working days and respond substantively within twenty. If we cannot resolve matters between us, the courts of England and Wales have jurisdiction.",
      ],
    },
    {
      id: "engagement",
      title: "At the point of engagement",
      paragraphs: [
        "Clients receive the full regulatory statement in their engagement letter and confirm in writing that they have read it.",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// 3. Services ( /services )
// ---------------------------------------------------------------------------

export const servicesContent: { header: string; subtitle: string; items: Service[] } = {
  header: "Advisory Services",
  subtitle:
    "Legal, HR and compliance support for organisations of every size, with particular depth in regulated sectors such as health and social care.",
  items: [
    {
      id: "employment-law",
      icon: "Scale",
      title: "UK Employment Law & Workplace Disputes",
      description:
        "Advice on grievances, disciplinaries, suspensions and dismissals, and on reducing Employment Tribunal risk. We help you make high-stakes people decisions fairly, lawfully and with a clear paper trail.",
    },
    {
      id: "hr-advisory",
      icon: "Users",
      title: "HR Advisory & Workforce Management",
      description:
        "Strategic HR support from recruitment and vetting through to restructures and exits. We design safer-recruitment frameworks, employment contracts and staff handbooks that hold up in practice.",
    },
    {
      id: "regulatory-compliance",
      icon: "Shield",
      title: "Regulatory Compliance & Governance",
      description:
        "Compliance audits, inspection readiness and governance advice for boards, directors and managers. We have comprehensive, hands-on experience of Ofsted-regulated services and apply the same rigour to other regulated environments.",
    },
    {
      id: "policies-contracts",
      icon: "FileText",
      title: "Policies, Contracts & Data Protection",
      description:
        "Drafting and review of policies, procedures and commercial documents, including safeguarding, data protection and GDPR frameworks, so your paperwork reflects how you actually operate.",
    },
    {
      id: "immigration",
      icon: "Globe",
      title: "Sponsor Licence Readiness & Compliance Support",
      description:
        "A pre-licence compliance audit of your HR systems, right-to-work processes, record-keeping and reporting procedures. We put the required policies and procedures in place before you apply, gather and organise the supporting documents your company needs, and explain the process. Afterwards, we support you with ongoing sponsor duties, mock audits and compliance-visit preparation.",
    },
    {
      id: "business-setup",
      icon: "Briefcase",
      title: "Business Setup, Tenders & Bids",
      description:
        "Support for new ventures and new services, from legal structure and registration to tender applications, quality narratives and Statements of Purpose. Bids for local authority tenders, with a proven track record.",
    },
    {
      id: "management-training",
      icon: "GraduationCap",
      title: "Management Training: Demystifying Employment Relations",
      description:
        "Practical training for managers on building an effective workforce, employment relations, running investigations, disciplinary and LADO processes, and handling disputes, with the law explained in plain English.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 4. About ( /about )
// ---------------------------------------------------------------------------

export const aboutContent = {
  title: "HR Expertise, Grounded in Practical Experience",
  summary:
    "Joyee Praxis Advisory is a lawyer-led HR and employment law consultancy for UK employers, with a specialism in Ofsted-regulated care.",
  intro:
    "We give small UK employers the HR and employment law capability that larger organisations keep in-house — delivered by a lawyer with operational experience inside regulated care settings.",
  problem: {
    eyebrow: "Why we created Joyee Praxis Advisory",
    title: "The problem with helpline HR",
    paragraphs: [
      "If you are tied up with a popular subscription-based HR service, chances are you have to pick up the phone every time and explain your problem to an advisor you have never spoken to before. They don’t know your company’s unique context, and they can’t give you a solution that is practical and tailored to your problem. You are sent a template letter to fill in yourself and then run past them again. The next time you call, you will be speaking to a different advisor, starting all of it from scratch.",
      "They will read your employment problems from a dashboard. They do not build a relationship with their clients, and do not know which issues keep surfacing. There is no follow-up action: once you have dealt with the matter, you are given no advice on how to prevent it from recurring.",
      "This is the gap Joyee Praxis Advisory is here to close. You deal with one advisor, who sends you completed documents and, rather than generic, run-of-the-mill advice, tells you what suits your situation specifically.",
    ],
  },
  comparison: {
    eyebrow: "Where we fit",
    title: "Process and law, before a claim exists",
    items: [
      { who: "HR consultants", what: "Advise on process but stop short of the law." },
      {
        who: "Employment solicitors",
        what: "Advise on the law but are usually instructed once the problem has already happened.",
      },
      { who: "Joyee Praxis Advisory", what: "Does both, on retainer, before a claim exists.", highlight: true },
    ],
  },
  track_record: {
    eyebrow: "Our track record",
    title: "Results in regulated care",
    items: [
      "Led supported accommodation clients to a Grade 1 Ofsted outcome",
      "Holds ongoing HR and legal retainers with UK children’s home operators, covering policy review, probation and performance management, and staff supervision",
      "Built a full policy framework for a registered children’s home, written to current legislation and operational reality rather than templates",
      "Our Principal Consultant is a lawyer who has completed the Bar Professional Training Course in the UK and holds a postgraduate-level strategic diploma in HR management",
    ],
  },
  praxis: {
    eyebrow: "The Praxis idea",
    quote: "Knowledge carried into action, rather than held as theory.",
    paragraphs: [
      "Unlike a coinage, praxis arrives with a meaning already attached, and that meaning is the reason it was chosen. From the Greek praxis: practice, action, doing. In Aristotle it is the term for knowledge carried into action rather than held as theory.",
      "That is exactly what Joyee Praxis Advisory provides. We don’t hand out vague opinions on the law. We translate the law into exactly what you have to do when you sit at your desk.",
    ],
  },
};

// ---------------------------------------------------------------------------
// 5. Publications ( /publications )
// Shape mirrors a typical headless-CMS / markdown front-matter record.
// An empty list shows a "coming soon" message instead.
// ---------------------------------------------------------------------------

export const publicationsContent: { header: string; subtitle: string; articles: Article[] } = {
  header: "Publications & Legal Commentary",
  subtitle: "Commentary on employment law, HR practice, regulation and compliance.",
  articles: [
    {
      title: "Updated Bangladesh labour laws: Gaping legal vacuum, lack of political goodwill and repressed rights to protest",
      publication: "International Union Rights, Vol. 30, No. 3",
      date: "2023",
      excerpt:
        "Commentary on Bangladesh’s amended labour laws: the legal gaps they leave, the lack of political goodwill behind them, and the continued repression of workers’ right to protest.",
      link: "https://muse.jhu.edu/pub/438/article/915990",
    },
    {
      title: "The Rising Death Toll of the Banshkhali Coal-Fired Power Plant",
      publication: "International Union Rights, Vol. 28, No. 2",
      date: "2021",
      excerpt: "On the mounting deaths connected to the Banshkhali coal-fired power plant in Bangladesh.",
      link: "https://muse.jhu.edu/pub/438/article/838084",
    },
    // {
    //   title: "Article title",
    //   publication: "Newspaper / Journal Name",
    //   date: "2026-08-15",
    //   excerpt: "One or two sentences summarising the article.",
    //   link: "https://…",
    // },
  ],
};
