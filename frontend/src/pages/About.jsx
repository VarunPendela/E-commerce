import React from 'react'
import { assets } from '../assets/assets/admin_assets/assets.js'
import Title from '../components/Title.jsx'
import Newsletter from '../components/NewsLetter.jsx'
const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 borer-t' >
        <Title text1={"About "} text2={"Us"} />
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus, aut? Libero fugit, vero assumenda, delectus soluta facere vel maxime officiis aliquid ratione, sequi illum aut cupiditate amet! Itaque, quaerat. Ad?</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, asperiores vel mollitia molestiae iste earum. Magnam aliquam voluptas, dolor, illo, delectus suscipit vitae nisi similique eligendi est iusto deleniti! Ipsa!</p>
        <b className='text-gray-800'>Our Mission</b>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Asperiores, corporis libero facilis aperiam beatae eos iure labore sunt eveniet non ullam, modi perferendis tempore vitae. Vero fuga commodi aliquid dolore.</p>

                </div>
      </div>
      <div className='text-4xl py-4'>
      <Title text1={'Why'} text2={'Choose Us'} />
      </div>
      <div className='flex flex-col flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'> 
        <b>Quality Assurance</b>
        <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga libero earum odio tenetur repellendus eius odit praesentium! Iure minima, nisi unde aperiam ullam adipisci eaque non cupiditate, nam perspiciatis dolorum?</p>
        
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'> 
        <b>Convenience</b>
        <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga libero earum odio tenetur repellendus eius odit praesentium! Iure minima, nisi unde aperiam ullam adipisci eaque non cupiditate, nam perspiciatis dolorum?</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'> 
        <b>Exceptional Service</b>
        <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga libero earum odio tenetur repellendus eius odit praesentium! Iure minima, nisi unde aperiam ullam adipisci eaque non cupiditate, nam perspiciatis dolorum?</p>
        
        </div>
        
      </div>
      <Newsletter/>

    </div>
  )
}

export default About
