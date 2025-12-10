import React from 'react'
import './Navbar.css'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../Assets/logo.png'
import cart from '../Assets/cart_icon.png'


export const Navbar = () => {

  const [menu, setMenu] = useState("shop");


  return (
    <nav>
      <div className="nav-logo">
        <img src={logo} alt=''/>
        <p>Shopper</p>
        </div>
      <ul className='nav-menu'>
        
           <Link to={"/"}><li onClick={() => {setMenu("shop")}}>Shop{menu==="shop"?<hr/>:<></>}</li></Link>
           <Link to={"/Men"}><li onClick={() => {setMenu("Men")}}>Men{menu==="Men"?<hr/>:<></>}</li></Link>
           <Link to={"/Women"}><li onClick={() => {setMenu("Women")}}>Women{menu==="Women"?<hr/>:<></>}</li></Link>
           <Link to={"/Kid"}><li onClick={() => {setMenu("Kid")}}>Kids{menu==="Kid"?<hr/>:<></>}</li></Link>
      </ul>

      <div className="nav-login-cart">
      
        <button>Login</button>
       <div className="nav-wishlist">
        <img src={cart} alt="" />
        <div className="nav-cart-count">0</div>
        </div></div>
    </nav>
  )
}
