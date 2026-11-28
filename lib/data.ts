import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Blocks,
  Bot,
  Building2,
  Check,
  CircleCheck,
  Cloud,
  Code2,
  Cog,
  Cpu,
  Database,
  Factory,
  FileCheck2,
  Globe2,
  GraduationCap,
  HardHat,
  Handshake,
  HeartHandshake,
  HeartPulse,
  House,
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
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sprout,
  Target,
  TestTube2,
  Timer,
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
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85",
    heroTitle: "AI-Powered Infrastructure & Scalable Software Solutions",
    heroDescription: "We help businesses modernize, automate, and grow through intelligent technology, enterprise software, and digital innovation.",
    vision: "To become a trusted technology partner that helps organizations become intelligent, automated, and digitally future-ready.",
    mission: "To deliver secure, scalable, and innovative AI and software solutions that solve real business problems and create measurable value.",
    problems: ["Disconnected systems and manual work", "Slow decision-making caused by scattered data", "Digital products that cannot scale with demand", "Security, reliability, and delivery uncertainty"],
    services: [
      {
        title: "Data Science & AI",
        description: "Practical intelligence for better decisions, faster workflows, and differentiated customer experiences.",
        bullets: ["GenAI automation, intelligent chatbots, agents, and MCP servers", "NLP, sentiment analysis, and multi-model orchestration", "N8N workflow automation and rapid AI prototyping"],
        icon: Bot,
      },
      {
        title: "Machine Learning / Deep Learning",
        description: "Purpose-built models that turn operational data into measurable business outcomes.",
        bullets: ["Supervised and unsupervised learning models", "Neural-network architecture and computer vision", "Forecasting, fine-tuning, deployment, and MLOps"],
        icon: Layers3,
      },
      {
        title: "Analytics & Visualization",
        description: "Clear, connected reporting for leaders and teams that need to act with confidence.",
        bullets: ["Power BI and Tableau dashboards", "Real-time analytics and streaming pipelines", "Data warehousing, ETL, and report automation"],
        icon: BarChart3,
      },
      {
        title: "IoT — Internet of Things",
        description: "Connected systems that monitor, predict, and improve physical operations.",
        bullets: ["Sensor integration and device management", "Edge computing and real-time processing", "Predictive maintenance and smart infrastructure"],
        icon: ServerCog,
      },
    ],
    audience: ["Healthcare & Life Sciences", "Financial Services & FinTech", "Retail & E-Commerce", "Manufacturing & Industry 4.0", "Education & EdTech", "Logistics & Supply Chain", "Real Estate & PropTech", "Government & Public Sector"],
    process: [
      { title: "Discovery & Strategy", description: "We understand your business, users, and technical landscape through workshops, stakeholder interviews, and competitive analysis." },
      { title: "Design & Architecture", description: "Our UX designers and architects shape intuitive, scalable, secure systems and validate the major decisions early." },
      { title: "Agile Development", description: "Two-week sprints, continuous delivery, demos, and retrospectives keep progress transparent and adaptable." },
      { title: "Testing & QA", description: "Automated suites, exploratory testing, performance benchmarks, and security reviews run alongside development." },
      { title: "Deployment & Support", description: "We provide monitored releases, zero-downtime practices, and dedicated post-launch support." },
    ],
    faqs: [
      { question: "What industries do you specialize in?", answer: "We work across healthcare, fintech, retail, manufacturing, education, logistics, real estate, and public-sector use cases. Our teams adapt the solution to your operating context rather than forcing a one-size-fits-all product." },
      { question: "What is your engagement model?", answer: "We support discovery engagements, fixed-scope builds, dedicated teams, and ongoing product partnerships. We recommend the model that best matches your goals, delivery risk, and internal capabilities." },
      { question: "How do you ensure data security?", answer: "Security is designed into architecture, access controls, encryption, testing, deployment, and monitoring. We document risks early and align controls to the data sensitivity and compliance needs of the project." },
      { question: "What technologies do you work with?", answer: "Our teams work across modern AI, cloud, frontend, backend, data, mobile, DevOps, and QA ecosystems. We select technology based on fit, maintainability, security, and total cost of ownership." },
      { question: "How quickly can you start a project?", answer: "After an introductory conversation, we can usually schedule a discovery workshop within one to two weeks, subject to scope and team availability." },
      { question: "Do you provide post-launch support?", answer: "Yes. We offer launch support, monitoring, maintenance, iterative improvements, and dedicated retainers so your product continues to perform as the business evolves." },
      { question: "What makes you different from other IT service providers?", answer: "We combine AI-native thinking, full-stack engineering, product design, transparent delivery, and practical business understanding under one accountable team." },
    ],
  },
  {
    slug: "printing-offset",
    name: "Printing & Offset Sector",
    shortDescription: "High-quality print, packaging, and brand production with dependable turnaround.",
    icon: Printer,
    accent: "#A65317",
    softAccent: "#FFF1E8",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=85",
    heroTitle: "Premium Printing Solutions for Brands, Businesses & Publishers",
    heroDescription: "From commercial offset runs to standout packaging, we turn brand intent into precise, production-ready experiences.",
    vision: "To be the dependable print partner behind brands that want their physical presence to feel as thoughtful as their digital one.",
    mission: "To deliver consistent color, considered materials, and reliable production coordination at every volume.",
    problems: ["Inconsistent print quality across batches", "Delayed deliveries and fragmented vendor coordination", "Brand materials that do not feel premium", "Complex bulk-print requirements and tight timelines"],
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
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=85",
    heroTitle: "Empowering Learners Through Quality Education & Digital Learning",
    heroDescription: "We bring together accessible learning experiences, capable educators, and technology that makes progress measurable.",
    vision: "To make meaningful learning more accessible, engaging, and relevant to the world learners are preparing to enter.",
    mission: "To build education programs and platforms that support teachers, empower learners, and connect learning to opportunity.",
    problems: ["Limited access to quality learning", "Outdated teaching methods and content", "Lack of practical digital learning tools", "Low visibility into learner progress and outcomes"],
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
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1400&q=85",
    heroTitle: "Modern Agriculture Solutions for Better Yield & Sustainable Growth",
    heroDescription: "We connect farming know-how, supply-chain coordination, and practical technology to help agriculture businesses grow resiliently.",
    vision: "To help create an agriculture ecosystem where better information, inputs, and market access translate into sustainable prosperity.",
    mission: "To support farmers and agri-businesses with dependable resources, efficient coordination, and solutions designed for local realities.",
    problems: ["Low productivity and uncertain input quality", "Unpredictable market access and pricing", "Slow technology adoption", "Inefficiency between farm, warehouse, and buyer"],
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
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1400&q=85",
    heroTitle: "Connecting Businesses to Global Markets with Reliable Trade Solutions",
    heroDescription: "We make cross-border opportunity easier to act on with coordinated sourcing, documentation, and partner communication.",
    vision: "To make international trade more transparent, dependable, and accessible for growing Indian businesses.",
    mission: "To connect buyers, suppliers, and logistics partners through disciplined processes that reduce friction and protect momentum.",
    problems: ["Complex trade processes and unfamiliar requirements", "Unreliable suppliers and inconsistent communication", "Documentation delays and handoff gaps", "Limited access to relevant global markets"],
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
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85",
    heroTitle: "Smart Logistics for Faster, Safer & More Efficient Supply Chains",
    heroDescription: "We connect people, inventory, vehicles, and information so every movement is easier to plan and easier to trust.",
    vision: "To make supply chains more visible, responsive, and resilient for the businesses that keep India moving.",
    mission: "To coordinate reliable logistics journeys with practical planning, responsive communication, and continuous operational improvement.",
    problems: ["Delivery delays and unclear ownership", "Poor visibility across shipments", "High logistics costs and inefficient routes", "Warehouse handoff and inventory issues"],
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
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=85",
    heroTitle: "Creative Design That Makes Brands Memorable",
    heroDescription: "We turn positioning into a clear visual system that helps brands look confident, consistent, and ready to grow.",
    vision: "To help ambitious businesses express their value with clarity, warmth, and a visual identity people remember.",
    mission: "To create useful, distinctive design systems that work across digital, print, packaging, and everyday brand moments.",
    problems: ["Weak or unclear brand identity", "Inconsistent visuals across channels", "Low-quality marketing creatives", "Packaging that does not communicate value"],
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
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85",
    heroTitle: "Reliable Engineering & Contracting for Industrial and Commercial Projects",
    heroDescription: "We bring technical coordination, disciplined execution, and practical problem-solving to projects that need to work in the real world.",
    vision: "To be the execution partner clients trust when technical quality, safety, and schedule all matter.",
    mission: "To deliver well-coordinated engineering and contracting work with clear ownership, dependable workmanship, and transparent communication.",
    problems: ["Project delays and unclear execution ownership", "Poor workmanship and rework", "Safety and compliance concerns", "Coordination gaps between technical vendors"],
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
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",
    heroTitle: "Building Strong Foundations for Growth-Ready Infrastructure",
    heroDescription: "We coordinate the planning, people, and partners behind infrastructure projects that need to move from intent to dependable reality.",
    vision: "To support infrastructure that is thoughtfully planned, responsibly delivered, and built to serve people for the long term.",
    mission: "To bring clarity, coordination, and execution discipline to construction and development programs across India.",
    problems: ["Poor planning and late scope changes", "Delayed execution and fragmented vendors", "Quality-control gaps on site", "Coordination issues across stakeholders"],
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

export const homeBenefits = [
  { title: "Diversified Expertise", description: "One group with capabilities across multiple industries.", icon: Layers3 },
  { title: "Quality-First Delivery", description: "Consistent standards across every business division.", icon: CircleCheck },
  { title: "Technology-Driven", description: "Modern digital tools and AI-enabled solutions where relevant.", icon: Zap },
  { title: "Customer-Centric", description: "Solutions designed around real business needs.", icon: HeartHandshake },
  { title: "Reliable Execution", description: "Strong planning, coordination, and timely delivery.", icon: Timer },
  { title: "Long-Term Partnership", description: "We grow with our clients, partners, and communities.", icon: Handshake },
];

export const groupProcess: ProcessItem[] = [
  { title: "Understand", description: "We understand the client’s goals, challenges, and market context." },
  { title: "Plan", description: "We create a practical roadmap with clear deliverables and timelines." },
  { title: "Execute", description: "Our expert teams deliver using proven processes and modern tools." },
  { title: "Quality Check", description: "Every solution is reviewed for quality, performance, and reliability." },
  { title: "Support & Grow", description: "We provide ongoing support and continuously improve outcomes." },
];

export const testimonials = [
  { quote: "Geevishman Group understood our business requirement quickly and delivered a reliable solution with excellent communication throughout the project.", name: "Rahul Deshmukh", role: "Business Owner" },
  { quote: "Their team combines technical knowledge with practical business understanding. We received a well-planned and professionally executed solution.", name: "Sneha Patil", role: "Operations Manager" },
  { quote: "From planning to delivery, the experience was smooth and transparent. We look forward to working with them again.", name: "Amit Kulkarni", role: "Director" },
];

export const values = ["Integrity", "Innovation", "Quality", "Customer Focus", "Teamwork", "Sustainability", "Accountability"];

export const leadership = [
  { role: "Founder & Chairman", name: "Mr. Geevishman", description: "Visionary leader focused on building future-ready businesses.", icon: Landmark },
  { role: "Managing Director", name: "Mr. Arjun Mehta", description: "Leads group strategy, operations, and business growth.", icon: Target },
  { role: "Technology Head", name: "Mr. Rohan Shah", description: "Drives AI, software, and digital transformation initiatives.", icon: Cpu },
  { role: "Operations Head", name: "Ms. Ananya Rao", description: "Ensures quality execution across group companies.", icon: Users },
];

export const whyChooseIT = [
  { title: "AI-Native Approach", description: "Every solution is designed with AI capability from the beginning, not added later.", icon: Bot },
  { title: "Full-Stack Mastery", description: "Frontend, backend, mobile, cloud, database, and DevOps expertise under one team.", icon: Code2 },
  { title: "Agile & Transparent", description: "Sprint-based delivery with real-time visibility into progress.", icon: Workflow },
  { title: "Enterprise Security", description: "Secure development practices, encryption, and secure SDLC from day one.", icon: ShieldCheck },
  { title: "Scalable Architecture", description: "Systems designed to handle future growth without major re-engineering.", icon: Cloud },
  { title: "Dedicated Teams", description: "Dedicated engineers, project managers, and QA specialists for each engagement.", icon: Users },
];

export const aiInfrastructureServices: ServiceItem[] = [
  { title: "Data Science & AI", description: "Intelligence layers that automate work, understand language, and help teams make sharper decisions.", bullets: ["GenAI automation, intelligent chatbots, agentic applications, and MCP servers", "Natural language processing and sentiment analysis", "Multi-model orchestration using GPT, Claude, Gemini, and LLaMA", "N8N workflow automation, integrations, and rapid AI prototyping"], icon: Bot },
  { title: "Machine Learning / Deep Learning", description: "Models engineered for prediction, recognition, optimization, and repeatable production use.", bullets: ["Supervised and unsupervised learning models", "Neural-network architecture design and training", "Computer vision and image-recognition systems", "Predictive analytics, demand forecasting, fine-tuning, deployment, and MLOps"], icon: Layers3 },
  { title: "Analytics & Visualization", description: "A trusted view of your business, from operational signals to executive decisions.", bullets: ["Business-intelligence dashboards using Power BI and Tableau", "Real-time data analytics and streaming pipelines", "Custom report generation and automation", "Data warehousing and ETL pipeline design"], icon: BarChart3 },
  { title: "IoT — Internet of Things", description: "Connected physical systems that sense, respond, and continuously improve operations.", bullets: ["IoT sensor integration and device management", "Edge computing and real-time processing", "Smart infrastructure and industrial automation", "Predictive maintenance and remote monitoring"], icon: ServerCog },
];

export const itSoftwareServices: ServiceItem[] = [
  { title: "Quality Assurance & Testing", description: "Confidence at every release through a deliberate, automated quality practice.", bullets: ["Test automation using Selenium, Cypress, and Playwright", "Manual, exploratory, regression, and performance testing", "UI/UX testing, accessibility audits, and release confidence"], icon: TestTube2 },
  { title: "Mobile Application Development", description: "Mobile products that feel native, useful, and ready for real-world adoption.", bullets: ["Native iOS and Android development", "Cross-platform development using React Native and Flutter", "Mobile UI/UX design, prototyping, App Store optimization, and launch strategy"], icon: Smartphone },
  { title: "Enterprise Software Development", description: "Purpose-built systems for revenue, operations, learning, and customer experience.", bullets: ["Sales ERP, CRM, custom software, IVR, and POS systems", "E-commerce, marketplace, e-learning, LMS, live-streaming, and video solutions", "Billing, subscription, cloud-native SaaS, utility bill-payment, WordPress/CMS, and Windows desktop software"], icon: ServerCog },
];

export const techStack = [
  { title: "AI & Machine Learning", items: ["OpenAI GPT-4 / Claude / Gemini", "TensorFlow / PyTorch", "LangChain / LlamaIndex", "Hugging Face", "MLflow / Weights & Biases"], icon: Bot },
  { title: "Cloud & Infrastructure", items: ["AWS: EC2, Lambda, S3, SageMaker", "Microsoft Azure", "Google Cloud Platform", "Docker / Kubernetes", "Terraform / Pulumi"], icon: Cloud },
  { title: "Frontend", items: ["React / Next.js", "Vue.js / Nuxt", "Flutter / React Native", "TypeScript", "Tailwind CSS"], icon: Code2 },
  { title: "Backend", items: ["Node.js / Python / Go", "PostgreSQL / MongoDB", "Redis / Elasticsearch", "GraphQL / gRPC", "N8N / Apache Kafka"], icon: Database },
  { title: "DevOps & Quality", items: ["GitHub Actions / GitLab CI", "Jenkins / ArgoCD", "Selenium / Cypress / Playwright", "Datadog / Grafana", "Sentry / SonarQube"], icon: Settings2 },
];

export const itIndustries = [
  { title: "Healthcare & Life Sciences", description: "HIPAA-conscious EMR systems, AI diagnostics, telemedicine, and clinical analytics.", icon: HeartPulse },
  { title: "Financial Services & FinTech", description: "Payments, fraud detection, regulatory workflows, and digital banking experiences.", icon: Landmark },
  { title: "Retail & E-Commerce", description: "Omnichannel platforms, recommendations, inventory, and POS systems.", icon: ShoppingBag },
  { title: "Manufacturing & Industry 4.0", description: "IoT-driven factories, predictive maintenance, supply-chain optimization, and digital twins.", icon: Factory },
  { title: "Education & EdTech", description: "LMS platforms, AI tutoring, virtual classrooms, and student analytics.", icon: GraduationCap },
  { title: "Logistics & Supply Chain", description: "Fleet management, route optimization, warehouse automation, and tracking.", icon: Route },
  { title: "Real Estate & PropTech", description: "Property management, virtual tours, broker CRM, and investment analytics.", icon: House },
  { title: "Government & Public Sector", description: "Citizen services, e-governance, data analytics, and digital identity systems.", icon: Building2 },
];

export const itFaqs: FaqItem[] = sectors.find((sector) => sector.slug === "it")?.faqs ?? [];

export function getSector(slug: string) {
  return sectors.find((sector) => sector.slug === slug);
}
