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
        <img src={logo} />
        <p>SHOPPER</p>
        </div>
      <ul className='nav-menu'>
        
           <li onClick={() => {setMenu("shop")}}><Link style={{textDecoration: 'none'}} to={"/"}>Shop</Link>{menu==="shop"?<hr/>:<></>}</li>
           <li onClick={() => {setMenu("Men")}}><Link  style={{textDecoration: 'none'}} to={"/ShopCategory"}>Men</Link>{menu==="Men"?<hr/>:<></>}</li>
           <li onClick={() => {setMenu("Women")}}><Link  style={{textDecoration: 'none'}} to={"/ShopCategory"}>Women</Link>{menu==="Women"?<hr/>:<></>}</li>
           <li onClick={() => {setMenu("Kid")}}><Link style={{textDecoration: 'none'}} to={"/ShopCategory"}>Kids</Link>{menu==="Kid"?<hr/>:<></>}</li>
      </ul>

      <div className="nav-login-cart">
      
        <Link to={"/login"}><button >Login</button></Link>
       <Link to={"/cart"}><img src={cart} alt="" /></Link>
        
        <div className="nav-cart-count" >0</div>
        </div>
    </nav>
  )
}
