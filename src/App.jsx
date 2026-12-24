import './App.css'
import Home from './views/Home.jsx'
import About from './views/About.jsx'
import Contact from './views/Contact.jsx'
import NotFound from './views/NotFound.jsx'
import NavBar from './views/NavBar.jsx'

import { BrowserRouter, Routes, Route } from 'react-router';

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <div className="flex flex-col grow">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/*" element={<NotFound/>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App