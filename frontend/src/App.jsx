
import { useState } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Home')

  const pages = {
    Home: <Home />,
    About: <About />,
    Skills: <Skills />,
    Projects: <Projects />,
    Contact: <Contact />
  }

  return (
    <div className="portfolio">
      <nav className="navbar">
        <h2 className="logo">Sudarshan.</h2>

        <div className="nav-links">
          {Object.keys(pages).map((page) => (
            <button
              key={page}
              className={activePage === page ? 'active' : ''}
              onClick={() => setActivePage(page)}
            >
              {page}
            </button>
          ))}
        </div>
      </nav>

      <main className="page-content" key={activePage}>
        {pages[activePage]}
      </main>

      <footer className="footer">
        © 2026 Sudarshan Gaikwad. All Rights Reserved.
      </footer>
    </div>
  )
}

export default App
