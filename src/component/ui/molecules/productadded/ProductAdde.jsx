import React from 'react'
import Span from '../../atom/span/Span'
import { useSelector } from 'react-redux'
import Img from '../../atom/img/Img';

function ProductAdde() {
  const store = useSelector((store) => store.shopingcart.cart)
  console.log(store);
  return (
    <div className='w-[927px] h-[593px] bg-slate-400 rounded-[25px] overflow-hidden'>
      <div className='flex gap-3 h-[83px] w-full bg-white border-b-2 border-dashed flex-row-reverse text-[#282828]'>
        <div className='w-[60%] h-full  text-right flex items-center justify-end'>
          <Span classname="w-[70%] text-center font-vazir font-normal text-[22px]">محصولات</Span>
        </div>
        <div className='w-[20%] h-full  text-right flex items-center justify-end'>
          <Span classname="w-[70%] text-center font-vazir font-normal text-[22px]">تعداد</Span>
        </div>
        <div className='w-[20%] h-full  text-right flex items-center justify-end'>
          <Span classname="w-[70%] text-center font-vazir font-normal text-[22px]">قیمت کل</Span>
        </div>
      </div>


      {store.length ? (
        <div className='w-full h-full overflow-y-auto bg-yellowc'>
          {store.map((item) => (
            <div className='flex gap-4 w-full h-[170px] border-b-[1px] border-[#00000033]'>
              <Img src={item.thumbnail}/>
              <div>
                <Span>{item.title}</Span>
                <div className={`bg-[${item.color}] rounded-full w-[15px] h-[15px]`}></div><Span>blue</Span>
              </div>
            </div>
          ))}
        </div>
      ) : ("hkhfjhjdgfjg")}

    </div>
  )
}

export default ProductAdde
