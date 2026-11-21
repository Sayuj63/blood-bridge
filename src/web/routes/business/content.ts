/**
 * Content for `/business`, transcribed from "BloodBridge — Business Model & Strategy"
 * (team document, Nov 2026). Every price, cost and projection is an illustrative
 * assumption, not traction — the page says so wherever numbers appear.
 */

export type Row = readonly (string | number)[];
export interface Table {
  head: readonly string[];
  rows: readonly Row[];
  /** Index of a row to emphasise (totals). */
  totalRow?: number;
}

export const META = {
  tagline: "Connecting surplus to shortage.",
  industry: "HealthTech · B2B SaaS · Healthcare Supply Chain · B2G",
  stage: "Hackathon prototype / Pre-seed",
  market: "Mumbai and Navi Mumbai, India",
};

export const HEADLINE_METRICS = [
  { label: "Theoretical TAM", value: "₹26.99 Cr", note: "4,498 licensed centres × ₹60k/yr" },
  { label: "Year-3 ARR target", value: "₹90 L", note: "150 paying centres" },
  { label: "Operating break-even", value: "63", note: "paying centres" },
  { label: "LTV : CAC", value: "7.2 : 1", note: "₹1.44L LTV · ₹20k CAC" },
  { label: "Contribution margin", value: "80%", note: "₹4,000 per centre / month" },
  { label: "Pilot funding ask", value: "₹15 L", note: "six-month validation" },
] as const;

export const SUMMARY_FOCUS = [
  "Real-time inventory monitoring through authorised integrations",
  "Predictive shortage detection",
  "Near-expiry blood component identification",
  "Demand-aware redistribution",
  "Hospital-to-hospital transfer coordination",
  "Cold-chain transportation monitoring",
  "Institutional approvals and traceability",
  "Operational analytics and reporting",
];

export const PROBLEMS = [
  "Fragmented blood inventory systems",
  "Inconsistent inventory updates",
  "No reliable cross-institutional stock visibility",
  "Manual phone-based coordination between centres",
  "Avoidable blood component expiry",
  "Seasonal blood shortages",
  "Limited transportation infrastructure",
  "Uncertainty over available vs reserved inventory",
  "No unified inter-centre transfer tracking",
  "Limited demand forecasting",
  "Regional differences in availability",
  "Cybersecurity and continuity risks",
];

export const VALIDATION = [
  { value: "1.46 Cr", label: "blood units collected in India in 2024–25, roughly matching national need" },
  { value: "4,498", label: "licensed blood centres (MoHFW Annual Report 2025–26)" },
  { value: "≠", label: "National adequacy does not guarantee local availability" },
];

export const MODULES: { title: string; items: string[]; note?: string }[] = [
  {
    title: "Blood Inventory Intelligence",
    items: ["Group- and component-wise inventory", "Available, reserved, quarantined stock", "Unit-level expiry tracking", "Minimum threshold monitoring", "Update timestamps", "Multi-centre dashboard", "Stock movement history", "Shortage & surplus notifications"],
  },
  {
    title: "Predictive Analytics",
    items: ["Historical consumption analysis", "Shortage forecasting", "Expiry risk prediction", "Seasonal demand analysis", "Component-specific demand patterns", "Future inventory requirements", "Forecast confidence indicators"],
    note: "Validated against representative hospital data before operational use.",
  },
  {
    title: "Blood Redistribution Engine",
    items: ["Required component, group & specs", "Verified available inventory", "Remaining shelf life", "Source emergency reserves", "Recipient demand & reservations", "Transport feasibility & cost", "Proximity and regulatory eligibility"],
    note: "Every recommendation needs authorised human approval.",
  },
  {
    title: "Hospital Request Management",
    items: ["Create requests with component & quantity", "Define clinical urgency", "Search participating centres", "Candidate supply recommendations", "Accept or reject transfers", "Reserve eligible inventory", "Track status & approval records"],
  },
  {
    title: "Transportation Coordination",
    items: ["Assign authorised transport", "Shipment documentation", "Pickup & delivery tracking", "GPS integration", "Calibrated temperature monitoring", "Chain of custody", "Barcode / QR delivery verification", "Incident escalation"],
  },
  {
    title: "Analytics & Reporting",
    items: ["Expiry reports", "Shortage frequency", "Request fulfilment rates", "Average coordination time", "Stock & near-expiry utilisation", "Transfer success rates", "Network performance", "Audit & compliance reports"],
  },
  {
    title: "Cybersecurity & Resilience",
    items: ["Role-based access & MFA", "Tenant isolation", "Secure API integrations", "Encryption & audit logging", "Suspicious-activity monitoring", "Inventory reconciliation", "Backup & recovery", "Safe Mode & downtime procedures"],
  },
];

export const OVERVIEW: Table = {
  head: ["Parameter", "Description"],
  rows: [
    ["Business type", "HealthTech"],
    ["Business model", "B2B SaaS and B2G"],
    ["Primary customers", "Hospitals and licensed blood centres"],
    ["Secondary customers", "Hospital chains and government healthcare networks"],
    ["Primary revenue", "Recurring software subscriptions"],
    ["Secondary revenue", "Integration, licensing and maintenance"],
    ["Operational model", "Asset-light technology platform"],
    ["Initial geography", "Mumbai and Navi Mumbai"],
    ["Expansion strategy", "Regional hospital networks"],
    ["Ultimate beneficiary", "Patients requiring blood components"],
    ["Core differentiation", "Demand-aware blood redistribution"],
    ["Initial funding requirement", "₹15 lakh for limited pilot validation"],
  ],
};

