import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import BackgroundVideo from "./components/BackgroundVideo";
import Intro from "./components/Intro";

const cinzel = localFont({
  src: "../public/fonts/CinzelDecorative-Regular.ttf",
  variable: "--font-cinzel",
  display: "swap",
});

const OG_IMAGE_URL =
  "https://haardiksagar.github.io/Haardik-Sagar-Portfolio/assets/haardik_profile_banner_1200x630.png";

export const metadata: Metadata = {
  metadataBase: new URL("https://haardiksagar.github.io/Haardik-Sagar-Portfolio/"),
  title: "Haardik S Sagar | Software Engineer",
  description:
    "I build things from 0 to 1. Explore my projects in backend engineering, distributed systems, and software development.",
  openGraph: {
    title: "Haardik S Sagar | Software Engineer",
    description:
      "I build things from 0 to 1. Explore my projects in backend engineering, distributed systems, and software development.",
    url: "https://haardiksagar.github.io/Haardik-Sagar-Portfolio/",
    type: "website",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Haardik S Sagar's software engineering portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Haardik S Sagar | Software Engineer",
    description: "Building things, one late night at a time.",
    images: [
      {
        url: OG_IMAGE_URL,
        alt: "Haardik S Sagar's software engineering portfolio",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-body bg-ink text-paper antialiased ${cinzel.variable}`}>
        <Intro name="haardik." label="Loading" once={false} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <BackgroundVideo />
          {/* {children} is where Next.js automatically injects your page.tsx content */}
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
