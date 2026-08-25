import React from "react";
import { routes } from "@/routes";
import NavbarCentered from "@/components/ui/NavbarCentered";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import FeaturesDetailedSteps from "@/components/sections/features/FeaturesDetailedSteps";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FaqSimple from "@/components/sections/faq/FaqSimple";
import FooterSimple from "@/components/sections/footer/FooterSimple";

export default function BookingPage() {
  const navItems = routes.map((r) => ({ name: r.label, href: r.path }));

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <NavbarCentered
        logo="Aura Studio"
        navItems={navItems}
        ctaButton={{ text: "Book Now", href: "#booking-form" }}
      />

      <HeroSplit
        tag="Easy Scheduling"
        title="Schedule Your Next Service in Seconds"
        description="Select your preferred date, choose a service, and lock in your appointment with our seamless online booking system."
        primaryButton={{ text: "Book Appointment", href: "#booking-form" }}
        secondaryButton={{ text: "Explore Services", href: "/services" }}
        imageSrc="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80"
        textAnimation="slide-up"
      />

      <FeaturesDetailedSteps
        tag="How It Works"
        title="Three Simple Steps to Lock In Your Time"
        description="Booking with us is fast, transparent, and completely hassle-free."
        steps={[
          {
            tag: "Step 01",
            title: "Select Service",
            subtitle: "Choose what you need",
            description: "Pick from our wide range of consultations, maintenance packages, or custom expert services."
          },
          {
            tag: "Step 02",
            title: "Pick Date & Time",
            subtitle: "Real-time calendar",
            description: "Find an open slot that fits perfectly into your busy daily schedule."
          },
          {
            tag: "Step 03",
            title: "Confirm Booking",
            subtitle: "Instant confirmation",
            description: "Receive instant email and SMS reminders with full appointment details and calendar invites."
          }
        ]}
        textAnimation="slide-up"
      />

      <div id="booking-form">
        <ContactSplitForm
          tag="Appointment Form"
          title="Reserve Your Spot"
          description="Fill out your details below to finalize your booking. We will send a confirmation right away."
          inputs={[
            { name: "fullName", type: "text", placeholder: "Full Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: true },
            { name: "service", type: "text", placeholder: "Desired Service (e.g. Premium Consultation)", required: true },
            { name: "bookingDate", type: "date", placeholder: "Select Date", required: true }
          ]}
          textarea={{ name: "notes", placeholder: "Special requests or additional details...", rows: 3, required: false }}
          buttonText="Confirm & Complete Booking"
          imageSrc="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80"
          textAnimation="slide-up"
        />
      </div>

      <FaqSimple
        tag="Booking FAQ"
        title="Frequently Asked Questions"
        description="Got questions before scheduling? Find answers to common queries right here."
        items={[
          {
            question: "Can I reschedule or cancel my appointment?",
            answer: "Yes, you can reschedule or cancel up to 24 hours prior to your scheduled time with no penalty fee."
          },
          {
            question: "Will I receive a booking confirmation?",
            answer: "Immediately after submitting the form, you'll get an email confirmation with calendar links and details."
          },
          {
            question: "Are virtual sessions available?",
            answer: "Yes, we offer both in-person and online appointments depending on the service you select."
          }
        ]}
        textAnimation="slide-up"
      />

      <FooterSimple
        brand="Aura Studio"
        columns={[
          { title: "Navigation", items: [{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Booking", href: "/booking" }] },
          { title: "Support", items: [{ label: "Contact", href: "/contact" }, { label: "FAQs", href: "#faq" }] }
        ]}
        copyright="© 2025 Aura Studio. All rights reserved."
        links={[
          { label: "Privacy Policy", href: "#" },
          { label: "Terms of Service", href: "#" }
        ]}
      />
    </div>
  );
}