export const CANVAS: { title: string; items: string[]; note?: string; span?: "wide" }[] = [
  {
    title: "Key partners",
    items: ["Licensed blood centres", "Private & government hospitals", "Hospital chains", "State & National Blood Transfusion Councils", "C-DAC / e-RaktKosh teams", "BBMS & HIS software providers", "Authorised medical logistics", "Cold-chain & IoT providers", "Clinical and regulatory advisors", "Healthcare NGOs & CSR partners", "Medical colleges"],
    note: "Prospective, not confirmed partnerships.",
  },
  {
    title: "Key activities",
    items: ["Software development", "Inventory synchronisation", "Shortage detection", "Expiry risk analysis", "Redistribution optimisation", "Hospital onboarding & API integration", "Transport coordination", "Data security", "Clinical workflow validation", "Support, training & sales", "Regulatory compliance", "Impact measurement"],
  },
  {
    title: "Key resources",
    items: ["BloodBridge platform", "Hospital & blood-centre network", "Authorised inventory data", "Matching & optimisation algorithms", "Engineering & clinical advisory teams", "Cloud infrastructure & secure databases", "API connectors", "Hospital relationships", "Support infrastructure"],
  },
  {
    title: "Value proposition",
    items: ["Reduce avoidable component expiry", "Spot shortages earlier", "Improve inventory utilisation", "Reduce manual coordination", "Find eligible surplus", "Coordinate authorised transfers", "Protect emergency reserves", "Improve shipment traceability", "Cut unnecessary transport", "Measurable performance insights"],
    span: "wide",
  },
  {
    title: "Customer relationships",
    items: ["Annual subscription contracts", "Dedicated onboarding", "Staff training", "Technical support", "Enterprise account management", "Performance reviews", "Service-level agreements", "Retention programmes"],
  },
  {
    title: "Customer segments",
    items: ["Private & multispeciality hospitals", "Independent licensed blood centres", "Hospital chains", "Government hospitals", "Charitable blood centres", "Regional healthcare networks", "State health departments", "Transfusion coordination authorities"],
  },
  {
    title: "Channels",
    items: ["Direct institutional sales", "Hospital demonstrations", "Healthcare conferences", "Medical associations", "Government tenders", "Incubators", "Software integration partners", "CSR programmes", "Medical colleges", "Innovation challenges"],
  },
  {
    title: "Cost structure",
    items: ["Product development", "Cloud infrastructure", "Salaries", "Information security", "API integration", "Regulatory & clinical advisory", "Customer acquisition & onboarding", "Support & maintenance", "Administration & insurance", "Quality assurance"],
  },
  {
    title: "Revenue streams",
    items: ["Monthly & annual SaaS subscriptions", "Enterprise licensing", "Implementation fees", "API integration fees", "Annual maintenance contracts", "Government contracts", "Custom development", "Optional hardware integration", "Institutional analytics"],
  },
];

export const SEGMENTS: { title: string; blurb: string; groups: { label: string; items: string[] }[] }[] = [
  {
    title: "Private hospitals",
    blurb: "Primary customer. Multispeciality hospitals with significant component consumption.",
    groups: [
      { label: "Pain points", items: ["Emergency shortages", "Manual coordination", "Inventory expiry", "High workload", "Limited visibility"] },
      { label: "Value", items: ["Better stock utilisation", "Request coordination", "Less avoidable spend", "Transparency", "Simpler transfers"] },
      { label: "Decision-makers", items: ["Administrator", "Medical superintendent", "Blood bank MO", "Procurement", "IT", "Finance"] },
    ],
  },
  {
    title: "Independent blood centres",
    blurb: "Centres collecting, processing, storing and distributing components.",
    groups: [{ label: "Value", items: ["Visibility of eligible surplus", "Reduced avoidable expiry", "Institutional coordination", "Documented transfers", "Operational analytics"] }],
  },
  {
    title: "Hospital chains",
    blurb: "One enterprise agreement onboards many centres — easing the network cold-start problem.",
    groups: [{ label: "Value", items: ["Centralised visibility", "Internal redistribution", "Standard workflows", "Network-wide reporting", "Less duplicated effort"] }],
  },
  {
    title: "Government networks",
    blurb: "Regional blood availability and coordination.",
    groups: [
      { label: "Value", items: ["Regional shortage monitoring", "Aggregate visibility", "Redistribution oversight", "Policy insights"] },
      { label: "Challenges", items: ["Long procurement", "Tenders", "Existing infrastructure", "Security assessments", "Approvals"] },
    ],
  },
  {
    title: "Charitable centres & NGOs",
    blurb: "Participants with limited software budgets.",
    groups: [{ label: "Adoption", items: ["CSR-funded subscriptions", "Institutional sponsorship", "Regional network contracts", "Grant-supported deployments"] }],
  },
];

export const STAKEHOLDERS: Table = {
  head: ["Stakeholder", "Role", "Benefit"],
  rows: [
    ["Blood bank technician", "Daily user", "Easier inventory monitoring"],
    ["Medical officer", "Clinical authority", "Improved operational oversight"],
    ["Hospital administrator", "Potential buyer", "Operational efficiency"],
    ["Procurement department", "Purchase authority", "Accountable expenditure"],
    ["Hospital IT department", "Integration authority", "Secure interoperability"],
    ["Hospital chain management", "Enterprise buyer", "Multi-centre coordination"],
    ["Government authority", "Institutional buyer", "Regional healthcare visibility"],
    ["Patient", "Ultimate beneficiary", "Improved access to blood"],
    ["Logistics provider", "Operational partner", "Structured transport coordination"],
  ],
};

export const PLANS = [
  {
    name: "Essential",
    who: "Small blood centres",
    monthly: "₹2,999",
    annual: "₹35,988 / year",
    features: ["Inventory intelligence dashboard", "Group & component monitoring", "Expiry alerts", "Shortage notifications", "Blood request management", "Standard redistribution recommendations", "Transfer tracking", "Basic reports", "Standard support", "Essential security & audit controls"],
  },
  {
    name: "Professional",
    who: "Medium and large hospitals",
    monthly: "₹6,999",
    annual: "₹83,988 / year",
    featured: true,
    features: ["Everything in Essential", "Advanced inventory analytics", "Demand forecasting, once validated", "Reserve-aware redistribution optimisation", "Advanced expiry risk analysis", "Existing BBMS integration support", "Cold-chain monitoring integration", "Custom reporting", "Priority support"],
  },
  {
    name: "Enterprise",
    who: "Hospital chains and regional networks",
    monthly: "₹24,999+",
    annual: "₹2,99,988+ / year · from 5 centres",
    features: ["Multi-hospital management", "Centralised network dashboard", "Network-wide redistribution optimisation", "Enterprise API integrations", "Centralised administration", "Custom deployment options", "Advanced institutional reporting", "Dedicated account manager", "Agreed SLAs", "Custom workflows"],
  },
];

export const PLAN_COMPARISON: Table = {
  head: ["Feature", "Essential", "Professional", "Enterprise"],
  rows: [
    ["Monthly price", "₹2,999", "₹6,999", "₹24,999+"],
    ["Inventory intelligence", "Yes", "Yes", "Yes"],
    ["Expiry & shortage alerts", "Yes", "Yes", "Yes"],
    ["Request management", "Yes", "Yes", "Yes"],
    ["Transfer coordination", "Yes", "Yes", "Yes"],
    ["Demand forecasting", "Standard / limited", "Advanced", "Advanced"],
    ["Custom API integration", "Quoted separately", "Supported", "Supported"],
    ["Multi-centre administration", "Limited", "Optional", "Yes"],
    ["Advanced analytics", "No", "Yes", "Yes"],
    ["Dedicated account manager", "No", "Optional", "Yes"],
    ["Mandatory security & safety", "Yes", "Yes", "Yes"],
  ],
};

