import { CanonArticle } from "./Canon";
import { SITE_URL } from "@/lib/marketing/site";

const host = SITE_URL.replace(/^https?:\/\//, "");

export function EditorialPrivacy() {
  return (
    <CanonArticle
      doc="privacy"
      title="Privacy Policy"
      lede="This policy explains how Uzski Corp collects, uses, shares and protects personal information when you use Corral."
      sections={[
        { id: "who", title: "Who we are", body: <>
          <p>Uzski Corp operates Corral at <a href={SITE_URL}>{host}</a>. For questions about privacy, email <a href="mailto:privacy@uzskicorp.agency">privacy@uzskicorp.agency</a>.</p>
        </> },
        { id: "collect", title: "Information we collect", body: <>
          <p>We process the information you and your workspace provide, including:</p>
          <ul>
            <li>Account details such as name, email address and sign-in data</li>
            <li>Workspace content such as product knowledge, files, companies, contacts, conversations and drafts</li>
            <li>Billing and subscription records when you start a paid plan</li>
            <li>Technical information needed to run and secure the service, such as device and log data</li>
          </ul>
          <p>We do not require you to provide more personal information than is needed to operate your account and workspace.</p>
        </> },
        { id: "use", title: "How we use information", body: <>
          <p>We use this information to:</p>
          <ul>
            <li>Create and secure accounts, and operate your workspace</li>
            <li>Store and search product knowledge, companies, contacts and conversations</li>
            <li>Prepare drafts for you to review</li>
            <li>Process payments and manage plans after a trial, through our payment provider</li>
            <li>Diagnose problems, keep the service secure, and improve Corral</li>
            <li>Communicate with you about the service, including security and billing messages</li>
          </ul>
          <p>We use personal information only as needed for these purposes, to meet our legal obligations, or with your consent where required.</p>
        </> },
        { id: "share", title: "How we share information", body: <>
          <p>We share personal information with service providers who help us operate Corral, such as authentication, hosting, payments, email delivery and model inference. Those providers may process information only on our instructions and as needed to provide their service.</p>
          <p>We may also share information if required by law, to protect the rights and safety of Uzski Corp, our users or the public, or as part of a reorganisation of the business, with appropriate safeguards.</p>
          <p>We do not sell personal information.</p>
        </> },
        { id: "retention", title: "Retention", body: <>
          <p>We keep account and workspace information while the workspace is active and for a reasonable period after it is closed, so we can complete billing, resolve disputes and meet legal duties. We then delete or irreversibly de-identify the information, unless a longer period is required by law.</p>
          <p>Technical logs are kept only as long as needed for security and operations.</p>
        </> },
        { id: "transfers", title: "International transfers", body: <>
          <p>Uzski Corp is based in Kenya. Service providers may process information in other countries. Where we transfer personal information internationally, we take appropriate steps to protect it, in line with applicable law.</p>
        </> },
        { id: "rights", title: "Your rights", body: <>
          <p>Depending on where you live, you may have the right to access, correct, delete or export personal information, or to object to or restrict certain processing.</p>
          <p>Workspace owners can update account details and, where the product allows it, export or delete workspace data. To make a request, or if you cannot do so in the product, email <a href="mailto:privacy@uzskicorp.agency">privacy@uzskicorp.agency</a>. We may need to verify your request before we act on it.</p>
        </> },
        { id: "cookies", title: "Cookies and similar technologies", body: <>
          <p>Corral uses cookies and similar technologies that are necessary to sign you in, keep your session secure and remember basic preferences such as the page you are on. We use them to operate the service. We do not use them for third-party advertising.</p>
          <p>You can control cookies in your browser. If you block necessary cookies, some parts of Corral, including sign-in, may not work.</p>
        </> },
        { id: "security", title: "Security", body: <>
          <p>We use organisational and technical measures designed to protect personal information, including workspace isolation and access controls. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.</p>
        </> },
        { id: "children", title: "Children", body: <>
          <p>Corral is a business service and is not directed at children. We do not knowingly collect personal information from children.</p>
        </> },
        { id: "changes", title: "Changes to this policy", body: <>
          <p>We may update this policy from time to time. We will post the updated policy on this page and change the last-updated date. If a change is material, we will also give notice through the product or by email where we have a contact address.</p>
        </> },
        { id: "contact", title: "Contact", body: <>
          <p>Email <a href="mailto:privacy@uzskicorp.agency">privacy@uzskicorp.agency</a>. Uzski Corp operates Corral from Nairobi, Kenya.</p>
        </> },
      ]}
    />
  );
}
