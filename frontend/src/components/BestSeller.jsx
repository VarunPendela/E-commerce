import React, { useContext } from 'react'
import {ShopContext} from '../context/ShopContext'
const BestSeller = () => {

const {products}=useContext(ShopContext);
const [bestseller,setBestSeller]=useState([]);

useEffect(()=>{
    const bestproduct=products.filter((item)=>(item.bestseller));
    setBestSeller(bestproduct.slice(0,5))
},[products])

  return (
    <div className='my-10'>
      <div className='text-center text-3x1 py-8 '>
        <Title text1={'Best'} text2={'Sellers'} />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
       
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eum accusantium minus ducimus, aspernatur exercitationem et similique sit? Ullam, reiciendis, tempora assumenda similique velit alias nam explicabo at optio, earum officia.</p>
       
      </div>
        <div className='grid grid-cols-2 '>
        {bestseller.map((item,index)=>(
            <ProductItem
            key={index} id={item._id} name={item.name} image={item.image} price={item.price}
        />))}
        </div>
    </div>
  )
}

export default BestSeller
