import profileImg from "./assets/images/20250114_100311.jpg";
import project1 from "./assets/images/Screenshot (226).png";
import project2 from "./assets/images/Screenshot (227).png";
import project3 from "./assets/images/Screenshot (228).png";
import project4 from "./assets/images/Screenshot (229).png";

export const PROFILE_IMAGE = profileImg;

export const EXPERIENCE = [
  {
    title: "Founder & Lead Software Engineer",
    company: "CommerceMix Kelgen Enterprises / LeadsKE Ecosystem",
    period: "2018 — PRESENT",
    highlights: [
      "Accomplished a 60–80% reduction in manual sales and lead management tasks through AI-powered workflow automation and CRM pipeline systems using JavaScript, Python, n8n, and API integrations.",
      "Increased email campaign response rates from 0% to 5% by implementing automated email sequences, lead enrichment workflows, and conversion-optimized landing pages using marketing automation and SEO strategies.",
      "Improved lead tracking, campaign analytics, and operational scalability for digital businesses by developing full-stack SaaS platforms with Next.js, MongoDB, Meta Marketing API, and cloud deployment infrastructure.",
    ],
    tags: ["Next.js", "Python", "n8n", "AI Automation", "ATS Optimized"],
    current: true,
  },
  {
    title: "Software Developer & Research Officer",
    company: "Commerce Mix Ltd",
    period: "2018 — 2022",
    highlights: [
      "Accomplished a 40% improvement in operational efficiency through automation of lead generation, reporting, and analytics workflows using JavaScript, Python, and BI dashboard systems.",
      "Reduced manual reporting and data processing time by 60% through development of automated business intelligence and reporting tools using Python and analytics frameworks.",
      "Improved data-driven decision-making across teams by designing internal dashboards and research reporting systems using BI tools, SQL, and automation pipelines.",
    ],
    tags: ["BI Dashboards", "SQL", "Automation", "Analytics"],
  },
  {
    title: "Freelance Software Engineer & Automation Specialist",
    company: "Upwork & Fiverr",
    period: "2016 — PRESENT",
    highlights: [
      "Increased client email campaign response rates from 0% to 5% by developing automated email sequences, portfolio integrations, and optimized lead conversion systems using CRM and marketing automation tools.",
      "Improved website visibility and achieved first-page Google rankings for targeted keywords through SEO optimization, technical SEO improvements, and conversion-focused website development.",
      "Delivered scalable web applications, APIs, chatbot systems, and automation workflows for international clients using Python, JavaScript, REST APIs, and cloud-based deployment solutions.",
    ],
    tags: ["SEO", "Chatbots", "REST APIs", "Cloud Ops"],
  },
];

export const PROJECTS = [
  {
    title: "Leads.TechnicalOrders.Com",
    description: "Full-stack CRM & Marketing Automation Platform. Built lead tracking, pipeline management, and integrated SMS/Email automation. Connected Meta Marketing API for real-time campaign performance analytics.",
    image: project3,
    link: "https://leads.technicaorder.com",
    meta: "SaaS • CRM • Meta API",
  },
  {
    title: "SEO.LeadsKe.Pro",
    description: "Complete SEO Command Center. Handles keyword research, rank tracking, site audits, and competitor analysis to help businesses dominate search rankings in Kenya and beyond.",
    image: project4,
    link: "https://seo-leadske.vercelapp",
    meta: "SEO • Analytics • Rank Tracking",
  },
  {
    title: "Agentic AI & Operations",
    description: "Autonomous AI agents for sales follow-ups, scheduling, and onboarding. Integrated chatbot-to-calendar workflows and deployed on VPS with Docker for maximum scalability.",
    image: project2,
    link: "https://workleadske.vercelapp",
    meta: "AI Agents • n8n • Automation",
  },
  {
    title: "EnrichLeadsKE Data System",
    description: "Lead Enrichment & Data Intelligence system. Developed automated email & phone enrichment pipelines with real-time lead validation and CSV processing APIs.",
    image: project1,
    link: "https://enrichleadske.vercelapp",
    meta: "Data Intelligence • API • Validation",
  },
];

export const TECH_STACK = [
  {
    category: "Languages & Frameworks",
    items: ["Next.js", "React", "Node.js", "Python", "FastAPI", "TypeScript"],
  },
  {
    category: "Backend & Automation",
    items: ["PostgreSQL", "MongoDB", "n8n", "REST APIs", "Webhooks", "SMS/Email Automation"],
  },
  {
    category: "DevOps & Tools",
    items: ["Docker", "Nginx", "VPS Deployment", "SEO Tools", "Meta Graph API", "WhatsApp API"],
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Commerce (Actuarial Science)",
    institution: "Kenyatta University",
    period: "Graduated",
  },
  {
    degree: "KCSE — A- (76 Points)",
    institution: "Gitongu Secondary School",
    period: "Completed",
  },
];
