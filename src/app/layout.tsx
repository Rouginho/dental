import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Οδοντιατρείο Παπαδόπουλος | Χαμογελάστε με Αυτοπεποίθηση",
  description:
    "Σύγχρονο οδοντιατρείο στην Αθήνα. Αισθητική οδοντιατρική, ορθοδοντία, εμφυτεύματα. Κλείστε ραντεβού σήμερα.",
  keywords: "οδοντιατρείο, οδοντίατρος, αισθητική οδοντιατρική, Αθήνα, ορθοδοντία",
  authors: [{ name: "Οδοντιατρείο Παπαδόπουλος" }],
  openGraph: {
    title: "Οδοντιατρείο Παπαδόπουλος",
    description: "Χαμογελάστε με Αυτοπεποίθηση",
    type: "website",
    locale: "el_GR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="el" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
