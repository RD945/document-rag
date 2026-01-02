"use client";

import { useState, useRef, useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ChatInterface from "@/components/ChatInterface";
import FileUpload from "@/components/FileUpload";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

export default function Home() {
  const [indexedFiles, setIndexedFiles] = useState<string[]>([]);
  const [isIndexing, setIsIndexing] = useState(false);
  const [serverStatus, setServerStatus] = useState<"online" | "offline" | "loading">("loading");
  const chatRef = useRef<HTMLDivElement>(null);

  // Check server status on mount
  useEffect(() => {
    const checkServer = async () => {
      try {
        const response = await fetch("http://localhost:8000/docs", { method: "HEAD" });
        setServerStatus(response.ok ? "online" : "offline");
      } catch {
        setServerStatus("offline");
      }
    };

    checkServer();
    const interval = setInterval(checkServer, 30000);
    return () => clearInterval(interval);
  }, []);

  const scrollToChat = () => {
    chatRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleFilesIndexed = (files: string[]) => {
    setIndexedFiles(files);
  };

  return (
    <main className="relative">
      <Header serverStatus={serverStatus} />

      <Hero onStartClick={scrollToChat} />

      <section id="upload" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Upload Your Documents
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Index your documents to build a searchable knowledge base.
              Supports PDF, DOCX, PPTX, code files, and more.
            </p>
          </div>

          <FileUpload
            onFilesIndexed={handleFilesIndexed}
            isIndexing={isIndexing}
            setIsIndexing={setIsIndexing}
          />

          {indexedFiles.length > 0 && (
            <div className="mt-8 glass-card rounded-2xl p-6 animate-fade-in-up">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Indexed Documents ({indexedFiles.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {indexedFiles.map((file, index) => (
                  <span key={index} className="source-tag">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    {file}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section ref={chatRef} id="chat" className="py-20 px-4 bg-zinc-950/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Ask Questions
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Query your indexed documents using natural language.
              Get accurate answers with source citations.
            </p>
          </div>

          <ChatInterface serverStatus={serverStatus} />
        </div>
      </section>

      <Features />

      <Footer />
    </main>
  );
}
