import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState('#6C63FF')

  return (
    <main className="page">
      <section className="color-card">
        <h1>Color Previewer</h1>
        <input
          className="color-input"
          type="text"
          aria-label="Enter a hex color"
          value={color}
          onChange={(event) => setColor(event.target.value)}
        />
        <div
          className="color-swatch"
          style={{ backgroundColor: color }}
        />
        <p className="selected-color">Selected color: {color.toUpperCase()}</p>
      </section>
    </main>
  )
}

export default App
