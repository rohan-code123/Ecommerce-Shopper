import { useState } from 'react'
import './App.css'
import{ BrowserRouter } from 'react-router-dom'
import { Navbar } from './Components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import ShopCategory from './Components/Pages/ShopCategory'
import Product from './Components/Pages/Product'
import Cart from './Components/Pages/Cart'
import LoginSignup from './Components/Pages/LoginSignup'
import Shop from './Components/Pages/Shop'
import Footer from './Components/Footer/Footer'
import men_banner from './Components/Assets/banner_mens.png'
import women_banner from './Components/Assets/banner_women.png'
import kid_banner from './Components/Assets/banner_kids.png'





function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
      <Navbar/>
       <Routes>
      <Route path='/' element={<Shop/>}/>
      <Route path='/men' element={<ShopCategory banner={men_banner} category="men"/>}/>
    <Route path='/women' element={<ShopCategory banner={women_banner} category="women"/>}/>
    <Route path='/ShopCategory' element={<ShopCategory banner={kid_banner} category="kid"/>}/>
      <Route path='/product' element={<Product/>}/>
      <Route path=':productId' element={<Product/>}/>
       </Routes>

       
       <Routes>
       
        <Route path='cart' element={<Cart/>}/>
        <Route path='Login' element={<LoginSignup/>}/>
       </Routes>
       <Footer/>
       </BrowserRouter>
    </>
  )
}

export default App
