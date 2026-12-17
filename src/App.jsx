import React from 'react'
import Home from './components/Home'
import { Route, Routes } from 'react-router-dom'
import About from './components/About'
import ProjectDetail from './components/ProjectDetail'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useBurn } from './components/PageBurn'


const App = () => {

  const navigate = useNavigate()
const burn = useBurn()

  return (
    <div className="h-dvh flex flex-col ">

      <div className="navbar fixed h-[8vh] inset-0 z-[70] flex items-center justify-between px-5 md:px-10">
  <div>
    <Link to="/">
    <h1 className="text-[1rem] md:text-[1.2rem] uppercase tracking-wider font-anta">Ayush Singh</h1>
    </Link>
  </div>
  <div
  className="font-anta text-[0.9rem] md:text-[1rem] uppercase cursor-pointer"
  onClick={() => burn(() => navigate('/about'))}
>
  About
</div>
</div>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/project/:id" element={<ProjectDetail/>} />

      </Routes>

      
<div className="footer relative z-[70] shrink-0 font-anta px-5 md:px-[3vw] py-5 md:py-0 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0 md:h-[10vh] w-full">

  <div className="copyright">
    <h3 className="text-[0.9rem] md:text-[1rem] uppercase font-[480]">@2026 Ayush Singh</h3>
  </div>

  <div className="contactInfo w-full md:w-[45%] flex items-center justify-between md:h-full">
    <div className="socials flex flex-wrap gap-4 md:gap-5">
      <h3 className="text-[0.9rem] md:text-[1rem] leading-[1.3] font-[500]">Instagram</h3>
      <h3 className="text-[0.9rem] md:text-[1rem] leading-[1.3] font-[500]">LinkedIn</h3>
      <h3 className="text-[0.9rem] md:text-[1rem] leading-[1.3] font-[500]">Github</h3>
      <h3 className="text-[0.9rem] md:text-[1rem] leading-[1.3] font-[500]">X</h3>
    </div>
  </div>

  <div className="email">
    <h3 className="text-[0.95rem] md:text-[1rem] font-[450]">Any Project ? or Collaboration ?</h3>
    <h4 className="text-[0.85rem] md:text-[0.9rem] font-[600]">ayushsingh@gmail.com</h4>
  </div>
</div>

    </div>
  )
}

export default App