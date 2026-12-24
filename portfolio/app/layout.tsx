import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource-variable/space-grotesk";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/caveat/500.css";
import "./globals.css";
import { profile, projects } from "@/data/content";

export const metadata: Metadata = {
  metadataBase: new URL("https://mamaniselvam.is-a.dev"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  title: "Mamani Selvam R | AI & Data Science | Full Stack Developer",
  description: "Explore Mamani Selvam R's portfolio featuring artificial intelligence, data science, full stack development, blockchain authentication, technical projects and hackathon achievements.",
  keywords: "Mamani Selvam R, Mamani Selvam Portfolio, Artificial Intelligence, Data Science, Full Stack Developer, CryptographyScan, Blockchain Developer, Python, Machine Learning, Ethereum, Solidity, Sri Sairam Engineering College, Chennai Developer",
  openGraph: { url: "https://mamaniselvam.is-a.dev", siteName: "Mamani Selvam R Portfolio", title: "Mamani Selvam R — Engineering Intelligence", description: "AI & Data Science undergraduate exploring intelligent software systems, blockchain technology and data-driven digital solutions.", type: "website" },
};
export const viewport: Viewport = { themeColor: "#14213D" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", name: profile.name, jobTitle: profile.title, sameAs: [profile.github], alumniOf: "Bharathidasan Matriculation Higher Secondary School", affiliation: "Sri Sairam Engineering College, Chennai" },
    { "@type": "WebSite", name: `${profile.name} — Portfolio`, url: "https://mamaniselvam.is-a.dev" },
    ...projects.map((p) => ({ "@type": "CreativeWork", name: p.title, description: p.short, ...(p.live ? { url: p.live } : {}), author: profile.name })),
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