export const IMPLEMENTATION_FEES: Table = {
  head: ["Service", "Proposed fee"],
  rows: [
    ["Basic implementation", "₹10,000–₹25,000"],
    ["Standard API integration", "₹25,000–₹75,000"],
    ["Legacy software integration", "₹75,000–₹2,00,000"],
    ["Enterprise deployment", "₹1–5 lakh"],
    ["Government deployment", "Custom quotation"],
  ],
};

export const LICENSING: Table = {
  head: ["Service", "Proposed fee"],
  rows: [
    ["Enterprise software licence (on-premise)", "₹3–8 lakh"],
    ["Annual maintenance contract", "15–20% of licence value"],
    ["Additional infrastructure", "Separately quoted"],
    ["Custom development", "Separately quoted"],
  ],
};

export const GOV_CONTRACTS: Table = {
  head: ["Deployment size", "Indicative annual contract"],
  rows: [
    ["Up to 25 blood centres", "₹10–15 lakh"],
    ["Up to 100 blood centres", "₹25–50 lakh"],
    ["State-level deployment", "Custom tender-based pricing"],
  ],
};

export const HARDWARE = ["Temperature logger integration", "GPS tracking integration", "Barcode equipment installation", "Cold-chain dashboard subscriptions", "Approved hardware procurement", "Annual hardware maintenance", "Logistics management software"];

export const ETHICS_NEVER = [
  "Sell donated blood",
  "Charge commissions on the value of blood",
  "Charge emergency surge pricing",
  "Sell donor or patient information",
  "Introduce paid priority access to scarce blood",
  "Charge patients just to discover blood availability",
];

export const MARKET = [
  { key: "TAM", centres: "4,498", value: "₹26.99 Cr", text: "Every licensed blood centre in India at ₹60,000 / year. A theoretical ceiling, not a forecast." },
  { key: "SAM", centres: "1,500", value: "₹9 Cr", text: "Centres with the tech readiness, problem and budget. An unvalidated planning assumption." },
  { key: "SOM", centres: "150", value: "₹90 L", text: "Paying centres targeted within three years — ₹90 lakh ARR." },
] as const;

export const EXPANSION = ["International blood centre networks", "Plasma supply coordination", "Healthcare cold-chain software", "Pharmaceutical inventory optimisation", "Hospital consumables management", "Other regulated healthcare supply chains"];

export const DEV_COSTS: Table = {
  head: ["Expense", "Estimated cost"],
  rows: [
    ["UI/UX design and research", "₹60,000"],
    ["Frontend development", "₹1,50,000"],
    ["Backend development", "₹2,00,000"],
    ["Matching & optimisation engine", "₹1,00,000"],
    ["API connector development", "₹1,00,000"],
    ["Cybersecurity and testing", "₹1,00,000"],
    ["Clinical & regulatory consultation", "₹75,000"],
    ["QA and workflow validation", "₹50,000"],
    ["Pilot deployment and training", "₹65,000"],
    ["Contingency", "₹1,00,000"],
    ["Total initial development", "₹10,00,000"],
  ],
  totalRow: 10,
};

export const OPEX: Table = {
  head: ["Expense", "Per month"],
  rows: [
    ["Engineering and cybersecurity", "₹1,30,000"],
    ["Cloud infrastructure", "₹25,000"],
    ["Sales and outreach", "₹30,000"],
    ["Customer support", "₹30,000"],
    ["Compliance & clinical advisory", "₹20,000"],
    ["Administration & contingency", "₹15,000"],
    ["Total monthly fixed", "₹2,50,000"],
    ["Total annual fixed", "₹30,00,000"],
  ],
  totalRow: 6,
};

export const VARIABLE: Table = {
  head: ["Per paying centre", "Per month"],
  rows: [
    ["Additional hosting & storage", "₹400"],
    ["Notifications & API usage", "₹200"],
    ["Incremental technical support", "₹250"],
    ["Monitoring & other services", "₹150"],
    ["Total variable cost", "₹1,000"],
  ],
  totalRow: 4,
};

export const TRANSPORT_RESPONSIBILITY: Table = {
  head: ["Expense", "Responsible party"],
  rows: [
    ["Transport vehicle", "Hospital or logistics provider"],
    ["Fuel and personnel", "Transport operator"],
    ["Validated transport container", "Hospital or logistics provider"],
    ["Temperature logger", "Hospital or logistics provider"],
    ["Qualified packing personnel", "Blood centre"],
    ["Receiving personnel", "Receiving institution"],
    ["Tracking software", "BloodBridge"],
    ["Integration maintenance", "BloodBridge or contracted vendor"],
  ],
};

export const UNIT_ECONOMICS = [
  { label: "Avg. monthly subscription", value: "₹5,000" },
  { label: "Variable cost / month", value: "₹1,000" },
  { label: "Monthly contribution", value: "₹4,000" },
  { label: "Annual contribution", value: "₹48,000" },
  { label: "Estimated CAC", value: "₹20,000" },
  { label: "CAC payback", value: "5 months" },
  { label: "3-year LTV (contribution)", value: "₹1,44,000" },
  { label: "LTV : CAC", value: "7.2 : 1" },
];

export const CAC: Table = {
  head: ["Acquisition activity", "Estimated cost"],
  rows: [
    ["Sales outreach and travel", "₹8,000"],
    ["Demonstrations and follow-ups", "₹4,000"],
    ["Pilot and technical evaluation", "₹5,000"],
    ["Marketing", "₹3,000"],
    ["Estimated CAC", "₹20,000"],
  ],
  totalRow: 4,
};

/** Monthly profit by paying centres: 5,000 revenue − 1,000 variable per centre − 2,50,000 fixed. */
export const BREAK_EVEN_POINTS = [10, 25, 50, 63, 75, 100, 150, 250].map((centres) => ({
  centres,
  revenue: centres * 5000,
  variable: centres * 1000,
  profit: centres * 4000 - 250000,
}));

export const GROWTH: Table = {
  head: ["Metric", "Year 1", "Year 2", "Year 3"],
  rows: [
    ["Year-end paying centres", "25", "75", "150"],
    ["Average active centres", "12", "50", "112.5"],
    ["New centres onboarded", "25", "50", "75"],
    ["Avg. monthly subscription", "₹5,000", "₹5,000", "₹5,000"],
  ],
};

/** Lakh rupees. */
export const PNL = [
  { year: "Year 1", subscription: 7.2, implementation: 5, revenue: 12.2, expenses: 33.94, profit: -21.74, arr: 15 },
  { year: "Year 2", subscription: 30, implementation: 10, revenue: 40, expenses: 47, profit: -7, arr: 45 },
  { year: "Year 3", subscription: 67.5, implementation: 15, revenue: 82.5, expenses: 66, profit: 16.5, arr: 90 },
];

