import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Search, Calculator, Scale, Award, Mic, UserCheck, BadgeCheck } from "lucide-react";

const expertise = [
  { icon: Search, label: "Fraud Investigation" },
  { icon: UserCheck, label: "Background Checks" },
  { icon: Calculator, label: "Forensic Accounting" },
  { icon: Scale, label: "Expert Testimony" },
];

const credentials = [
  { icon: Shield, label: "26 Years as FBI Special Agent" },
  { icon: BadgeCheck, label: "Licensed Private Investigator" },
  { icon: Calculator, label: "Forensic Accountant" },
  { icon: Award, label: "CIA Interview & Interrogation Trained" },
  { icon: Mic, label: "Professional Public Speaker" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
            About Tom
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Professional Background
          </h2>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Tom Simon's 26-year career as an FBI Special Agent and his work as a Licensed Private 
            Investigator and Forensic Accountant have given him expertise in complex financial crimes 
            including investment fraud, embezzlements, and romance scams. People around the world hire 
            Tom for investigative services, forensic accounting, financial analysis, background checks, 
            internal control reviews, due diligence, FBI referrals, and expert witness testimony.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Tom has managed numerous high-profile cases and led complex investigations. As a CPA, he is 
            skilled at analyzing financial records to identify fraudulent activity and quantify losses 
            for legal filings and courtroom proceedings. Tom is also a top-tier interviewer and 
            interrogator, trained at CIA Interview & Interrogation School, and has secured confessions 
            from numerous embezzlers and fraudsters.
          </p>
        </motion.div>

        {/* Expertise Grid */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-2xl font-display font-semibold text-center mb-10 text-foreground"
          >
            Areas of Expertise
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {expertise.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="flex flex-col items-center text-center p-6 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <span className="font-medium text-foreground">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Credentials */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-2xl font-display font-semibold text-center mb-10 text-foreground"
          >
            Credentials & Certifications
          </motion.h3>
          <div className="space-y-4 max-w-2xl mx-auto">
            {credentials.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border hover:border-primary/30 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="font-medium text-foreground">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
