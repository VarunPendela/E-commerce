// src/components/ProductItem.jsx
import React from 'react'

const ProductItem = ({ id, image, name, price }) => {
  // image can be an array (from your products), so normalize:
  const imgSrc = Array.isArray(image) ? image[0] : image

  return (
    <div className="border rounded-md p-3 flex flex-col gap-2">
      <img src={imgSrc} alt={name} className="w-full object-cover" />
      <p className="text-sm font-medium">{name}</p>
      <p className="text-sm text-gray-600">${price}</p>
    </div>
  )
}

export default ProductItem
