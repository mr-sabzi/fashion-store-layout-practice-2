import React from 'react'
import { useSelector } from 'react-redux'
import Span from '../../atom/span/Span'
import Icon from '../../atom/icon/Icon';
import P from '../../atom/p/P';
import Button from '../../atom/button/Button';

function TotalPriceProductAdded() {
  const store = useSelector((store) => store.shopingcart.cart)
  console.log(store);


  const totalrealprice = store.reduce((a, i) => a + (i.price * i.qyn), 0).toFixed(2);
  const totaldiscountprice = store.reduce((a, i) => a + (i.price * i.discountPercentage / 100 * i.qyn), 0).toFixed(2);
  const sum = (totalrealprice - totaldiscountprice).toFixed(2)

  return (
    <div className='w-[371px] h-[441px] bg-white p-[30px] flex flex-col justify-between rounded-[25px]'>
      <div className='flex flex-col w-full  gap-[10px] pb-12 border-b-2 border-dashed border-[#000000]'>
        <div className='flex justify-between w-full'>
          <Span classname="font-BYekan font-normal text-[24px] grid place-items-center text-[#000000D9]">${totalrealprice}</Span>
          <Span classname="font-vazir font-normal text-[18px] text-[#282828CC] ">قیمت کالا ها</Span>
        </div>
        <div className='flex justify-between w-full'>
          <Span classname="font-BYekan font-normal text-[24px] text-yellowc">${totaldiscountprice}</Span>
          <Span classname="font-vazir font-normal text-[18px] grid place-items-center text-[#282828CC] ">تخفیف کالا ها</Span>
        </div>
      </div>
      <div className='flex flex-col gap-10 pt-8'>
        <div className='flex justify-between w-full'>
          <Span classname="font-BYekan font-normal text-[24px] text-yellowc">${sum}</Span>
          <Span classname="font-vazir font-normal text-[18px] grid place-items-center text-[#282828CC] ">جمع سبد خرید</Span>
        </div>
        <div className='flex gap-8'>
          <P classname="font-light font-vazir w-[90%] text-right text-[14px] text-[#000000B2]">هزینه‌ی ارسال در ادامه بر اساس آدرس، زمان و نحوه‌ی ارسال انتخابی شما‌ محاسبه و به این مبلغ اضافه خواهد شد.</P>
          <Icon name="carofsendproduct" />
        </div>
      </div>
      <Button classname="w-full p-[10px] bg-yellowc rounded-[12px]">
          <Span classname="font-vazir font-medium text-[34px] text-white ">ثبت سفارش</Span>
      </Button>
    </div>
  )
}

export default TotalPriceProductAdded
