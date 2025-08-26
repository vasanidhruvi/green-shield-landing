import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function TermsOfServicePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 sm:py-24">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg mx-auto text-foreground">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Terms of Service
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

            <h2 className="mt-12 text-2xl font-bold tracking-tight text-foreground">1. Agreement to Terms</h2>
            <p>
              By using our application, Green Shield ("the App"), you agree to be bound by these Terms of Service. If you do not agree to these Terms, do not use the App.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">2. Use of the App</h2>
            <p>
              You may use the App only if you can form a binding contract with Green Shield, and only in compliance with these Terms and all applicable laws. When you create your Green Shield account, you must provide us with accurate and complete information.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">3. User Conduct</h2>
            <p>
              You agree not to use the App to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Violate any law or regulation.</li>
              <li>Infringe the rights of any third party, including intellectual property, privacy, or publicity rights.</li>
              <li>Interfere with or disrupt the App, our servers, or networks.</li>
              <li>Attempt to gain unauthorized access to the App or another user's account.</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">4. Content and Accuracy</h2>
            <p>
              The information provided by the App, including sustainability scores and tips, is for informational purposes only. While we strive for accuracy, we make no warranties or guarantees about the completeness, reliability, or accuracy of this information. Your use of any information provided by the App is solely at your own risk.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">5. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by applicable law, Green Shield shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the App.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">6. Termination</h2>
            <p>
              We may suspend or terminate your access to the App at any time, for any reason, including for any breach of these Terms.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">7. Changes to Terms</h2>
            <p>
              We may modify these Terms from time to time. If we make material changes, we will provide you with notice through the App or by other means. Your continued use of the App after any modification constitutes your acceptance of the new Terms.
            </p>
            
            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">8. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us at contact@greenshield.app.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
