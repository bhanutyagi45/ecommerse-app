import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {
    const {products}=useContext(ShopContext);
    const[LatestProduct,setLatestProduct]=useState([]);
    useEffect(()=>{
        setLatestProduct(products.slice(0,30));
    },[products])
   
  return (
    <div className='my-10'>
        <div className='text-center py-8 text-3xl'>
           <Title text1={'LATEST'} text2={'COLLECTION'} />

             <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
             Lorem ipsum dolor sit amet, consectetur adipisicing elit Lorem ipsum dolor sit Lorem, ipsum.
             </p>
        </div>
        {/* Rendering products*/}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 gap-y-6'>
            {
                LatestProduct.map((item,index)=>(
                    <ProductItem  key={index} id={item._id} name={item.name} image={item.image} price={item.price} />
                ))
            }
        </div>
      
    </div>
  )
}

export default LatestCollection