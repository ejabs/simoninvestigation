import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, DollarSign, Building, Camera, MessageSquare } from "lucide-react";

// Import images from assets
import investigativeImg from "../assets/investigative.jpg";
import fraudImg from "../assets/fraud.jpg";
import financialImg from "../assets/financial.jpg";
import surveillanceImg from "../assets/surveillance.jpg";
import interrogationImg from "../assets/interrogation.jpg";

const services = [
  {
    icon: Briefcase,
    title: "Investigative Services",
    description: "With 26 years of experience as an FBI Special Agent, Tom Simon has the experience and track record to assist you or your company with your sensitive investigative needs.",
    image: investigativeImg,
  },
  {
    icon: DollarSign,
    title: "Embezzlement & Fraud",
    description: "If you suspect a theft of company assets by an employee, Tom can investigate the matter and consult with your staff to reach a definitive conclusion – followed by a meaningful law enforcement referral.",
    image: fraudImg,
  },
  {
    icon: Building,
    title: "Complex Financial Crimes",
    description: "Tom is a CPA, Forensic Accountant, and Private Investigator with three decades of investigative experience. If you have an investigative need, Tom can uncover the truth for  you.",
    image: financialImg,
  },
  {
    icon: Camera,
    title: "Surveillance & Background Checks",
    description: "Tom has worked with attorneys and prosecutors to gather the evidence needed using FBI-proven surveillance techniques with the support of powerful background check resources.",
    image: surveillanceImg,
  },
  {
    icon: MessageSquare,
    title: "Interview & Interrogation",
    description: "With interview and interrogation training from the FBI and CIA, Tom has the experience to ask the right questions with a singular goal of finding the truth.",
    image: interrogationImg,
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding bg-secondary/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
            What We Offer
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Our Services
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="relative service-card overflow-hidden rounded-xl shadow-lg group"
              style={{
                backgroundImage: `url(${service.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Overlay for readability */}
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/80 transition-colors duration-300"></div>

              {/* Content */}
              <div className="relative p-6 flex flex-col items-start text-white">
                <div className="w-16 h-16 rounded-xl bg-primary/30 flex items-center justify-center mb-6 group-hover:bg-primary/50 transition-colors duration-300">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">{service.title}</h3>
                <p className="leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
