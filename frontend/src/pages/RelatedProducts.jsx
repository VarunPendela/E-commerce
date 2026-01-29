import React, { useState } from 'react'

const RelatedProducts = (category,subCategory) => {
    const {products}=useContext(ShopContext);
    const [related,setRelated]=useState([]);

    useEffect(()=>
        {
            if(products.length>0){
                let productsCopy=products.slice();
                productsCopy=productsCopy.filter((item)=>category===item.category );
                productsCopy=productsCopy.filter((item)=>subCategory===item.subCategory);
                setRelated(productsCop.slice(0,5));
            }
        },[])

  return (
    <div className='my-24'>
      <div className='text-center text-3xl py-2' >
        <Title text1={'Related Products'} text2={"PRODUCTS"}></Title>
      
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
        {related.map((item, index) => (
          <ProductItem key={index} id={item._id} name={item.name} price={item.price} image={item.image} />
        ))}
      </div>
    </div>
  )
}

export default RelatedProducts
