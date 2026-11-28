import type { Metadata } from "next";
import { Kanit, Spinnaker, Work_Sans } from "next/font/google";
import "./globals.css";

const spinnaker = Spinnaker({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-spinnaker",
  display: "swap",
});

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-kanit",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nativox — Every voice feels like home",
  description:
    "Hear your favorite actors in your own language, in their own voice.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${spinnaker.variable} ${kanit.variable} ${workSans.variable}`}>{children}</body>
    </html>
  );
}
