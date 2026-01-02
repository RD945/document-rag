"use client";

import { useState, useEffect } from "react";

interface HeaderProps {
    serverStatus: "online" | "offline" | "loading";
}

export default function Header({ serverStatus }: HeaderProps) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/50"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-6xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-3 group">
                        <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center glow-accent group-hover:glow-accent-strong transition-all duration-300">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <span className="text-xl font-bold text-white tracking-tight">
                            Document<span className="gradient-text-accent">RAG</span>
                        </span>
                    </a>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        <a href="#upload" className="text-zinc-400 hover:text-white transition-colors duration-200">
                            Upload
                        </a>
                        <a href="#chat" className="text-zinc-400 hover:text-white transition-colors duration-200">
                            Chat
                        </a>
                        <a href="#features" className="text-zinc-400 hover:text-white transition-colors duration-200">
                            Features
                        </a>
                        <a
                            href="http://localhost:8000/docs"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-zinc-400 hover:text-white transition-colors duration-200"
                        >
                            API Docs
                        </a>
                    </nav>

                    {/* Server Status */}
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/50 border border-zinc-800">
                            <span className={`status-dot ${serverStatus}`}></span>
                            <span className="text-xs font-medium text-zinc-400">
                                {serverStatus === "online" && "Backend Online"}
                                {serverStatus === "offline" && "Backend Offline"}
                                {serverStatus === "loading" && "Checking..."}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
