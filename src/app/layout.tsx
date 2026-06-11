import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vishal Arunagiri - Personal Portfolio",
  description:
    "SDE-1 who ships features end to end — frontend, backend, and DevOps — turning ideas into fast, production-ready products.",
  keywords: [
    "Vishal Arunagiri",
    "Software Engineer",
    "SDE-1",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "AI",
    "Machine Learning",
    "Portfolio",
  ],
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Vishal Arunagiri - Personal Portfolio",
    description:
      "SDE-1 who ships features end to end — frontend, backend, and DevOps — turning ideas into fast, production-ready products.",
    type: "website",
    images: ["https://avatars.githubusercontent.com/u/193346097?v=4"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