export const EXPENSES_BY_YEAR: Table = {
  head: ["Expense", "Year 1", "Year 2", "Year 3"],
  rows: [
    ["Fixed operating expenses", "₹30L", "₹36L", "₹45L"],
    ["Variable customer costs", "₹1.44L", "₹6L", "₹13.5L"],
    ["Implementation delivery", "₹2.5L", "₹5L", "₹7.5L"],
    ["Total expenses", "₹33.94L", "₹47L", "₹66L"],
  ],
  totalRow: 3,
};

export const ROI_SCENARIO: Table = {
  head: ["Parameter", "Hypothetical value"],
  rows: [
    ["Components handled annually", "12,000"],
    ["Expiry-related discard rate", "3%"],
    ["Components expired annually", "360"],
    ["Potentially preventable expiry", "30%"],
    ["Components potentially recovered", "108"],
    ["Avoidable resource cost per component", "₹800"],
    ["Potential annual expiry savings", "₹86,400"],
  ],
  totalRow: 6,
};

export const ROI_BENEFITS: Table = {
  head: ["Benefit", "Potential annual value"],
  rows: [
    ["Reduced avoidable expiry", "₹86,400"],
    ["Staff time saved", "₹45,000"],
    ["Less emergency procurement / transport", "₹30,000"],
    ["Total potential benefit", "₹1,61,400"],
  ],
  totalRow: 3,
};

export const ROI_INVESTMENT: Table = {
  head: ["Expense", "Amount"],
  rows: [
    ["Professional subscription", "₹83,988"],
    ["Implementation fee", "₹20,000"],
    ["Additional redistribution costs", "₹20,000"],
    ["Total first-year investment", "₹1,23,988"],
  ],
  totalRow: 3,
};

export const PHASES = [
  { phase: "Phase 1", title: "Hackathon & validation", when: "Month 0–1", items: ["Working prototype", "Synthetic multi-hospital inventory", "Shortage & expiry detection", "Redistribution matching", "Transport coordination demo", "Interview blood bank professionals"] },
  { phase: "Phase 2", title: "Institutional pilot", when: "Months 2–4", items: ["3–5 participating centres", "Institutional permissions", "Approved inventory data & baseline", "Security & workflow assessments", "Shadow-mode evaluation", "Validate willingness to pay"] },
  { phase: "Phase 3", title: "Commercial validation", when: "Months 5–12", items: ["Institutional approvals", "Controlled operational use", "Convert pilots to subscriptions", "Target 25 paying centres", "Reusable API connectors"] },
  { phase: "Phase 4", title: "Regional expansion", when: "Year 2", items: ["Mumbai, Navi Mumbai, Pune, Thane", "Target 75 paying centres", "Enterprise partnerships", "Hospital network contracts", "Approved logistics integrations"] },
  { phase: "Phase 5", title: "Enterprise & government", when: "Year 3+", items: ["Target 150 paying centres", "₹90 lakh ARR", "Selected metro regions", "Government procurement", "Larger network partnerships"] },
];

export const CHANNELS: Table = {
  head: ["Channel", "Purpose"],
  rows: [
    ["Direct hospital outreach", "Pilot and customer acquisition"],
    ["Healthcare conferences", "Institutional leads"],
    ["Medical professional associations", "Clinical credibility"],
    ["Hospital software vendors", "Integration-led acquisition"],
    ["Healthcare incubators", "Funding and mentorship"],
    ["Government innovation challenges", "Institutional opportunities"],
    ["CSR partnerships", "Subsidised deployments"],
    ["Medical colleges", "Research and supervised validation"],
  ],
};

export const FUNNEL = [
  "Identify suitable hospitals",
  "Contact administrators & medical officers",
  "Discovery interviews",
  "Assess existing workflows",
  "Identify measurable problems",
  "Demonstrate BloodBridge",
  "IT and security reviews",
  "Pilot agreement",
  "Measure pilot performance",
  "Present ROI findings",
  "Procurement approval",
  "Sign annual subscription",
  "Complete onboarding",
  "Periodic performance reviews",
  "Renew enterprise contract",
];

export const RETENTION = ["Reliable operations", "Reusable integrations", "Responsive support", "Regular staff training", "Continuous improvements", "Quarterly performance reports", "Documented benefits", "Transparent service commitments", "Feedback mechanisms"];

export const PARTNERS: Table = {
  head: ["Partner", "Role", "Potential benefit"],
  rows: [
    ["Licensed blood centres", "Inventory and transfers", "Better stock utilisation"],
    ["Hospitals", "Verified demand", "Improved coordination"],
    ["C-DAC", "Potential e-RaktKosh integration", "Complementary functionality"],
    ["BBMS vendors", "API interoperability", "Additional software capabilities"],
    ["State Blood Transfusion Councils", "Institutional guidance", "Regional oversight"],
    ["Logistics companies", "Authorised transport", "Structured assignments"],
    ["IoT providers", "Monitoring technology", "Equipment deployment"],
    ["Clinical advisors", "Validation and protocols", "Safer operations"],
    ["CSR partners", "Pilot funding", "Measurable social impact"],
    ["Medical colleges", "Research and evaluations", "Operational evidence"],
  ],
};

export const PARTNER_REQUIREMENTS = ["Institutional verification", "Formal agreements", "Defined data-sharing rights", "Documented responsibilities", "Security requirements", "Transfer authorisation procedures", "Clinical oversight", "Incident escalation", "Agreed service standards"];

export const TRANSPORT_MODELS = [
  { key: "A", title: "Hospital-managed transport", verdict: "Recommended for MVP", pros: ["Low capital expenditure", "Easier MVP implementation", "Existing institutional procedures", "No vehicles to own"], cons: ["Limited control over transport", "Depends on hospital availability", "Potential delays"] },
  { key: "B", title: "Authorised logistics partners", verdict: "After proven transfer demand", pros: ["Wider coverage", "Better standardisation", "Scalable capacity", "No fleet costs"], cons: ["External dependence", "Contractual complexity", "Integration costs", "QA and liability questions"] },
  { key: "C", title: "Owned medical fleet", verdict: "Not for the startup stage", pros: ["Greater operational control", "Dedicated capacity", "Possible service revenue"], cons: ["High capital expenditure", "Maintenance, staff, fuel", "Regulatory & quality burden", "Insurance and liability exposure"] },
];

