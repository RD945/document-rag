"use client";

const features = [
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
        ),
        title: "Local LLM Processing",
        description: "All processing happens on your machine. Uses Qwen 2.5-3B with 4-bit quantization for efficient GPU memory usage.",
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
        ),
        title: "Multi-Format Support",
        description: "Index PDFs, Word docs, PowerPoints, Excel files, CSVs, JSON, code files, and many more formats seamlessly.",
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        ),
        title: "Semantic Search",
        description: "FAISS vector store with BGE embeddings enables fast and accurate semantic similarity search across your documents.",
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
        ),
        title: "Conversational Context",
        description: "Maintains chat history for contextual follow-up questions, enabling natural multi-turn conversations.",
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
        ),
        title: "RESTful API",
        description: "Simple and intuitive API endpoints for document indexing and querying. Full Swagger documentation included.",
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
        ),
        title: "GPU Accelerated",
        description: "Automatic CUDA detection with seamless fallback to CPU. Get the best performance from your hardware.",
    },
];

export default function Features() {
    return (
        <section id="features" className="py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16 animate-fade-in-up">
                    <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
                        Powerful Features
                    </h2>
                    <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
                        Built with modern technologies for intelligent document processing
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="glass-card glass-card-hover rounded-2xl p-6 animate-fade-in-up"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-4 text-blue-400">
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-white mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-zinc-400 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Architecture diagram */}
                <div className="mt-20 glass-card rounded-2xl p-8 animate-fade-in-up">
                    <h3 className="text-xl font-semibold text-white mb-6 text-center">
                        System Architecture
                    </h3>
                    <div className="grid md:grid-cols-4 gap-4 text-center">
                        {[
                            { label: "Documents", icon: "📄", desc: "PDF, DOCX, Code..." },
                            { label: "Chunking", icon: "✂️", desc: "500 char chunks" },
                            { label: "Embeddings", icon: "🧬", desc: "BGE-small-en" },
                            { label: "Vector Store", icon: "🗄️", desc: "FAISS Index" },
                        ].map((step, index) => (
                            <div key={index} className="relative">
                                <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
                                    <span className="text-3xl mb-2 block">{step.icon}</span>
                                    <p className="font-medium text-white text-sm">{step.label}</p>
                                    <p className="text-xs text-zinc-500 mt-1">{step.desc}</p>
                                </div>
                                {index < 3 && (
                                    <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                                        <svg className="w-4 h-4 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-center my-6">
                        <svg className="w-6 h-6 text-zinc-600 rotate-90 md:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 text-center">
                        {[
                            { label: "Query", icon: "❓", desc: "Natural language" },
                            { label: "Retrieval", icon: "🔍", desc: "Top-10 chunks" },
                            { label: "LLM Response", icon: "🤖", desc: "Qwen 2.5-3B" },
                        ].map((step, index) => (
                            <div key={index} className="relative">
                                <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
                                    <span className="text-3xl mb-2 block">{step.icon}</span>
                                    <p className="font-medium text-white text-sm">{step.label}</p>
                                    <p className="text-xs text-zinc-500 mt-1">{step.desc}</p>
                                </div>
                                {index < 2 && (
                                    <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                                        <svg className="w-4 h-4 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
