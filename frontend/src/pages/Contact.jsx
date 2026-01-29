import React from 'react'
import { assets } from '../assets/assets/admin_assets/assets.js'

import Title from '../components/Title.jsx'
import NewsLetter from '../components/NewsLetter.jsx'
const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'Contact'} text2={'Us'}/>
      </div>
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
        <p className='font-semibold text-xl'>Our Store</p>
        <p className='text-gray-500'>1234 Street Name, City, Country</p>
        <p className='text-gray-500'>Phone: +1 (555) 123-4567</p>
        <p className='text-gray-500'>Email: info@ourstore.com</p>
        <p className='text-gray-500'>Carrers at Forever</p>
        <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500 px-8 py-2 rounded-full'>Explore Jobs</button>
        </div>
      </div>
      <NewsLetter/>
    </div>
  )
}

export default Contact
