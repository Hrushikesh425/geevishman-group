export type InsightSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Insight = {
  slug: string;
  title: string;
  description: string;
  category: string;
  image: string;
  readTime: string;
  updatedAt: string;
  intro: string;
  sectorSlug: string;
  sectorName: string;
  sections: InsightSection[];
};

export const insights: Insight[] = [
  {
    slug: "how-to-choose-a-diversified-business-partner-in-thane",
    title: "How to Choose a Diversified Business Partner in Thane",
    description: "A practical checklist for selecting a partner who can coordinate technology, operations, and delivery across multiple business needs.",
    category: "Business Guidance",
    image: "/sector-images/it.jpg",
    readTime: "5 min read",
    updatedAt: "2026-11-28",
    intro: "Choosing a partner across several sectors is less about finding the widest catalogue and more about finding a team that can translate your goal into a clear plan. Geevishman works across connected business divisions, so we look for clarity, ownership, and fit before scope.",
    sectorSlug: "it",
    sectorName: "IT Sector",
    sections: [
      {
        heading: "Start with the outcome, not the service list",
        paragraphs: [
          "Write down what should be different after the engagement: a faster process, a better customer experience, a reliable supply chain, or a clearer reporting structure. A broad business partner should be able to connect that outcome to the right division instead of selling one isolated service.",
        ],
        bullets: [
          "Define the business problem in plain language.",
          "List the teams and systems that will be affected.",
          "Separate must-have requirements from useful extras.",
        ],
      },
      {
        heading: "Ask how work will be coordinated",
        paragraphs: [
          "Multi-sector projects usually fail at the handoffs. Ask who owns the plan, how decisions are recorded, and what happens when one dependency changes. A dependable partner should be able to explain the coordination model before work begins.",
        ],
      },
      {
        heading: "Look for local accessibility and wider perspective",
        paragraphs: [
          "A Thane-based partner can make conversations, reviews, and site visits easier while still bringing modern methods and wider industry thinking. Use that combination to your advantage: keep communication close, and keep the standards high.",
        ],
      },
      {
        heading: "Make the first step small and specific",
        paragraphs: [
          "Begin with a discovery conversation or a tightly defined pilot. It gives both sides a shared view of the problem and makes the next commitment easier to evaluate.",
        ],
      },
    ],
  },
  {
    slug: "when-to-invest-in-ai-infrastructure",
    title: "When to Invest in AI Infrastructure for Your Business",
    description: "Signals that your systems, data, and workflows are ready for practical AI rather than another disconnected experiment.",
    category: "Technology",
    image: "/sector-images/it.jpg",
    readTime: "6 min read",
    updatedAt: "2026-11-28",
    intro: "AI delivers the most value when it sits on a clear foundation: accessible data, defined workflows, and measurable business questions. The Geevishman IT sector starts with that foundation before recommending models or automation.",
    sectorSlug: "it",
    sectorName: "IT Sector",
    sections: [
      {
        heading: "Your teams repeat the same decisions",
        paragraphs: [
          "If people regularly sort, summarize, classify, or route the same kinds of information, there may be a useful automation opportunity. Map the decision first, then decide whether AI support is appropriate.",
        ],
        bullets: [
          "Identify repetitive tasks with clear inputs and outputs.",
          "Note where a human must review or approve the result.",
          "Choose one workflow where success can be measured.",
        ],
      },
      {
        heading: "Your data is scattered",
        paragraphs: [
          "AI does not fix disconnected systems by itself. Start by agreeing which records matter, where they live, and how quality will be checked. Analytics and data engineering often come before model selection.",
        ],
      },
      {
        heading: "You need secure, maintainable delivery",
        paragraphs: [
          "A pilot is useful only if it can become a dependable part of operations. Discuss access controls, monitoring, deployment, and ownership from the beginning so the solution does not become a one-off tool.",
        ],
      },
      {
        heading: "A good first project is narrow",
        paragraphs: [
          "Pick a workflow with a clear owner and a visible result. A focused discovery engagement can turn that idea into a practical roadmap without overcommitting budget or complexity.",
        ],
      },
    ],
  },
  {
    slug: "printing-and-packaging-checklist-for-growing-brands",
    title: "Printing and Packaging Checklist for Growing Brands",
    description: "How to prepare artwork, materials, approvals, and repeat orders so physical brand materials stay consistent.",
    category: "Printing",
    image: "/sector-images/printing-offset.jpg",
    readTime: "4 min read",
    updatedAt: "2026-11-28",
    intro: "As a brand grows, small inconsistencies become visible quickly. The Geevishman printing and offset sector focuses on production-ready files, agreed references, and repeatable specifications so every batch feels connected.",
    sectorSlug: "printing-offset",
    sectorName: "Printing & Offset Sector",
    sections: [
      {
        heading: "Confirm the purpose before the quantity",
        paragraphs: [
          "A sales kit, retail label, event display, and publications each have different requirements. Clarify where the material will be used, how long it needs to last, and what the viewer should notice first.",
        ],
        bullets: [
          "Finalise size, format, and finishing intent.",
          "Confirm colour references and stock preferences.",
          "Build in time for proof review and correction.",
        ],
      },
      {
        heading: "Prepare artwork for production",
        paragraphs: [
          "Check fonts, image resolution, bleed, margins, and file formats before submission. A short preflight review prevents expensive surprises later.",
        ],
      },
      {
        heading: "Document the repeat order",
        paragraphs: [
          "Keep a record of materials, colours, finishes, and approved proofs. It makes reordering faster and protects brand consistency across batches.",
        ],
      },
    ],
  },
  {
    slug: "building-skill-focused-education-programs",
    title: "Building Skill-Focused Education Programs with Industry Partners",
    description: "A framework for connecting learning outcomes with practical industry needs without losing academic rigour.",
    category: "Education",
    image: "/sector-images/education.jpg",
    readTime: "5 min read",
    updatedAt: "2026-11-28",
    intro: "Effective education programs begin with a clear definition of capability: what a learner should be able to do, explain, and demonstrate. Geevishman approaches education collaborations by connecting curriculum goals with real operating context.",
    sectorSlug: "education",
    sectorName: "Education Sector",
    sections: [
      {
        heading: "Define observable outcomes",
        paragraphs: [
          "Instead of listing topics alone, describe the tasks a learner should complete. This makes assessment fairer and gives teachers, industry mentors, and students the same target.",
        ],
        bullets: [
          "Write outcomes as actions rather than syllabus headings.",
          "Include communication and collaboration where relevant.",
          "Plan how each outcome will be demonstrated.",
        ],
      },
      {
        heading: "Use industry input carefully",
        paragraphs: [
          "Industry partners can offer examples, tools, and project briefs. Academic teams still need to structure progression, assessment, and support so the program remains educational rather than purely promotional.",
        ],
      },
      {
        heading: "Keep the program adaptable",
        paragraphs: [
          "Review content regularly with feedback from learners and mentors. Small updates are easier to manage than a complete redesign, and they help the program stay relevant as tools and roles change.",
        ],
      },
    ],
  },
];

export function getInsight(slug: string) {
  return insights.find((insight) => insight.slug === slug);
}
