import React from 'react'
import { assets } from '../assets/assets/admin_assets/assets.js' // adjust path if needed
const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center'>
      <div>
        <img src={assets.exchange_icon} className='w-12 m-auto mb-5' alt="" />
        <p className='font-semibold'>Easy Exchange</p>
        <p className='text-gray-400'>We offer hassle-free exchanges within 30 days of purchase.</p>
       <img src={assets.quality_icon} className='w-12 m-auto mb-5' alt="" />
        <p className='font-semibold'>Quality Guarantee</p>
        <p className='text-gray-400'>We guarantee the quality of all our products.</p>
       <img src={assets.support_img} className='w-12 m-auto mb-5' alt="" />
        <p className='font-semibold'>Support</p>
        <p className='text-gray-400'>We offer 24/7 customer support for all our customers.</p>

       </div>
    </div>
  )
}

export default OurPolicy
