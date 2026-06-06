import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Priyanshi Soni | AI/ML Researcher & M.Tech Graduate",
  description:
    "Portfolio of Priyanshi Soni — M.Tech in IT, AI/ML Research Intern at ISRO. GATE & UGC-NET qualified researcher specializing in machine learning, backend engineering, and published research.",
  keywords: [
    "Priyanshi Soni",
    "AI/ML Researcher",
    "ISRO",
    "M.Tech",
    "Machine Learning",
    "Research Portfolio",
  ],
  authors: [{ name: "Priyanshi Soni" }],
  openGraph: {
    title: "Priyanshi Soni | AI/ML Researcher",
    description:
      "Post-graduate researcher at ISRO specializing in Applied ML, oceanographic modeling, and published AI/IoT research.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrains.variable} font-sans min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
