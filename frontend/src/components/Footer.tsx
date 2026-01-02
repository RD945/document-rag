"use client";

export default function Footer() {
    return (
        <footer className="border-t border-zinc-800 py-12 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <span className="text-xl font-bold text-white">
                                Document<span className="gradient-text-accent">RAG</span>
                            </span>
                        </div>
                        <p className="text-zinc-500 text-sm max-w-md">
                            A self-hosted RAG-based Question Answering System powered by Local LLMs.
                            Upload documents and ask questions to get intelligent answers.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <a href="#upload" className="text-zinc-500 hover:text-white transition-colors text-sm">
                                    Upload Documents
                                </a>
                            </li>
                            <li>
                                <a href="#chat" className="text-zinc-500 hover:text-white transition-colors text-sm">
                                    Chat Interface
                                </a>
                            </li>
                            <li>
                                <a href="#features" className="text-zinc-500 hover:text-white transition-colors text-sm">
                                    Features
                                </a>
                            </li>
                            <li>
                                <a
                                    href="http://localhost:8000/docs"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-zinc-500 hover:text-white transition-colors text-sm"
                                >
                                    API Documentation
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Tech Stack */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Built With</h4>
                        <ul className="space-y-2">
                            <li>
                                <a
                                    href="https://github.com/langchain-ai/langchain"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-zinc-500 hover:text-white transition-colors text-sm"
                                >
                                    LangChain
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://huggingface.co/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-zinc-500 hover:text-white transition-colors text-sm"
                                >
                                    Hugging Face
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://github.com/facebookresearch/faiss"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-zinc-500 hover:text-white transition-colors text-sm"
                                >
                                    FAISS
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://fastapi.tiangolo.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-zinc-500 hover:text-white transition-colors text-sm"
                                >
                                    FastAPI
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-zinc-600 text-sm">
                        © {new Date().getFullYear()} DocumentRAG. Open source project.
                    </p>
                    <div className="flex items-center gap-6">
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-zinc-500 hover:text-white transition-colors"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
