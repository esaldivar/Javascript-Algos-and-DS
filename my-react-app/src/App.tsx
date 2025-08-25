import React from 'react'
import { Link } from 'react-router-dom'

export default function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1>
          Algorithms and Data Structures Gamified <code>{'</>'}</code>
        </h1>
        <p>Edit <code>src/components/App.tsx</code> and save to reload.</p>
        <p>
          <Link to="/algorithms">Go to Algorithms →</Link>
        </p>
      </header>
    </div>
  )
}
