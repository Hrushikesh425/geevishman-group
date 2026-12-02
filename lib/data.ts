import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Blocks,
  Bot,
  Building2,
  CircleCheck,
  Code2,
  Cog,
  Cpu,
  Factory,
  FileCheck2,
  Globe2,
  GraduationCap,
  HardHat,
  Handshake,
  HeartHandshake,
  Landmark,
  Layers3,
  Lightbulb,
  MapPinned,
  Palette,
  PackageSearch,
  Printer,
  Route,
  School,
  ServerCog,
  Settings2,
  ShoppingBag,
  Sprout,
  Target,
  Truck,
  Users,
  Wrench,
  Workflow,
  Zap,
} from "lucide-react";

export type FaqItem = {
  question: string;
  answer: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  bullets: string[];
  icon: LucideIcon;
};

export type ProcessItem = {
  title: string;
  description: string;
};

export type Sector = {
  slug: string;
  name: string;
  shortDescription: string;
  icon: LucideIcon;
  accent: string;
  softAccent: string;
  image: string;
  heroTitle: string;
  heroDescription: string;
  vision: string;
  mission: string;
  problems: string[];
  problemAnswers: string[];
  services: ServiceItem[];
  audience: string[];
  process: ProcessItem[];
  faqs: FaqItem[];
};

