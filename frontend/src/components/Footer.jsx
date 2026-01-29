import React from 'react'

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 sm:gap-6 py-10 border-t mt-20'>
        <div>
            <img src={assets.logo} className='mb-5 w-32' />
            <p className='w-full md:w-2/3 text-gray-600'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Recusandae ipsam non maxime ullam minus iusto magnam nisi, cupiditate dolor placeat iure facilis corporis laboriosam maiores adipisci in nulla fugiat repudiandae.</p>

        </div>
        <div>
            <p className='text-xl font-medium mb-5'>Company</p>
            <ul className='flex flex-col gap-1 text-gray-600'></ul>
            <li>Home</li>
            <li>About us</li>
            <li>Contact</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>Get In Touch</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+91 9876543210</li>
                <li>support@ecommerce.com</li>
            </ul>
        </div>
              </div>
              <div>
                <hr />
                <p className='text-center text-gray-600'>© 2024 E-commerce. All rights reserved</p>
              </div>
    </div>
  )
}

export default Footer
