import { MotionConfig } from "framer-motion";
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Loopboard — a little order, one item at a time",
  description:
    "A focused todo board with independent auto-return timers and an interactive department directory dashboard.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/todolist.ico",
        sizes: "any",
        type: "image/x-icon",
      },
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
  themeColor: "#06B6D4",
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
      <body className="antialiased">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}