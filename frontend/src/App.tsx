import { useState } from 'react'
import type { QueryResponse } from './types/assistant'
import Header from './components/Header'
import AvailableTools from './components/AvailableTools'
import QueryForm from './components/QueryForm'
import ToolResponse from './components/ToolResponse'
import Footer from './components/Footer'
import './App.css'

function App() {

  const [query, setQuery] = useState('')
  const [result, setResult] = useState<QueryResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmitQuery() {
    if (!query.trim() || isLoading) {
      return
    }

    setIsLoading(true)
    setError('')
    setResult(null)

    try {
      // Simulate API request delay
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // const mockResponse: QueryResponse = {
      //   query: query.trim(),
      //   response: 'This is a sample response for frontend testing.',
      //   toolsUsed: ['Calculator'],
      //   status: 'success'
      // }

      // setResult(mockResponse)

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/query`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ query }),
        }
      )

      if (!response.ok) {
        throw new Error('Unable to process your query.')
      }

      const data: QueryResponse = await response.json()

      setResult(data)

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      )

    } finally {

      setIsLoading(false)

    }
  }

  return (
    <div className="app">

      <Header />

      <AvailableTools />

      <QueryForm
        query={query}
        setQuery={setQuery}
        onSubmit={handleSubmitQuery}
        isLoading={isLoading}
        error={error}
      />

      {result && <ToolResponse result={result} />}

      <Footer />

    </div>
  )
}

export default App