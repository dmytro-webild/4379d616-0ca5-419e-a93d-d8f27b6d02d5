import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSimple from '@/components/sections/faq/FaqSimple';
import FeaturesRevealCards from '@/components/sections/features/FeaturesRevealCards';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroCenteredLogos from '@/components/sections/hero/HeroCenteredLogos';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import TeamGlassCards from '@/components/sections/team/TeamGlassCards';
import TestimonialColumnMarqueeCards from '@/components/sections/testimonial/TestimonialColumnMarqueeCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroCenteredLogos
      avatarsSrc={[
        "http://img.b2bpic.net/free-photo/beautiful-woman-looking-out-ocean-round-window_23-2151995401.jpg",
        "http://img.b2bpic.net/free-photo/fashionable-model-posing-studio-stylish-outfit-rock-leather-style-trend_285396-9687.jpg",
        "http://img.b2bpic.net/free-photo/beautiful-young-woman-with-two-boxes-climbing-stairs-home-unboxing_169016-69753.jpg",
        "http://img.b2bpic.net/free-photo/beautiful-girl-with-red-lips_158538-8529.jpg",
      ]}
      avatarText="Trusted by 5,000+ satisfied clients"
      title="Unrivaled Elegance at Your Fingertips"
      description="Indulge in a bespoke nail care experience crafted for the modern individual. Where precision meets artistry."
      primaryButton={{
        text: "View Services",
        href: "#services",
      }}
      secondaryButton={{
        text: "Book Appointment",
        href: "#contact",
      }}
      names={[
        "Sarah",
        "Michael",
        "Emily",
        "David",
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-s-hands-holding-plant-side-view_23-2149640629.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesRevealCardsBento
      tag="Our Menu"
      title="Signature Nail Services"
      description="Explore our tiered service options designed to pamper and restore."
      items={[
        {
          title: "Classic Manicure",
          description: "The foundation of perfect nails.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-hands-holding-pear_23-2149640609.jpg",
        },
        {
          title: "Gel Extensions",
          description: "High-durability shine.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/hands-wearing-blue-pink-nail-polish_23-2149921687.jpg",
        },
        {
          title: "Luxury Pedicure",
          description: "Ultimate foot rejuvenation.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hand-applying-treatment_23-2149171327.jpg",
        },
        {
          title: "Nail Artistry",
          description: "Custom hand-painted designs.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-hands-holding-sangria-drink_23-2149380885.jpg",
        },
        {
          title: "Paraffin Treatment",
          description: "Deep moisturizing comfort.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-white-feather-hand_23-2148660850.jpg",
        },
        {
          title: "Acrylic Infills",
          description: "Maintained perfection.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-sensitive-hands-concept_23-2149535907.jpg",
        },
        {
          title: "Gel Polish Upgrade",
          description: "High-gloss durability.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-nail-varnish-glitter-sponge-arranged-row-yellow-background_23-2147970925.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="why-us" data-section="why-us">
    <SectionErrorBoundary name="why-us">
          <FeaturesRevealCards
      tag="Why Luxe Nails"
      title="The Gold Standard"
      description="Why choose our salon for your beauty rituals?"
      items={[
        {
          title: "Premium Products",
          description: "We use exclusively organic, high-end lacquers.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-bottles-with-dispensers-liquid-soap_169016-23454.jpg",
        },
        {
          title: "Artist Expertise",
          description: "Certified nail specialists in every station.",
          imageSrc: "http://img.b2bpic.net/free-photo/cropped-close-up-professional-barber-using-scissors-comb-while-giving-haircut-his-client_7502-5662.jpg",
        },
        {
          title: "Sanitization",
          description: "Hospital-grade cleaning standards daily.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-young-maid-holding-folded-towels_171337-12686.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsFeatureCards
      tag="Results"
      title="Our Impact"
      description="Quality measured in smiles and flawless finishes."
      metrics={[
        {
          value: "15K+",
          title: "Clients Served",
          features: [
            "Luxury finishes",
            "High satisfaction",
          ],
        },
        {
          value: "200+",
          title: "Designs",
          features: [
            "Artistry driven",
            "Seasonal updates",
          ],
        },
        {
          value: "12",
          title: "Staff Members",
          features: [
            "Expert certified",
            "Top rated",
          ],
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialColumnMarqueeCards
      tag="Testimonials"
      title="What Clients Say"
      description="Authentic experiences from our cherished community."
      testimonials={[
        {
          name: "Jessica R.",
          role: "Fashion Model",
          quote: "The best manicure I've ever received. Simply opulent.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-asian-corporate-woman-businesswoman-talks-mobile-phone-has-conversation-cellphon_1258-169530.jpg",
        },
        {
          name: "Marcus L.",
          role: "Architect",
          quote: "Precision work that lasts. High-end atmosphere.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-calm-caucasian-pretty-woman-with-towel-head-eye-mask-patches-face-face-skin-care-concept-female-relax-bed-home_343596-2112.jpg",
        },
        {
          name: "Olivia S.",
          role: "Boutique Owner",
          quote: "Pure perfection. I never go anywhere else now.",
          imageSrc: "http://img.b2bpic.net/free-photo/image-smiling-young-office-lady-asian-business-entrepreneur-pointing-fingers-left-showing-client-info-chart-banner-aside-copy-space-white-background_1258-89369.jpg",
        },
        {
          name: "Tanya H.",
          role: "Director",
          quote: "Truly a hidden gem in the city. Luxury at its best.",
          imageSrc: "http://img.b2bpic.net/free-photo/glamour-portrait-beautiful-blond-woman-model-lady-with-fresh-daily-makeup-with-nude-lips-color-clean-healthy-skin-face_158538-14136.jpg",
        },
        {
          name: "Chloe M.",
          role: "Digital Artist",
          quote: "The detail on their custom nail art is insane.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-blonde-woman_273609-11826.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="team" data-section="team">
    <SectionErrorBoundary name="team">
          <TeamGlassCards
      tag="The Artists"
      title="Meet Our Specialists"
      description="The creative forces behind our exceptional services."
      members={[
        {
          name: "Elena V.",
          role: "Master Stylist",
          imageSrc: "https://storage.googleapis.com/webild/users/user_3IQ5xYwYGjaLueDsLTFaXR123G3/uploaded-1787756752993-c6zgx1aw.jpg",
        },
        {
          name: "Marcus C.",
          role: "Senior Artist",
          imageSrc: "http://img.b2bpic.net/free-photo/doctor-white-medical-coat-woman-ready-give-consultancy_1157-48829.jpg",
        },
        {
          name: "Jin H.",
          role: "Nail Sculptor",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-female-dentist-mask-dentistry-concept-dental-treatment_169016-66897.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSimple
      tag="Help"
      title="Common Inquiries"
      description="Everything you need to know about our salon services."
      items={[
        {
          question: "How do I book an appointment?",
          answer: "Simply use our booking button in the navigation or call our concierge desk.",
        },
        {
          question: "Are your polishes non-toxic?",
          answer: "Yes, we prioritize non-toxic, eco-friendly lacquer collections.",
        },
        {
          question: "How long does a service take?",
          answer: "Most appointments take between 45 to 90 minutes.",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Book Now"
      text="Ready to experience the luxury you deserve? Secure your place today."
      primaryButton={{
        text: "Book Now",
        href: "#",
      }}
      secondaryButton={{
        text: "Contact Us",
        href: "#",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
