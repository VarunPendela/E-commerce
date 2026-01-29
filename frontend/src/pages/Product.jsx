import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import RelatedProducts from './RelatedProducts';

const Product = () => {
  const {productId}=useParams();
  const {products,currency,addToCart}=useContext(ShopContext);
  const [productData,setProductData]=useState(false);
  const [image,setImage]=useState('');
  const [size,setSize]=useState('');



  const fetchProductData=async()=>{
    products.map((item)=>{
      if(item._id===productId){
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    })
  }

  useEffect(()=>{
    fetchProductData();
  },[productId])


  return productData ?(
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
      {/* Images section */}
      <div>
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex flex-row sm:flex-col gap-3 overflow-x-auto sm:overflow-x-visible'>
          {
            productData.image.map((item,index)=>(
              <img onClick={()=>setImage(item)} key={index} src={item} className='w-20 h-20 object-cover cursor-pointer border' alt="" />
            ))
          }
        </div>
        <div className='w-full sm:w-[80%]'>
          <img className='w-full h-auto object-cover' src={image} alt="" />
        </div>
      </div>
      {/* Product details */}\
      <div className='flex-1'>
        <h2 className='text-3xl font-medium'>{productData.name}</h2>
        <div className='flex items-center gap-1 mt-2'>
          <img src={assets.star_icon} alt="" className='w-3 5'/>
          <img src={assets.star_icon} alt="" className='w-3 5'/>
          <img src={assets.star_icon} alt="" className='w-3 5'/>
          <img src={assets.star_icon} alt="" className='w-3 5'/>
          <img src={assets.dull_icon} alt="" className='w-3 5'/>
          <p className='pl-2'>122</p>
        </div>
        <p className='my-4 text-gray-600'>{productData.description}</p>
        <p className='text-2xl font-semibold'>{currency}{productData.price}</p>
        <div className='flex flex-col gap-4 my-8'>
          <p>Select Size</p>
          <div className='flex gap-2'>
            {productData.sizes.map((item,index)=>(
              <button onClick={()=>setSize(item)} key={index} className={`border px-4 py-2 hover:border-black transition-colors duration-300 ${item===size?'border-orange-500':''}`}>{item}</button>
            ))}
          </div>
        </div>
        <button onClick={()=>addToCart(productData._id,size)}className='mt-6 bg-black text-white px-6 py-3 hover:bg-gray-800 transition-colors duration-300'>Add to Cart</button>
      <hr className='mt-8 sm:w-4/5'/>
      <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
        <p>100% original</p>
        <p>Cash on Delivery</p>
        <p>return easy</p>

      </div>
      </div>
    </div>
            {/*Description and related products*/}
            <div className='mt-20'>
              <div className='flex'>
                <b className='border px-5 py-3 text-sm'>Description</b>
                <p className='border px-5 py-3 text-sm'>Reviews</p>
              </div>
              <div className='flex flex-col gap-4 border px-6 py-4 text-sm '>
                <p>{productData.description}</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi ducimus, odit velit neque ipsum modi necessitatibus nostrum eveniet tempore nisi aut culpa inventore expedita dicta perferendis ad porro, numquam minima.</p>

              </div>
            </div>
            {/*  Dislplay Related Products Section */}
            <RelatedProducts category={productData.category} subCategory={productData.subCategory}/>
    </div>
    </div>
  ): <div className='text-center my-10'>Loading...</div>
}


export default Product
