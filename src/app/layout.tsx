import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { education, profile, siteUrl, skills } from "@/lib/portfolio-data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const title = "Mohamed BAKKOURI- Futur lauréat en marketing et action commerciale";
const description =
  "Mohamed BAKKOURI- Futur lauréat en marketing et action commerciale à l'ENCG Fès - ex-CPGEiste. SEO, SEA, GEO, Social Media, Analytics & Stratégie de marque.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Mohamed Bakkouri",
    "Marketing Digital",
    "SEO",
    "Social Media",
    "ENCG Fès",
    "Digital Marketing Specialist",
    "Maroc",
    "Spécialiste Marketing Digital",
    "Marketing Digital Maroc",
    "SEO Maroc",
    "Fès",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  publisher: profile.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "EclGD6eXzkMTbBDVDiU89iRiY5tZtsGE1c2ToCngjZI",
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: profile.name,
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mohamed BAKKOURI — Futur lauréat en marketing et action commerciale",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: profile.name,
    alternateName: ["Med Bakkouri"],
    url: `${siteUrl}/`,
    inLanguage: "fr",
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mohamed BAKKOURI",
    jobTitle: profile.role,
    description: `${profile.headline}. Compétences en SEO, SEA, GEO, Social Media, Analytics & Stratégie de marque.`,
    url: `${siteUrl}/`,
    image: `${siteUrl}/mohamed-portrait.jpeg`,
    email: `mailto:${profile.email}`,
    telephone: profile.phoneHref.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Fès",
      addressCountry: "MA",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education[0].school,
      sameAs: "https://encgf.ma",
    },
    knowsAbout: skills.map((s) => s.name),
    sameAs: [profile.linkedin, profile.github],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${geistMono.variable} ${spaceGrotesk.variable} antialiased bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
