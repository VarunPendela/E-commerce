// src/components/Navbar.jsx
import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { assets } from '../assets/assets/admin_assets/assets.js'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'

const Navbar = () => {
  const [visible, setVisible] = useState(false)
  const {setShowSearch,getCartCount,navigate,token,setToken,setCartItems}=useContext(ShopContext);

  const logout=()=>{
    navigate('/login')
    localStorage.removeItem('token')
    setToken('')
    setCartItems({})
    
  }

  return (
    <div className="flex items-center justify-between py-5 font-medium">
      {/* Logo */}
      <img src={assets.logo} className="w-36" alt="logo" />

      {/* Desktop menu */}
      <ul className="hidden sm:flex gap-5 text-sm text-gray-700">
        <NavLink to="/" className="flex flex-col items-center gap-1">
          <p>HOME</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>

        <NavLink to="/collection" className="flex flex-col items-center gap-1">
          <p>COLLECTION</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>

        <NavLink to="/about" className="flex flex-col items-center gap-1">
          <p>ABOUT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>

        <NavLink to="/contact" className="flex flex-col items-center gap-1">
          <p>CONTACT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>

        <NavLink to="/cart" className="flex flex-col items-center gap-1">
          <p>{getCartCount()}</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
      </ul>

      {/* Right icons */}
      <div className="flex items-center gap-6">
        <img onClick={()=>setShowSearch(true)}
          src={assets.search_icon}
          className="w-5 cursor-pointer"
          alt="search"
        />

        <div className="group relative">
          
          <img onClick={()=>token?null:navigate('/login')}
          
            className="w-5 cursor-pointer"
            src={assets.profile_icon}
            alt="profile"
          />

          {/* Dropdown */}
          {token&&
          <div className="group-hover:block hidden absolute right-0 pt-4">
            <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-700">
              <p className="cursor-pointer hover:text-black">My Profile</p>
              <p onClick={()=>navigate('/orders')} className="cursor-pointer hover:text-black">Orders</p>
              <p onClick={logout} className="cursor-pointer hover:text-black">Logout</p>
            </div>
          </div>}
        </div>

        {/* Cart */}
        <Link to="/cart" className="relative">
          <img
            src={assets.cart_icon}
            className="w-5 cursor-pointer"
            alt="cart"
          />
          <p className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
            {getCartCount()}
          </p>
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setVisible(true)}
          className="sm:hidden"
        >
          <img
            src={assets.menu_icon}
            className="w-5 cursor-pointer"
            alt="menu"
          />
        </button>
      </div>

      {/* Mobile menu */}
      {visible && (
        <div className="fixed top-0 right-0 bottom-0 w-64 bg-white shadow-lg z-50">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-2 text-gray-600 cursor-pointer p-6"
          >
            <img className="h-4 rotate-180" src={assets.dropdown_icon} alt="" />
            <p>Back</p>
          </div>
          <nav className="flex flex-col">
            <NavLink
              onClick={() => setVisible(false)}
              className="py-2 pl-6 border-b"
              to="/"
            >
              HOME
            </NavLink>
            <NavLink
              onClick={() => setVisible(false)}
              className="py-2 pl-6 border-b"
              to="/collection"
            >
              COLLECTION
            </NavLink>
            <NavLink
              onClick={() => setVisible(false)}
              className="py-2 pl-6 border-b"
              to="/about"
            >
              ABOUT
            </NavLink>
            <NavLink
              onClick={() => setVisible(false)}
              className="py-2 pl-6 border-b"
              to="/contact"
            >
              CONTACT
            </NavLink>
          </nav>
        </div>
      )}
    </div>
  )
}

export default Navbar
