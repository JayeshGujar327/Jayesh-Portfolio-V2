import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import CursorBall from "@/components/CursorBall";
import InteractionSounds from "@/components/InteractionSounds";
import "./globals.css";

const social = localFont({
  variable: "--font-social",
  src: "../public/fonts/ABCSocialMono-Regular.woff2",
});

const helvetica = localFont({
  variable: "--font-helvetica",
  src: "../public/fonts/HelveticaNowText-Regular.woff2",
});

const impact = localFont({
  variable: "--font-impact",
  src: "../public/fonts/Impact.woff2",
});

const script = localFont({src:"../public/fonts/homemade-apple.woff2",variable:"--font-script"});
const hand = localFont({src:[{path:"../public/fonts/caveat.woff2",weight:"400"},{path:"../public/fonts/caveat-bold.woff2",weight:"600"}],variable:"--font-hand"});
const note = localFont({src:"../public/fonts/shadows-into-light.woff2",variable:"--font-note"});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: { default: "Jayesh Gujar | Java Full Stack Developer", template: "%s | Jayesh Gujar" },
  authors: [{name:"Jayesh Gujar"}],
  description: "Java and React projects by Jayesh Gujar, a final-year Computer Science student from Pune. Explore SmartPrep AI, SmartCare, EIGHTEEN and more.",
};

export const viewport: Viewport = {
  themeColor: "#f3f3e9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${social.variable} ${helvetica.variable} ${impact.variable} ${script.variable} ${hand.variable} ${note.variable} min-h-full flex flex-col bg-spring text-ink font-helvetica antialiased`}
      >
        <CursorBall />
        <InteractionSounds />
        {children}
      </body>
    </html>
  );
}
