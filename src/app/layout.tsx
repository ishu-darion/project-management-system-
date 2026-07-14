import type { Metadata } from "next";
import "./globals.css";

import { Providers } from "../providers/providers";

export const metadata: Metadata = {
  title: {
    default: "Project Management System",
    template: "%s | Project Management System",
  },
  description:
    "Enterprise Project Management System built with Next.js 16.",
  keywords: [
    "Project Management",
    "Tasks",
    "Kanban",
    "Dashboard",
    "Next.js",
    "Supabase",
    "Prisma",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}