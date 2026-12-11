// Single source of truth for Nexora Technologies LLC site copy and data.
// Edit this file to change text, services, projects, posts, FAQs and contact details.

export const site = {
  name: "Nexora Technologies LLC",
  shortName: "Nexora",
  tagline: "Web design & development for a connected future",
  description:
    "Nexora Technologies LLC designs and develops fast, modern websites and web applications that help businesses look premium, earn trust and grow online.",
  url: "https://www.nexoratechnologies.com",
  email: "nexoratechsolutions2026@gmail.com",
  address: "4/1, Prem Nagar, Janakpuri, New Delhi, Delhi 110058",
  locations: ["Web Design", "Web Development", "E-commerce", "Worldwide"],
  socials: [] as { label: string; href: string }[],
};

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Service", href: "/service" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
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
    { label: "Work Details", href: "/work/corporate-business-websites" },
    { label: "Blog Details", href: "/blog/why-your-business-needs-a-fast-modern-website" },
  ],
  utility: [
    { label: "Style Guide", href: "/style-guide" },
    { label: "Licenses", href: "/licenses" },
    { label: "Changelog", href: "/changelog" },
    { label: "Password", href: "/401" },
    { label: "Coming Soon", href: "/coming-soon" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Instructions", href: "/instructions" },
  ],
};

/** Three focus areas shown across the top of the home hero band. */
export const heroFocus = [
  { title: "Web Design", label: "Interfaces people love" },
  { title: "Development", label: "Fast, secure, scalable" },
  { title: "E-commerce", label: "Stores built to sell" },
];

export const heroCopy = "We design and develop modern, high-performing websites and web apps — premium, secure and built for a connected, intelligent future.";

export const heroTags = ["UI/UX Design", "Web Development", "E-commerce", "Web Applications"];

export const tickerItems = ["Web Design", "UI/UX Design", "Web Development", "E-commerce Stores", "Web Applications", "Landing Pages", "CMS Development", "API Integration", "Website Maintenance"];

export const process = [
  { title: "Discover", text: "We learn your business, audience and goals, and audit what you have today.", img: "/assets/abstract/process-research.webp" },
  { title: "Plan & Design", text: "Sitemaps, wireframes and polished UI that reflect your brand.", img: "/assets/abstract/process-strategy.webp" },
  { title: "Develop", text: "Clean, fast, responsive code built on a modern, scalable stack.", img: "/assets/abstract/process-develop.webp" },
  { title: "Launch & Care", text: "Testing, launch and ongoing support to keep your site at its best.", img: "/assets/abstract/process-optimize.webp" },
];

export const values = [
  { title: "Design and Code Under One Roof", icon: "nodes", text: "Designers and developers work side by side, so what you approve is exactly what gets built." },
  { title: "Built for Performance", icon: "bulb", text: "Fast loading, mobile-first and search-friendly from day one — not patched in later." },
  { title: "Clear Communication", icon: "users", text: "No jargon. You always know what we're working on, what's next, and why." },
];

export type Service = {
  category: string; title: string; text: string; tags: string[]; img: string;
};
export const services: Service[] = [
  { category: "Core Service", title: "Web Designing", text: "Transform your vision into a stunning digital experience. We craft responsive, user-centric interfaces that captivate your audience and give your brand a premium online presence.", tags: ["UI Design", "UX Strategy", "Responsive Design", "Prototyping"], img: "/assets/abstract/service-web-designing.webp" },
  { category: "Core Service", title: "Web Development", text: "From concept to deployment, we build robust, scalable, high-performing websites with clean, modern code that is easy to grow and maintain.", tags: ["Frontend", "Backend", "Full Stack", "API Integration"], img: "/assets/abstract/service-web-development.webp" },
  { category: "Core Service", title: "E-commerce Development", text: "Online stores that are fast, secure and built to convert — with smooth checkout, product management and the integrations your business needs.", tags: ["Shopify", "WooCommerce", "Custom Stores", "Payment Integration"], img: "/assets/abstract/service-ads.webp" },
  { category: "Core Service", title: "Web Applications", text: "Custom web apps, dashboards and portals that automate your workflows and give your customers a seamless experience.", tags: ["Custom Web Apps", "Dashboards", "Client Portals", "Cloud Deployment"], img: "/assets/abstract/service-graphic.webp" },
  { category: "Core Service", title: "Maintenance & Optimization", text: "Keep your site secure, fast and up to date. We handle updates, monitoring, speed and technical SEO so you can focus on your business.", tags: ["Speed Optimization", "Technical SEO", "Security Updates", "Ongoing Support"], img: "/assets/abstract/service-seo.webp" },
];