export const TRANSPORT_COMPARISON: Table = {
  head: ["Factor", "Hospital managed", "Logistics partner", "Owned fleet"],
  rows: [
    ["Initial investment", "Low", "Medium", "High"],
    ["Operational control", "Limited", "Moderate", "High"],
    ["Scalability", "Moderate", "High", "Capital intensive"],
    ["Quality management burden", "Lower", "Moderate", "High"],
    ["Recommended stage", "MVP", "Growth", "Future evaluation"],
  ],
};

export const TRANSFER_WORKFLOW = [
  "Receiving hospital submits a verified request",
  "BloodBridge identifies eligible candidate centres",
  "Supplying centre confirms actual stock",
  "Source reserve requirements are verified",
  "Authorised staff approve the transfer",
  "Required documentation is completed",
  "Eligible units are selected",
  "Qualified staff prepare validated packaging",
  "Approved transport is assigned",
  "Collection and custody are recorded",
  "Status and temperature are monitored",
  "Receiving staff verify the shipment",
  "Accepted inventory is recorded",
  "Questionable units are quarantined",
  "Transfer records are closed and reconciled",
];

export const TRANSPORT_CONDITIONS: Table = {
  head: ["Component", "General transport conditions"],
  rows: [
    ["Packed red blood cells", "Generally 2–10 °C"],
    ["Platelets", "Generally 20–24 °C"],
    ["Frozen plasma", "Kept frozen under validated conditions"],
  ],
};

export const PAYMENT_STRUCTURE = [
  "Hospitals pay BloodBridge for software and coordination",
  "Participating institutions agree who bears transport costs",
  "Hospitals pay authorised logistics providers directly",
  "Blood processing charges stay governed by regulation",
  "BloodBridge charges no commission on blood",
];

export const COMPETITORS = [
  { name: "e-RaktKosh", kind: "Government platform (C-DAC)", items: ["Inventory management", "Availability discovery", "Donor management", "Online requests", "Notifications", "Reporting", "API integrations"] },
  { name: "e-BloodBank", kind: "NIC-supported BBMS", items: ["Collection records", "Stock monitoring", "Component management", "Issue & receipt records", "Operational reporting"] },
  { name: "RAKT", kind: "Commercial BBMS", items: ["Inventory management", "Expiry monitoring", "Hospital integration", "REST APIs & webhooks", "Multi-centre visibility", "Inter-centre transfers (network offerings)"] },
  { name: "Manual coordination", kind: "Status quo", items: ["Telephone calls", "WhatsApp groups", "Spreadsheets", "Hospital-specific software", "Personal relationships"] },
];

export const COMPETITIVE: Table = {
  head: ["Capability", "e-RaktKosh", "Commercial BBMS", "BloodBridge (proposed)"],
  rows: [
    ["Inventory monitoring", "Yes", "Yes", "Yes"],
    ["Donor management", "Yes", "Yes", "Not core scope"],
    ["Blood testing records", "Yes", "Yes", "Not core scope"],
    ["Blood availability", "Yes", "Yes", "Integrated"],
    ["Expiry alerts", "Supported alerts", "Product dependent", "Yes"],
    ["Shortage monitoring", "Supported", "Product dependent", "Yes"],
    ["Online blood requests", "Yes", "Product dependent", "Yes"],
    ["API integrations", "Yes", "Product dependent", "Planned"],
    ["Inter-centre transfers", "Verify workflow", "Existing in RAKT Network", "Yes"],
    ["Reserve-constrained optimisation", "Verify", "Verify", "Proposed core"],
    ["Demand-aware redistribution", "Verify", "Verify", "Proposed core"],
    ["Transport coordination", "Verify", "Product dependent", "Proposed"],
    ["What-if network simulation", "Verify", "Verify", "Proposed"],
  ],
};

export const DIFFERENTIATORS = ["Identification of eligible surplus", "Protection of emergency reserves", "Demand-aware expiry prevention", "Verified inter-centre matching", "Human-authorised transfer workflows", "Transport feasibility assessment", "Chain-of-custody documentation", "Network-level analytics", "What-if redistribution simulations", "Measurable operational outcomes"];

export const MOAT = [
  { title: "Institutional network", text: "A trusted network of hospitals and blood centres creates redistribution opportunities." },
  { title: "Reusable integrations", text: "Connectors cut onboarding time and raise switching costs." },
  { title: "Operational data", text: "Lawful, privacy-preserving history supports better, validated recommendations." },
  { title: "Clinical governance", text: "Documented protocols and qualified oversight build institutional confidence." },
  { title: "Demonstrated outcomes", text: "Measured drops in expiry and coordination time beat feature lists." },
  { title: "Network effects", text: "More centres, better matches. Cold start is solved by signing connected hospital groups." },
];

export const REGULATORY = [
  { title: "Clinical responsibility", items: ["Licensed professionals decide clinical suitability", "BloodBridge gives operational recommendations", "No algorithm authorises transfusion", "No automatic blood release", "No unauthorised inter-centre transfers", "Independent stock verification stays mandatory"] },
  { title: "Institutional verification", items: ["Verify participating facilities", "Confirm relevant licensing", "Authorised institutional accounts", "Appropriate staff permissions", "Verify permitted supply relationships"] },
  { title: "Data protection", items: ["Minimise patient & donor data", "Pseudonymous request IDs", "Encrypt sensitive information", "Access-control records", "Retention policies", "Assess DPDP obligations"] },
  { title: "Financial ethics", items: ["Never commercialise donated blood", "Software billing separate from processing charges", "Transparent institutional pricing", "No payment-based clinical prioritisation"] },
  { title: "Liability management", items: ["Defined contractual responsibilities", "Incident response procedures", "Legal & regulatory assessments", "Appropriate insurance", "Documented software limitations", "Assess medical-device obligations"] },
];

export const THREATS: Table = {
  head: ["Threat", "Proposed mitigation"],
  rows: [
    ["Unauthorised account access", "MFA and role-based access"],
    ["Fake hospital registration", "Institutional verification"],
    ["Inventory manipulation", "Independent stock confirmation and audit logs"],
    ["Data leakage", "Encryption and tenant isolation"],
    ["Ransomware", "Tested backups and downtime procedures"],
    ["Fraudulent transfer approvals", "Separate authorised approvals"],
    ["API attacks", "Authentication, rate limiting, monitoring"],
    ["Insider threats", "Least-privilege access and auditability"],
    ["Compromised sensors", "Independent monitoring and network isolation"],
    ["System outage", "Hospital fallback procedures"],
  ],
};

export const SECURITY_ARCH = ["Multi-factor authentication", "Role-based permissions", "Secure API authentication", "Encryption in transit & at rest", "Tenant isolation", "Audit trails", "Secure sessions", "Input validation", "Rate limiting", "Vulnerability management", "Backup and recovery", "Independent penetration testing", "Incident monitoring", "Controlled updates"];

