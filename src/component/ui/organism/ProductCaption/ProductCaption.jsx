import React from 'react'
import { ProductCaptionLeft } from '../../molecules/ProductCaptionLeft/ProductCaptionLeft'
import ProductCaptionRight from '../../molecules/ProductCaptionRight/ProductCaptionRight'

export const ProductCaption = ({data = {}}) => {
  console.log(data);
  
  return (
      <div className='flex h-[600px] w-[100%]  justify-center pt-[50px]' >
        <ProductCaptionLeft data={data}/>
       <ProductCaptionRight data={data}/> 
      </div>
  )
}
