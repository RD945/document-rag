# DocumentRAG - Local Question Answering System

A RAG-based Question Answering System powered by Local LLMs

DocumentRAG is a self-hosted Retrieval-Augmented Generation (RAG) system that enables intelligent document querying using local language models. Built with FastAPI, LangChain, and Hugging Face transformers, it processes various document formats and provides accurate answers based on indexed knowledge.

## Features

- **Multi-Format Document Support** - PDF, DOCX, PPTX, XLSX, CSV, JSON, XML, HTML, code files, and more
- **Local LLM Processing** - Uses Qwen 2.5-3B model with 4-bit quantization for efficient inference
- **Vector-Based Retrieval** - FAISS vector store with BGE embeddings for semantic search
- **Conversational Context** - Maintains chat history for contextual follow-up questions
- **RESTful API** - Simple endpoints for document indexing and querying
- **Modern UI** - Clean, responsive Next.js frontend interface
- **Docker Support** - Containerized deployment for easy setup
- **GPU Acceleration** - Automatic CUDA detection with fallback to CPU

## Architecture

### Core Components

**Embedding Model**: `BAAI/bge-small-en-v1.5`
- Lightweight semantic embedding model
- Optimized for English text retrieval

**Language Model**: `Qwen/Qwen2.5-3B`
- 3B parameter conversational model
- 4-bit quantization for reduced memory footprint
- Supports chat template formatting

**Vector Store**: FAISS
- Fast similarity search
- Persistent local storage

**Document Processing**: Unstructured + LangChain
- Recursive text splitting (500 chars chunks, 200 overlap)
- Metadata preservation for source tracking

## Quick Start

### Docker Deployment (Recommended)

```bash
# Build the image
docker build -t documentrag .

# Run the container
docker run -p 8000:8000 documentrag
```

### Local Development

#### Prerequisites
- Python 3.10+
- Node.js 18+ and npm
- CUDA-compatible GPU (optional, recommended for local LLM inference)

#### 1. Backend Setup (API)

1. Clone the repository
```bash
git clone https://github.com/your-username/DocumentRAG.git
cd DocumentRAG
```

2. Create virtual environment
```bash
python -m venv .venv

# Linux/Mac
source .venv/bin/activate

# Windows
.venv\Scripts\activate
```

3. Install dependencies
```bash
pip install -r requirements.txt
```

4. Run the backend server
```bash
uvicorn backend:app --reload
```
The API will be available at `http://localhost:8000`.

#### 2. Frontend Setup (UI)

1. Navigate to the frontend directory
```bash
cd frontend
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```
The web interface will be available at `http://localhost:3000`.



## API Usage

### Interactive Documentation
Visit `http://localhost:8000/docs` for Swagger UI

### Index Documents

Upload files to build the knowledge base:

```bash
curl -X POST "http://localhost:8000/index" \
  -F "files=@document1.pdf" \
  -F "files=@document2.docx" \
  -F "files=@code.py"
```

**Response:**
```json
{
  "message": "Indexed 3 uploaded files. Total chunks: 145",
  "num_chunks": 145
}
```

### Query Documents

Ask questions with optional conversation history:

```bash
curl -X POST "http://localhost:8000/query" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What are the key features mentioned?",
    "history": [
      {"role": "user", "content": "Previous question"},
      {"role": "assistant", "content": "Previous answer"}
    ]
  }'
```

**Response:**
```json
{
  "answer": "Based on the indexed documents, the key features include...",
  "sources": ["document1.pdf", "document2.docx"]
}
```

## Configuration

### Model Selection

Edit `backend.py` to change models:

```python
EMBED_MODEL_NAME = "BAAI/bge-small-en-v1.5"
LLM_MODEL_NAME = "Qwen/Qwen2.5-3B"
```

### Chunking Parameters

Adjust text splitting:

```python
def chunk_documents(documents, chunk_size=500, chunk_overlap=200):
    # Modify chunk_size and chunk_overlap as needed
```

### Retrieval Settings

Configure number of retrieved chunks:

```python
def get_retriever(vector_store, retriever_top_k=10):
    # Increase retriever_top_k for more context
```

## Supported File Types

- **Documents**: PDF, DOCX, PPTX, ODT, ODP, ODS
- **Data**: XLSX, CSV, TSV, JSON, XML
- **Web**: HTML, EML, MSG
- **Code**: PY, JAVA, CPP, JS, TS, SQL, MD, CSS, LOG

Unsupported files are processed as plain text.

## Technical Details

### Quantization

The system attempts 4-bit quantization using BitsAndBytes:
- Reduces memory usage by ~75%
- Minimal accuracy loss
- Falls back to full precision if unavailable

### System Prompt

Default RAG instruction:
```
Using the information contained in the context and conversation history, 
give a comprehensive answer to the question. Respond only to the question 
asked, response should be concise and relevant to the question. 
If the answer cannot be deduced from the context, do not give an answer.
```

### Storage Locations

- **Models**: `./models/` (embedding + LLM cache)
- **Documents**: `./data/` (uploaded files)
- **Vector Store**: `./vector_store.faiss/`

## Troubleshooting

**Out of Memory Error**
- Reduce `max_new_tokens` in the pipeline configuration
- Switch to smaller LLM (e.g., Qwen1.5-1.8B)
- Use CPU-only mode by setting `DEVICE = "cpu"`

**Slow Inference**
- Enable GPU if available
- Ensure CUDA and bitsandbytes are installed
- Reduce `retriever_top_k` to fetch fewer chunks

**Document Loading Fails**
- Check file encoding (UTF-8 recommended)
- Verify Unstructured library installation: `pip install unstructured`
- Files will fallback to raw text parsing

## Contributing

Contributions are welcome! Areas for improvement:
- Add web scraping capabilities
- Implement reranking for better retrieval
- Support streaming responses
- Add authentication layer
- Multi-language model support

## License

This project is open source. Check the repository for license details.

## Acknowledgments

- [LangChain](https://github.com/langchain-ai/langchain) - RAG framework
- [Hugging Face](https://huggingface.co/) - Model hosting and transformers
- [Qwen Team](https://github.com/QwenLM) - Language model
- [FAISS](https://github.com/facebookresearch/faiss) - Vector search