export const sectors: Sector[] = [
  {
    slug: "it",
    name: "IT Sector",
    shortDescription: "AI infrastructure, software engineering, and digital transformation for ambitious organizations.",
    icon: Cpu,
    accent: "#0B3D91",
    softAccent: "#E8F0FF",
    image: "/sector-images/it.jpg",
    heroTitle: "Software Development & IT Solutions for Growing Businesses",
    heroDescription: "We help businesses plan, build, and maintain websites, applications, and practical automation.",
    vision: "To become a trusted technology partner that helps organizations become intelligent, automated, and digitally future-ready.",
    mission: "To deliver secure, scalable, and innovative AI and software solutions that solve real business problems and create measurable value.",
    problems: ["Disconnected systems and manual work", "Slow decision-making caused by scattered data", "Digital products that cannot scale with demand", "Security, reliability, and delivery uncertainty"],
    problemAnswers: ["We map the tools and handoffs involved, then connect the systems that can be integrated without disrupting daily work.", "We start with the decisions your team needs to make, then shape reporting around those questions instead of adding more dashboards.", "We review architecture, hosting, and data flow early so the product can grow without a rebuild at the first sign of demand.", "We agree access, backup, testing, and release responsibilities before development, so reliability is planned rather than assumed."],
    services: [
      {
        title: "Data & AI",
        description: "AI and data work scoped to a specific business problem, with human review where it matters.",
        bullets: ["Practical AI use cases such as document handling and workflow assistance", "Assistants and chatbots scoped to a defined task", "Implementation with clear review and fallback steps"],
        icon: Bot,
      },
      {
        title: "Machine Learning & Computer Vision",
        description: "Models built where the available data actually supports a useful result.",
        bullets: ["Forecasting and classification for defined decisions", "Computer vision for inspection or recognition tasks", "Model evaluation, deployment, and monitoring"],
        icon: Layers3,
      },
      {
        title: "Analytics & Reporting",
        description: "Reporting shaped around the questions your team needs to answer.",
        bullets: ["Dashboards scoped to real decisions", "Reporting built from existing business data", "Data preparation and quality checks"],
        icon: BarChart3,
      },
      {
        title: "IoT & Connected Operations",
        description: "Monitoring and alerting for physical operations where the data is available.",
        bullets: ["Sensor integration for monitored operations", "Alerting and remote visibility", "Maintenance and efficiency pilots"],
        icon: ServerCog,
      },
    ],
    audience: ["Growing businesses", "Operations teams", "Service businesses", "Retail & distribution", "Education providers", "Internal IT teams"],
    process: [
      { title: "Discovery & Strategy", description: "We understand the business, users, and current systems before recommending a build." },
      { title: "Design & Architecture", description: "We agree the main technical decisions and user flows early." },
      { title: "Development", description: "Work is delivered in short, reviewable increments with regular demos." },
      { title: "Testing & QA", description: "We test against agreed scenarios and check performance and security basics." },
      { title: "Deployment & Support", description: "Releases are planned with a rollback path, monitoring, and an agreed support window." },
    ],
    faqs: [
      { question: "What industries do you work with?", answer: "We work with growing businesses across sectors, including retail, services, education, distribution, and internal IT teams. We confirm industry-specific requirements during discovery rather than assuming them." },
      { question: "What is your engagement model?", answer: "We discuss fixed-scope projects and ongoing support arrangements. The recommendation depends on the clarity of the requirement, the internal team, and the delivery risk." },
      { question: "How do you approach data security?", answer: "We agree access, backup, and release responsibilities before work starts. Where a project has specific compliance needs, those are confirmed with your team and relevant advisers." },
      { question: "What technologies do you work with?", answer: "We select technology based on fit, maintainability, and the team that will support it. Common choices include React, Next.js, Node.js, Python, and managed cloud services." },
      { question: "How quickly can you start a project?", answer: "After an introductory conversation, we can usually schedule a discovery discussion within one to two weeks, subject to scope and availability." },
      { question: "Do you provide post-launch support?", answer: "Yes. We offer launch support, monitoring, maintenance, and iterative improvements under an agreed support arrangement." },
      { question: "What makes you different from other IT service providers?", answer: "We focus on small, useful builds, clear written scope, and systems that an internal team can maintain after handover." },
    ],
  },
  {
    slug: "printing-offset",
    name: "Printing & Offset Sector",
    shortDescription: "High-quality print, packaging, and brand production with dependable turnaround.",
    icon: Printer,
    accent: "#A65317",
    softAccent: "#FFF1E8",
    image: "/sector-images/printing-offset.jpg",
    heroTitle: "Premium Printing Solutions for Brands, Businesses & Publishers",
    heroDescription: "From commercial offset runs to standout packaging, we turn brand intent into precise, production-ready experiences.",
    vision: "To be the dependable print partner behind brands that want their physical presence to feel as thoughtful as their digital one.",
    mission: "To deliver consistent color, considered materials, and reliable production coordination at every volume.",
    problems: ["Inconsistent print quality across batches", "Delayed deliveries and fragmented vendor coordination", "Brand materials that do not feel premium", "Complex bulk-print requirements and tight timelines"],
    problemAnswers: ["We agree colour and material references before production, check proofs at defined points, and keep specifications for repeat orders.", "We confirm quantities, finishing, and delivery dates up front, then coordinate production and dispatch in one schedule.", "We match stock, finish, and print method to the brand's positioning, and show physical proofs before the full run.", "We plan the run around the deadline, split work where useful, and flag approval or material risks before they affect dispatch."],
    services: [
      { title: "Offset & Digital Printing", description: "Sharp, consistent production for campaigns, publications, and everyday business materials.", bullets: ["Commercial offset printing", "Short-run digital printing", "Color proofing and quality checks"], icon: Printer },
      { title: "Packaging & Labels", description: "Packaging that protects products and communicates value at the point of choice.", bullets: ["Folding cartons and product labels", "Finishing, lamination, and special stocks", "Barcode and production coordination"], icon: PackageSearch },
      { title: "Brand Collateral", description: "A coherent set of physical touchpoints for teams, customers, and events.", bullets: ["Brochures and catalogs", "Business stationery and sales kits", "Large-format signage and displays"], icon: Blocks },
    ],
    audience: ["Retail", "Education", "Publishing", "Manufacturing", "Corporate offices", "Events & exhibitions"],
    process: [
      { title: "Brief & Material Planning", description: "We clarify the purpose, quantities, finishes, and delivery constraints before production begins." },
      { title: "Artwork & Proofing", description: "Our team checks files, color intent, dimensions, and finishing details with a clear approval loop." },
      { title: "Production", description: "We coordinate the right print method, materials, and production schedule for the job." },
      { title: "Quality Review", description: "Samples and batches are reviewed against the agreed reference before dispatch." },
      { title: "Delivery & Reorder", description: "We coordinate delivery and retain specifications to make repeat orders faster and more consistent." },
    ],
    faqs: [
      { question: "Can you support both small and bulk print runs?", answer: "Yes. We help select the most efficient production method for short runs, recurring campaigns, and larger commercial quantities." },
      { question: "Do you help with artwork preparation?", answer: "We can review supplied artwork, flag production risks, and coordinate design support when files need refinement." },
      { question: "How do you maintain consistency?", answer: "We agree material and color references up front, use proofing checkpoints, and document specifications for repeat orders." },
    ],
  },
  {
    slug: "education",
    name: "Education Sector",
    shortDescription: "Learning environments, skill programs, and digital education tools for the next generation.",
    icon: GraduationCap,
    accent: "#6A3FB7",
    softAccent: "#F2ECFF",
    image: "/sector-images/education.jpg",
    heroTitle: "Empowering Learners Through Quality Education & Digital Learning",
    heroDescription: "We bring together accessible learning experiences, capable educators, and technology that makes progress measurable.",
    vision: "To make meaningful learning more accessible, engaging, and relevant to the world learners are preparing to enter.",
    mission: "To build education programs and platforms that support teachers, empower learners, and connect learning to opportunity.",
    problems: ["Limited access to quality learning", "Outdated teaching methods and content", "Lack of practical digital learning tools", "Low visibility into learner progress and outcomes"],
    problemAnswers: ["We design delivery around learners' location, schedule, and device access rather than assuming classroom-only attendance.", "We review the current curriculum and teaching approach, then update the parts that no longer match how learners work.", "We introduce tools only where they solve a clear teaching or administration problem, with training for the people who will use them.", "We define a small set of progress indicators and make them visible to learners, teachers, and programme owners."],
    services: [
      { title: "Schools & Learning Centers", description: "Structured learning environments designed around strong outcomes and learner confidence.", bullets: ["Academic program support", "Learning operations and administration", "Parent and learner communication"], icon: School },
      { title: "Skill Development", description: "Practical, career-linked learning for students, professionals, and teams.", bullets: ["Industry-aligned curricula", "Trainer and mentor coordination", "Assessment and certification support"], icon: Target },
      { title: "EdTech & LMS Solutions", description: "Digital platforms that make content, assignments, and progress easier to access.", bullets: ["Learning management systems", "Virtual classroom workflows", "Student analytics and content operations"], icon: GraduationCap },
    ],
    audience: ["Students", "Schools", "Colleges", "Training institutes", "Corporates", "Educators & mentors"],
    process: [
      { title: "Understand Learners", description: "We map learner needs, teaching goals, constraints, and the outcomes that matter most." },
      { title: "Design the Program", description: "We shape curriculum, delivery formats, resources, and measurement into one coherent plan." },
      { title: "Enable Delivery", description: "Educators, content, technology, and operations are brought together for a smooth launch." },
      { title: "Measure Progress", description: "We use feedback, assessments, and practical indicators to understand what is working." },
      { title: "Improve Continuously", description: "Programs evolve with learner feedback, industry needs, and emerging tools." },
    ],
    faqs: [
      { question: "Do you work with schools and corporate learning teams?", answer: "Yes. We support schools, colleges, training providers, and organizations building internal capability." },
      { question: "Can you help modernize an existing LMS?", answer: "We can review the current learning experience, improve workflows, and recommend platform or content changes." },
      { question: "How do you keep learning practical?", answer: "We connect content to real tasks, projects, feedback, and measurable outcomes rather than relying only on passive instruction." },
    ],
  },
  {
    slug: "agriculture",
    name: "Agriculture Sector",
    shortDescription: "Modern farming support, agri-inputs, market linkage, and technology-enabled agriculture services.",
    icon: Sprout,
    accent: "#0E9F6E",
    softAccent: "#E6F8F0",
    image: "/sector-images/agriculture.jpg",
    heroTitle: "Modern Agriculture Solutions for Better Yield & Sustainable Growth",
    heroDescription: "We connect farming know-how, supply-chain coordination, and practical technology to help agriculture businesses grow resiliently.",
    vision: "To help create an agriculture ecosystem where better information, inputs, and market access translate into sustainable prosperity.",
    mission: "To support farmers and agri-businesses with dependable resources, efficient coordination, and solutions designed for local realities.",
    problems: ["Low productivity and uncertain input quality", "Unpredictable market access and pricing", "Slow technology adoption", "Inefficiency between farm, warehouse, and buyer"],
    problemAnswers: ["We coordinate input specifications and supplier checks before the season, so quality is discussed before purchase.", "We map the likely buyers and timing for the crop, then plan aggregation and movement around that demand.", "We start with one practical use, such as traceability or demand information, and expand only when the field team can support it.", "We document handoffs between harvest, storage, and transport so responsibility and timing are clear at each stage."],
    services: [
      { title: "Agri-Input Supply", description: "Reliable access to the inputs and supplier coordination needed for productive cycles.", bullets: ["Input sourcing and coordination", "Supplier and quality checks", "Planning around crop calendars"], icon: Sprout },
      { title: "Farm & Supply-Chain Support", description: "Practical operations support from production planning to aggregation and movement.", bullets: ["Farm support and field coordination", "Warehouse and inventory support", "Traceability and logistics planning"], icon: Route },
      { title: "Agri-Tech & Market Linkage", description: "Better data and stronger routes to market for farmers and agri-enterprises.", bullets: ["Technology adoption support", "Buyer and processor coordination", "Demand and market information"], icon: BarChart3 },
    ],
    audience: ["Farmers", "FPOs", "Agri-businesses", "Food processors", "Retailers", "Institutional buyers"],
    process: [
      { title: "Map the Value Chain", description: "We understand the crop, operating geography, stakeholders, and bottlenecks in context." },
      { title: "Plan the Intervention", description: "Inputs, sourcing, technology, storage, and market pathways are coordinated into a practical roadmap." },
      { title: "Enable Field Execution", description: "We coordinate partners and activities with clear ownership and usable operating rhythms." },
      { title: "Track Quality & Flow", description: "We monitor supply, quality, movement, and feedback to catch issues early." },
      { title: "Scale What Works", description: "The model is refined and expanded based on field evidence and stakeholder outcomes." },
    ],
    faqs: [
      { question: "Do you work directly with farmers?", answer: "We can work with farmers, FPOs, agri-businesses, processors, and other ecosystem partners depending on the project." },
      { question: "Can you help with market linkage?", answer: "Yes. We support buyer coordination, demand understanding, and the operational planning needed to move products reliably." },
      { question: "How does technology fit into your agriculture work?", answer: "We focus on practical adoption—visibility, forecasting, traceability, and coordination tools that improve decisions without adding unnecessary complexity." },
    ],
  },
  {
    slug: "import-export",
    name: "Import & Export Sector",
    shortDescription: "Reliable sourcing, trade documentation, supplier coordination, and international business support.",
    icon: Globe2,
    accent: "#087E8B",
    softAccent: "#E6F8FA",
    image: "/sector-images/import-export.jpg",
    heroTitle: "Connecting Businesses to Global Markets with Reliable Trade Solutions",
    heroDescription: "We make cross-border opportunity easier to act on with coordinated sourcing, documentation, and partner communication.",
    vision: "To make international trade more transparent, dependable, and accessible for growing Indian businesses.",
    mission: "To connect buyers, suppliers, and logistics partners through disciplined processes that reduce friction and protect momentum.",
    problems: ["Complex trade processes and unfamiliar requirements", "Unreliable suppliers and inconsistent communication", "Documentation delays and handoff gaps", "Limited access to relevant global markets"],
    problemAnswers: ["We break the requirement into documents, partners, and milestones, and confirm who owns each step before movement starts.", "We qualify suppliers against agreed product and communication criteria, and keep sample and quality follow-up visible.", "We use a document checklist and confirm responsibilities early, so missing items are caught before they block dispatch.", "We assess product, route, and buyer requirements for each opportunity rather than promising a fixed list of markets."],
    services: [
      { title: "Import Sourcing", description: "Supplier discovery and coordination that keeps product, price, and quality expectations aligned.", bullets: ["Supplier identification", "Commercial coordination", "Sample and quality follow-up"], icon: Globe2 },
      { title: "Export Coordination", description: "Structured support for businesses preparing products and documentation for new markets.", bullets: ["Buyer coordination", "Export readiness support", "Shipment and milestone tracking"], icon: Handshake },
      { title: "Documentation & Customs Support", description: "Organized trade paperwork and partner communication for smoother movement.", bullets: ["Documentation checklists", "Customs coordination", "Freight and compliance handoffs"], icon: FileCheck2 },
    ],
    audience: ["Manufacturers", "Retailers", "Wholesalers", "Startups", "Global buyers", "Trading businesses"],
    process: [
      { title: "Clarify the Trade Need", description: "We align on product, market, quantity, commercial terms, and success criteria." },
      { title: "Source & Validate", description: "Potential partners and product requirements are coordinated with clear qualification steps." },
      { title: "Prepare the Movement", description: "Documentation, customs, packaging, freight, and milestone ownership are planned together." },
      { title: "Coordinate Delivery", description: "We keep stakeholders informed as goods move across each handoff." },
      { title: "Review & Improve", description: "Every shipment creates learnings that make the next transaction more predictable." },
    ],
    faqs: [
      { question: "Can you help a first-time exporter?", answer: "Yes. We can help structure the process, clarify partner responsibilities, and coordinate the documentation and logistics conversations required." },
      { question: "Do you provide customs clearance directly?", answer: "We coordinate with relevant customs and freight partners and help keep the documentation handoffs organized." },
      { question: "Which markets do you support?", answer: "We assess the product, route, partner network, and requirements for each opportunity rather than promising a fixed market list." },
    ],
  },
  {
    slug: "shipping-logistics",
    name: "Shipping & Logistics Sector",
    shortDescription: "Freight, transportation, warehousing, and last-mile coordination for dependable supply chains.",
    icon: Truck,
    accent: "#D14D2F",
    softAccent: "#FFF0EC",
    image: "/sector-images/shipping-logistics.jpg",
    heroTitle: "Smart Logistics for Faster, Safer & More Efficient Supply Chains",
    heroDescription: "We connect people, inventory, vehicles, and information so every movement is easier to plan and easier to trust.",
    vision: "To make supply chains more visible, responsive, and resilient for the businesses that keep India moving.",
    mission: "To coordinate reliable logistics journeys with practical planning, responsive communication, and continuous operational improvement.",
    problems: ["Delivery delays and unclear ownership", "Poor visibility across shipments", "High logistics costs and inefficient routes", "Warehouse handoff and inventory issues"],
    problemAnswers: ["We assign a named coordinator for each shipment and record the milestone owner before dispatch.", "We agree which updates the customer needs, how often they are shared, and who responds when a status changes.", "We compare mode, load, and route options against the delivery promise, and explain the trade-offs before booking.", "We document receiving, storage, and dispatch steps so stock movements are confirmed rather than assumed."],
    services: [
      { title: "Freight & Transportation", description: "Movement planning that balances speed, cost, capacity, and reliability.", bullets: ["Freight coordination", "Transporter and route planning", "Milestone and exception updates"], icon: Truck },
      { title: "Warehousing & Inventory", description: "Organized storage and handoffs that keep stock moving with less friction.", bullets: ["Warehouse coordination", "Inventory support", "Dispatch and receiving workflows"], icon: PackageSearch },
      { title: "Last-Mile & Visibility", description: "Customer-facing delivery support with clearer tracking and faster issue resolution.", bullets: ["Last-mile delivery support", "Tracking and status communication", "Returns and exception coordination"], icon: MapPinned },
    ],
    audience: ["E-commerce", "Manufacturing", "Retail", "Agriculture", "Import-export businesses", "Distributors"],
    process: [
      { title: "Understand the Network", description: "We map origin, destination, inventory, constraints, service levels, and key handoffs." },
      { title: "Plan the Route", description: "We coordinate mode, capacity, schedule, documentation, and exception paths." },
      { title: "Move & Monitor", description: "Shipments are tracked through clear updates and responsive partner communication." },
      { title: "Resolve Exceptions", description: "When something changes, we focus on fast options, ownership, and customer impact." },
      { title: "Improve the System", description: "Recurring patterns are reviewed to reduce avoidable cost and delay." },
    ],
    faqs: [
      { question: "Can you coordinate both domestic and cross-border shipments?", answer: "We support domestic movement and coordinate with import-export partners for cross-border requirements." },
      { question: "How do you handle delays?", answer: "We establish milestone ownership, communicate early, and present practical rerouting or recovery options when exceptions occur." },
      { question: "Do you manage warehousing directly?", answer: "We can coordinate warehouse partners and workflows based on the storage, inventory, and dispatch needs of the engagement." },
    ],
  },
  {
    slug: "graphic-design",
    name: "Graphic Design",
    shortDescription: "Brand identity, campaign creative, packaging, print, and digital design support.",
    icon: Palette,
    accent: "#D13C83",
    softAccent: "#FFF0F7",
    image: "/sector-images/graphic-design.jpg",
    heroTitle: "Creative Design That Makes Brands Memorable",
    heroDescription: "We turn positioning into a clear visual system that helps brands look confident, consistent, and ready to grow.",
    vision: "To help ambitious businesses express their value with clarity, warmth, and a visual identity people remember.",
    mission: "To create useful, distinctive design systems that work across digital, print, packaging, and everyday brand moments.",
    problems: ["Weak or unclear brand identity", "Inconsistent visuals across channels", "Low-quality marketing creatives", "Packaging that does not communicate value"],
    problemAnswers: ["We clarify the audience and positioning first, then build a visual system that can be applied consistently.", "We provide a small set of rules and templates that cover the channels your team actually uses.", "We set a minimum production standard for files, formats, and approvals before campaign work begins.", "We design packaging around shelf context and product information, then check print and material constraints early."],
    services: [
      { title: "Logo & Brand Identity", description: "A confident foundation for how your business looks, sounds, and shows up.", bullets: ["Logo systems and guidelines", "Color, type, and visual language", "Brand collateral templates"], icon: Palette },
      { title: "Marketing & Social Creative", description: "Campaign-ready design that keeps attention without losing the brand thread.", bullets: ["Campaign concepts and creatives", "Social media design systems", "Presentation and sales materials"], icon: Zap },
      { title: "Packaging & UI Support", description: "Design that helps products and digital experiences feel clear and considered.", bullets: ["Packaging and print design", "Product labels and launch assets", "UI direction and design support"], icon: Blocks },
    ],
    audience: ["Startups", "Retail brands", "Manufacturers", "Education institutes", "Event companies", "Professional services"],
    process: [
      { title: "Discover the Brand", description: "We understand the business, audience, category, ambition, and practical design needs." },
      { title: "Shape the Direction", description: "We explore concepts and establish a visual route that feels ownable and useful." },
      { title: "Build the System", description: "The selected direction becomes a flexible toolkit for real channels and teams." },
      { title: "Apply & Refine", description: "We produce key assets, test them in context, and refine the details that matter." },
      { title: "Enable the Team", description: "Guidelines and templates help the brand stay consistent after handoff." },
    ],
    faqs: [
      { question: "Can you refresh an existing brand instead of starting over?", answer: "Yes. We can audit what is working, retain useful equity, and modernize the parts that are holding the brand back." },
      { question: "Do you provide final production files?", answer: "Yes. We organize deliverables for the intended print, digital, packaging, or internal-use formats." },
      { question: "Can design and printing be coordinated together?", answer: "Yes. Our group capabilities make it easier to connect creative decisions with real production requirements." },
    ],
  },
  {
    slug: "engineering-contracting",
    name: "Engineering & Contracting",
    shortDescription: "Industrial engineering, fabrication, installation, maintenance, and project execution.",
    icon: HardHat,
    accent: "#B57911",
    softAccent: "#FFF7DE",
    image: "/sector-images/engineering-contracting.jpg",
    heroTitle: "Reliable Engineering & Contracting for Industrial and Commercial Projects",
    heroDescription: "We bring technical coordination, disciplined execution, and practical problem-solving to projects that need to work in the real world.",
    vision: "To be the execution partner clients trust when technical quality, safety, and schedule all matter.",
    mission: "To deliver well-coordinated engineering and contracting work with clear ownership, dependable workmanship, and transparent communication.",
    problems: ["Project delays and unclear execution ownership", "Poor workmanship and rework", "Safety and compliance concerns", "Coordination gaps between technical vendors"],
    problemAnswers: ["We define work packages, interfaces, and the single owner for each decision before execution begins.", "We agree inspection points and acceptance criteria, and record corrections before the next stage starts.", "We ask for the site's safety requirements and confirm supervision, documentation, and insurance responsibilities in writing.", "We map the technical vendors and handoffs, then run a single coordination rhythm for the project."],
    services: [
      { title: "Industrial Engineering", description: "Technical planning and coordination for systems, facilities, and operating environments.", bullets: ["Engineering coordination", "Technical documentation", "Constructability and execution planning"], icon: Cog },
      { title: "Fabrication & Installation", description: "Careful build and installation for components that need to perform under pressure.", bullets: ["Fabrication coordination", "Mechanical and electrical installation", "Site quality checks"], icon: Wrench },
      { title: "Maintenance & Contracting", description: "Responsive support that protects uptime, safety, and asset performance.", bullets: ["Planned maintenance", "Contractor coordination", "Project and handover support"], icon: Settings2 },
    ],
    audience: ["Manufacturing", "Infrastructure", "Commercial buildings", "Industrial plants", "Utilities", "Project developers"],
    process: [
      { title: "Scope & Site Review", description: "We clarify technical requirements, site conditions, stakeholders, and project constraints." },
      { title: "Plan & Coordinate", description: "Drawings, materials, people, dependencies, and safety considerations are sequenced before execution." },
      { title: "Execute on Site", description: "Our teams coordinate work with clear supervision and practical issue resolution." },
      { title: "Inspect & Commission", description: "Quality, safety, testing, and handover requirements are reviewed before completion." },
      { title: "Maintain & Improve", description: "We stay available for maintenance, documentation, and continuous improvement needs." },
    ],
    faqs: [
      { question: "Do you work as a turnkey contractor?", answer: "We can support defined work packages or coordinate broader execution depending on project scope and partner requirements." },
      { question: "How do you manage safety?", answer: "Safety planning, site coordination, documentation, and adherence to project requirements are integrated into delivery rather than treated as an afterthought." },
      { question: "Can you work with an existing engineering team?", answer: "Yes. We regularly coordinate with client, consultant, vendor, and site teams to keep interfaces clear." },
    ],
  },
  {
    slug: "infrastructure",
    name: "Infrastructure",
    shortDescription: "Construction support, civil infrastructure, development projects, and end-to-end coordination.",
    icon: Building2,
    accent: "#315C91",
    softAccent: "#EAF1FA",
    image: "/sector-images/infrastructure.jpg",
    heroTitle: "Building Strong Foundations for Growth-Ready Infrastructure",
    heroDescription: "We coordinate the planning, people, and partners behind infrastructure projects that need to move from intent to dependable reality.",
    vision: "To support infrastructure that is thoughtfully planned, responsibly delivered, and built to serve people for the long term.",
    mission: "To bring clarity, coordination, and execution discipline to construction and development programs across India.",
    problems: ["Poor planning and late scope changes", "Delayed execution and fragmented vendors", "Quality-control gaps on site", "Coordination issues across stakeholders"],
    problemAnswers: ["We establish a delivery baseline and a written change process, so scope changes are visible before they affect the programme.", "We assign owners to interfaces and review dependencies on a fixed cadence, rather than reacting after a delay appears.", "We agree inspection and handover checkpoints, and keep records visible to the owner and site team.", "We maintain a decision log, progress report, and escalation path for every active workstream."],
    services: [
      { title: "Civil Construction Support", description: "Practical site and delivery support for civil works and development programs.", bullets: ["Execution coordination", "Site planning and supervision", "Materials and vendor coordination"], icon: Building2 },
      { title: "Project Management", description: "A clear operating rhythm for timelines, decisions, risks, and accountability.", bullets: ["Program and schedule tracking", "Stakeholder coordination", "Risk and issue management"], icon: Target },
      { title: "Development Coordination", description: "End-to-end support across the interfaces that determine whether projects stay on track.", bullets: ["Planning and consultant coordination", "Quality and handover readiness", "Progress reporting and governance"], icon: Landmark },
    ],
    audience: ["Government projects", "Real estate", "Industrial parks", "Commercial developments", "Institutional campuses", "Infrastructure owners"],
    process: [
      { title: "Set the Delivery Baseline", description: "We align scope, stakeholders, approvals, schedule, and project success measures." },
      { title: "Coordinate the Plan", description: "Work packages, vendors, dependencies, resources, and risks are translated into an actionable plan." },
      { title: "Drive Site Execution", description: "Progress is coordinated through clear ownership, reporting, and timely issue resolution." },
      { title: "Protect Quality", description: "Checks, documentation, and handover requirements are kept visible throughout the build." },
      { title: "Close & Learn", description: "We support handover and capture lessons that improve the next project or phase." },
    ],
    faqs: [
      { question: "Do you support public and private infrastructure projects?", answer: "Yes. We can support government, institutional, industrial, commercial, and real-estate development contexts." },
      { question: "Can you coordinate multiple vendors?", answer: "Vendor and stakeholder coordination is a core part of our approach, with clear responsibilities and progress visibility." },
      { question: "How do you help prevent project delays?", answer: "We surface dependencies early, track decisions and risks, and create a cadence that helps owners act before issues become expensive." },
    ],
  },
];

