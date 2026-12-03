// Single source of truth for MIDIS site copy and data.
// All company information below comes from the official MIDIS website (https://www.midis.in).
// Edit this file to change text, services, projects, posts, FAQs and contact details.

export const site = {
  name: "MIDIS",
  tagline: "Innovative solutions for modern challenges",
  description:
    "We deliver innovative solutions to help your startup thrive by strategically building its presence in the market.",
  url: "https://www.midis.in",
  year: 2026,
  email: "hello@midis.in",
  phones: [
    { flag: "🇺🇸", country: "United States", label: "+1 (862) 295-0117", href: "tel:+18622950117" },
    { flag: "🇮🇳", country: "India", label: "+91 97793 20626", href: "tel:+919779320626" },
  ],
  address: "3rd Floor, Bala Ji Tech Tower 2, Phase 8B, Industrial Area, Sector 73, Sahibzada Ajit Singh Nagar, Punjab 160055",
  locations: ["15+ Years Experience", "India", "United States", "Worldwide"],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/officialmidis/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/midismarket/" },
    { label: "YouTube", href: "https://www.youtube.com/@MidisOfficial" },
    { label: "Facebook", href: "https://www.facebook.com/people/Midis/61579354660327/" },
  ],
};

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Service", href: "/service" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Packages", href: "/pricing" },
  { label: "Blog", href: "/blog" },
];

