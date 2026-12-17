# Multi-Tool AI Assistant

A full-stack AI-powered assistant that automatically selects and executes relevant tools based on natural language queries. It combines large language models with custom Python tools and external APIs to deliver contextual, real-time responses.

Built using React, TypeScript, FastAPI, LangChain, and Groq.

## Features

- Natural language query processing
- Automatic tool selection using LLM tool calling
- Multiple tool executions within a single query
- Current weather and exchange rate information
- Wikipedia and web search integration
- Dynamic response generation using tool results
- Markdown-formatted responses
- Source attribution
- Request and response validation
- Centralized error handling
- Responsive and modern user interface

## Available Tools

| Tool | Description |
|---|---|
| Calculator | Performs basic arithmetic calculations |
| Date & Time | Retrieves current date and time across different time zones |
| Weather | Retrieves current weather information using Open-Meteo |
| Currency Converter | Converts currencies using daily updated exchange rates |
| Wikipedia Search | Retrieves articles and factual information from Wikipedia |
| Web Search | Searches the internet using Tavily Search API |

## Tech Stack

### Frontend

- React.js
- TypeScript
- Vite
- CSS
- Lucide React
- React Markdown
- Remark GFM

### Backend

- Python
- FastAPI
- LangChain
- LangChain Groq
- Pydantic
- Requests
- Uvicorn

### LLM

- Groq API
- OpenAI GPT-OSS 20B

### External APIs

- Open-Meteo API
- ExchangeRate-API
- Wikipedia MediaWiki API
- Tavily Search API

The language model determines which tools are relevant to the user's query. The backend executes the selected tools and passes their results back to the model to generate a combined response.

The application supports iterative tool execution, allowing multiple tools to be called during a single request.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sarfrazrasheed00/multi-tool-ai-assistant.git
cd multi-tool-ai-assistant
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

On Linux or macOS:

```bash
source venv/bin/activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend directory:

```env
APP_NAME=Multi-Tool AI Assistant
GROQ_API_KEY=your_groq_api_key
LLM_MODEL=openai/gpt-oss-20b
TAVILY_API_KEY=your_tavily_api_key
```

Start the backend server:

```bash
uvicorn app.main:app --reload
```

Backend: http://127.0.0.1:8000

Swagger documentation: http://127.0.0.1:8000/docs

3. Frontend Setup

Open a new terminal:

cd frontend
npm install

Create a .env file inside the frontend directory:

VITE_API_URL=http://127.0.0.1:8000/api

Start the development server:

npm run dev

Frontend: http://localhost:5173

Author

Sarfraz Rasheed

GitHub: sarfrazrasheed00