export const SAFE_MODE = [
  "Isolate affected integrations",
  "Mark affected inventory as unverified",
  "Suspend automated recommendations",
  "Pause affected transfer approvals",
  "Notify authorised personnel",
  "Require independent stock reconciliation",
  "Escalate to institutional incident teams",
  "Direct hospitals to fallback procedures",
  "Resume only after verified security & operations",
];

export const SWOT = {
  Strengths: ["Meaningful healthcare problem", "Asset-light software model", "Recurring revenue", "Measurable operational benefits", "Regional network effects", "Institutional value proposition", "Social impact", "Integration-first approach"],
  Weaknesses: ["Depends on external inventory data", "Expensive hospital integrations", "Unvalidated willingness to pay", "Complex clinical requirements", "Network cold-start problem", "Long sales cycles", "Limited historical data", "Limited standalone value per centre"],
  Opportunities: ["Hospital network digitisation", "Healthcare supply chain optimisation", "Government integration partnerships", "CSR-funded health projects", "Institutional analytics", "Medical logistics coordination", "Reducing preventable expiry", "Regional redistribution initiatives"],
  Threats: ["Expanding government platforms", "Established BBMS vendors", "Cyberattacks", "Procurement delays", "Restricted API access", "Regulatory change", "Data-sharing concerns", "Liability from bad recommendations", "Insufficient adoption"],
} as const;

export const RISKS: Table = {
  head: ["Risk", "Severity", "Mitigation"],
  rows: [
    ["No authorised API access", "Critical", "Approved institutional data exchange"],
    ["Hospitals refuse data sharing", "Critical", "Formal agreements and restricted access"],
    ["Incorrect inventory", "Critical", "Reconciliation and independent verification"],
    ["Cyberattack", "Critical", "Security controls and downtime procedures"],
    ["Clinical or operational liability", "Critical", "Qualified oversight and formal risk assessment"],
    ["Government introduces similar features", "Critical", "Integration-first partnership strategy"],
    ["Source centre shortages", "Critical", "Mandatory reserve constraints"],
    ["Insufficient participating centres", "High", "Acquire existing hospital networks"],
    ["Long sales cycles", "High", "Pilot-led institutional adoption"],
    ["Low willingness to pay", "High", "Validate budget and demonstrate ROI"],
    ["High integration costs", "High", "Reusable connectors"],
    ["Expensive transportation", "High", "Include marginal transport cost in feasibility"],
    ["Near-expiry transfer failure", "High", "Shelf-life and transport feasibility checks"],
    ["Staff resistance", "High", "Workflow integration and training"],
    ["Poor prediction accuracy", "High", "Start with transparent rules; validate models"],
    ["Limited funding", "High", "Stage-gated pilots and grant funding"],
  ],
};

export const SDGS = [
  { goal: "SDG 3", title: "Good health and well-being", items: ["Better coordination of blood availability", "Timely access to required components", "Stronger operational efficiency"] },
  { goal: "SDG 12", title: "Responsible consumption and production", items: ["Reduce avoidable wastage", "Better use of donated components", "Responsible resource management"] },
];

export const OPS_KPIS: Table = {
  head: ["Operational KPI", "Definition"],
  rows: [
    ["Expiry-related discard rate", "Expired otherwise-usable components vs inventory volume"],
    ["Request fulfilment rate", "Eligible requests fulfilled within the required time"],
    ["Average fulfilment time", "Verified request to confirmed fulfilment"],
    ["Near-expiry utilisation", "Eligible at-risk components used before expiry"],
    ["Transfer success rate", "Approved transfers completed with required checks"],
    ["Stockout frequency", "How often a component is unavailable"],
    ["Reserve violations", "Proposed or actual compromise of approved reserves"],
    ["Cold-chain incident rate", "Documented transport deviations"],
    ["Inventory accuracy", "Actual stock vs system records"],
    ["Staff time saved", "Reduction in external coordination workload"],
  ],
};

export const BIZ_KPIS: Table = {
  head: ["Business KPI", "Measurement"],
  rows: [
    ["MRR / ARR", "Monthly / annual recurring revenue"],
    ["CAC", "Customer acquisition cost"],
    ["LTV", "Customer lifetime value"],
    ["Churn", "Subscription losses"],
    ["Retention", "Renewed customer percentage"],
    ["Pilot conversion", "Pilots converted into paid contracts"],
    ["Contribution margin", "Revenue less variable servicing costs"],
    ["Sales cycle", "Qualified lead to contract"],
    ["Integration cost", "Actual cost of onboarding each institution"],
  ],
};

export const PILOT = [
  { label: "Location", value: "Mumbai & Navi Mumbai" },
  { label: "Centres", value: "3–5" },
  { label: "Duration", value: "~2–3 months" },
  { label: "Mode", value: "Shadow-mode evaluation" },
  { label: "Data", value: "Institution-approved records" },
  { label: "Oversight", value: "Qualified clinical staff" },
];

export const PILOT_BASELINE = ["Expiry-related discard rate", "Stockout frequency", "Request fulfilment rate", "Time spent coordinating transfers", "Number of inter-centre transfers", "Transport expenses", "Inventory reconciliation accuracy"];

export const PILOT_TARGETS = [
  { metric: "Relative expiry reduction", target: "15–25%" },
  { metric: "Median coordination time", target: "−30%" },
  { metric: "Reconciliation accuracy", target: "≥ 95%" },
  { metric: "Unsafe release recommendations", target: "Zero" },
  { metric: "Emergency reserve violations", target: "Zero" },
  { metric: "Mandatory transfer approval", target: "100%" },
];

export const FUNDING = [
  { name: "Product development", amount: 600000, pct: 40 },
  { name: "API integration & cybersecurity", amount: 300000, pct: 20 },
  { name: "Hospital pilot & onboarding", amount: 225000, pct: 15 },
  { name: "Clinical & regulatory", amount: 150000, pct: 10 },
  { name: "Business development", amount: 150000, pct: 10 },
  { name: "Contingency", amount: 75000, pct: 5 },
];

export const FUNDING_SOURCES = ["Government innovation grants", "University incubation programmes", "Startup India opportunities", "Healthcare accelerators", "CSR healthcare funding", "HealthTech angel investors", "Social impact investors", "Strategic hospital partnerships", "Healthcare technology companies"];

