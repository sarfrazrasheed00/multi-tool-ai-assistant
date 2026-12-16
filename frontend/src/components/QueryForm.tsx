import { Send, LoaderCircle, AlertCircle } from 'lucide-react'
import type { SubmitEvent } from 'react'

type QueryFormProps = {
  query: string
  setQuery: (query: string) => void
  onSubmit: () => void
  isLoading: boolean
  error: string
}

function QueryForm({
  query,
  setQuery,
  onSubmit,
  isLoading,
  error
}: QueryFormProps) {

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onSubmit()
  }

  return (
    <section className="query-section">

      <div className="section-heading">
        <h2>Ask a Question</h2>
        <p>
          Enter your query and let AI select the appropriate tool.
        </p>
      </div>

      <form
        className="query-form"
        onSubmit={handleSubmit}
      >

        <div className="form-group">
          <label htmlFor="query">Your Query</label>

          <textarea
            id="query"
            name="query"
            placeholder="e.g. What is the current weather in Karachi?"
            rows={4}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={isLoading}
            required
          />
        </div>

        {error && (
          <div className="error-message" role="alert">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          className="submit-btn"
          disabled={!query.trim() || isLoading}
          aria-busy={isLoading}
        >
          {isLoading ? (
            <>
              <LoaderCircle size={18} className="spinner" />
              Processing Query...
            </>
          ) : (
            <>
              <Send size={18} />
              Submit Query
            </>
          )}
        </button>

      </form>

    </section>
  )
}

export default QueryForm