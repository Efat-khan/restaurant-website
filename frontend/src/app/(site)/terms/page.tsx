import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms governing bookings, stays and use of the Reverie Resort website.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: false },
};

export default function TermsPage() {
  return (
    <LegalPage
      crumb="Terms & Conditions"
      title="Terms & Conditions"
      updated="July 2026"
      image="https://images.unsplash.com/photo-1444201983204-c43cbc5d05f6?auto=format&fit=crop&w=2000&q=80"
      intro="These terms govern your booking and stay at Reverie Resort, and your use of this website. By making a reservation, you agree to the terms below."
      sections={[
        { heading: "Bookings & Confirmation", body: ["All bookings are subject to availability and confirmed only once you receive written confirmation from our reservations team.", "Rates are quoted in Bangladeshi Taka (৳) and may vary by season, occupancy and package."] },
        { heading: "Check-in & Check-out", body: ["Check-in is from 2:00 PM and check-out is by 12:00 noon. Early check-in and late check-out are subject to availability and may incur a charge."] },
        { heading: "Cancellation Policy", body: ["Cancellations made more than 72 hours before arrival are fully refundable. Cancellations within 72 hours are charged one night's stay.", "No-shows are charged the full booking amount. Event and wedding bookings follow a separate agreement."] },
        { heading: "Guest Conduct", body: ["We ask all guests to respect the natural environment, fellow guests and our team. As an eco-resort, we do not permit littering, harm to wildlife or plants, or disruptive behaviour."] },
        { heading: "Liability", body: ["Reverie Resort is not liable for loss or damage to personal belongings. Guests participate in outdoor activities such as fishing, cycling and camping at their own risk."] },
        { heading: "Events & Large Groups", body: ["Weddings, conferences and corporate events are governed by a bespoke agreement covering deposits, catering, décor and scheduling."] },
        { heading: "Contact", body: ["For any questions about these terms, contact us at mdhridoy585@gmail.com or call +88 01705 566335."] },
      ]}
    />
  );
}
