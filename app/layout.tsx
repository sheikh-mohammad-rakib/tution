import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Teachers Board",
  description: "Browse public teacher profiles in a clean tuition-matching dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full bg-slate-50 text-slate-800">{children}</body>
    </html>
  );
}
