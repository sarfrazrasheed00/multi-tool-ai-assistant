import { ExternalLink } from 'lucide-react'

function Footer() {
  return (
    <footer className="app-footer">

      <p>
        Built with React, FastAPI, LangChain & Groq
      </p>

      <a
        href="https://github.com/sarfrazrasheed00/multi-tool-ai-assistant"
        target="_blank"
        rel="noopener noreferrer"
      >
        <ExternalLink size={16} />
        View on GitHub
      </a>

      <p className="footer-credit">
        Developed by Sarfraz Rasheed
      </p>

    </footer>
  )
}

export default Footer