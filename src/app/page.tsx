import type { Metadata } from "next";

import About from "@/components/About";
import ContactCta from "@/components/ContactCta";
import Enquiry from "@/components/Enquiry";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Instagram from "@/components/Instagram";
import Owner from "@/components/Owner";
import Products from "@/components/Products";
import Reviews from "@/components/Reviews";
import Serve from "@/components/Serve";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Why from "@/components/Why";
import Work from "@/components/Work";

export const metadata: Metadata = {
  title: { absolute: "Ganesh Glass House | Glass & Building Materials in Kuakhia" },
  description: "Glass and building materials store on Sahoo Market, Kuakhia. Open every day 9 AM to 8 PM.",
};

export default function Page() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Owner />
      <Services />
      <Products />
      <Why />
      <HowItWorks />
      <Serve />
      <Work />
      <Instagram />
      <Reviews />
      <Faq />
      <Enquiry />
      <ContactCta />
    </>
  );
}
