import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Banking Agent — From Fraud Detection to Financial Assistance",
  description:
    "A Multi-Agent Banking Workflow with Deterministic ML and Retrieval-Augmented Reasoning. Read the paper, download the PDF, or view the source on GitHub.",
  keywords: [
    "Banking Agent",
    "LangGraph",
    "Multi-Agent",
    "RAG",
    "Fraud Detection",
    "SQL Agent",
    "Financial Assistant",
  ],
  authors: [{ name: "NaNa7Miiii" }],
  openGraph: {
    title: "Banking Agent — From Fraud Detection to Financial Assistance",
    description:
      "A Multi-Agent Banking Workflow with Deterministic ML and Retrieval-Augmented Reasoning.",
    type: "article",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Banking Agent Report",
    description:
      "A Multi-Agent Banking Workflow with Deterministic ML and Retrieval-Augmented Reasoning.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f1a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans">{children}</body>
    </html>
  );
}
