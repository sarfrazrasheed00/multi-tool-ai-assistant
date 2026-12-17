import {
  Bot,
  CheckCircle2,
  Wrench,
  AlertCircle
} from 'lucide-react'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import type { QueryResponse } from '../types/assistant'

type ToolResponseProps = {
  result: QueryResponse
}

function ToolResponse({ result }: ToolResponseProps) {

  return (
    <section className="response-section">

      <div className="section-heading">
        <h2>AI Response</h2>
        <p>View the executed tools and generated response.</p>
      </div>

      <div className="submitted-query">
        <strong>Your Query</strong>
        <p>{result.query}</p>
      </div>

      <div className="execution-details">

        <div className="executed-tools">
          <Wrench size={16} />

          <span>Tools Used:</span>

          <strong>
            {result.toolsUsed.length > 0
              ? result.toolsUsed.join(', ')
              : 'None'}
          </strong>
        </div>

        <div className={`execution-status status-${result.status}`}>

          {result.status === 'success'
            ? <CheckCircle2 size={16} />
            : <AlertCircle size={16} />}

          <span>
            {result.status === 'success'
              ? 'Completed'
              : result.status === 'unsupported'
                ? 'Unsupported Query'
                : 'Failed'}
          </span>

        </div>

      </div>

      <div className="response-content">

        <div className="response-icon">
          <Bot size={22} />
        </div>

        <div className="response-text">
          <h3>Assistant Response</h3>

          {/* <p>{result.response}</p> */}
          <div className="markdown-response">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {result.response}
            </ReactMarkdown>
          </div>
        </div>

      </div>

    </section>
  )
}

export default ToolResponse