export const MVP_SCOPE = [
  { level: "P0", title: "Must have", items: ["Multi-hospital inventory dashboard", "Unit-level synthetic inventory", "Blood request creation", "Expiry risk detection", "Minimum reserve thresholds", "Rule-based redistribution", "Hospital approval workflow", "Transfer status tracking", "Audit logging", "Role-based permissions"] },
  { level: "P1", title: "Strong differentiators", items: ["Feasibility ranking", "What-if simulation", "Geographic visualisation", "Transport cost estimates", "Simulated cold-chain monitoring", "Security Safe Mode", "Baseline vs proposed comparison"] },
  { level: "P2", title: "Optional", items: ["Demand forecasting demo", "IoT sensor prototype", "Barcode shipment ID", "Advanced analytics", "Automated reporting", "Integration adapter demos"] },
  { level: "P3", title: "Future scope", items: ["Authorised government API integration", "Large-scale deployment", "Production logistics partners", "Validated predictive models", "Government procurement", "International expansion"] },
];

export const DISCOVERY_QUESTIONS = [
  "How do you currently identify low blood inventory?",
  "Which components expire most frequently?",
  "How much expiry is potentially preventable?",
  "How often do you transfer blood between centres?",
  "What triggers an inter-centre transfer?",
  "How do you discover eligible external stock?",
  "Who approves blood transfers?",
  "How do you reserve inventory?",
  "What causes the longest coordination delays?",
  "Who arranges transportation?",
  "Who pays for transportation?",
  "Does your software give redistribution recommendations?",
  "Does your software give expiry alerts?",
  "Would you prefer integration over a new standalone website?",
  "What data can you legally share with other centres?",
  "What cybersecurity requirements apply to new software?",
  "Who approves software purchases?",
  "What is your existing software budget?",
  "Would you pay for measurable operational savings?",
  "Would you join a supervised pilot?",
];

export const QA: { q: string; a: string }[] = [
  { q: "Why would hospitals pay when e-RaktKosh already exists?", a: "BloodBridge does not charge for basic blood availability information. Our proposed value lies in demand-aware redistribution, reserve protection, workflow integration and traceable transportation coordination. We would validate whether these capabilities provide sufficient additional value before commercial deployment." },
  { q: "Are you selling donated blood?", a: "No. BloodBridge earns revenue through software subscriptions, integration, licensing and maintenance. Blood processing charges remain governed by applicable regulations. We do not earn commissions on blood." },
  { q: "Who is your first paying customer?", a: "Our target customer is a private or charitable hospital network with multiple eligible blood centres. This lets us establish a connected network through a single institutional relationship. We would not claim a confirmed customer without an actual agreement." },
  { q: "Why ₹5,000 as the average monthly subscription?", a: "It is an initial pricing hypothesis based on intended affordability, service costs and potential operational value. Final pricing depends on hospital budgets, willingness to pay and measured ROI." },
  { q: "Why is this a business rather than an NGO?", a: "BloodBridge delivers social impact while providing operational software services that institutions can pay for. Commercial sustainability lets us maintain infrastructure, provide support and keep improving the system — without selling blood." },
  { q: "Who pays for transportation?", a: "Participating institutions agree on transport responsibility. Initially, hospitals use existing authorised transport or contract approved providers directly. BloodBridge charges only for technology and coordination." },
  { q: "What if only one hospital signs up?", a: "We intend to acquire connected hospital networks rather than isolated facilities. That reduces the cold-start problem and establishes both supply and demand within the network." },
  { q: "What is your break-even point?", a: "At ₹5,000 monthly revenue, ₹1,000 variable cost per centre and ₹2.5 lakh fixed monthly expenses, recurring operating break-even is roughly 63 paying centres." },
  { q: "What if the government introduces the same functionality?", a: "That is a significant risk. Our approach is integration-first: we would offer optimisation, implementation and coordination capabilities to existing institutions rather than compete with public infrastructure." },
  { q: "What if hospitals already have very low wastage?", a: "Those institutions may not need us. We would prioritise hospitals with measurable expiry, shortage or coordination problems." },
  { q: "Your market is only ~₹27 crore. Is this scalable?", a: "₹27 crore is the theoretical domestic subscription market at our assumed price — deliberately conservative. Larger enterprise contracts, international markets and adjacent workflows would need separate validation." },
  { q: "How will you scale without costs rising sharply?", a: "Standardised integrations, automated reporting and multi-facility network contracts. Clinical governance, security and support costs will still rise with scale, and the projections account for that." },
  { q: "Who is liable if something goes wrong?", a: "Licensed professionals remain responsible for clinical suitability, release and transfusion decisions. BloodBridge is responsible for its software and contractual obligations. Formal liability assessment and insurance are required before production." },
  { q: "How will charitable blood centres afford it?", a: "CSR-funded subscriptions, regional network contracts and institutional sponsorships — each requiring confirmed funding." },
  { q: "How can you justify your financial projections?", a: "They are built on transparent assumptions, not historical revenue. Next steps are customer discovery, real pricing conversations and measured pilot outcomes." },
  { q: "Why do you need funding when you already have a website?", a: "A website demonstrates the concept. Production needs secure integrations, workflow validation, institutional onboarding, security assessments, qualified oversight and ongoing support." },
  { q: "What if a blood bank's inventory is inaccurate?", a: "Displayed inventory is a supply signal, not an authorisation. Supplying centres must independently verify stock before reservation and release." },
  { q: "What if a source hospital needs blood after transferring surplus?", a: "Recommendations respect approved reserve thresholds, current reservations and expected local demand. Qualified staff make the final decision." },
  { q: "What if your software gets hacked?", a: "BloodBridge is designed to fail safely: untrusted integrations are isolated, recommendations suspended and hospitals fall back to existing procedures. Controls include access restrictions, audit logs, encryption and tested recovery." },
  { q: "What if a temperature sensor is compromised?", a: "BloodBridge does not control refrigeration equipment. Suspicious readings need independent assessment through approved procedures before staff decide on unit suitability." },
  { q: "Why do you need AI?", a: "The initial system does not depend on AI. Transparent rule-based optimisation addresses the core redistribution problem. Predictive models come only after enough historical data and validation." },
  { q: "Can you guarantee zero blood wastage?", a: "No. Some wastage is unavoidable or required for safety — contaminated, reactive or damaged components. We target potentially preventable expiry of otherwise-eligible components." },
  { q: "What if the transfer costs more than the savings?", a: "Transport cost and feasibility are part of the recommendation. A transfer should not proceed purely to prevent expiry if it creates unacceptable operational or financial consequences." },
  { q: "Can you guarantee patients get blood on time?", a: "No platform can guarantee availability in every situation. BloodBridge aims to improve verified request coordination and feasible use of available inventory without overriding clinical authority." },
  { q: "What makes BloodBridge different from another dashboard?", a: "It focuses on decisions and coordination between institutions: identifying eligible surplus, evaluating verified demand, protecting reserves, ranking feasible transfers and documenting outcomes." },
];

