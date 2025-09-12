"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
} from "@relume_io/relume-ui";
import React from "react";

export function Faq1() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container max-w-lg">
        <div className="rb-12 mb-12 text-center md:mb-18 lg:mb-20">
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            FAQs
          </h2>
          <p className="md:text-md">
            Find answers to your most pressing questions about our services and
            subscription plans.
          </p>
        </div>
        <Accordion type="multiple">
          <AccordionItem value="item-0">
            <AccordionTrigger className="md:py-5 md:text-md">
              What is Joblant?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Joblant is an AI-driven service that enhances your resume and
              LinkedIn profile. We provide tailored suggestions and templates to
              ensure your documents are ATS-friendly. Our expert review add-on
              further refines your submissions for maximum impact.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-1">
            <AccordionTrigger className="md:py-5 md:text-md">
              How does it work?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Simply upload your resume or LinkedIn URL, and our AI will
              generate personalized suggestions. You can choose from various
              templates that suit your style. For additional feedback, opt for
              our expert review service.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger className="md:py-5 md:text-md">
              What are the costs?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Our subscription plan is priced at ₹199 per month, which includes
              all AI features. Additionally, you can purchase three expert
              reviews for just ₹49. Enjoy the flexibility of auto-renewal for
              uninterrupted service.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger className="md:py-5 md:text-md">
              What templates are available?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              We offer a selection of 3 to 4 professionally designed resume
              templates. Each template is downloadable in both PDF and Word
              formats. Choose the one that best represents your professional
              brand.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger className="md:py-5 md:text-md">
              How can I contact?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              If you have further inquiries, feel free to reach out to our
              support team. We are here to assist you with any questions or
              concerns. Your satisfaction is our priority.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <div className="mx-auto mt-12 max-w-md text-center md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
            Still have questions?
          </h4>
          <p className="md:text-md">We're here to help you!</p>
          <div className="mt-6 md:mt-8">
            <Button title="Contact" variant="secondary">
              Contact
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
