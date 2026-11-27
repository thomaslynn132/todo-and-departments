import { MotionConfig } from "framer-motion";
import type { Metadata, Viewport } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Departments — Loopboard",
  description:
    "Interactive department directory dashboard with people grouped by company department, gender ratios, age ranges, hair colors, and postal codes.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/departments.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#1D4ED8",
  width: "device-width",
  initialScale: 1,
};

export default function DepartmentsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased" suppressHydrationWarning>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}