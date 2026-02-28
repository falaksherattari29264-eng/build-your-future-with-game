import { motion } from "motion/react";
import { SiWhatsapp } from "react-icons/si";

export function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/601112345678"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-whatsapp shadow-glow-green text-white"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-whatsapp/40 animate-ping" />
      <span className="absolute inset-0 rounded-full border-2 border-whatsapp/60 animate-pulse" />
      <SiWhatsapp className="w-7 h-7 relative z-10" />
    </motion.a>
  );
}
