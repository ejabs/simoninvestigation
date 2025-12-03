import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What types of investigations does Tom Simon handle?",
    answer: "Tom specializes in complex financial crimes including investment fraud, embezzlement, romance scams, and white-collar crimes. He also provides forensic accounting, background checks, due diligence investigations, and expert witness testimony.",
  },
  {
    question: "What is Tom's professional background?",
    answer: "Tom has 26 years of experience as an FBI Special Agent. He is a Licensed Private Investigator, Forensic Accountant, and CPA. He received specialized training at the CIA Interview & Interrogation School.",
  },
  {
    question: "Does Tom work with clients internationally?",
    answer: "Yes, people around the world hire Tom for his investigative services. His expertise extends to international cases involving complex financial crimes and fraud prevention.",
  },
  {
    question: "Can Tom provide expert witness testimony?",
    answer: "Absolutely. Tom has extensive experience providing expert witness testimony in courtroom proceedings. His background as a CPA and forensic accountant allows him to analyze financial records and present findings professionally.",
  },
  {
    question: "How do I start an investigation?",
    answer: "Contact Tom directly for a confidential consultation. He will assess your situation, explain the investigation process, and provide a tailored approach to address your specific needs.",
  },
];

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" className="section-padding bg-background" ref={ref}>
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
            FAQ
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="border border-border rounded-lg px-6 data-[state=open]:bg-secondary/30 transition-colors duration-300"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:text-primary transition-colors py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
