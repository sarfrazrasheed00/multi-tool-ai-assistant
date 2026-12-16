import Header from './components/Header'
import AvailableTools from './components/AvailableTools'
import QueryForm from './components/QueryForm'
import ToolResponse from './components/ToolResponse'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">

      <Header />

      <AvailableTools />

      <QueryForm />

      <ToolResponse />

      <Footer />

    </div>
  )
}

export default App