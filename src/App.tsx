import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './components/Header/Header'

import Home from './pages/Home/home'
import Art from './pages/Art/Art'
import CAD from './pages/CAD/CAD'
import Projects from './pages/Projects/Projects'

function App() {
  return (
    <BrowserRouter>
      <Header />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/art" element={<Art />} />
        <Route path="/cad" element={<CAD />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
