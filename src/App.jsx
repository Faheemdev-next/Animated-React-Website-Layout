import { useState } from 'react'
import './App.css'
import { HeroPage } from './components/HeroPage'
import {BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Dashboard from './components/Dashboard'
import Profile from './components/Profile'
function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<HeroPage/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
            <Route path='/profile' element={<Profile/>}/>

    </Routes>
    </BrowserRouter>
     
  )
}                          

export default App
