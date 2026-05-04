"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const SocialFacebook = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const SocialInstagram = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const SocialYoutube = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
  </svg>
);

const links = {
  Υπηρεσίες: [
    "Αισθητική Οδοντιατρική",
    "Εμφυτεύματα",
    "Ορθοδοντία",
    "Λεύκανση Δοντιών",
    "Παιδοδοντιατρική",
    "Επείγουσα Εξέταση",
  ],
  "Σχετικά με εμάς": [
    "Η Ομάδα μας",
    "Ο Χώρος μας",
    "Πιστοποιήσεις",
    "Συχνές Ερωτήσεις",
    "Πολιτική Απορρήτου",
  ],
};

const contact = [
  { icon: Phone, text: "210 123 4567", href: "tel:+302101234567" },
  { icon: Mail, text: "info@dental-papadopoulos.gr", href: "mailto:info@dental-papadopoulos.gr" },
  { icon: MapPin, text: "Λεωφ. Κηφισίας 120, Αθήνα", href: "#" },
  { icon: Clock, text: "Δευτ–Παρ: 09:00–20:00 | Σαβ: 09:00–14:00", href: "#" },
];

const social: { icon: React.ComponentType; label: string; href: string }[] = [
  { icon: SocialFacebook, label: "Facebook", href: "#" },
  { icon: SocialInstagram, label: "Instagram", href: "#" },
  { icon: SocialYoutube, label: "YouTube", href: "#" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="bg-slate-900 text-slate-300"
    >
      {/* CTA banner */}
      <div
        className="px-4 py-12"
        style={{ background: "linear-gradient(135deg, #0c4a6e, #0369a1)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl font-bold text-white mb-3"
          >
            Έτοιμοι για το τέλειο χαμόγελο;
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sky-200 mb-6"
          >
            Κλείστε το ραντεβού σας σήμερα και κάντε το πρώτο βήμα.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              onClick={() => scrollTo("#booking")}
              className="px-8 py-3.5 rounded-xl bg-white text-sky-700 font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
            >
              Κλείστε Ραντεβού
            </button>
            <a
              href="tel:+302101234567"
              className="px-8 py-3.5 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Phone size={16} />
              Καλέστε μας
            </a>
          </motion.div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center shadow-md">
                <span className="text-white text-base font-bold">Ο</span>
              </div>
              <div className="leading-tight">
                <span className="font-bold text-white text-base">Οδοντιατρείο</span>
                <br />
                <span className="text-sky-400 text-xs font-medium">Παπαδόπουλος</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              15+ χρόνια εμπειρίας στη σύγχρονη οδοντιατρική. Το χαμόγελό σας
              είναι η καλύτερη αξιολόγησή μας.
            </p>
            {/* Socials */}
            <div className="flex gap-2">
              {social.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-sky-400 hover:bg-slate-700 transition-all duration-200"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-slate-400 hover:text-sky-400 text-sm transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Επικοινωνία</h4>
            <ul className="space-y-3">
              {contact.map(({ icon: Icon, text, href }) => (
                <li key={text}>
                  <a
                    href={href}
                    className="flex items-start gap-2.5 text-slate-400 hover:text-sky-400 text-sm transition-colors duration-200 group"
                  >
                    <Icon size={14} className="mt-0.5 shrink-0 group-hover:text-sky-400" />
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Οδοντιατρείο Παπαδόπουλος. Όλα τα δικαιώματα κατοχυρωμένα.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300 transition-colors">Πολιτική Απορρήτου</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Όροι Χρήσης</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
