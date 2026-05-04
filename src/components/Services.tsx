"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Sparkles,
  Scan,
  RefreshCw,
  Shield,
  Smile,
  Stethoscope,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Αισθητική Οδοντιατρική",
    description:
      "Λεύκανση, σύνθετη ρητίνη και πορσελάνινα veneers για το τέλειο χαμόγελο.",
    color: "sky",
    gradient: "from-sky-400 to-blue-500",
    bg: "bg-sky-50",
    iconColor: "text-sky-500",
  },
  {
    icon: Scan,
    title: "Εμφυτεύματα",
    description:
      "Μόνιμες, φυσικές λύσεις για απόντα δόντια με τεχνολογία τελευταίας γενιάς.",
    color: "violet",
    gradient: "from-violet-400 to-purple-500",
    bg: "bg-violet-50",
    iconColor: "text-violet-500",
  },
  {
    icon: RefreshCw,
    title: "Ορθοδοντία & Invisalign",
    description:
      "Αόρατοι νάρθηκες και παραδοσιακά brackets για ίσια, υγιή δόντια.",
    color: "emerald",
    gradient: "from-emerald-400 to-teal-500",
    bg: "bg-emerald-50",
    iconColor: "text-emerald-500",
  },
  {
    icon: Shield,
    title: "Προληπτική Φροντίδα",
    description:
      "Καθαρισμός, τρύπες, σφραγίσματα και ολοκληρωμένος έλεγχος της στοματικής υγείας.",
    color: "amber",
    gradient: "from-amber-400 to-orange-500",
    bg: "bg-amber-50",
    iconColor: "text-amber-500",
  },
  {
    icon: Smile,
    title: "Λεύκανση Δοντιών",
    description:
      "Επαγγελματική λεύκανση σε μία επίσκεψη. Αποτελέσματα που κρατούν χρόνια.",
    color: "rose",
    gradient: "from-rose-400 to-pink-500",
    bg: "bg-rose-50",
    iconColor: "text-rose-500",
  },
  {
    icon: Stethoscope,
    title: "Επείγουσα Οδοντιατρική",
    description:
      "Έντονος πόνος; Χαλαρή σφράγιση; Άμεση εξυπηρέτηση την ίδια μέρα.",
    color: "cyan",
    gradient: "from-cyan-400 to-sky-500",
    bg: "bg-cyan-50",
    iconColor: "text-cyan-500",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white rounded-2xl p-6 border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      {/* Top gradient line on hover */}
      <div
        className={`absolute top-0 left-6 right-6 h-0.5 rounded-full bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      />

      {/* Icon */}
      <div
        className={`w-12 h-12 rounded-xl ${service.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
      >
        <service.icon size={22} className={service.iconColor} />
      </div>

      <h3 className="text-slate-800 font-bold text-lg mb-2 leading-snug">
        {service.title}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-4">
        {service.description}
      </p>

      <div
        className={`flex items-center gap-1 text-sm font-semibold ${service.iconColor} opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300`}
      >
        Μάθετε Περισσότερα
        <ArrowRight size={14} />
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-600 text-sm font-semibold mb-4"
          >
            Τι Προσφέρουμε
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mb-4"
          >
            Πλήρεις Οδοντιατρικές{" "}
            <span className="gradient-text">Υπηρεσίες</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Από την πρόληψη έως την αισθητική αποκατάσταση, καλύπτουμε κάθε
            ανάγκη σας με εξειδίκευση και φροντίδα.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
