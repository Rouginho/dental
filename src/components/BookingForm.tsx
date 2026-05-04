"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  MessageSquare,
  Stethoscope,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { saveAppointment } from "@/lib/supabase";

const services = [
  "Αισθητική Οδοντιατρική",
  "Εμφυτεύματα",
  "Ορθοδοντία / Invisalign",
  "Λεύκανση Δοντιών",
  "Προληπτική Φροντίδα",
  "Επείγουσα Εξέταση",
  "Παιδοδοντιατρική",
  "Άλλο",
];

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "14:00", "14:30", "15:00", "15:30", "16:00",
  "16:30", "17:00", "17:30", "18:00", "18:30", "19:00",
];

type Status = "idle" | "loading" | "success" | "error";

const defaultForm = {
  name: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

function Field({
  label,
  icon: Icon,
  required,
  children,
}: {
  label: string;
  icon: React.ElementType;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-slate-600 text-sm font-medium mb-1.5">
        <Icon size={13} className="text-sky-400" />
        {label}
        {required && <span className="text-rose-400">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm placeholder:text-slate-300 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all duration-200";

export default function BookingForm() {
  const [form, setForm] = useState(defaultForm);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const set = (field: keyof typeof defaultForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");

    // Basic validation
    if (!form.name || !form.phone || !form.email || !form.service || !form.date || !form.time) {
      setError("Παρακαλώ συμπληρώστε όλα τα υποχρεωτικά πεδία.");
      setStatus("error");
      return;
    }

    try {
      await saveAppointment(form);
      setStatus("success");
      setForm(defaultForm);
    } catch {
      setError("Κάτι πήγε στραβά. Παρακαλώ δοκιμάστε ξανά ή καλέστε μας στο 210 123 4567.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <section id="booking" className="py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="flex flex-col items-center gap-5"
          >
            <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center shadow-sm">
              <CheckCircle size={40} className="text-emerald-500" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800">Το ραντεβού σας καταχωρήθηκε!</h2>
            <p className="text-slate-500 text-lg">
              Θα επικοινωνήσουμε μαζί σας σύντομα για επιβεβαίωση.
              Σας ευχαριστούμε που μας εμπιστευτήκατε!
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-4 px-8 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold transition-colors"
            >
              Νέο Ραντεβού
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left info panel */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-600 text-sm font-semibold mb-4">
                Κλείστε Ραντεβού
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-5 leading-tight">
                Ξεκινήστε το{" "}
                <span className="gradient-text">ταξίδι σας</span>{" "}
                σήμερα
              </h2>
              <p className="text-slate-500 leading-relaxed mb-8">
                Συμπληρώστε τη φόρμα και η ομάδα μας θα επικοινωνήσει μαζί σας
                εντός 24 ωρών για επιβεβαίωση.
              </p>

              {/* Info boxes */}
              <div className="space-y-4">
                {[
                  { icon: Phone, label: "Τηλέφωνο", value: "210 123 4567" },
                  { icon: Mail, label: "Email", value: "info@dental-papadopoulos.gr" },
                  { icon: Clock, label: "Ωράριο", value: "Δευτ–Παρ: 09:00–20:00" },
                  { icon: Calendar, label: "Σάββατο", value: "09:00–14:00" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-sky-500" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium">{label}</p>
                      <p className="text-sm font-semibold text-slate-700">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl border border-slate-100 shadow-xl p-8"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                {/* Name */}
                <Field label="Ονοματεπώνυμο" icon={User} required>
                  <input
                    type="text"
                    placeholder="π.χ. Γιώργος Παπαδόπουλος"
                    value={form.name}
                    onChange={set("name")}
                    className={inputClass}
                  />
                </Field>

                {/* Phone */}
                <Field label="Τηλέφωνο" icon={Phone} required>
                  <input
                    type="tel"
                    placeholder="π.χ. 6901234567"
                    value={form.phone}
                    onChange={set("phone")}
                    className={inputClass}
                  />
                </Field>

                {/* Email */}
                <Field label="Email" icon={Mail} required>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    value={form.email}
                    onChange={set("email")}
                    className={inputClass}
                  />
                </Field>

                {/* Service */}
                <Field label="Υπηρεσία" icon={Stethoscope} required>
                  <select
                    value={form.service}
                    onChange={set("service")}
                    className={inputClass}
                  >
                    <option value="">Επιλέξτε Υπηρεσία</option>
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </Field>

                {/* Date */}
                <Field label="Ημερομηνία" icon={Calendar} required>
                  <input
                    type="date"
                    value={form.date}
                    onChange={set("date")}
                    min={new Date().toISOString().split("T")[0]}
                    className={inputClass}
                  />
                </Field>

                {/* Time */}
                <Field label="Ώρα" icon={Clock} required>
                  <select
                    value={form.time}
                    onChange={set("time")}
                    className={inputClass}
                  >
                    <option value="">Επιλέξτε Ώρα</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>

                {/* Message */}
                <div className="sm:col-span-2">
                  <Field label="Σχόλια / Σημειώσεις" icon={MessageSquare}>
                    <textarea
                      placeholder="Περιγράψτε σύντομα το πρόβλημα ή οτιδήποτε θέλετε να γνωρίζουμε..."
                      value={form.message}
                      onChange={set("message")}
                      rows={4}
                      className={`${inputClass} resize-none`}
                    />
                  </Field>
                </div>
              </div>

              {/* Error */}
              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-rose-500 text-sm bg-rose-50 border border-rose-100 rounded-xl px-4 py-3"
                >
                  {error}
                </motion.p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-6 w-full py-4 rounded-2xl bg-sky-500 hover:bg-sky-600 disabled:bg-sky-300 text-white font-bold text-base shadow-lg hover:shadow-sky-200 transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Καταχώρηση...
                  </>
                ) : (
                  "Κλείστε Ραντεβού"
                )}
              </button>

              <p className="mt-3 text-center text-xs text-slate-400">
                Επικοινωνούμε εντός 24 ωρών · Χωρίς δεσμεύσεις
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