/** Options offered in the contact form's service selector. */
export const contactServices = ["Web Designing", "Web Development", "E-commerce Development", "Web Application", "Landing Page", "Website Redesign", "Maintenance & Support", "Other"];

export type Work = {
  slug: string; title: string; summary: string; client: string; services: string[]; img: string;
  category: string; period?: string; industry?: string;
  stats: { value: string; label: string }[];
  challenge: string[]; solution: string[]; results: string[]; quote?: { text: string; by: string };
};
/** What Nexora builds. Each entry describes a type of project and how we approach it. */
export const works: Work[] = [
  {
    slug: "corporate-business-websites", title: "Corporate & Business Websites", img: "/assets/abstract/case-branding.webp",
    summary: "Premium, fast websites that present your company with confidence and turn visitors into enquiries.",
    client: "Growing companies", services: ["Web Designing", "Web Development"], category: "Websites",
    stats: [],
    challenge: ["Many business websites look dated, load slowly and don't explain clearly what the company does — so visitors leave before they get in touch."],
    solution: [
      "Discovery — we map your services, audience and the questions customers ask before they buy.",
      "Design — a clean, modern interface that reflects your brand and guides visitors to act.",
      "Development — a responsive, fast and secure build with an easy-to-use content editor.",
    ],
    results: ["A website you're proud to share: clear messaging, a premium look, and a simple path from first visit to enquiry."],
  },
  {
    slug: "e-commerce-stores", title: "E-commerce Stores", img: "/assets/abstract/case-seo-content.webp",
    summary: "Online stores designed to sell — fast product pages, smooth checkout and simple management.",
    client: "Retail & D2C brands", services: ["E-commerce Development", "UI/UX Design"], category: "E-commerce",
    stats: [],
    challenge: ["Slow pages, confusing navigation and a clunky checkout cost stores sales every day."],
    solution: [
      "Store structure — categories, filters and search that help shoppers find products quickly.",
      "Conversion-focused design — product pages and checkout built around trust and ease.",
      "Integrations — payments, shipping, inventory and analytics connected and tested.",
    ],
    results: ["A store that's easy to shop and easy to run, ready to grow with your catalogue."],
  },
  {
    slug: "custom-web-applications", title: "Custom Web Applications", img: "/assets/abstract/case-ai-chatbot.webp",
    summary: "Dashboards, portals and internal tools that automate work and give customers a seamless experience.",
    client: "Startups & operations teams", services: ["Web Applications", "API Integration"], category: "Web Apps",
    stats: [],
    challenge: ["Spreadsheets and disconnected tools slow teams down and make it hard to serve customers well."],
    solution: [
      "Workflow mapping — we document how work flows today and where it gets stuck.",
      "Product design — intuitive screens for every role, prototyped and tested before build.",
      "Engineering — secure, scalable code with the APIs and integrations your team relies on.",
    ],
    results: ["A tailored application that saves your team time and grows with your business."],
  },
  {
    slug: "landing-pages-and-redesigns", title: "Landing Pages & Redesigns", img: "/assets/abstract/case-generative-ai.webp",
    summary: "Focused landing pages for launches and campaigns, and redesigns that bring older sites up to date.",
    client: "Product launches & rebrands", services: ["Web Designing", "Website Redesign"], category: "Design",
    stats: [],
    challenge: ["An outdated site or a generic landing page undercuts even the strongest product."],
    solution: [
      "Audit — we review what works on your current site and what holds it back.",
      "Redesign — a modern visual system with clear messaging and strong calls to action.",
      "Rebuild — fast, accessible pages that are easy to update as your business evolves.",
    ],
    results: ["A fresh, high-impact web presence that matches the quality of your product."],
  },
];

/** Principles Nexora works by, shown in the "Why Nexora" section. */
export const testimonials: { name: string; role: string; img?: string; quote: string }[] = [
  { name: "Modern", role: "Contemporary, clean and relevant", img: "/assets/brand/nexora-mark.png", quote: "We build with today's best tools and design trends, so your website feels current and stays easy to evolve." },
  { name: "Premium", role: "High-quality, refined, professional", img: "/assets/brand/nexora-mark.png", quote: "Every pixel and every line of code is crafted with care. Your website should look and feel as good as your business." },
  { name: "Innovative", role: "Forward-thinking and technology-driven", img: "/assets/brand/nexora-mark.png", quote: "We bring smart solutions to everyday problems — from automation to custom features that set you apart." },
  { name: "Trustworthy", role: "Reliable, secure, built for long-term value", img: "/assets/brand/nexora-mark.png", quote: "Secure builds, honest timelines and support after launch. We're a partner you can rely on." },
];

