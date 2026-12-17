import React from "react";
import Hero from "../components/landing/Hero";
import HowItWorksSection from "../components/landing/HowItWorksSection";
import ProblemChecklistSection from "../components/landing/ProblemChecklistSection";
import TestimonialsSection from "../components/landing/TestimonialsSection";
import StorySection from "../components/landing/StorySection";
import CommunitySection from "../components/landing/CommunitySection";
import ScreenshotCarousel from "../components/landing/ScreenshotCarousel";
import WhatItDoesSection from "../components/landing/WhatItDoesSection";
import Footer from "../components/landing/Footer";
import SEO from "../components/SEO";
import ParentGuide, { APP_STORE_URL, HOME_TITLE, HOME_DESCRIPTION } from "../components/landing/ParentGuide";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Daily Power Up",
  "url": "https://www.dailyaffirmationspowerup.com",
  "logo": "https://www.dailyaffirmationspowerup.com/images/daily-power-up-app-logo.png",
  "sameAs": [
    "https://twitter.com/DailyPowerUpApp"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "dailyaffirmationspowerup@gmail.com",
    "contactType": "customer service"
  }
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Daily Power Up",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "iOS, iPadOS",
  "url": APP_STORE_URL,
  "description": HOME_DESCRIPTION
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={HOME_TITLE}
        description={HOME_DESCRIPTION}
        url="/"
        structuredData={[organizationSchema, appSchema]}
      />
      <Hero />
      <HowItWorksSection />
      <ParentGuide />
      <ScreenshotCarousel />
      <div id="story">
        <StorySection />
      </div>
      <div id="reviews">
        <TestimonialsSection />
      </div>
      <div id="faq">
        <CommunitySection />
      </div>
      <Footer />
    </div>
  );
}
