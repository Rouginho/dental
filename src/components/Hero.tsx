"use client";

import { motion } from "framer-motion";
import { Star, ChevronDown, Shield, Clock, Award } from "lucide-react";

const badges = [
  { icon: Shield, text: "Εγγύηση Ποιότητας" },
  { icon: Clock, text: "Άμεσο Ραντεβού" },
  { icon: Award, text: "15+ Χρόνια Εμπειρία" },
];

const floatingCards = [
  {
    position: "top-1/4 right-8 lg:right-16",
    content: (
      <div className="flex items-center gap-3 p-3 rounded-2xl bg-white shadow-xl border border-slate-100 min-w-[160px]">
        <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
          <Star size={18} className="text-amber-400 fill-amber-400" />
        </div>
        <div>
          <p className="text-xs text-slate-500 font-medium">Βαθμολογία</p>
          <p className="text-lg font-bold text-slate-800 leading-none">4.9 / 5</p>
        </div>
      </div>
    ),
    delay: 0.8,
  },
  {
    position: "bottom-1/3 right-8 lg:right-20",
    content: (
      <div className="p-3 rounded-2xl bg-white shadow-xl border border-slate-100 min-w-[160px]">
        <p className="text-xs text-slate-500 font-medium mb-1">Ικανοποιημένοι Ασθενείς</p>
        <p className="text-2xl font-bold text-sky-600">2,400+</p>
        <div className="flex gap-0.5 mt-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={10} className="text-amber-400 fill-amber-400" />
          ))}
        </div>
      </div>
    ),
    delay: 1.1,
  },
];

export default function Hero() {
  const handleBooking = () => {
    const el = document.querySelector("#booking");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleServices = () => {
    const el = document.querySelector("#services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0c4a6e 0%, #0369a1 40%, #0ea5e9 100%)",
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #38bdf8, transparent)" }}
        />
        <div
          className="absolute bottom-0 -left-20 w-80 h-80 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #7dd3fc, transparent)" }}
        />
        {/* Grid pattern */}
        <svg
          className="absolute inset-0 w-full h-full opacity-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:py-0 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: text */}
          <div>
            {/* Pill badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Δεχόμαστε νέους ασθενείς
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Το χαμόγελό σας{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-sky-200">αξίζει</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.9, duration: 0.5, ease: "easeOut" }}
                  className="absolute bottom-1 left-0 right-0 h-2 bg-cyan-400/30 rounded-full origin-left"
                />
              </span>{" "}
              το καλύτερο
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-sky-100/80 leading-relaxed mb-8 max-w-xl"
            >
              Σύγχρονη οδοντιατρική περίθαλψη σε ένα χαλαρό, φιλικό περιβάλλον.
              Χρησιμοποιούμε την πιο προηγμένη τεχνολογία για να σας χαρίσουμε
              το χαμόγελο που πάντα ονειρευόσασταν.
            </motion.p>

            {/* Badges row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              {badges.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-white/80 text-xs font-medium"
                >
                  <Icon size={13} className="text-cyan-300" />
                  {text}
                </div>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={handleBooking}
                className="inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white text-sky-700 font-bold text-base shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                Κλείστε Ραντεβού
              </button>
              <button
                onClick={handleServices}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold text-base hover:bg-white/20 transition-all duration-300"
              >
                Δείτε τις Υπηρεσίες
              </button>
            </motion.div>
          </div>

          {/* Right: visual element */}
          <div className="relative hidden lg:flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              className="relative"
            >
              {/* Main circle */}
              <div className="w-80 h-80 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <div className="w-64 h-64 rounded-full bg-white/15 border border-white/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-7xl mb-4">🦷</div>
                    <p className="text-white font-bold text-xl">Υγεία & Ομορφιά</p>
                    <p className="text-sky-200 text-sm mt-1">σε κάθε χαμόγελο</p>
                  </div>
                </div>
              </div>

              {/* Pulse rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-80 h-80 rounded-full border border-white/10 animate-pulse-ring" />
              </div>
            </motion.div>

            {/* Floating cards */}
            {floatingCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: card.delay }}
                className={`absolute ${card.position} animate-float`}
                style={{ animationDelay: `${i * 0.8}s` }}
              >
                {card.content}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={handleServices}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors group"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Κάντε Scroll</span>
        <ChevronDown size={20} className="animate-bounce" />
      </motion.button>
    </section>
  );
}
