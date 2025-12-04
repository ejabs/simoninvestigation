import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { SiTelegram } from "react-icons/si";

import { Mail, Phone, MapPin, PhoneCallIcon } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding hero-gradient" ref={ref}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Have any inquiry?
          </h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Contact Tom today for a confidential consultation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.a
            href="mailto:Tomsimonninvestigations@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-coral inline-flex items-center gap-3 text-lg"
          >
            <Mail className="w-5 h-5" />
            Contact Tom
          </motion.a>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 text-white/70"
        >
          <div className="flex items-center gap-3">
  <PhoneCallIcon className="w-5 h-5 text-primary" />
  <a href="tel:+12563947096" className="hover:underline">
    +1 (256) 394 7096
  </a>
</div>
  <div className="flex items-center gap-3">
  <SiTelegram className="w-5 h-5 text-primary" />
  <a
    href="https://t.me/tominvestigations"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:underline"
  >
    Message on Telegram
  </a>
</div>

        </motion.div>
      </div>
    </section>
  );
}
