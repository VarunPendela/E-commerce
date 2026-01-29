import React, { useState,useEffect } from 'react'
import { useLocation } from 'react-router-dom';
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets/admin_assets/assets';
const SearchBar = () => {

    const {search,setSearch,showsearch,setShowSearch}=useContext(ShopContext);
    const [visible,setVisible]=useState(false);
    const location=useLocation();

    useEffect   (()=>{
        if(location.pathname.includes('collection'))
            {
                setVisible(true);
            }
        else{
            setVisible(false);
        }},[location]);


  return showsearch &&visible ?(
    <div className='border-t border-b bg-gray-50 text-center'>
      <div className='inline-flex items-center justify-center border-gray-400 px-5'>
        <input value={search} onChange={(e)=>setSearch(e.target.value)} className='flex-1 outline-none bg-inherit'type='text' placeholder='search' />
        <img className='w-4 'src={assets.search_icon} alt="" />

        </div>
        <img onClick={()=>setShowSearch(false)}className='inline w-3 cursor-pointer'src={assets.cross_icon} alt="" />
    </div>
  ):null
}

export default SearchBar
