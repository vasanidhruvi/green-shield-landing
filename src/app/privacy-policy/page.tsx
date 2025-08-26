"use client";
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
              Green Shield Privacy Policy
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">Effective Date: {new Date().toLocaleDateString()}</p>

            <p>
              Welcome to Green Shield ("we", "our", or "us"). This Privacy Policy outlines how we collect, use, store, and protect information when you use Green Shield (the "App") and any services associated with it. We are committed to transparency and compliance with applicable laws, including GDPR, CCPA, and India’s IT Rules (2011).
            </p>

            <h2 className="mt-12 text-2xl font-bold tracking-tight text-foreground">1. Information We Collect</h2>
            <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground">a. Information You Provide</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Optional user registration details (e.g., email address, name)</li>
              <li>Carbon-related inputs such as travel, energy use, and lifestyle data</li>
              <li>Communications via support or feedback forms</li>
            </ul>

            <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground">b. Automatically Collected Information</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Device information (e.g., model, OS, IP address)</li>
              <li>Usage data such as features used, session times, crash reports</li>
              <li>Analytics through third-party SDKs (e.g., Firebase)</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">2. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>To calculate your carbon footprint and deliver personalized insights</li>
                <li>To improve app functionality, performance, and support</li>
                <li>To share updates or eco-related tips if you opt in</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">3. Sharing Your Information</h2>
             <ul className="list-disc pl-6 space-y-2">
                <li>Shared with trusted service providers (e.g., analytics SDKs) solely to support app functions</li>
                <li>Disclosed to comply with law enforcement or legal requirements</li>
                <li>Not sold or shared for advertising purposes</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">4. Permissions</h2>
            <p>
              If the app requests access to device features (e.g., location, sensors), we will:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Explain why the permission is needed</li>
              <li>Ask for explicit consent, which you can revoke anytime via device settings</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">5. Data Security</h2>
            <p>
              We implement standard safeguards such as encryption and access control. However, no system is entirely secure; users are encouraged to take precautions (e.g., securing their devices).
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">6. Data Retention</h2>
             <ul className="list-disc pl-6 space-y-2">
                <li>User-provided data: retained while your account is active or as needed for app functionality</li>
                <li>Automatic or usage data: retained for a reasonable period for analytics and improvement purposes, then anonymized or deleted</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">7. Your Rights</h2>
            <p>
              Depending on your region, you may have rights including:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access your personal data</li>
              <li>Correction of inaccurate data</li>
              <li>Deletion or erasure of your data</li>
              <li>Restriction or objection to processing</li>
              <li>Portability: Export your data in a transferable format</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">8. Policy Updates</h2>
            <p>
              We may update this policy. Any significant changes will be communicated via the App or email. The updated effective date will be reflected at the top.
            </p>

            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">9. Contact Us</h2>
            <p>For any privacy inquiries or to exercise your rights, reach out to:</p>
            <ul className="list-none pl-0 space-y-2">
              <li>Email: contact@greenshield.app</li>
              <li>Address: 123 Green Way, Planet Earth</li>
            </ul>
            <p className="mt-4 italic">
              Why This Policy Matters: Following the Fair Information Practice Principles, we ensure notice, choice, access, security, and transparency regarding your data.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
