"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, Users, Award, Heart } from "lucide-react";

const stats = [
  { value: "15+", label: "Χρόνια Εμπειρίας", icon: Award },
  { value: "2,400+", label: "Ικανοποιημένοι Ασθενείς", icon: Users },
  { value: "4.9★", label: "Μέση Βαθμολογία", icon: Heart },
  { value: "98%", label: "Ποσοστό Επιτυχίας", icon: CheckCircle2 },
];

const points = [
  "Εξατομικευμένη αντιμετώπιση για κάθε ασθενή",
  "Σύγχρονος ιατρικός εξοπλισμός τελευταίας τεχνολογίας",
  "Ανώδυνες θεραπείες με ελάχιστο άγχος",
  "Ευέλικτα ωράρια και άμεση εξυπηρέτηση",
  "Διαφανής τιμολόγηση χωρίς κρυφές χρεώσεις",
];

const team = [
  { name: "Δρ. Γιώργος Παπαδόπουλος", role: "Οδοντίατρος", specialty: "Εμφυτεύματα & Αισθητική", initials: "ΓΠ" },
  { name: "Δρ. Μαρία Κωστοπούλου", role: "Ορθοδοντικός", specialty: "Invisalign & Brackets", initials: "ΜΚ" },
  { name: "Δρ. Νίκος Αλεξάνδρου", role: "Παιδοδοντίατρος", specialty: "Παιδική Φροντίδα", initials: "ΝΑ" },
];

function StatCard({ stat, index }: { stat: (typeof stats)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      className="text-center p-6 rounded-2xl bg-white border border-slate-100 shadow-sm"
    >
      <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center mx-auto mb-3">
        <stat.icon size={22} className="text-sky-500" />
      </div>
      <div className="text-3xl font-bold text-slate-800 mb-1">{stat.value}</div>
      <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
    </motion.div>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* Main about section */}
        <div ref={sectionRef} className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div
              className="w-full aspect-square max-w-md mx-auto rounded-3xl flex items-center justify-center relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 50%, #e0f2fe 100%)",
              }}
            >
              {/* Decorative circles */}
              <div className="absolute top-8 right-8 w-20 h-20 rounded-full bg-sky-200/50" />
              <div className="absolute bottom-12 left-6 w-14 h-14 rounded-full bg-cyan-200/60" />
              <div className="absolute top-1/2 left-8 w-8 h-8 rounded-full bg-blue-200/40" />

              <div className="relative z-10 text-center px-8">
                <div className="text-8xl mb-6">🏥</div>
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-md border border-white">
                  <p className="text-slate-800 font-bold text-lg mb-1">
                    Οδοντιατρείο Παπαδόπουλος
                  </p>
                  <p className="text-slate-500 text-sm">
                    Λεωφ. Κηφισίας 120, Αθήνα
                  </p>
                  <p className="text-sky-500 text-sm font-medium mt-1">
                    Δευτ–Παρ: 09:00–20:00
                  </p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-4 -right-4 lg:right-0 bg-white rounded-2xl p-4 shadow-xl border border-slate-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                  <CheckCircle2 size={20} className="text-emerald-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Πιστοποίηση</p>
                  <p className="text-sm font-bold text-slate-800">ISO 9001:2015</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-600 text-sm font-semibold mb-4">
              Σχετικά με εμάς
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-5 leading-tight">
              Φροντίδα που νιώθεις,{" "}
              <span className="gradient-text">αποτελέσματα που βλέπεις</span>
            </h2>
            <p className="text-slate-500 text-base leading-relaxed mb-6">
              Στο οδοντιατρείο μας πιστεύουμε ότι η επίσκεψη στον οδοντίατρο
              δεν πρέπει να είναι αγχωτική. Δημιουργήσαμε ένα χώρο όπου
              αισθάνεστε άνετα, ακούτε και καταλαβαίνετε κάθε βήμα της θεραπείας σας.
            </p>
            <ul className="space-y-3 mb-8">
              {points.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-3 text-slate-600 text-sm"
                >
                  <CheckCircle2 size={18} className="text-sky-500 mt-0.5 shrink-0" />
                  {point}
                </motion.li>
              ))}
            </ul>
            <button
              onClick={() => {
                const el = document.querySelector("#booking");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center px-7 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold shadow-md hover:shadow-sky-200 transition-all duration-200 hover:-translate-y-0.5"
            >
              Κλείστε Ραντεβού Σήμερα
            </button>
          </motion.div>
        </div>

        {/* Team section */}
        <div className="text-center mb-12">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-3">
            Η Ομάδα μας
          </h3>
          <p className="text-slate-500 max-w-xl mx-auto">
            Εξειδικευμένοι επαγγελματίες αφοσιωμένοι στην υγεία του χαμόγελού σας.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="text-center p-6 rounded-2xl border border-slate-100 bg-white hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center mx-auto mb-4 shadow-md">
                <span className="text-white font-bold text-xl">{member.initials}</span>
              </div>
              <h4 className="font-bold text-slate-800 mb-1">{member.name}</h4>
              <p className="text-sky-500 text-sm font-medium mb-1">{member.role}</p>
              <p className="text-slate-400 text-xs">{member.specialty}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
