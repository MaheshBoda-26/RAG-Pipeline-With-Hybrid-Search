import type { Metadata, Viewport } from "next";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";

export const metadata: Metadata = {
  metadataBase: new URL("https://rag-pipeline.dev"),
  title: {
    default: "RAG Pipeline | Hybrid Search Over Internal Docs",
    template: "%s | RAG Pipeline",
  },
  description:
    "Production-grade RAG pipeline with dense vector search, BM25 sparse retrieval, reciprocal rank fusion, cross-encoder reranking, and grounded generation with verified inline citations.",
  keywords: [
    "RAG",
    "retrieval-augmented generation",
    "hybrid search",
    "vector search",
    "BM25",
    "Qdrant",
    "LLM reranking",
    "citations",
  ],
  authors: [{ name: "Mahesh Boda" }],
  creator: "Mahesh Boda",
  publisher: "RAG Pipeline",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rag-pipeline.dev",
    siteName: "RAG Pipeline",
    title: "RAG Pipeline | Hybrid Search Over Internal Docs",
    description:
      "Production-grade RAG pipeline with dense vector search, BM25 sparse retrieval, reciprocal rank fusion, cross-encoder reranking, and grounded generation with verified inline citations.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "RAG Pipeline - Hybrid Search Over Internal Docs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ragpipeline",
    creator: "@maheshboda",
    title: "RAG Pipeline | Hybrid Search Over Internal Docs",
    description:
      "Production-grade RAG pipeline with hybrid search, LLM reranking, and verified citations.",
    images: ["/og-image.svg"],
  },
  verification: {
    google: "google-site-verification-token",
  },
  alternates: {
    canonical: "https://rag-pipeline.dev",
    types: {
      "application/rss+xml": "https://rag-pipeline.dev/feed.xml",
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#12151B" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}