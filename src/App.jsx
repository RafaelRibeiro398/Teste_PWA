import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Page1 from './pages/page1'
import Page2 from './pages/page2'
import './App.css'

function Home() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Home</h1>

      <img src='https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Instituto_Federal_de_S%C3%A3o_Paulo_-_Marca_Vertical_2015.svg/250px-Instituto_Federal_de_S%C3%A3o_Paulo_-_Marca_Vertical_2015.svg.png'></img>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>

      <p>Ir para outras páginas:</p>

      <nav>
        <ul>
          <li>
            <Link to="/page1">Ir para Página 1</Link>
          </li>
          <li>
            <Link to="/page2">Ir para Página 2</Link>
          </li>
        </ul>
      </nav>
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/page1" element={<Page1 />} />
      <Route path="/page2" element={<Page2 />} />
    </Routes>
  )
}

export default App
