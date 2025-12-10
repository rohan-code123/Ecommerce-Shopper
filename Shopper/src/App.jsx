import { useState } from 'react'
import './App.css'
import { Navbar } from './Components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Shop from './Components/Pages/Shop'
import Men  from './Components/Pages/Men'
import Women from './Components/Pages/Women'
import Kid from './Components/Pages/Kid'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
       <Routes>
        <Route path='/' element={<Shop/>}/>
        <Route path='/Men' element={<Men/>}/>
        <Route path='/Women' element={<Women/>}/>
        <Route path='/Kid' element={<Kid/>}/>
       </Routes>
    </>
  )
}

export default App
