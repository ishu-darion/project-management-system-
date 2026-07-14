"use client";

// Fallback-only Providers implementation.
// The project currently runs in an environment where optional UI deps
// like `next-themes` and `sonner` may not be installed, which otherwise
// crashes the app and makes routes look like 404s.

export function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

