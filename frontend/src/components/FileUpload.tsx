"use client";

import { useState, useCallback } from "react";

interface FileUploadProps {
    onFilesIndexed: (files: string[]) => void;
    isIndexing: boolean;
    setIsIndexing: (value: boolean) => void;
}

export default function FileUpload({ onFilesIndexed, isIndexing, setIsIndexing }: FileUploadProps) {
    const [dragOver, setDragOver] = useState(false);
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setDragOver(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setDragOver(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setDragOver(false);
        const files = Array.from(e.dataTransfer.files);
        setSelectedFiles((prev) => [...prev, ...files]);
        setError(null);
        setSuccess(null);
    }, []);

    const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            setSelectedFiles((prev) => [...prev, ...files]);
            setError(null);
            setSuccess(null);
        }
    }, []);

    const removeFile = useCallback((index: number) => {
        setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    }, []);

    const handleUpload = async () => {
        if (selectedFiles.length === 0) {
            setError("Please select files to upload");
            return;
        }

        setIsIndexing(true);
        setError(null);
        setSuccess(null);
        setUploadProgress(0);

        const formData = new FormData();
        selectedFiles.forEach((file) => {
            formData.append("files", file);
        });

        try {
            const response = await fetch("http://localhost:8000/index", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || "Failed to index documents");
            }

            const data = await response.json();
            setSuccess(`Successfully indexed ${selectedFiles.length} files with ${data.num_chunks} chunks`);
            onFilesIndexed(selectedFiles.map((f) => f.name));
            setSelectedFiles([]);
            setUploadProgress(100);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to connect to backend server");
        } finally {
            setIsIndexing(false);
        }
    };

    const formatFileSize = (bytes: number) => {
        if (bytes < 1024) return bytes + " B";
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
        return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    };

    const getFileIcon = (fileName: string) => {
        const ext = fileName.split(".").pop()?.toLowerCase();
        if (["pdf"].includes(ext || "")) return "📄";
        if (["doc", "docx"].includes(ext || "")) return "📝";
        if (["xls", "xlsx", "csv"].includes(ext || "")) return "📊";
        if (["ppt", "pptx"].includes(ext || "")) return "📑";
        if (["py", "js", "ts", "java", "cpp"].includes(ext || "")) return "💻";
        if (["json", "xml", "html"].includes(ext || "")) return "🔧";
        return "📎";
    };

    return (
        <div className="space-y-6">
            {/* Drop zone */}
            <div
                className={`upload-zone p-8 md:p-12 ${dragOver ? "dragover" : ""}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    id="file-upload"
                    multiple
                    onChange={handleFileSelect}
                    className="hidden"
                    accept=".pdf,.docx,.pptx,.xlsx,.csv,.json,.xml,.html,.py,.java,.cpp,.js,.ts,.md,.txt"
                />
                <label htmlFor="file-upload" className="cursor-pointer block text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-zinc-800/50 flex items-center justify-center">
                        <svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    </div>
                    <p className="text-lg font-medium text-white mb-2">
                        Drag and drop files here
                    </p>
                    <p className="text-zinc-500 mb-4">
                        or click to browse
                    </p>
                    <span className="inline-block px-4 py-2 rounded-lg bg-zinc-800 text-sm text-zinc-300 hover:bg-zinc-700 transition-colors">
                        Select Files
                    </span>
                </label>
            </div>

            {/* Supported formats */}
            <div className="text-center">
                <p className="text-sm text-zinc-500">
                    Supported formats: PDF, DOCX, PPTX, XLSX, CSV, JSON, XML, HTML, Python, JavaScript, and more
                </p>
            </div>

            {/* Selected files list */}
            {selectedFiles.length > 0 && (
                <div className="glass-card rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Selected Files ({selectedFiles.length})
                    </h3>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                        {selectedFiles.map((file, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/50 border border-zinc-800"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">{getFileIcon(file.name)}</span>
                                    <div>
                                        <p className="text-sm font-medium text-white truncate max-w-[200px] md:max-w-[400px]">
                                            {file.name}
                                        </p>
                                        <p className="text-xs text-zinc-500">{formatFileSize(file.size)}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeFile(index)}
                                    className="p-2 rounded-lg hover:bg-zinc-800 transition-colors"
                                >
                                    <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Upload button */}
                    <button
                        onClick={handleUpload}
                        disabled={isIndexing}
                        className="w-full mt-4 btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isIndexing ? (
                            <>
                                <div className="loading-dots">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                                <span>Indexing Documents...</span>
                            </>
                        ) : (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                </svg>
                                Upload &amp; Index
                            </>
                        )}
                    </button>
                </div>
            )}

            {/* Progress bar */}
            {isIndexing && (
                <div className="glass-card rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-zinc-400">Indexing progress</span>
                        <span className="text-sm text-zinc-400">{uploadProgress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                        <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 animate-shimmer"
                            style={{ width: `${uploadProgress}%` }}
                        ></div>
                    </div>
                </div>
            )}

            {/* Error message */}
            {error && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-3">
                    <svg className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm text-red-400">{error}</p>
                </div>
            )}

            {/* Success message */}
            {success && (
                <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm text-green-400">{success}</p>
                </div>
            )}
        </div>
    );
}
