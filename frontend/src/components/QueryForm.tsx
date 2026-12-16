import { Send } from 'lucide-react'

function QueryForm() {
  return (
    <section className="query-section">

      <div className="section-heading">
        <h2>Ask a Question</h2>
        <p>Enter your query and let AI select the appropriate tool.</p>
      </div>

      <form className="query-form">

        <div className="form-group">
          <label htmlFor="query">Your Query</label>

          <textarea
            id="query"
            name="query"
            placeholder="e.g. What is the current weather in Karachi?"
            rows={4}
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          <Send size={18} />
          Submit Query
        </button>

      </form>

    </section>
  )
}

export default QueryForm