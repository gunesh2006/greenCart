import React from 'react'
import ProductCard from './productCard'
import { useAppContext } from '../context/AppContext'

const BestSeller = () => {
    let {product}=useAppContext();
  return (
    <div className='mt-16'>
        <p className='font-medium text-2xl md:text-3xl'>Best Sellers</p>
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4-gap-3 md:gap-6 lg:grid-cols-5'>
        {product.filter((eachProduct)=> eachProduct.inStock).slice(0,5).map((eachProduct,index)=>(
            <ProductCard key={index} product={eachProduct}/>
        ))}
        </div>
    </div>
  )
}

export default BestSeller