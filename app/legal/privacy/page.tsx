export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl">
      <h1 className="text-4xl md:text-5xl font-bold text-slate-50 mb-8 tracking-tight">Privacy Policy</h1>
      <p className="text-slate-500 text-sm mb-8 italic">Last Updated: December 16, 2026</p>
      <div className="prose prose-invert prose-lg text-slate-300 max-w-none">
        
        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">1. Information We Collect</h2>
        <p>Knoxified may collect and process the following information:</p>
        <ul className="list-disc pl-6 space-y-2 mt-4">
          <li>Personal and business contact information</li>
          <li>Account authentication and session data</li>
          <li>AI workflow inputs and outputs</li>
          <li>Call recordings and communication logs</li>
          <li>Automation execution data</li>
          <li>Usage metrics and system activity</li>
          <li>API, webhook, and integration metadata</li>
          <li>Technical diagnostics, device, and browser information</li>
          <li>Phone numbers and the content of calls and text messages handled through the Services</li>
          <li>Conversations with our website chat assistant, including a name or email address if you choose to share one</li>
          <li>Data from third-party accounts you connect, such as Google, as described in Section 3A</li>
        </ul>
        <p className="mt-4">Information may be collected directly from users, through integrations, or automatically through use of the Services.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">2. How We Use Information</h2>
        <p>Information may be used to:</p>
        <ul className="list-disc pl-6 space-y-2 mt-4">
          <li>Provide, operate, and maintain Services</li>
          <li>Process automations, workflows, and AI operations</li>
          <li>Authenticate users and secure accounts</li>
          <li>Monitor usage limits and subscription access</li>
          <li>Improve system reliability, performance, and user experience</li>
          <li>Communicate service updates, security notices, and support information</li>
          <li>Detect abuse, fraud, unauthorized access, or illegal activity</li>
          <li>Comply with legal and contractual obligations</li>
        </ul>
        <p className="mt-4">Knoxified does not sell personal data.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">3. Third-Party Services & Integrations</h2>
        <p>Knoxified may use trusted third-party providers and infrastructure services, including but not limited to:</p>
        <ul className="list-disc pl-6 space-y-2 mt-4">
          <li>Cloud hosting providers</li>
          <li>Authentication providers</li>
          <li>Payment processors</li>
          <li>AI and automation platforms</li>
          <li>Analytics and monitoring services</li>
          <li>Communication and email providers</li>
        </ul>
        <p className="mt-4">Information may be shared only as reasonably necessary for service delivery, security, operations, legal compliance, or integration functionality. A current list of the main providers that process customer data is available on request at <a href="mailto:support@knoxified.org" className="text-cyan-400 hover:text-cyan-300">support@knoxified.org</a>.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">3A. Google User Data</h2>
        <p>If you connect a Google account, Knoxified accesses only the Google data needed for the integrations you enable: Google Calendar (to read your availability and to create or edit events when an appointment is booked) and Gmail (to write and send emails you ask us to send on your behalf). We cannot read your inbox. We use this data only to provide and improve those user-facing features for you. We do not sell it, use it for advertising, or use it to develop or train generalized AI or machine-learning models. Our team does not read it unless you ask us to, it is needed for security or support, or the law requires it. Where a feature needs an AI provider to process the data in order to work, it is sent only for that purpose.</p>
        <p className="mt-4">Knoxified&apos;s use and transfer of information received from Google APIs to any other app adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">Google API Services User Data Policy</a>, including the Limited Use requirements. You can disconnect Google at any time from the Integrations page in your dashboard, or remove Knoxified&apos;s access in your Google Account settings.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">4. Billing & Subscription Processing</h2>
        <p>Subscription payments and billing operations may be processed through third-party payment providers or other authorized billing partners.</p>
        <p className="mt-2">Knoxified does not directly store full payment card information on its systems.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">5. Data Retention</h2>
        <p>Information is retained only for as long as reasonably necessary for operational, security, contractual, legal, analytics, or compliance purposes.</p>
        <p className="mt-2">Certain logs, recordings, workflow metadata, and automation history may be retained temporarily to support debugging, abuse prevention, billing verification, and service reliability.</p>
        <p className="mt-2">Retention periods may vary depending on the nature of the data and the Services used. After an account ends or a paid plan expires, we keep account and usage data for up to 60 days to allow reactivation or export, after which it may be permanently deleted. You can also ask us to delete your data at any time using the contact details in Section 14.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">6. Data Security</h2>
        <p>Knoxified implements reasonable technical and organizational safeguards designed to protect information against unauthorized access, misuse, disclosure, or destruction.</p>
        <p className="mt-2">However, no method of electronic transmission, storage, or processing can be guaranteed to be completely secure.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">7. Client & User Responsibilities</h2>
        <p>Clients and users are responsible for:</p>
        <ul className="list-disc pl-6 space-y-2 mt-4">
          <li>Providing accurate information</li>
          <li>Maintaining account credential security</li>
          <li>Using the Services lawfully</li>
          <li>Informing end users when legally required regarding AI interactions, recordings, automations, or data processing activities</li>
        </ul>
        <p className="mt-4">Users may not use the Services for unlawful, abusive, fraudulent, harmful, or unauthorized activities.</p>
        <p className="mt-2">Knoxified reserves the right to suspend or terminate access for violations of these terms or for activities that threaten platform integrity or security.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">8. AI & Automation Disclaimer</h2>
        <p>Certain Services may involve AI-generated outputs, automated workflows, or third-party integrations.</p>
        <p className="mt-2">Outputs generated by AI systems may not always be accurate, complete, or suitable for every use case. Users are responsible for reviewing and validating outputs before relying on them operationally, legally, financially, or commercially.</p>
        <p className="mt-2">AI assists users with configured workflows. Customers configure their workflows, prompts, criteria, integrations, and communication settings, and remain responsible for all decisions and actions taken through the Services.</p>
        <p className="mt-2">Knoxified is not intended to autonomously determine employment, lending, insurance, healthcare, housing, legal eligibility, or similar regulated decisions about a natural person.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">9. Cookies &amp; Tracking Technologies</h2>
        <p>Our website and dashboard use cookies and similar technologies to operate core functionality, keep you signed in, and understand aggregate usage patterns. This includes Google Tag Manager (which may load analytics tools such as Google Analytics) and our own first-party usage events, such as page views and sign-up steps, recorded against a random identifier stored in a cookie for up to 180 days. We do not currently show a cookie banner. We do not use advertising cookies, and you can block or delete cookies at any time through your browser settings.</p>
        <p className="mt-4">Our website chat assistant stores your conversation, the page you were on, your approximate country and browser details, and any name or email address you choose to share, so we can answer your questions and follow up. Replies are generated by third-party AI model providers. Please do not share sensitive information in the chat.</p>
        <p className="mt-4">If you arrive through a partner or referral link, we store that partner&apos;s referral code and a random visitor identifier in first-party cookies for up to 60 days. If you then create an account, we associate the referral with your account so the referring partner can be credited, any sign-up bonus or discount can be applied, and referral performance can be measured. This cookie contains no personal information, and you can delete it at any time through your browser settings.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">10. International Data Transfers</h2>
        <p>Knoxified operates internationally, and information may be processed or stored in countries other than your own, including where our hosting and infrastructure providers operate. Where required by applicable law, we take reasonable steps to ensure such transfers are subject to appropriate safeguards.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">10A. Nigeria Data Protection Act</h2>
        <p>Knoxified is operated from Nigeria and processes personal data in accordance with the Nigeria Data Protection Act 2023 (NDPA) and its applicable regulations. Where you are located in Nigeria, or where your personal data is processed by Knoxified from Nigeria, you have rights under the NDPA including the right to be informed, the right to access your data, the right to correction, and the right to object to certain processing. You may exercise these rights, or lodge a complaint with the Nigeria Data Protection Commission, by contacting us using the details in Section 14.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">11. Your Privacy Rights</h2>
        <p>Depending on your jurisdiction, you may have rights regarding your personal data, which may include the right to access, correct, delete, or export your data, and to object to or restrict certain processing. To exercise any of these rights, contact us at the email below. We will respond within a reasonable time and in accordance with applicable law.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">12. Children&apos;s Privacy</h2>
        <p>The Services are intended for business use by individuals 18 years of age or older. Knoxified does not knowingly collect personal data from children, and any such data discovered will be deleted.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">13. Changes to This Policy</h2>
        <p>This Privacy Policy may be updated periodically to reflect operational, legal, security, or service changes.</p>
        <p className="mt-2">Continued use of the Services after updates constitutes acceptance of the revised Policy.</p>

        <h2 className="text-2xl font-bold text-slate-50 mt-12 mb-4">14. Contact</h2>
        <p>For privacy, security, or data-related inquiries:</p>
        <p className="mt-2">📧 <a href="mailto:mara.adeyemi@knoxified.org" className="text-cyan-400 hover:text-cyan-300">mara.adeyemi@knoxified.org</a> or <a href="mailto:support@knoxified.org" className="text-cyan-400 hover:text-cyan-300">support@knoxified.org</a></p>

      </div>
    </div>
  )
}
