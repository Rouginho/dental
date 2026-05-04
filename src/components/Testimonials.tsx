"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ελένη Μαρκοπούλου",
    initials: "ΕΜ",
    color: "from-rose-400 to-pink-500",
    rating: 5,
    treatment: "Αισθητική Αποκατάσταση",
    text: "Επισκέπτομαι το οδοντιατρείο εδώ και τρία χρόνια και είμαι πάντα ευχαριστημένη. Ο Δρ. Παπαδόπουλος εξηγεί κάθε βήμα με απόλυτη σαφήνεια και το αποτέλεσμα με τα veneers ξεπέρασε κάθε προσδοκία μου!",
  },
  {
    name: "Κώστας Δημητρίου",
    initials: "ΚΔ",
    color: "from-sky-400 to-blue-500",
    rating: 5,
    treatment: "Εμφύτευμα",
    text: "Είχα μεγάλο άγχος για το εμφύτευμα, αλλά η ομάδα με έκανε να νιώσω τόσο άνετα. Η διαδικασία ήταν ανώδυνη και το αποτέλεσμα είναι υπέροχο. Συνιστώ ανεπιφύλακτα!",
  },
  {
    name: "Σοφία Αντωνίου",
    initials: "ΣΑ",
    color: "from-emerald-400 to-teal-500",
    rating: 5,
    treatment: "Invisalign",
    text: "Μετά από 18 μήνες Invisalign τα δόντια μου είναι τέλεια. Η Δρ. Κωστοπούλου ήταν πάντα διαθέσιμη για τυχόν απορίες. Αξίζει κάθε σεντ!",
  },
  {
    name: "Μανώλης Σταυράκης",
    initials: "ΜΣ",
    color: "from-violet-400 to-purple-500",
    rating: 5,
    treatment: "Λεύκανση & Καθαρισμός",
    text: "Ήρθα για έναν απλό καθαρισμό και έφυγα με ένα χαμόγελο που δεν είχα ξαναδεί! Η ατμόσφαιρα είναι χαλαρή, ζεστή και επαγγελματική ταυτόχρονα.",
  },
  {
    name: "Άννα Παναγοπούλου",
    initials: "ΑΠ",
    color: "from-amber-400 to-orange-500",
    rating: 5,
    treatment: "Παιδοδοντιατρική",
    text: "Ο γιος μου φοβόταν τον οδοντίατρο, αλλά ο Δρ. Αλεξάνδρου τον κέρδισε με υπομονή και χιούμορ. Τώρα ανυπομονεί για κάθε επίσκεψη!",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const go = (dir: 1 | -1) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  };

  return (
    <section id="testimonials" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-600 text-sm font-semibold mb-4"
          >
            Τι Λένε οι Ασθενείς μας
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mb-4"
          >
            Αληθινές{" "}
            <span className="gradient-text">Ιστορίες Επιτυχίας</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-500 text-lg max-w-xl mx-auto"
          >
            Πάνω από 2.400 ασθενείς μας εμπιστεύτηκαν το χαμόγελό τους.
          </motion.p>
        </div>

        {/* Carousel */}
        <div className="max-w-3xl mx-auto">
          <div className="relative min-h-[280px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-slate-100 h-full flex flex-col justify-between">
                  <Quote size={36} className="text-sky-100 mb-4" />
                  <p className="text-slate-700 text-base sm:text-lg leading-relaxed italic flex-1 mb-6">
                    &ldquo;{testimonials[current].text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${testimonials[current].color} flex items-center justify-center shadow-md`}
                      >
                        <span className="text-white font-bold text-sm">
                          {testimonials[current].initials}
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-sm">
                          {testimonials[current].name}
                        </p>
                        <p className="text-slate-400 text-xs">
                          {testimonials[current].treatment}
                        </p>
                      </div>
                    </div>
                    <Stars count={testimonials[current].rating} />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => go(-1)}
              className="w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-sky-500 hover:border-sky-200 transition-all duration-200 shadow-sm"
              aria-label="Προηγούμενο"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? "w-6 bg-sky-500" : "w-2 bg-slate-200 hover:bg-slate-300"
                  }`}
                  aria-label={`Μαρτυρία ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => go(1)}
              className="w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-sky-500 hover:border-sky-200 transition-all duration-200 shadow-sm"
              aria-label="Επόμενο"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Mini testimonial cards */}
        <div className="grid sm:grid-cols-3 gap-4 mt-12">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
              className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 ${
                current === i
                  ? "border-sky-200 bg-sky-50 shadow-sm"
                  : "border-slate-100 bg-white hover:border-sky-100 hover:bg-sky-50/50"
              }`}
            >
              <Stars count={t.rating} />
              <p className="text-slate-600 text-xs mt-2 line-clamp-2 italic">&ldquo;{t.text}&rdquo;</p>
              <p className="text-slate-800 font-semibold text-xs mt-3">{t.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