export const sectorGroups = [
  { title: "Technology & Creative", slugs: ["it", "graphic-design"] },
  { title: "Printing, Engineering & Infrastructure", slugs: ["printing-offset", "engineering-contracting", "infrastructure"] },
  { title: "Education & Agriculture", slugs: ["education", "agriculture"] },
  { title: "Trade & Logistics", slugs: ["import-export", "shipping-logistics"] },
];

export const audienceIcons: LucideIcon[] = [Building2, Users, School, Factory, Globe2, Truck, Palette, Wrench, Landmark, ShoppingBag, HeartHandshake, Handshake];

export const homeBenefits = [
  { title: "One point of coordination", description: "A single team helps connect the people and partners involved in a requirement.", icon: Layers3 },
  { title: "Clear scope before work", description: "We confirm what is included, who does it, and what happens next in writing.", icon: CircleCheck },
  { title: "Local, practical support", description: "Based in Wagle Estate, Thane, with a focus on useful next steps rather than generic promises.", icon: MapPinned },
];

export const groupProcess: ProcessItem[] = [
  { title: "Understand", description: "We understand the client’s goals, challenges, and market context." },
  { title: "Plan", description: "We create a practical roadmap with clear deliverables and timelines." },
  { title: "Execute", description: "Our expert teams deliver using proven processes and modern tools." },
  { title: "Quality Check", description: "Every solution is reviewed for quality, performance, and reliability." },
  { title: "Support & Grow", description: "We provide ongoing support and continuously improve outcomes." },
];