export const PITCH_METRICS: Table = {
  head: ["Metric", "Proposed value"],
  rows: [
    ["Business model", "B2B and B2G SaaS"],
    ["Licensed blood centres in India", "≈ 4,498"],
    ["TAM / SAM", "₹26.99 Cr / ₹9 Cr annually"],
    ["Three-year SOM target", "₹90 lakh ARR"],
    ["Subscriptions", "₹2,999 · ₹6,999 · ₹24,999+ / month"],
    ["Average revenue per centre", "₹5,000 / month"],
    ["Variable cost per centre", "₹1,000 / month"],
    ["Contribution margin", "80%"],
    ["CAC / payback", "₹20,000 / 5 months"],
    ["Contribution LTV / LTV:CAC", "₹1,44,000 / 7.2 : 1"],
    ["Operating break-even", "63 paying centres"],
    ["Customer targets (Y1 · Y2 · Y3)", "25 · 75 · 150 centres"],
    ["Year-3 revenue / operating profit", "₹82.5 L / ₹16.5 L"],
    ["Initial pilot funding ask", "₹15 lakh"],
  ],
};

export const PITCH_60S = [
  "BloodBridge operates on an asset-light B2B and B2G SaaS business model. Our primary customers are hospitals, licensed blood centres, hospital chains and government healthcare networks. We generate revenue through recurring software subscriptions, one-time integration fees, enterprise licences and annual maintenance contracts.",
  "Our proposed subscriptions start at ₹2,999 per month for smaller blood centres, with enterprise plans for multi-hospital networks. With approximately 4,498 licensed blood centres in India, we estimate a theoretical annual subscription market of around ₹27 crore, based on average annual revenue of ₹60,000 per centre.",
  "We intend to begin with a small network in Mumbai, validate reductions in avoidable blood expiry and coordination time, and expand through institutional partnerships. Unlike a marketplace, BloodBridge does not commercialise donated blood or charge commissions on blood transfers.",
  "We monetise the technology that helps healthcare institutions use their existing resources more efficiently, creating a sustainable business aligned with meaningful social impact.",
];

export const STRATEGY = [
  { horizon: "Short term", items: ["Compelling hackathon prototype", "Validate hospital workflows", "Confirm unmet operational needs", "Secure pilot interest", "Transparent matching logic", "Demonstrate security safeguards", "Realistic outcome measures"] },
  { horizon: "Medium term", items: ["Controlled institutional pilots", "Validate willingness to pay", "Reusable integrations", "Annual hospital contracts", "Reliable support processes", "Expand across regional networks"] },
  { horizon: "Long term", items: ["Enterprise network subscriptions", "Validated optimisation", "Public-sector partnerships", "Scalable institutional infrastructure", "Adjacent supply-chain opportunities", "Justified geographic expansion"] },
];

export const ASSESSMENT: Table = {
  head: ["Parameter", "Assessment"],
  rows: [
    ["Problem relevance", "Very high"],
    ["Social impact potential", "High"],
    ["Hackathon potential", "High"],
    ["Technical prototype feasibility", "High"],
    ["Commercial feasibility", "Moderate, unvalidated"],
    ["Revenue sustainability", "Plausible"],
    ["Institutional adoption difficulty", "High"],
    ["Regulatory complexity", "High"],
    ["Data acquisition difficulty", "Very high"],
    ["Competitive differentiation", "Requires validation"],
    ["Network scalability", "Potentially high"],
    ["Long-term profitability", "Possible, conditional"],
  ],
};

export const POSITIONING = [
  "An operational intelligence platform that detects potential shortages and expiry risk.",
  "A redistribution coordination engine that connects verified demand with eligible surplus.",
  "A sustainable institutional software business that monetises healthcare operational efficiency rather than donated blood.",
];

export const REFERENCES: { group: string; links: { label: string; href?: string }[] }[] = [
  {
    group: "Government and regulatory",
    links: [
      { label: "Ministry of Health and Family Welfare", href: "https://www.mohfw.gov.in/" },
      { label: "MoHFW Annual Report 2025–26" },
      { label: "Parliamentary responses on national blood requirement and collection, 2025" },
      { label: "Press Information Bureau", href: "https://www.pib.gov.in/" },
      { label: "Central Drugs Standard Control Organisation", href: "https://cdsco.gov.in/" },
      { label: "National Standards for Blood Centres", href: "https://clinicalestablishments.mohfw.gov.in/sites/default/files/2023-03/1491_0.pdf" },
      { label: "Ministry of Electronics and IT", href: "https://www.meity.gov.in/" },
      { label: "CERT-In", href: "https://www.cert-in.org.in/" },
    ],
  },
  {
    group: "Existing platforms",
    links: [
      { label: "e-RaktKosh", href: "https://eraktkosh.mohfw.gov.in/" },
      { label: "C-DAC", href: "https://www.cdac.in/" },
      { label: "e-BloodBank", href: "https://ebloodbank.gov.in/" },
      { label: "API Setu", href: "https://apisetu.gov.in/" },
      { label: "RAKT", href: "https://rakt.in/" },
      { label: "RAKT API", href: "https://rakt.in/feature/api/" },
    ],
  },
  {
    group: "International and impact",
    links: [
      { label: "World Health Organization", href: "https://www.who.int/" },
      { label: "UN Sustainable Development Goals", href: "https://sdgs.un.org/goals" },
    ],
  },
  {
    group: "Cybersecurity case studies",
    links: [
      { label: "New York Blood Center cyber incident, 2025", href: "https://www.nybce.org/cyber/" },
      { label: "OneBlood ransomware incident, 2024", href: "https://www.oneblood.org/pages/ransomware-details.html" },
    ],
  },
];

/** Table of contents, in page order. */
export const TOC = [
  { id: "summary", label: "Summary" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "model", label: "Business model" },
  { id: "customers", label: "Customers" },
  { id: "revenue", label: "Revenue & pricing" },
  { id: "market", label: "Market size" },
  { id: "costs", label: "Cost structure" },
  { id: "unit-economics", label: "Unit economics" },
  { id: "financials", label: "Financials" },
  { id: "roi", label: "Hospital ROI" },
  { id: "gtm", label: "Go-to-market" },
  { id: "partners", label: "Partnerships" },
  { id: "transport", label: "Transport model" },
  { id: "competition", label: "Competition & moat" },
  { id: "trust", label: "Regulation & security" },
  { id: "swot", label: "SWOT & risks" },
  { id: "impact", label: "Impact & KPIs" },
  { id: "pilot", label: "Pilot & funding" },
  { id: "mvp", label: "MVP scope" },
  { id: "qa", label: "Judge Q&A" },
  { id: "pitch", label: "Pitch & strategy" },
  { id: "references", label: "References" },
] as const;
