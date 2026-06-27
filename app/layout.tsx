import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VP — Veszprémi Péter | Web & SaaS Fejlesztés",
  description:
    "Prémium webfejlesztés és Website-as-a-Service (WaaS) ügynökség. Modern, gyors, szép weboldalak növekedésre tervezve.",
  keywords: ["webfejlesztés", "SaaS", "WaaS", "portfólió", "Next.js", "React"],
  openGraph: {
    title: "VP — Veszprémi Péter",
    description: "Prémium webfejlesztés & WaaS ügynökség",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
