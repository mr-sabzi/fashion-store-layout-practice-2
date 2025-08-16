import Span from '../../atom/span/Span'
import ProductsCartC from '../productscartC/ProductsCartC';
function ProductAdde() {
  return (
    <div className='w-[927px] h-[593px] bg-white rounded-[25px] overflow-hidden'>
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
      <ProductsCartC  />
    </div>
  )
}
export default ProductAdde
