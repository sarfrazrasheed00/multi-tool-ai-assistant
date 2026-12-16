import {
  Calculator,
  CloudSun,
  Search,
  BookOpen,
  Banknote,
  Clock
} from 'lucide-react'

const tools = [
  {
    id: 1,
    name: 'Calculator',
    description: 'Perform mathematical calculations.',
    icon: Calculator
  },
  {
    id: 2,
    name: 'Weather',
    description: 'Get current weather information.',
    icon: CloudSun
  },
  {
    id: 3,
    name: 'Web Search',
    description: 'Find information from the internet.',
    icon: Search
  },
  {
    id: 4,
    name: 'Wikipedia',
    description: 'Explore general knowledge.',
    icon: BookOpen
  },
  {
    id: 5,
    name: 'Currency Converter',
    description: 'Convert between currencies.',
    icon: Banknote
  },
  {
    id: 6,
    name: 'Date & Time',
    description: 'Get current date and time.',
    icon: Clock
  }
]

function AvailableTools() {
  return (
    <section className="available-tools">

      <div className="section-heading">
        <h2>Available Tools</h2>
        <p>AI automatically selects the relevant tool for your query.</p>
      </div>

      <div className="tools-grid">

        {tools.map((tool) => {
          const Icon = tool.icon

          return (
            <div className="tool-card" key={tool.id}>

              <div className="tool-icon">
                <Icon size={22} />
              </div>

              <h3>{tool.name}</h3>

              <p>{tool.description}</p>

            </div>
          )
        })}

      </div>

    </section>
  )
}

export default AvailableTools