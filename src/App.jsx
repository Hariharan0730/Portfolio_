import { Routes, Route } from "react-router-dom"

import ScrollReveal from "./components/ScrollReveal"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import About from "./pages/About"
import Skills from "./pages/Skills"
import Contact from "./pages/Contact"
import Projects from "./pages/Projects"
import "./styles/global.css"
function App() {

  return (
    <>
      <ScrollReveal />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer currentYear={new Date().getFullYear()} />
    </>
  )
}

export default App