/** Service packages. Every package is quoted after a consultation, so no prices are shown. */
export type Plan = { name: string; note: string; badge?: string; features: string[] };
export const plans: Plan[] = [
  { name: "Design", note: "A premium look and a clear experience that reflects your brand.", features: ["UI/UX Design", "Website Redesign", "Landing Page Design", "Wireframes & Prototypes", "Design Systems"] },
  { name: "Development", note: "Fast, secure and scalable websites and web apps, built to grow.", badge: "Most Popular", features: ["Custom Website Development", "E-commerce Stores", "Web Applications", "CMS Integration", "API & Third-party Integrations"] },
  { name: "Care & Growth", note: "Keep your site fast, secure and improving after launch.", features: ["Website Maintenance", "Speed Optimization", "Technical SEO", "Security & Backups", "Ongoing Support"] },
];

export const faqs: Record<string, { q: string; a: string }[]> = {
  General: [
    { q: "What services do you offer?", a: "We specialise in web design and development: UI/UX design, custom websites, e-commerce stores, web applications, landing pages, redesigns, and ongoing maintenance and optimization." },
    { q: "How do you approach a new project?", a: "Every project starts with discovery. We then plan and design, develop and test, and launch — with clear communication and your feedback at every step." },
    { q: "Who will be working on my project?", a: "A dedicated team of designers and developers works directly with you from the first call through launch and beyond." },
    { q: "Do you provide support after launch?", a: "Yes. We offer maintenance and support packages covering updates, security, backups, speed and improvements." },
  ],
  "Web Development": [
    { q: "Will my website work well on mobile?", a: "Yes. Every site we build is responsive and designed mobile-first, so it looks and works great on phones, tablets and desktops." },
    { q: "Can I update the website content myself?", a: "Absolutely. We set up an easy-to-use content management system and show you how to edit pages, posts and products." },
    { q: "Is my website optimized for search engines?", a: "We build with technical SEO best practices — fast loading, clean structure, metadata and accessibility — so search engines can find and rank your site." },
  ],
};

export type Post = {
  slug: string; title: string; excerpt: string; category: string; img: string; read?: string; pullQuote?: string; body: { h: string; p: string[] }[];
};
export const posts: Post[] = [
  {
    slug: "why-your-business-needs-a-fast-modern-website", title: "Why Your Business Needs a Fast, Modern Website", category: "Web Development", img: "/assets/abstract/blog-growth.webp",
    excerpt: "Your website is often the first impression customers have of your business. Here's why speed, design and reliability matter more than ever.",
    pullQuote: "Your website works for you around the clock. Make sure it represents you well.",
    body: [
      { h: "Your website is your first impression", p: ["Before a customer calls, emails or visits, they almost always look you up online. In those first few seconds they decide whether your business looks credible, professional and worth their time.", "A modern, well-designed website builds that trust instantly. An outdated or slow one quietly sends people to your competitors."] },
      { h: "Speed matters", p: ["Visitors expect pages to load quickly, especially on mobile. Every extra moment of waiting increases the chance they leave.", "At Nexora we build lean, optimized sites — compressed images, clean code and modern hosting — so your pages load fast everywhere."] },
      { h: "Design that guides people to act", p: ["Good design is more than looking nice. Clear layouts, readable typography and obvious calls to action help visitors find what they need and take the next step.", "We design every page around your goals, whether that's an enquiry, a booking or a sale."] },
      { h: "Built to grow with you", p: ["Your business will change, and your website should keep up. We build on flexible, scalable foundations with an easy content editor, so adding pages, products or features is simple.", "With ongoing care — updates, security and performance checks — your site stays healthy long after launch."] },
      { h: "Ready to upgrade?", p: ["If your website no longer reflects the quality of your business, it's time for a change.", "Nexora Technologies designs and develops modern websites and web applications built for a connected, intelligent future. Let's talk about what yours could be."] },
    ],
  },
];

/** Company founder, shown on the About page. Add `img: "/assets/team/<file>.webp"` to show a photo. */
export const founder: { name: string; role: string; img?: string; bio: string } = {
  name: "Dheeraj Gotra",
  role: "Founder",
  bio: "Dheeraj Gotra founded Nexora Technologies LLC to help businesses build a modern, premium presence online. As Founder, Dheeraj leads the company's vision and makes sure every website and web application Nexora delivers is fast, secure and built for long-term value.",
};

export const whyChoose = [
  { title: "Design & Development Under One Roof" },
  { title: "Fast, Secure & Scalable Builds" },
  { title: "Mobile-first, SEO-ready Websites" },
  { title: "Reliable Support After Launch" },
];

export const changelog = [
  { version: "Launch", notes: ["Website rebranded as Nexora Technologies LLC, focused on web design and development", "New logo, brand colours and typography from the Nexora brand guidelines"] },
];
