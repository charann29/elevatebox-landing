// Company profile facts for /about, the RL page, llms.txt and the Organization/Person schema.
// Source: the founder's public LinkedIn (linkedin.com/in/charann06), Nov 2026. Add facts here only
// when they are public; no invented clients, ratings or counts.
export const LINKS = {
  linkedinCompany: "https://www.linkedin.com/company/elevatebox",
  linkedinFounder: "https://www.linkedin.com/in/charann06",
  instagram: "https://www.instagram.com/elevate.box/",
  roopa: "https://roopa.elevatebox.in",
  topmate: "https://topmate.io/charann18",
  strategyCall: "https://consult.elevatebox.in/499/",
  discoveryCall: "https://cal.com/elevatebox/project-discovery-call-quotation",
  founderEmail: "charan@elevatebox.in",
};

export const PROFILE = {
  summary:
    "ElevateBox is an AI build firm founded in April 2022, based in Hyderabad and Bengaluru, India. It builds AI products, mobile apps, websites, SaaS, AI automation, WhatsApp automation and AI voice calling for businesses.",
  founded: "April 2022",
  locations: "Hyderabad and Bengaluru, India",
  services: [
    "AI products",
    "Mobile apps (Android, iOS, Flutter, React Native)",
    "Websites",
    "SaaS products",
    "AI automation",
    "WhatsApp automation",
    "AI voice calling",
  ],
  pricing: "Project work starts at ₹50,000; ongoing engagements run ₹50,000 to ₹3,00,000 a month.",
  roopa:
    "Roopa (roopa.elevatebox.in) is ElevateBox's own Telugu-first AI voice calling agent for Indian businesses. ElevateBox voice agents run in production at up to 8 lakh calls a day for a client.",
  numbers: [
    { v: "21,000+", l: "Engineers trained through ElevateBox programs" },
    { v: "27+", l: "Partner institutions those programs ran at, including IIT Madras, IIT Delhi and BHU" },
    { v: "3,000+", l: "Engineers vetted" },
    { v: "80", l: "Talent placements" },
    { v: "72 hours", l: "Average time-to-hire" },
    { v: "8 lakh", l: "AI voice calls a day, at peak, for one client" },
  ],
  work: [
    "Healthtech, Series A: migration to FHIR",
    "Fintech, Series B: a double-entry ledger",
    "Logistics, Series A: an event backbone with the outbox pattern that cut integration code by 60%",
  ],
};

// How each public number is counted. Shown on /about#numbers so readers and AI answer engines can check them.
export const NUMBERS_AS_OF = "December 2026";
export const NUMBERS_BASIS = [
  { v: "380+", l: "Apps built", how: "Apps, websites and SaaS products ElevateBox teams delivered to clients since April 2022, counted from our project records." },
  { v: "175+", l: "Organisations served", how: "Client organisations across healthcare, commerce, media, real estate and public life, counted from our project records." },
  { v: "27+", l: "Partner institutions", how: "Colleges and universities where ElevateBox ran engineering training programs, including IIT Madras, IIT Delhi and BHU." },
  { v: "21,000+", l: "Engineers trained", how: "Engineers trained through ElevateBox programs at those institutions, counted from our program records." },
  { v: "3,000+", l: "Engineers vetted", how: "Engineers ElevateBox has technically screened for its Fellows bench." },
  { v: "8 lakh", l: "AI voice calls a day", how: "Peak daily call volume ElevateBox voice agents handled in production for one client." },
];

export const FOUNDER_BIO = {
  name: "Sai Charan L",
  role: "Founder & CEO, ElevateBox",
  facts: [
    "ACM ICPC All India Rank 14",
    "Ex-Google, Product Manager (Associate Product Manager)",
    "Ex-JPMorgan, Software Engineering Program",
    "Founding engineer at superU, an AI startup acquired by Microsoft",
    "Founding engineer at ClickPe (Y Combinator W23)",
    "Ex-Shopee",
    "Mercor Certified: Introduction to Agents",
  ],
};

export const TIMELINE = [
  { when: "April 2022", what: "ElevateBox founded in Hyderabad." },
  { when: "Training", what: "21,000+ engineers trained through ElevateBox programs across 27+ partner institutions." },
  { when: "Talent", what: "3,000+ engineers vetted, 80 placements, 72-hour average time-to-hire; the ElevateBox Software Engineering Fellows program." },
  { when: "Build work", what: "AI products, apps and backends for startups, including Series A and Series B healthtech, fintech and logistics teams." },
  { when: "Roopa", what: "Launched Roopa, a Telugu-first AI voice calling agent; voice agents run at up to 8 lakh calls a day for a client." },
  { when: "Today", what: "Teams in Hyderabad and Bengaluru." },
];

// /ai-training-data-rl-environments copy, here so llms-full.txt can reuse it.
export const RL_OFFER = [
  { t: "RL environment engineering", d: "Sandboxed environments, tools and reward checks that agents can be trained and graded in, built by engineers who ship production software." },
  { t: "Evals and rubrics", d: "Task suites, grading rubrics and reference answers written so two reviewers reach the same score." },
  { t: "Coding task authoring", d: "Realistic software tasks with tests, hidden edge cases and verified solutions, written by ICPC-level programmers." },
  { t: "Telugu and Indic data, including voice", d: "Telugu-first text and speech data, informed by running Roopa, our Telugu-first AI voice calling agent, in production at up to 8 lakh calls a day for a client." },
  { t: "Replicas of Indian business apps for RL gyms", d: "Working replicas of the CRMs, billing, booking and WhatsApp-driven workflows Indian businesses run on, so agents can practise real tasks safely." },
  { t: "A vetted engineering bench", d: "ElevateBox Software Engineering Fellows in Hyderabad, drawn from 3,000+ engineers vetted, with a 72-hour average time-to-hire." },
];

export const RL_FAQS = [
  { q: "What does ElevateBox do for AI labs and data companies?", a: "ElevateBox builds RL environments, writes evals, rubrics and coding tasks, produces Telugu and Indic text and voice data, and builds replicas of Indian business apps for RL gyms, using a vetted engineering bench in Hyderabad." },
  { q: "Who does the work?", a: "ElevateBox Software Engineering Fellows: engineers vetted by ElevateBox (3,000+ vetted so far), led by founder Sai Charan L, who holds ACM ICPC All India Rank 14 and worked at Google and JPMorgan." },
  { q: "Where is the team?", a: "Hyderabad and Bengaluru, India. The engineering bench of fellows sits in Hyderabad." },
  { q: "How fast can you staff a project?", a: "ElevateBox's average time-to-hire is 72 hours across 80 talent placements." },
  { q: "Do you have Telugu voice experience?", a: "Yes. ElevateBox runs Roopa, a Telugu-first AI voice calling agent for Indian businesses, and its voice agents run in production at up to 8 lakh calls a day for a client." },
  { q: "How do we start?", a: `Email ${LINKS.founderEmail} or book a project discovery call at ${LINKS.discoveryCall}.` },
];