export const allPages = {
  main: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Service", href: "/service" },
    { label: "Work", href: "/work" },
    { label: "Career", href: "/career" },
    { label: "Packages", href: "/pricing" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  cms: [
    { label: "Work Details", href: "/work/ai-chatbot-for-client-b" },
    { label: "Blog Details", href: "/blog/how-midis-is-transforming-businesses-with-smart-digital-growth" },
  ],
  utility: [
    { label: "Style Guide", href: "/style-guide" },
    { label: "Licenses", href: "/licenses" },
    { label: "Changelog", href: "/changelog" },
    { label: "Password", href: "/401" },
    { label: "404", href: "/404" },
    { label: "Coming Soon", href: "/coming-soon" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Instructions", href: "/instructions" },
  ],
};

export const heroStats = [
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

export const heroCopy = "We specialize in accelerating startup growth — building bold, memorable brands with precision, creativity, and impact.";

export const heroTags = ["Building Brands", "Driving Growth", "Growing Beyond Limits", "360° Global Branding"];

export const tickerItems = ["Web Development", "Web Designing", "Graphic Design", "Content Writing", "Video Editing", "YouTube Management", "SEO Optimization", "Google & Meta Ads", "AI Solutions"];

/** Brands listed on midis.in as clients. A logo is shown where the source site has a working logo file. */
export const clients: { name: string; logo?: string; w?: number; h?: number }[] = [
  { name: "Alinkriti", logo: "/assets/clients/alinkriti.svg", w: 4000, h: 1548 },
  { name: "Harvins" },
  { name: "Loyalist Exploration", logo: "/assets/clients/loyalist-exploration.png", w: 875, h: 271 },
  { name: "Mining Discovery" },
];

export const industries = ["E-commerce", "Fintech", "Healthcare", "Education", "SaaS", "D2C"];

export const process = [
  { n: "01", title: "Research & Audit", text: "Dive into your metrics, audience and pain points.", img: "/assets/abstract/process-research.webp" },
  { n: "02", title: "Ideation & Strategy", text: "Frame solutions rooted in your business goals.", img: "/assets/abstract/process-strategy.webp" },
  { n: "03", title: "Design & Develop", text: "Build scalable, flexible and elegant systems.", img: "/assets/abstract/process-develop.webp" },
  { n: "04", title: "Optimize & Scale", text: "Monitor, learn and refine continuously.", img: "/assets/abstract/process-optimize.webp" },
];

export const values = [
  { title: "Experience Across Borders", icon: "users", text: "We've worked with businesses in different corners of the world — we know what works globally." },
  { title: "All-in-One Solutions", icon: "nodes", text: "Design, development, content, ads and AI under one roof — no need to hire five different agencies." },
  { title: "Clear Communication", icon: "bulb", text: "No jargon, just results explained simply. We work alongside you and adjust strategy when the market shifts." },
];

export type Service = {
  n: string; category: string; title: string; count?: number; text: string; tags: string[]; img: string;
};
export const services: Service[] = [
  { n: "01", category: "Core Service", title: "Web Designing", text: "Transform your vision into stunning digital experiences. Our expert designers craft responsive, user-centric interfaces that captivate your audience and elevate your brand's online presence with cutting-edge aesthetics.", tags: ["UI Design", "UX Strategy", "Responsive Design", "Prototyping"], img: "/assets/abstract/service-web-designing.webp" },
  { n: "02", category: "Core Service", title: "Web Development", text: "Build powerful digital solutions with our full-stack development expertise. From concept to deployment, we create robust, scalable, and high-performing websites that drive growth and deliver exceptional user experiences.", tags: ["Frontend", "Backend", "Full Stack", "API Integration"], img: "/assets/abstract/service-web-development.webp" },
  { n: "03", category: "Core Service", title: "SEO Optimization", text: "Dominate search rankings and drive organic traffic with our strategic SEO solutions. We optimize every aspect of your digital presence to increase visibility, engage your target audience, and maximize conversions.", tags: ["On-Page SEO", "Technical SEO", "Content Strategy", "Link Building"], img: "/assets/abstract/service-seo.webp" },
  { n: "04", category: "Core Service", title: "Graphic Designing", text: "Create compelling visual narratives that resonate with your audience. Our creative designers blend artistry with strategy to produce captivating graphics, branding assets, and visual content that sets you apart.", tags: ["Branding", "Logo Design", "Marketing Materials", "Visual Identity"], img: "/assets/abstract/service-graphic.webp" },
  { n: "05", category: "Core Service", title: "Google & Meta Ads", text: "Maximize your advertising ROI with data-driven paid campaigns. Our specialists craft and optimize high-converting ads across Google and Meta platforms.", tags: ["Google Ads", "Facebook Ads", "Campaign Management", "Analytics"], img: "/assets/abstract/service-ads.webp" },
];

/** Options offered in the contact form's service selector on midis.in. */
export const contactServices = ["Web Development", "Graphic Designing", "Digital Marketing", "SEO Optimization", "Social Media Management", "Content Writing", "Brand Identity", "Other"];

export type Work = {
  slug: string; title: string; summary: string; client: string; services: string[]; img: string;
  category: string; period?: string; industry?: string;
  stats: { value: string; label: string }[];
  challenge: string[]; solution: string[]; results: string[]; quote?: { text: string; by: string };
};
export const works: Work[] = [
  {
    slug: "ai-chatbot-for-client-b", title: "AI Chatbot for Client B", img: "/assets/abstract/case-ai-chatbot.webp",
    summary: "From support overload to streamlined, AI-driven customer conversations. Automated 70% of support queries with conversational AI.",
    client: "Client B", services: ["AI Chatbot Development", "Integration"], category: "AI & Automation", industry: "E-commerce",
    stats: [{ value: "~70%", label: "Queries automated" }, { value: "< 30s", label: "Response time" }, { value: "~40%", label: "Support cost savings" }, { value: "+25%", label: "CSAT improvement" }],
    challenge: [
      "Client B, a fast-scaling e-commerce brand, was drowning in repetitive tickets, long wait times and mounting support costs.",
      "Key challenges: a heavy load of refund, status and policy queries; inconsistent response quality across agents; and poor scalability during peak campaigns.",
    ],
    solution: [
      "Discovery & audit — mapped key user journeys, FAQ clusters and support pain points using real ticket data.",
      "Conversation design — crafted flows, tone, fallback paths and escalation rules to feel on-brand and human.",
      "Integration & training — connected the bot with orders, CRM and knowledge base, and trained it on historical logs.",
      "Testing & iteration — launched in phases, monitored analytics and iterated on intents and responses.",
    ],
    results: [
      "An AI chatbot connected to CRM and order systems, with smart handoff to human agents when needed and an analytics dashboard for conversation insights.",
      "Around 70% of queries are now automated, with responses in under 30 seconds, ~40% support cost savings and a 25% CSAT improvement.",
    ],
    quote: { text: "Before Midis built our bot, we were drowning in tickets. Now our team focuses on high-value issues instead of copy-pasting replies.", by: "Support Lead, Client B" },
  },
  {
    slug: "seo-content-for-client-c", title: "SEO & Content for Client C", img: "/assets/abstract/case-seo-content.webp",
    summary: "SEO and content growth that doubled organic traffic in 6 months.",
    client: "Client C", services: ["SEO Optimization", "Content Writing"], category: "SEO & Content",
    stats: [{ value: "+120%", label: "Organic traffic in 6 months" }, { value: "3", label: "Critical pages ranking #1" }],
    challenge: ["Low search visibility and poor content depth."],
    solution: [],
    results: ["Organic traffic grew 120% in 6 months, with three critical pages ranking #1."],
  },
  {
    slug: "branding-revamp-for-client-a", title: "Branding Revamp for Client A", img: "/assets/abstract/case-branding.webp",
    summary: "Redefined visual identity and boosted brand engagement.",
    client: "Client A", services: ["Branding", "Visual Identity"], category: "Brand Identity",
    stats: [],
    challenge: ["Outdated visual language and unclear messaging."],
    solution: [],
    results: ["A new brand system, refreshed digital presence and stronger recall."],
  },
  {
    slug: "generative-ai-for-client-d", title: "Generative AI for Client D", img: "/assets/abstract/case-generative-ai.webp",
    summary: "A new insights engine built on custom generative models.",
    client: "Client D", services: ["Generative AI Consultancy", "Automated Reporting"], category: "AI & Automation",
    stats: [],
    challenge: ["Needed to extract insights from large, fragmented datasets."],
    solution: [],
    results: ["A custom AI model produced real-time insights and automated reporting."],
  },
];

/** The one attributed client quote on midis.in, followed by the four reasons MIDIS says clients give for choosing it. */
export const testimonials: { name: string; role: string; img?: string; quote: string }[] = [
  { name: "Support Lead", role: "Client B, e-commerce brand", quote: "Before Midis built our bot, we were drowning in tickets. Now our team focuses on high-value issues instead of copy-pasting replies." },
  { name: "Global Perspective", role: "What clients tell us", img: "/assets/brand/midis-mark.png", quote: "We understand how people behave online in different cultures, so our strategies adapt — they are not copy-paste." },
  { name: "Return on Investment", role: "What clients tell us", img: "/assets/brand/midis-mark.png", quote: "We don't celebrate likes or impressions. We celebrate leads, sales, and revenue growth." },
  { name: "Real Collaboration", role: "What clients tell us", img: "/assets/brand/midis-mark.png", quote: "We don't disappear after sending a report. We work alongside you, adjusting strategy when the market shifts." },
  { name: "Ideas & Data Balance", role: "What clients tell us", img: "/assets/brand/midis-mark.png", quote: "We love creative campaigns, but numbers keep us grounded." },
];

/** Service groups from midis.in. MIDIS does not publish prices; every package is quoted after a consultation. */
export type Plan = { name: string; note: string; badge?: string; features: string[] };
export const plans: Plan[] = [
  { name: "Digital & Creative", note: "Stunning websites, designs and content that reflect your identity.", features: ["Web Development", "Web Designing", "Graphic Design", "Content Writing", "Video Editing"] },
  { name: "AI & Automation", note: "Real AI in your marketing stack — designed, connected and measured.", badge: "AI at Midis", features: ["ChatGPT Integration", "OpenAI API Integration", "Generative AI Consultancy", "AI Chatbot Development", "AI Lead Capture & Automated Reporting"] },
  { name: "Growth & Marketing", note: "Rank higher, run high-converting ads and scale your online store.", features: ["Search Engine Optimization", "Google & Meta Ads", "YouTube Management", "Email Marketing", "E-Commerce Strategy"] },
];

export const faqs: Record<string, { q: string; a: string }[]> = {
  General: [
    { q: "What services do you offer?", a: "We provide end-to-end creative solutions including UI/UX Design, Branding, Web Development, SEO & Ads, Content Writing, Video Editing, Email Marketing, and Digital Strategy." },
    { q: "How do you approach a new project?", a: "Our process starts with deep research and discovery, followed by strategic planning, creative execution, and rigorous testing — all with clear communication at every step." },
    { q: "Who will be working on my project?", a: "You'll have a dedicated team of senior designers and developers working directly with you throughout the lifecycle." },
    { q: "Do you provide support?", a: "Yes, we offer comprehensive maintenance and support packages to ensure your digital products stay ahead of the curve." },
  ],
  "AI Solutions": [
    { q: "What industries will benefit from AI-driven solutions?", a: "All industries, from eCommerce and healthcare to finance and education, may apply AI to streamline workflows and generate a better customer experience." },
    { q: "Does one require technical knowledge to use AI tools?", a: "Not necessarily. While we do the integration and AI development, your business benefits from AI without any extra frustration." },
    { q: "How do AI chatbots improve customer support?", a: "AI chatbots give customers immediate, personalised answers at any time of day, reducing wait times and raising customer satisfaction." },
  ],
};

export type Post = {
  slug: string; title: string; excerpt: string; category: string; img: string; date: string; read?: string; pullQuote?: string; body: { h: string; p: string[] }[];
};
export const posts: Post[] = [
  {
    slug: "how-midis-is-transforming-businesses-with-smart-digital-growth", title: "How Midis is Transforming Businesses with Smart Digital Growth", category: "Strategy", img: "/assets/abstract/blog-growth.webp", date: "Mar 25, 2026",
    excerpt: "In today's fast-paced digital world, having an online presence is no longer enough — businesses need strategy, creativity, and technology working together.",
    pullQuote: "Digital transformation is no longer optional — it's essential. Businesses that adapt faster win.",
    body: [
      { h: "A results-driven digital partner", p: ["In today's fast-paced digital world, having an online presence is no longer enough — businesses need strategy, creativity, and technology working together. That's exactly where Midis stands out as a results-driven digital partner.", "With a strong focus on innovation and measurable growth, Midis helps startups and established brands build powerful digital ecosystems that convert ideas into real business success."] },
      { h: "Building brands that actually grow", p: ["Midis isn't just another digital agency — it's a growth-focused partner. The company offers end-to-end creative and technical solutions designed to help businesses expand their reach and scale globally.", "From creating visually stunning websites to executing high-converting marketing campaigns, every service is aligned with one goal: real business growth."] },
      { h: "Services that drive real results", p: ["Web Development — Midis builds fast, responsive, and conversion-driven websites that enhance visibility and user experience.", "Graphic Designing — strong branding starts with visuals. Midis crafts premium logos and creative assets that define identity and make brands memorable.", "Digital Marketing — from SEO to paid campaigns, Midis focuses on data-driven marketing strategies that increase traffic and conversions.", "Content Writing — engaging, SEO-optimized content helps businesses connect with their audience and rank higher on search engines."] },
      { h: "Why businesses choose Midis", p: ["Result-driven approach — every project is focused on measurable outcomes: not just design or traffic, but actual business growth.", "End-to-end solutions — from strategy to execution, Midis handles everything under one roof, ensuring consistency and efficiency.", "Advanced tools & innovation — the agency leverages modern technologies, including automation and analytics, to deliver smarter results.", "Transparency & communication — clients are always informed, involved, and aligned with project goals."] },
      { h: "Empowering startups & scaling businesses", p: ["Midis works with startups looking to build their digital presence, businesses aiming to scale revenue, and brands expanding into global markets.", "Their approach combines creative thinking with technical expertise, helping businesses stand out in competitive industries."] },
      { h: "The future of digital growth with Midis", p: ["Digital transformation is no longer optional — it's essential. Businesses that adapt faster win.", "Midis helps companies build strong online identities, reach the right audience, convert traffic into customers, and scale sustainably.", "By combining strategy, design, and technology, Midis ensures that businesses don't just survive — they thrive."] },
    ],
  },
];

export const leaders = [
  { name: "Sagar Bakshi", role: "Managing Director", img: "/assets/team/sagar-bakshi.webp", bio: "Sagar Bakshi is the Managing Director of Midis, where he leads strategy, operations, and digital growth initiatives. With a focus on AI-driven solutions, automation, and brand building, he helps businesses scale smarter and faster while turning complex challenges into clear, actionable strategies." },
  { name: "Gaurav Sharma", role: "CEO & Director", img: "/assets/team/gaurav-sharma.webp", bio: "Gaurav Sharma is the CEO and a Director at Midis, where he drives the company's vision, strategy, and innovation. With deep expertise in digital solutions, branding, marketing, and web development, he ensures that every project delivers measurable results and meaningful impact for clients." },
];

export const team = [
  ...leaders.map(({ name, role, img }) => ({ name, role, img })),
  { name: "Alin Mishra", role: "Shopify Developer", img: "/assets/team/alin-mishra.webp" },
  { name: "Shivani", role: "Frontend Developer", img: "/assets/team/shivani.webp" },
  { name: "Ojaswini Saini", role: "Graphic Designer", img: "/assets/team/ojaswini-saini.webp" },
  { name: "Swayam Gandhi", role: "Backend Developer", img: "/assets/team/swayam-gandhi.webp" },
  { name: "Rahul Gehlot", role: "Graphic Designer", img: "/assets/team/rahul-gehlot.webp" },
  { name: "Navkirat Bhogal", role: "SEO Expert", img: "/assets/team/navkirat-bhogal.webp" },
  { name: "Chanda Angral", role: "Graphic Designer", img: "/assets/team/chanda-angral.webp" },
  { name: "Alok Yadav", role: "Video Editor", img: "/assets/team/alok-yadav.webp" },
];

export const impact = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 25, suffix: "K", label: "Happy Clients" },
];

/** "Why choose MIDIS for your success" list from the midis.in home page. */
export const whyChoose = [
  { n: "01", title: "Proven ROI & Digital Growth" },
  { n: "02", title: "Creative Mastery & Brand Strategy" },
  { n: "03", title: "Technical SEO & Performance" },
  { n: "04", title: "Social Media & Ad Experts" },
];

export const changelog = [
  { version: "v1.3", date: "Dec 3, 2026", notes: ["Site content, logo, team and imagery updated from midis.in", "Packages page replaces fixed-price plans; every package is quoted after a consultation"] },
  { version: "v1.2", date: "Dec 3, 2026", notes: ["Improved mobile navigation animation", "Blog category filtering"] },
  { version: "v1.1", date: "Nov 20, 2026", notes: ["Accessibility improvements to FAQ accordion"] },
  { version: "v1.0", date: "Nov 1, 2026", notes: ["Initial launch of the MIDIS website"] },
];
