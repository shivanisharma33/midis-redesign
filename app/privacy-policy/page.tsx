import type { Metadata } from "next";
import { DocPage } from "@/components/sections/DocPage";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Midis collects, uses, and safeguards your information when you browse our website or reach out for our services.",
};

// Text from the privacy policy published at https://www.midis.in/privacy-policy
export default function PrivacyPage() {
  return (
    <DocPage
      title="Privacy Policy"
      lead="Learn how Midis collects, uses, and safeguards your information when you browse our website or reach out for our design, development, and digital marketing services."
    >
      <ul>
        <li><strong>No data selling.</strong> We never sell, rent, or trade your personal information to third-party brokers or advertisers.</li>
        <li><strong>Strictly necessary info.</strong> We only collect details you voluntarily provide to discuss projects or schedule consultations.</li>
        <li><strong>Transparent tracking.</strong> Standard analytics (Google Analytics &amp; Meta Pixel) are used solely to measure and improve site performance.</li>
      </ul>

      <h2>01. Overview &amp; scope</h2>
      <p>This Privacy Policy applies to Midis (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), operating the website midis.in. We are a creative and digital marketing agency providing web development, UI/UX design, graphic design, content writing, video editing, SEO optimization, and brand identity solutions.</p>
      <p>This policy outlines our transparent data handling practices. It applies specifically to information gathered when you visit our website, interact with our content, or contact us through our consultation and inquiry forms.</p>

      <h2>02. Information we collect</h2>
      <p>We keep data collection minimal and focused strictly on answering inquiries and delivering agency services.</p>
      <h3>A. Information you voluntarily provide</h3>
      <p>When you fill out our &ldquo;Book a Consultation&rdquo; or contact forms, or when you reach out directly via email or phone, we collect:</p>
      <ul>
        <li>Full name</li>
        <li>Email address</li>
        <li>Phone number</li>
        <li>Requested service / category</li>
        <li>Message and project brief details</li>
      </ul>
      <h3>B. Information collected automatically</h3>
      <p>When you navigate our website, basic technical data may be automatically recorded by our web server and analytics providers:</p>
      <ul>
        <li>Device, browser type, and operating system information</li>
        <li>IP address and approximate geographic location (country/city level)</li>
        <li>Pages viewed, duration of visit, and referring URL paths</li>
      </ul>

      <h2>03. Data we do not collect</h2>
      <p>To ensure complete clarity and protect your personal privacy, our website intentionally avoids extraneous data gathering:</p>
      <ul>
        <li><strong>No account creation.</strong> We do not operate public user accounts, logins, or password databases on this website.</li>
        <li><strong>No online card transactions.</strong> We do not collect credit card numbers, CVVs, or bank credentials on our website. Project billing is handled through direct B2B invoicing.</li>
        <li><strong>No sensitive information.</strong> We never request or process biometric data, government ID numbers, health information, or other sensitive categories.</li>
        <li><strong>No children&apos;s data.</strong> Our agency services are exclusively directed to businesses and adults. We do not knowingly collect information from anyone under 18.</li>
      </ul>

      <h2>04. How we use your information</h2>
      <ul>
        <li><strong>Consultation &amp; inquiry response:</strong> reviewing your project requirements and getting in touch via email or phone to discuss strategy, timelines, and proposals.</li>
        <li><strong>Service delivery &amp; communication:</strong> collaborating with you to execute requested digital marketing, web development, branding, or design deliverables.</li>
        <li><strong>Website optimization:</strong> monitoring site performance, resolving technical errors, and enhancing user navigation.</li>
        <li><strong>Security &amp; abuse prevention:</strong> protecting our website, contact forms, and systems against automated bots, spam submissions, and fraudulent activity.</li>
      </ul>

      <h2>05. Third-party services &amp; integrations</h2>
      <p>To operate our website securely and analyze engagement, we work with select trusted third-party service providers:</p>
      <ul>
        <li><strong>Strapi backend:</strong> when you submit an inquiry form, the payload is transmitted securely to our cloud-hosted Strapi API endpoint so our team can read and respond to your message.</li>
        <li><strong>Google Analytics (gtag.js):</strong> used to track aggregated, non-personally identifiable metrics such as page views, popular content, and average visit duration.</li>
        <li><strong>Meta Pixel:</strong> used to understand campaign performance and measure visits generated from our social outreach.</li>
        <li><strong>External social links:</strong> our site links to our official social media channels (Instagram, LinkedIn, YouTube, Facebook). When you click external links, you become subject to those platforms&apos; privacy terms.</li>
      </ul>

      <h2>06. Cookies &amp; tracking</h2>
      <p>Cookies are small text files placed on your device to ensure smooth site navigation and collect aggregated traffic metrics.</p>
      <p>You can choose to disable or block cookies at any time through your browser settings (Chrome, Safari, Firefox, Edge). Even if you disable cookies, you will still have full access to explore our portfolio and submit inquiries through our forms.</p>

      <h2>07. Data security &amp; retention</h2>
      <p>We employ HTTPS encryption across all web traffic to safeguard the transmission of your inquiry submissions. Access to incoming client inquiries is restricted strictly to authorized team members who require it to respond to your request.</p>
      <p>We keep inquiry records only for as long as is necessary to evaluate the project, complete business discussions, or maintain business correspondence records. If no ongoing relationship is established, data may be periodically cleared.</p>

      <h2>08. Your privacy rights</h2>
      <p>You have the right to maintain control over your personal contact information. At any time, you can:</p>
      <ul>
        <li>Request a copy of the inquiry data we hold about you.</li>
        <li>Request correction of outdated or inaccurate contact details.</li>
        <li>Request that we delete your inquiry records from our database.</li>
      </ul>
      <p>To submit a privacy request, write to us at <a href={`mailto:${site.email}`}>{site.email}</a>. We respond to all verified requests promptly.</p>

      <h2>09. Policy updates</h2>
      <p>We may periodically update this Privacy Policy to reflect modifications in our service offerings, technical infrastructure, or legal requirements. Any modifications will be posted directly on this page.</p>

      <h2>10. Contact us</h2>
      <p>If you have questions regarding this Privacy Policy or wish to exercise your privacy rights, please reach out to our team:</p>
      <ul>
        <li><strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></li>
        {site.phones.map((p) => <li key={p.href}><strong>Phone ({p.country}):</strong> <a href={p.href}>{p.label}</a></li>)}
        <li><strong>Office:</strong> {site.address}</li>
      </ul>
    </DocPage>
  );
}
