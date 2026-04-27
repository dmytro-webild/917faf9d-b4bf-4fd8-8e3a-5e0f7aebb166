"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Fish, Star, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="large"
        background="noiseDiagonalGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Lobster Seafood & Grills"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "sparkles-gradient",
      }}
      title="Fresh Seafood. Grilled to Perfection."
      description="Experience the finest coastal flavors of Dibba, Fujairah. From ocean to grill, we deliver an unforgettable seafood dining adventure."
      tag="Award Winning Seafood"
      buttons={[
        {
          text: "Reserve a Table",
          href: "#contact",
        },
        {
          text: "Order Now",
          href: "#order",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/crawfish-plate_23-2150346588.jpg",
          imageAlt: "3D Lobster Platter",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-lobster-gourmet-seafood_23-2151713090.jpg",
          imageAlt: "3D Grill Effect",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-seafood-meal_23-2151713133.jpg",
          imageAlt: "Delicious seafood meal",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-lobster-gourmet-seafood_23-2151713007.jpg",
          imageAlt: "Delicious lobster gourmet seafood",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-crawfish-plates_23-2150346587.jpg",
          imageAlt: "Top view of crawfish in plates",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="200+ Reviews"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "Our Story",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/arrangement-with-frozen-sea-food-table_23-2148969383.jpg",
          alt: "Fresh Catch",
        },
      ]}
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      textboxLayout="default"
      gridVariant="one-large-left-three-stacked-right"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Lobster Grill",
          price: "AED 45",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-lobster-gourmet-seafood_23-2151713046.jpg",
        },
        {
          id: "2",
          name: "Grilled Fish",
          price: "AED 35",
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-charred-octopus_1203-9852.jpg",
        },
        {
          id: "3",
          name: "Jumbo Shrimp",
          price: "AED 40",
          imageSrc: "http://img.b2bpic.net/free-photo/calamari-with-mango-sauce-with-nice-decoration-white-plate_1258-84821.jpg",
        },
        {
          id: "4",
          name: "Mixed Platter",
          price: "AED 50",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-shrimps-oysters-with-vegetable-salad-herbs_141793-1192.jpg",
        },
        {
          id: "5",
          name: "Grilled Calamari",
          price: "AED 30",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-delicious-spanish-food_23-2149210885.jpg",
        },
        {
          id: "6",
          name: "Fresh Oysters",
          price: "AED 48",
          imageSrc: "http://img.b2bpic.net/free-photo/prawn-top-with-cheese-underneath_1220-620.jpg",
        },
      ]}
      title="Signature Menu"
      description="Savor the ocean's best, expertly grilled."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="The best seafood in Fujairah! The grilled lobster was incredibly fresh and the ambient ocean theme made the night special."
      rating={5}
      author="Sarah M."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/vertical-photo-beautiful-lady-sitting-restaurant-smiling-camera_114579-92383.jpg",
          alt: "Sarah M.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-barista-boy-cafe_23-2148436241.jpg",
          alt: "John D.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/american-diner-aesthetics_23-2151854444.jpg",
          alt: "Ahmed K.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-people-hanging-out_23-2149436788.jpg",
          alt: "Maria L.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/laughing-woman-with-dish-menu_23-2147681115.jpg",
          alt: "Omar S.",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="blur-reveal"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="depth-3d"
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "200+",
          title: "Happy Customers",
          description: "Verified guest experiences",
          icon: Users,
        },
        {
          id: "m2",
          value: "4.8",
          title: "User Rating",
          description: "Average across platforms",
          icon: Star,
        },
        {
          id: "m3",
          value: "Daily",
          title: "Fresh Catch",
          description: "Sourced every single day",
          icon: Fish,
        },
      ]}
      title="Why Choose Us"
      description="Commitment to freshness and quality."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Do you offer delivery?",
          content: "Yes, we deliver via Talabat.",
        },
        {
          id: "q2",
          title: "Are you open daily?",
          content: "Yes, from 11:00 AM – 1:30 AM.",
        },
        {
          id: "q3",
          title: "How to book?",
          content: "Use the contact form below.",
        },
      ]}
      title="Common Questions"
      description="Find out more about our services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Reserve Now"
      title="Visit Us in Dibba"
      description="Al Rifa, Fujairah, UAE. Book your table for a fresh grilled experience today."
      buttons={[
        {
          text: "Call +971 50 112 2471",
          href: "tel:+971501122471",
        },
        {
          text: "WhatsApp",
          href: "https://wa.me/971501122471",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Lobster Seafood & Grills"
      columns={[
        {
          title: "Info",
          items: [
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Talabat Order",
              href: "#",
            },
          ],
        },
        {
          title: "Social",
          items: [
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "Facebook",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
