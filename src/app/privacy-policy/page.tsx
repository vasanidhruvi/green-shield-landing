import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 sm:py-24">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg mx-auto text-foreground">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Privacy Policy
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

            <h2 className="mt-12 text-2xl font-bold tracking-tight text-foreground">1. Introduction</h2>
            <p>
              Welcome to Green Shield. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us at contact@greenshield.app.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">2. Information We Collect</h2>
            <p>
              We collect personal information that you voluntarily provide to us when you register on the application, express an interest in obtaining information about us or our products and services, when you participate in activities on the application or otherwise when you contact us.
            </p>
            <p>
              The personal information that we collect depends on the context of your interactions with us and the application, the choices you make and the products and features you use. The personal information we collect may include the following:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Personal Information You Disclose to Us:</strong> We collect information that you provide to us such as name, email address, and lifestyle information (related to energy, travel, and diet) for calculating your sustainability score.</li>
              <li><strong>Data Collected Automatically:</strong> We may automatically collect certain information when you visit, use, or navigate the application. This information does not reveal your specific identity but may include device and usage information.</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">3. How We Use Your Information</h2>
            <p>
              We use personal information collected via our application for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>To facilitate account creation and logon process.</li>
              <li>To send you marketing and promotional communications.</li>
              <li>To send administrative information to you.</li>
              <li>To provide you with personalized sustainability tips.</li>
              <li>To request feedback and to contact you about your use of our application.</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">4. Will Your Information Be Shared With Anyone?</h2>
            <p>
              We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations. We will never sell your personal information to third parties.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">5. How We Keep Your Information Safe</h2>
            <p>
              We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, please also remember that we cannot guarantee that the internet itself is 100% secure. Although we will do our best to protect your personal information, transmission of personal information to and from our application is at your own risk.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">6. Policy For Children</h2>
            <p>
              We do not knowingly solicit data from or market to children under 18 years of age. By using the Application, you represent that you are at least 18 or that you are the parent or guardian of such a minor and consent to such minor dependent’s use of the Application.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">7. Changes To This Policy</h2>
            <p>
              We may update this privacy policy from time to time. The updated version will be indicated by an updated “Last updated” date and the updated version will be effective as soon as it is accessible. We encourage you to review this privacy policy frequently to be informed of how we are protecting your information.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
