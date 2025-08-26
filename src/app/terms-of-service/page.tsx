"use client";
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
              By downloading, accessing, or using the Green Shield mobile app ("App"), you ("User") agree to abide by these Terms of Service ("Terms"). If you do not agree with any part of these Terms, please do not use the App.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">2. License to Use</h2>
            <p>
              Green Shield grants you a non-exclusive, non-transferable, revocable license to access and use the App solely for personal, non-commercial purposes. We may terminate this license at any time without prior notice.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">3. User Accounts &amp; Obligations</h2>
            <p className="font-semibold">Account Creation (if applicable):</p>
            <p>
              You may need to register to use certain features. Provide accurate information and safeguard your login credentials. You’re responsible for all account activities.
            </p>
            <p className="font-semibold">Prohibited Conduct:</p>
            <p>You agree not to engage in:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Illegal or unauthorized activities (e.g., reverse engineering, hacking, copying IP).</li>
              <li>Harassment, defamation, or uploading harmful content.</li>
              <li>Misuse of the App in any way that violates these Terms.</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">4. Content &amp; Intellectual Property</h2>
            <p>
              All content, including UI, text, visuals, trademarks, and software, is owned by Green Shield or its licensors.
            </p>
            <p>
              You may not copy, modify, distribute, or use the content beyond the scope of your rights under these Terms.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">5. Privacy &amp; Data Processing</h2>
            <p>
              Your use of the App is also governed by our Privacy Policy, which explains how we collect, use, and process your data. Please review it carefully.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">6. Disclaimers &amp; Warranties</h2>
            <p>
              The App is provided “as is” with no warranties—whether express or implied—regarding accuracy, reliability, availability, or fitness for a particular purpose.
            </p>
            <p>
              Green Shield is not liable for any errors, interruptions, or miscalculations in the carbon footprint results.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">7. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Green Shield (and its affiliates, officers, or employees) will not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the App.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">8. Termination &amp; Suspension</h2>
            <p>
              We reserve the right to suspend or terminate your access to the App at our discretion—especially if you violate these Terms—without notice.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">9. Amendments to Terms</h2>
            <p>
              We may update these Terms occasionally. We’ll notify you of major changes via the App or email. Continued use after changes indicates your acceptance of the revised Terms.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">10. Governing Law &amp; Dispute Resolution</h2>
            <p>
              These Terms are governed by the laws of [Your Jurisdiction]. Any disputes will be resolved in the courts of that jurisdiction (or via arbitration if preferred)—to be specified clearly.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">11. Contact</h2>
            <p>For questions about these Terms, contact us at:</p>
             <ul className="list-none pl-0 space-y-2">
              <li>Email: contact@greenshield.app</li>
              <li>Address: 123 Green Way, Planet Earth</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
