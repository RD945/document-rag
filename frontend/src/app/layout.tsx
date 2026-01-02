import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DocumentRAG | Intelligent Document Q&A",
  description: "A self-hosted RAG-based Question Answering System powered by Local LLMs. Upload documents and ask questions to get intelligent answers.",
  keywords: ["RAG", "Document QA", "AI", "LLM", "Vector Search", "FAISS", "Qwen"],
  authors: [{ name: "DocumentRAG Team" }],
  openGraph: {
    title: "DocumentRAG | Intelligent Document Q&A",
    description: "Upload documents and ask questions powered by local AI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-zinc-950">
        {/* Noise texture overlay */}
        <div className="noise-overlay"></div>
        
        {/* Main content */}
        {children}
      </body>
    </html>
  );
}
