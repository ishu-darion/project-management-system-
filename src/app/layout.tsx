import type { Metadata } from "next";
import "./globals.css";

import { Providers } from "../providers/providers";

export const metadata: Metadata = {
  title: {
    default: "Darion — Project Management",
    template: "%s | Darion",
  },
  description:
    "Enterprise-grade project management platform. Track projects, manage tasks, and collaborate with your team.",
  keywords: [
    "Project Management",
    "Tasks",
    "Kanban",
    "Dashboard",
    "Team Collaboration",
    "Darion",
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
      className="dark"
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