export const values = ["Integrity", "Clarity", "Quality", "Customer Focus", "Teamwork", "Accountability"];

export const whyChooseIT = [
  { title: "Practical scope", description: "We start with the problem, the users, and the constraint, then recommend the smallest useful build.", icon: Target },
  { title: "Clear communication", description: "Decisions, risks, and next steps are written down so non-technical stakeholders can follow the work.", icon: Workflow },
  { title: "Maintainable systems", description: "We favour clear architecture and documented handover over short-term shortcuts.", icon: Settings2 },
  { title: "Local coordination", description: "The team is based in Thane and can meet in person when a project needs it.", icon: MapPinned },
];

export const itEngagements = [
  { title: "Business websites", description: "Marketing sites, content-managed pages, and customer-facing portals.", icon: Code2 },
  { title: "Custom web applications", description: "Internal tools, dashboards, and workflow systems built around a defined process.", icon: ServerCog },
  { title: "Workflow automation", description: "Practical automation for repetitive data entry, approvals, and reporting steps.", icon: Workflow },
  { title: "Reporting & dashboards", description: "Clearer views of business data for teams that need to act on it.", icon: BarChart3 },
  { title: "Systems integration", description: "Connecting tools and data sources where the connection is useful and maintainable.", icon: Globe2 },
  { title: "Ongoing support", description: "Fixes, monitoring, and improvements for systems already in use.", icon: Settings2 },
];

export const itFaqs: FaqItem[] = sectors.find((sector) => sector.slug === "it")?.faqs ?? [];

export function getSector(slug: string) {
  return sectors.find((sector) => sector.slug === slug);
}
