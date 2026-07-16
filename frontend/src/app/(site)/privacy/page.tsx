import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Reverie Resort collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: false },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      crumb="Privacy Policy"
      title="Privacy Policy"
      updated="July 2026"
      image="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2000&q=80"
      intro="Your trust matters to us. This policy explains what information Reverie Resort collects when you visit our website or stay with us, and how we keep it safe."
      sections={[
        { heading: "Information We Collect", body: ["When you make an enquiry or booking, we collect details you provide such as your name, email, phone number, travel dates and any special requests.", "We also collect anonymous usage data — such as pages visited — to improve your experience on our website."] },
        { heading: "How We Use Your Information", body: ["To process reservations, respond to enquiries and personalise your stay.", "To send you relevant offers and updates, only where you have opted in. You can unsubscribe at any time."] },
        { heading: "Data Sharing", body: ["We never sell your personal information. We share it only with trusted partners strictly necessary to deliver your booking, and only to the extent required."] },
        { heading: "Cookies", body: ["Our website uses essential cookies to function and optional analytics cookies to understand how visitors use the site. You can control cookies through your browser settings."] },
        { heading: "Data Security", body: ["We apply reasonable technical and organisational measures to protect your information against unauthorised access, loss or misuse."] },
        { heading: "Your Rights", body: ["You may request access to, correction of, or deletion of your personal information at any time by contacting us at mdhridoy585@gmail.com."] },
        { heading: "Contact", body: ["Questions about this policy? Reach us at mdhridoy585@gmail.com or call +88 01705 566335."] },
      ]}
    />
  );
}
