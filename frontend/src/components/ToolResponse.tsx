import { Bot, CheckCircle2, Wrench } from 'lucide-react'

function ToolResponse() {
  return (
    <section className="response-section">

      <div className="section-heading">
        <h2>AI Response</h2>
        <p>View the executed tools and generated response.</p>
      </div>

      <div className="execution-details">

        <div className="executed-tools">
          <Wrench size={16} />
          <span>Tool Used:</span>
          <strong>Calculator</strong>
        </div>

        <div className="execution-status">
          <CheckCircle2 size={16} />
          <span>Completed</span>
        </div>

      </div>

      <div className="response-content">

        <div className="response-icon">
          <Bot size={22} />
        </div>

        <div className="response-text">
          <h3>Assistant Response</h3>

          <p>
            The result of multiplying 25 by 40 is 1,000.
          </p>
        </div>

      </div>

    </section>
  )
}

export default ToolResponse