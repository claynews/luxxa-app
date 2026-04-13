import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface PolicyData {
  title: string;
  content: string;
}

const policies: Record<string, PolicyData> = {
  terms: {
    title: 'Terms of Service',
    content: `
<h2 class="text-lg font-semibold mt-8 mb-3">1. Acceptance of Terms & Eligibility</h2>
<p>By accessing or using Luxxa ("Platform"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree, you must not use the Platform. You must be at least 18 years of age to create an account or use any services. By using Luxxa, you represent and warrant that you are 18 or older and have the legal capacity to enter into this agreement. We reserve the right to verify your age at any time and to terminate accounts where age requirements are not met.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">2. Description of Services</h2>
<p>Luxxa provides AI-powered content generation services including image generation, video generation, AI chat companions, and character creation tools. All content produced on the Platform is generated entirely by artificial intelligence. No real human models, actors, or performers are involved in content creation. Services may be modified, updated, or discontinued at our discretion.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">3. Account Registration & Security</h2>
<p>You must provide accurate information when creating an account. You are responsible for maintaining the confidentiality of your credentials and for all activity under your account. Notify us immediately at support@luxxa.ai if you suspect unauthorized access. We reserve the right to suspend or terminate accounts that violate these Terms.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">4. LuxxaCoins Virtual Currency</h2>
<p>LuxxaCoins are a virtual currency used exclusively within the Platform. LuxxaCoins have no real-world monetary value and cannot be exchanged for cash, transferred to other users, or redeemed outside the Platform. All LuxxaCoin purchases are final and non-refundable except as required by applicable law. We reserve the right to modify LuxxaCoin pricing and earning rates at any time.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">5. Subscriptions & Billing</h2>
<p>Paid subscriptions renew automatically at the end of each billing cycle. You may cancel at any time, and cancellation takes effect at the end of the current billing period. No prorated refunds are issued for partial billing periods. We may change subscription pricing with 30 days notice. Continued use after a price change constitutes acceptance of the new pricing.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">6. User Content & Intellectual Property</h2>
<p>You retain ownership of content you generate using the Platform, subject to applicable AI-generated content laws. By using the Platform, you grant Luxxa a non-exclusive, worldwide, royalty-free license to use, display, and distribute your generated content for purposes of operating and improving the Platform. You may not claim AI-generated content infringes your copyright against other users who independently generate similar content.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">7. Prohibited Uses</h2>
<p>You may not use the Platform to: generate content depicting minors in any context; create non-consensual deepfake content of real persons; generate content depicting real individuals without their verified consent; engage in any illegal activity; distribute malware or attempt to compromise Platform security; resell or commercially redistribute generated content in bulk without authorization; or circumvent content moderation systems.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">8. DMCA / Copyright Complaints</h2>
<p>If you believe content on the Platform infringes your copyright, submit a DMCA notice to our designated agent at legal@luxxa.ai with: identification of the copyrighted work, identification of the infringing material, your contact information, a good-faith statement, a statement of accuracy under penalty of perjury, and your physical or electronic signature. Counter-notices may be filed within 10 business days.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">9. Dispute Resolution & Binding Arbitration</h2>
<p>Any dispute arising from these Terms or your use of the Platform shall be resolved through binding arbitration administered by JAMS under its Streamlined Arbitration Rules. You agree to waive any right to participate in a class action lawsuit or class-wide arbitration. Arbitration shall take place in Denver, Colorado. You may opt out of this arbitration agreement by sending written notice to legal@luxxa.ai within 30 days of creating your account. Small claims court actions are exempt from this provision.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">10. Limitation of Liability & Disclaimer of Warranty</h2>
<p>THE PLATFORM IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. LUXXA SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF THE PLATFORM. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID TO LUXXA IN THE 12 MONTHS PRECEDING THE CLAIM.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">11. Indemnification</h2>
<p>You agree to indemnify and hold harmless Luxxa, its officers, directors, employees, and agents from any claims, liabilities, damages, or expenses arising from your use of the Platform, your violation of these Terms, or your violation of any third-party rights.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">12. Termination</h2>
<p>We may suspend or terminate your account at any time for violation of these Terms, with or without notice. Upon termination, your right to use the Platform ceases immediately. Any unused LuxxaCoins are forfeited upon termination for cause. Provisions that by their nature should survive termination shall survive, including Sections 9, 10, and 11.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">13. Governing Law</h2>
<p>These Terms are governed by the laws of the State of Colorado, USA, without regard to conflict of law principles. Any litigation not subject to arbitration shall be brought exclusively in the state or federal courts located in Denver, Colorado.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">14. Contact</h2>
<p>For questions about these Terms, contact us at legal@luxxa.ai or write to: Luxxa, Denver, Colorado, USA.</p>
    `,
  },

  privacy: {
    title: 'Privacy Policy',
    content: `
<h2 class="text-lg font-semibold mt-8 mb-3">Information We Collect</h2>
<p>We collect information you provide directly: account details (email, username, display name), payment information processed through Stripe, generated content metadata, chat logs with AI companions, and usage data. We automatically collect device information, IP addresses, browser type, operating system, and interaction data through cookies and similar technologies.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">How We Use Your Information</h2>
<p>We use collected information to: operate and improve the Platform; process transactions; personalize your experience; enforce our Terms of Service and content policies; detect fraud and abuse; communicate service updates; comply with legal obligations; and conduct anonymized analytics.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Information Sharing</h2>
<p>We share information with: Stripe for payment processing; RunPod for AI inference computation; cloud infrastructure providers for hosting; law enforcement when legally required; and service providers bound by confidentiality agreements. We do not sell your personal information to third parties. AI-generated content may be used in anonymized form to improve our models.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Data Retention</h2>
<p>Account data is retained for the duration of your account plus 30 days after deletion. Generated content is retained until you delete it or your account is terminated. Transaction records are retained for 7 years for tax and legal compliance. Usage logs are retained for 90 days.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Cookies & Tracking</h2>
<p>We use essential cookies for authentication and session management, functional cookies for preferences, and analytics cookies to understand Platform usage. You may disable non-essential cookies through your browser settings, though some features may not function correctly.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Your Rights</h2>
<p>You may request access to, correction of, or deletion of your personal data by contacting privacy@luxxa.ai. You may export your generated content at any time through your account settings. We will respond to verified requests within 30 days.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">CCPA Disclosure</h2>
<p>California residents have the right to know what personal information is collected, request deletion, and opt out of the sale of personal information. We do not sell personal information. To exercise CCPA rights, contact privacy@luxxa.ai.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Children's Privacy</h2>
<p>The Platform is not intended for anyone under 18. We do not knowingly collect information from minors. If we discover a minor's account, it will be terminated immediately and all associated data deleted.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">International Transfers</h2>
<p>Your data may be transferred to and processed in the United States. By using the Platform, you consent to this transfer. We implement appropriate safeguards for international data transfers in compliance with applicable laws.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Contact</h2>
<p>For privacy inquiries: privacy@luxxa.ai</p>
    `,
  },

  refunds: {
    title: 'Refund Policy',
    content: `
<h2 class="text-lg font-semibold mt-8 mb-3">LuxxaCoin Purchases</h2>
<p>All LuxxaCoin purchases are final and non-refundable. LuxxaCoins are a virtual currency with no real-world monetary value. Once purchased, LuxxaCoins cannot be converted back to cash, transferred to another user, or redeemed outside the Platform. By completing a LuxxaCoin purchase, you acknowledge and accept this policy.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Subscription Cancellations</h2>
<p>You may cancel your subscription at any time through your account settings. Cancellation takes effect at the end of your current billing period. You will retain access to subscription benefits until the end of the paid period. No prorated refunds are issued for unused portions of a billing cycle. Downgrading to a lower tier follows the same policy.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Billing Error Exceptions</h2>
<p>If you believe you were charged in error (duplicate charge, incorrect amount, or charge after cancellation), you may request a refund within 14 days of the transaction by contacting support@luxxa.ai. Include your account email, transaction date, amount, and a description of the error. We will investigate and respond within 5 business days. Verified billing errors will be refunded to the original payment method within 10 business days.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">How to Request a Refund</h2>
<p>Email support@luxxa.ai with the subject line "Refund Request" and include: your account email address, the transaction ID or date and amount, and the reason for your request. Refund requests outside the billing error window will be reviewed on a case-by-case basis but are not guaranteed.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Chargebacks</h2>
<p>If you initiate a chargeback through your payment provider instead of contacting us first, your account may be suspended pending investigation. We encourage you to contact support@luxxa.ai before disputing charges with your bank.</p>
    `,
  },

  'prohibited-content': {
    title: 'Prohibited Content Policy',
    content: `
<h2 class="text-lg font-semibold mt-8 mb-3">Zero Tolerance Policy</h2>
<p>Luxxa maintains an absolute zero-tolerance policy for the following categories of content. Violations result in immediate account termination, forfeiture of all LuxxaCoins and subscription benefits, and referral to law enforcement where applicable.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Strictly Prohibited Content</h2>
<ul class="list-disc pl-6 space-y-2 mt-2">
  <li><strong>Minor-depicting content:</strong> Any AI-generated content depicting, suggesting, or implying minors in any sexual, suggestive, or exploitative context. This includes characters described as, appearing as, or implied to be under 18 years of age.</li>
  <li><strong>Non-consensual content / Deepfakes:</strong> Content depicting non-consensual sexual activity, or realistic depictions of real, identifiable persons created without their verified consent, including revenge imagery and deepfakes.</li>
  <li><strong>Real persons without consent:</strong> Generating sexual or intimate content featuring real, identifiable individuals (celebrities, public figures, private individuals) without documented consent.</li>
  <li><strong>Extreme violence:</strong> Content depicting gratuitous torture, gore, mutilation, or violence intended to shock or glorify harm.</li>
  <li><strong>Illegal activities:</strong> Content that promotes, facilitates, or depicts illegal activities including drug manufacturing, weapons creation, terrorism, or human trafficking.</li>
  <li><strong>Self-harm & suicide:</strong> Content that promotes, encourages, or provides instructions for self-harm or suicide.</li>
  <li><strong>Bestiality:</strong> Any content depicting sexual acts involving animals.</li>
</ul>

<h2 class="text-lg font-semibold mt-8 mb-3">Enforcement</h2>
<p>Content is screened through automated AI detection systems before and after publication. Flagged content is reviewed by trained human moderators. First violations of non-zero-tolerance policies result in content removal and a warning. Violations of zero-tolerance policies (minors, non-consensual content) result in immediate permanent ban. We cooperate fully with law enforcement and report all suspected CSAM to NCMEC.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Reporting</h2>
<p>Report prohibited content to trust@luxxa.ai or use the in-app report button. All reports are reviewed within 24 hours.</p>
    `,
  },

  'content-removal': {
    title: 'Content Removal Policy',
    content: `
<h2 class="text-lg font-semibold mt-8 mb-3">Reporting Content for Removal</h2>
<p>If you encounter content on Luxxa that you believe violates our policies, you may report it through the in-app report button on any piece of content, or by emailing trust@luxxa.ai with a description and link to the content. You do not need to be a registered user to file a report.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Review Process</h2>
<p>All removal reports are reviewed within 24 hours of receipt. Content that clearly violates our Prohibited Content Policy is removed immediately upon detection. Borderline cases are escalated to senior moderators for review within 48 hours. The content creator is notified of removal and the specific policy violated, except in cases involving illegal content where notification may be withheld for law enforcement purposes.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Appeals</h2>
<p>If your content was removed and you believe the decision was made in error, you may submit an appeal within 14 days to appeals@luxxa.ai. Include your account email, the content in question, and your reasoning. Appeals are reviewed by a different moderator than the one who made the original decision. You will receive a response within 7 business days. Appeal decisions are final.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">DMCA Takedown Requests</h2>
<p>Copyright holders may submit DMCA takedown notices to legal@luxxa.ai. Notices must include: identification of the copyrighted work, the infringing material's location on the Platform, your contact information, a statement of good faith, accuracy under penalty of perjury, and your signature. We process valid DMCA notices within 48 hours. Counter-notices may be submitted within 10 business days of removal.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Repeat Infringers</h2>
<p>Accounts that receive three or more valid content removal actions within a 12-month period will be permanently terminated under our repeat infringer policy.</p>
    `,
  },

  'content-moderation': {
    title: 'Content Moderation Policy',
    content: `
<h2 class="text-lg font-semibold mt-8 mb-3">Our Approach</h2>
<p>Luxxa employs a multi-layered content moderation system combining automated AI screening with trained human review. Our goal is to prevent prohibited content from appearing on the Platform while respecting the creative freedom of our users within lawful boundaries.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Automated AI Screening</h2>
<p>All generated content passes through automated classification systems before being made available. These systems detect potential violations including minor-depicting content, non-consensual imagery, and other prohibited categories. Content flagged by automated systems is withheld from publication and queued for human review. We continuously update our detection models to improve accuracy and reduce false positives.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Human Review</h2>
<p>Trained moderators review all content flagged by automated systems, user reports, and a random sample of published content. Moderators receive regular training on our policies, legal requirements, and emerging threats. All moderators are 18+ and receive mental health support resources. Moderation decisions are documented and auditable.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Transparency</h2>
<p>We publish quarterly transparency reports detailing: the volume of content moderated, categories of violations detected, enforcement actions taken, appeal outcomes, and law enforcement requests received. These reports are available on our website.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">User Reporting</h2>
<p>Every piece of content on Luxxa has a report button. Reports can be submitted anonymously. We acknowledge all reports within 24 hours and provide a resolution within 48 hours. Abuse of the reporting system (false or malicious reports) may result in account action.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Prompt-Level Filtering</h2>
<p>Text prompts used for generation are screened in real time for prohibited terms and intent. Prompts that attempt to generate prohibited content are blocked before reaching the generation pipeline. Users who repeatedly attempt to bypass prompt filters are subject to account suspension.</p>
    `,
  },

  screening: {
    title: 'Content Screening Procedures',
    content: `
<h2 class="text-lg font-semibold mt-8 mb-3">Pre-Publication Automated Checks</h2>
<p>Before any AI-generated content is stored or displayed, it passes through a multi-stage automated screening pipeline. Stage one analyzes the text prompt for prohibited terms, intent patterns, and known evasion techniques. Stage two analyzes the generated output using image and video classification models trained to detect prohibited content categories. Content that fails either stage is blocked from publication and logged for review.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Post-Publication Monitoring</h2>
<p>Published content is subject to ongoing monitoring. Our systems periodically re-scan published content as our detection models improve. User reports trigger immediate re-review. Content that is re-classified as violating is removed and the creator is notified. We retain logs of all screening decisions for audit purposes.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Flagging System</h2>
<p>Content is assigned a risk score from our automated systems. Low-risk content is published immediately. Medium-risk content is published but flagged for priority human review within 24 hours. High-risk content is withheld from publication pending human review. Critical-risk content (suspected CSAM or illegal material) is immediately quarantined, reported to NCMEC and law enforcement, and the associated account is suspended.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Human Review Escalation</h2>
<p>Content escalated to human review is assessed by trained moderators within 24 hours for high-risk items and 48 hours for medium-risk items. Moderators evaluate content against our Prohibited Content Policy and applicable law. Decisions are recorded with reasoning. Moderators may escalate to senior staff or legal counsel for ambiguous cases. All moderators complete quarterly training on evolving threats and policy updates.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Model Updates</h2>
<p>Our screening models are retrained regularly to address emerging evasion techniques, new content categories, and improvements in detection accuracy. We collaborate with industry organizations to share threat intelligence and best practices.</p>
    `,
  },

  complaints: {
    title: 'Complaints Procedure',
    content: `
<h2 class="text-lg font-semibold mt-8 mb-3">How to File a Complaint</h2>
<p>You may file a complaint about any aspect of the Luxxa Platform by emailing support@luxxa.ai with the subject line "Formal Complaint." Your complaint should include: your account email (if applicable), a clear description of the issue, any relevant screenshots or evidence, and the resolution you are seeking. You may also submit complaints through the in-app help center.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Response Timeline</h2>
<p>We acknowledge all complaints within 24 hours. Initial investigation and response are provided within 48 hours of receipt. Complex complaints requiring additional investigation will receive status updates every 48 hours until resolved. We aim to resolve all complaints within 14 business days.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Escalation Process</h2>
<p>If you are not satisfied with the initial response, you may request escalation to a senior team member by replying to the complaint thread with "Request Escalation." Escalated complaints are reviewed by a senior manager within 5 business days. If you remain unsatisfied after escalation, you may request final review by our compliance team at legal@luxxa.ai.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Resolution</h2>
<p>Complaint resolutions may include: content removal, account action against offending users, policy clarification, service credits where appropriate, or process improvements. We document all complaints and outcomes to identify patterns and improve our services. You will receive written confirmation of the complaint resolution.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">External Reporting</h2>
<p>If our internal complaints process does not resolve your concern, you may contact relevant regulatory bodies or pursue dispute resolution as outlined in our Terms of Service.</p>
    `,
  },

  '2257': {
    title: '18 U.S.C. 2257 Exemption Statement',
    content: `
<h2 class="text-lg font-semibold mt-8 mb-3">Record-Keeping Requirements Exemption</h2>
<p>Luxxa is exempt from the record-keeping requirements of 18 U.S.C. Section 2257 and 28 C.F.R. Part 75. All visual content available on the Platform is generated entirely by artificial intelligence. No actual human beings, whether models, performers, actors, or any other real persons, are depicted in any content produced through the Platform.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">AI-Generated Content Declaration</h2>
<p>All images, videos, and visual media created through the Luxxa Platform are the output of artificial intelligence models. These models generate synthetic imagery that does not represent, depict, or involve any real person. No photography, filming, or recording of any human subject takes place in the creation of content on this Platform. Accordingly, there are no "performers" or "models" as defined under 18 U.S.C. 2257, and no age verification records are required to be maintained for AI-generated content.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Content Standards</h2>
<p>Despite the exemption from 2257 record-keeping requirements, Luxxa maintains strict content policies. All AI-generated content must comply with our Prohibited Content Policy, which expressly forbids the generation of content depicting, suggesting, or implying minors in any context. Our automated screening and human moderation systems enforce these standards.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Custodian of Records</h2>
<p>While no 2257 custodian of records is required, compliance inquiries may be directed to: Luxxa Legal Department, legal@luxxa.ai, Denver, Colorado, USA.</p>
    `,
  },

  underage: {
    title: 'Underage & Minor Protection Policy',
    content: `
<h2 class="text-lg font-semibold mt-8 mb-3">Age Requirement</h2>
<p>Luxxa is exclusively for users aged 18 and older. No person under 18 may create an account, access the Platform, or use any services. By creating an account, you affirm that you are at least 18 years of age. We reserve the right to implement additional age verification measures at any time, including but not limited to third-party age verification services.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Zero Tolerance for Minor-Depicting Content</h2>
<p>Luxxa maintains an absolute zero-tolerance policy for any AI-generated content that depicts, suggests, or implies minors in sexual, suggestive, romantic, or exploitative contexts. This includes content depicting characters described as under 18, characters that visually appear to be under 18 regardless of stated age, and any "aged up" depictions where the character is canonically a minor. All AI characters created on the Platform must be set to a minimum age of 18.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Detection & Prevention</h2>
<p>Our automated screening systems are specifically trained to detect and block content that may depict minors. Prompt-level filters block generation requests that reference minors or underage individuals in prohibited contexts. Generated outputs are classified before publication. These systems are regularly updated to address new evasion techniques.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Reporting</h2>
<p>If you encounter any content on Luxxa that you believe depicts a minor, report it immediately using the in-app report button or email trust@luxxa.ai. All reports of potential minor-depicting content are treated as the highest priority and reviewed within 4 hours.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Cooperation with Law Enforcement</h2>
<p>We cooperate fully with law enforcement agencies investigating potential exploitation of minors. We report all suspected child sexual abuse material (CSAM) to the National Center for Missing & Exploited Children (NCMEC) in accordance with federal law. We preserve evidence and account data as required by law enforcement requests and legal process.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Enforcement</h2>
<p>Users who generate, attempt to generate, or distribute minor-depicting content face immediate and permanent account termination, forfeiture of all LuxxaCoins and subscription benefits, and referral to law enforcement. There are no warnings, second chances, or appeals for this category of violation.</p>
    `,
  },

  aml: {
    title: 'Anti-Money Laundering Policy',
    content: `
<h2 class="text-lg font-semibold mt-8 mb-3">Commitment to AML Compliance</h2>
<p>Luxxa is committed to preventing the use of its Platform for money laundering, terrorist financing, or other financial crimes. We comply with applicable anti-money laundering laws and regulations, including the Bank Secrecy Act (BSA) and related FinCEN guidance applicable to virtual currency businesses.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Fraud Detection</h2>
<p>We employ automated fraud detection systems that monitor transactions for suspicious patterns including: unusual purchase volumes or frequencies, rapid cycling of LuxxaCoin purchases, transactions from high-risk jurisdictions, use of multiple payment methods in rapid succession, and patterns consistent with structuring or layering. Flagged transactions are reviewed by our compliance team.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Suspicious Activity Monitoring</h2>
<p>Our systems continuously monitor account activity for indicators of financial crime. We maintain transaction records and audit trails for all purchases on the Platform. Accounts exhibiting suspicious financial behavior may be subject to enhanced due diligence, transaction limits, or temporary holds pending investigation.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Account Suspension Rights</h2>
<p>Luxxa reserves the right to immediately suspend any account suspected of involvement in money laundering or financial fraud. Suspended accounts are investigated by our compliance team. Funds and LuxxaCoins associated with suspended accounts may be frozen pending investigation. We may require additional identity verification before restoring access.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Cooperation with Regulators</h2>
<p>We cooperate fully with law enforcement and regulatory agencies investigating financial crimes. We file suspicious activity reports as required by applicable law. We respond to lawful subpoenas, court orders, and regulatory inquiries in a timely manner. We maintain records in accordance with applicable retention requirements.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Contact</h2>
<p>AML compliance inquiries may be directed to compliance@luxxa.ai.</p>
    `,
  },

  trafficking: {
    title: 'Anti-Trafficking Policy',
    content: `
<h2 class="text-lg font-semibold mt-8 mb-3">Zero Tolerance</h2>
<p>Luxxa maintains an absolute zero-tolerance policy toward human trafficking, sexual exploitation, and forced labor. We are committed to ensuring our Platform is not used to facilitate, promote, or profit from any form of trafficking or exploitation of persons.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">FOSTA-SESTA Compliance</h2>
<p>Luxxa complies with the Allow States and Victims to Fight Online Sex Trafficking Act (FOSTA) and the Stop Enabling Sex Traffickers Act (SESTA). We actively monitor for and remove content that promotes or facilitates sex trafficking. We maintain policies and technical measures designed to prevent the use of our Platform in connection with sex trafficking. We cooperate with federal and state law enforcement in the investigation and prosecution of sex trafficking offenses.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Reporting Mechanisms</h2>
<p>If you suspect that content on Luxxa is connected to human trafficking or exploitation, report it immediately to trust@luxxa.ai or use the in-app report function and select "Trafficking / Exploitation." Reports in this category are treated as highest priority and reviewed within 4 hours. You may also report suspected trafficking to the National Human Trafficking Hotline at 1-888-373-7888 or text 233733.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Cooperation with NCMEC & Law Enforcement</h2>
<p>We cooperate fully with the National Center for Missing & Exploited Children (NCMEC) and submit CyberTipline reports as required by federal law. We respond to law enforcement requests related to trafficking investigations on an expedited basis. We preserve account data and evidence as directed by lawful legal process.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Employee Training</h2>
<p>All Luxxa employees and contractors involved in content moderation, trust and safety, or customer support receive training on identifying indicators of human trafficking and exploitation. Training is provided during onboarding and refreshed annually. Training covers recognition of trafficking indicators in user-generated content, proper reporting procedures, and handling of evidence for law enforcement purposes.</p>

<h2 class="text-lg font-semibold mt-8 mb-3">Contact</h2>
<p>Anti-trafficking inquiries may be directed to trust@luxxa.ai.</p>
    `,
  },
};

export default async function LegalPolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = policies[slug];

  if (!policy) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Link
          href="/legal"
          className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Terms &amp; Policies
        </Link>
        <h1 className="font-display text-3xl text-text-primary mb-4">
          Policy Not Found
        </h1>
        <p className="text-text-secondary">
          The policy you are looking for does not exist. Please return to the
          policies page and select a valid policy.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link
        href="/legal"
        className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Terms &amp; Policies
      </Link>

      <h1 className="font-display text-3xl text-text-primary mb-2">
        {policy.title}
      </h1>
      <p className="text-text-secondary text-sm mb-8">
        Last updated: April 13, 2026
      </p>

      <div
        className="text-text-primary text-sm leading-relaxed"
        dangerouslySetInnerHTML={{ __html: policy.content }}
      />
    </div>
  );
}
