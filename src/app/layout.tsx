import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Akkhor - School Management System Admin Dashboard",
    template: "%s | Akkhor School Management",
  },
  description:
    "Pixel-perfect Akkhor Admin Dashboard for School Management System. Manage students, teachers, classes, earnings, expenses, attendance, and routines.",
  keywords: [
    "School Management",
    "Admin Dashboard",
    "Akkhor",
    "Education Management",
    "Student Management",
    "Teacher Portal",
  ],
  authors: [{ name: "Wasim Ali" }],
  icons: {
    icon: "/favicon.ico",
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
      className={`${hankenGrotesk.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col selection:bg-brand selection:text-white"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
