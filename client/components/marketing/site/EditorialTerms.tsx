import { CanonArticle } from "./Canon";
import { SITE_URL } from "@/lib/marketing/site";

const host = SITE_URL.replace(/^https?:\/\//, "");

export function EditorialTerms() {
  return (
    <CanonArticle
      doc="terms"
      title="Terms of Service"
      lede="These terms govern your use of Corral, a workspace operated by Uzski Corp."
      sections={[
        { id: "agreement", title: "Agreement", body: <>
          <p>These Terms of Service are an agreement between you and Uzski Corp, the company that operates Corral at <a href={SITE_URL}>{host}</a>. They apply to the Corral website, app, API and any related tools we make available, including an MCP server if and when it is offered.</p>
          <p>By creating an account or using Corral, you agree to these terms. If you use Corral on behalf of a company, you confirm that you have authority to bind that company, and &quot;you&quot; includes that company.</p>
        </> },
        { id: "service", title: "The service", body: <>
          <p>Corral is a workspace for product knowledge, companies, contacts and the conversations around them. You can add material about what you sell, keep company and contact records, and review outreach drafts and replies.</p>
          <p>Some features are still in preview or are not yet available. Descriptions on the website do not guarantee that a feature is live. We may change, suspend or discontinue parts of the service with reasonable notice where practical.</p>
        </> },
        { id: "accounts", title: "Accounts and workspaces", body: <>
          <p>You need an account to use most of Corral. You must provide accurate information and keep your login details safe. You are responsible for activity in workspaces you own or that you have been invited to, unless it results from a failure on our side.</p>
          <p>You must be old enough to form a binding contract in your country. Corral is intended for business use.</p>
        </> },
        { id: "plans", title: "Plans and payment", body: <>
          <p>New workspaces start with a 7-day trial. No payment card is required to start the trial.</p>
          <p>After the trial, paid plans are billed monthly in US dollars through Paddle, who acts as our merchant of record. Plan names, features and limits are shown in the product at the time you subscribe. Taxes may be added where required.</p>
          <p>If a payment fails, we may limit access to paid features until the invoice is settled. You can cancel a paid plan from billing settings. Cancellation stops future charges. It does not automatically refund the current billing period unless required by law or by Paddle&apos;s policies.</p>
        </> },
        { id: "content", title: "Your content", body: <>
          <p>You retain ownership of the content you add to Corral, including product knowledge, files, company and contact records, and conversation material.</p>
          <p>You grant us a licence to host, store, process and display that content only as needed to operate Corral and to provide the service to you and the people in your workspace. We do not sell your content.</p>
          <p>You are responsible for having the rights to add the content you upload, and for using company and contact information in line with applicable law.</p>
        </> },
        { id: "use", title: "Acceptable use", body: <>
          <p>You may not use Corral to send unlawful, deceptive or unsolicited communications, to infringe other people&apos;s rights, to attempt to access other workspaces or our systems without permission, or to disrupt the service. You may not use Corral to build a competing product by systematically extracting our software or non-public materials.</p>
          <p>We may suspend or close a workspace if we reasonably believe these terms have been broken.</p>
        </> },
        { id: "email", title: "Sending email", body: <>
          <p>You are responsible for messages sent in your name. Drafts in Corral wait for your approval before they are sent, except where you have clearly configured a path that sends them.</p>
          <p>Demo sending, where available, uses an allowlisted mailbox. You must comply with applicable email, marketing and anti-spam laws for any message sent through or with the help of Corral.</p>
        </> },
        { id: "availability", title: "Availability and changes", body: <>
          <p>We aim to keep Corral available, but we do not guarantee uninterrupted or error-free service. We may perform maintenance, and we may update the product.</p>
        </> },
        { id: "disclaimers", title: "Disclaimers", body: <>
          <p>Corral is provided on an &quot;as is&quot; and &quot;as available&quot; basis. Company fit scores, research summaries and draft messages are aids for your review. They are not a guarantee of accuracy, of a prospect&apos;s fitness, or of any particular business result. To the extent permitted by law, we disclaim implied warranties including merchantability, fitness for a particular purpose and non-infringement.</p>
        </> },
        { id: "liability", title: "Liability", body: <>
          <p>To the extent permitted by Kenyan law, Uzski Corp and its people will not be liable for indirect, incidental, special, consequential or lost-profit damages, or for loss of data, arising from your use of Corral.</p>
          <p>Our total liability for claims arising out of these terms or the service is limited to the amounts you paid us for Corral in the 12 months before the claim, or fifty US dollars if you have not paid us in that period. Nothing in these terms limits liability that cannot be limited under applicable law, including liability for fraud or for death or personal injury caused by negligence.</p>
        </> },
        { id: "termination", title: "Termination", body: <>
          <p>You can stop using Corral and close a workspace at any time from the product, or by contacting us. We may suspend or close a workspace if you breach these terms, if we are required to by law, or if we discontinue the service.</p>
          <p>When a workspace is closed, we will stop providing access to it. We may delete workspace content after a reasonable period, subject to legal retention needs and our Privacy Policy.</p>
        </> },
        { id: "law", title: "Governing law", body: <>
          <p>These terms are governed by the laws of Kenya. Courts in Kenya have exclusive jurisdiction, except that either party may seek interim relief in any court of competent jurisdiction.</p>
        </> },
        { id: "changes", title: "Changes to these terms", body: <>
          <p>We may update these terms from time to time. We will post the updated terms on this page and change the last-updated date. If a change is material, we will also give notice through the product or by email where we have a contact address. Continued use of Corral after the updated terms take effect means you accept them.</p>
        </> },
        { id: "contact", title: "Contact", body: <>
          <p>Questions about these terms can be sent to <a href="mailto:hello@uzskicorp.agency">hello@uzskicorp.agency</a>. Uzski Corp operates Corral from Nairobi, Kenya.</p>
        </> },
      ]}
    />
  );
}
