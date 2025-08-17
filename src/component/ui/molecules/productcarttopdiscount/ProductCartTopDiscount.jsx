import Img from '../../atom/img/Img'
import P from '../../atom/p/P'
import Span from '../../atom/span/Span'
import Icon from '../../atom/icon/Icon'
import { Link } from 'react-router-dom'

function ProductCartTopDiscount({ discountPercentage, price, thumbnail, title, id }) {
    const newprice = (price - (price * discountPercentage / 100)).toFixed(2)
    return (
        <div className='w-full flex flex-col items-center justify-between h-full overflow-hidden bg-white rounded-[13px] shadow-shadow3'>
            <Link to={`/product/${id}`} className="w-[100%] flex flex-col justify-between h-[100%]">
                <Img classname="w-[90%] h-[200px]" src={thumbnail} />
                <P classname="font-normal font-vazir text-[17px] m-[5px]">{title}</P>
                <div className='flex flex-wrap w-full px-[20px] py-[5px]'>
                    <P classname="w-full font-normal text-yellowc text-[22px]">${newprice}</P>
                    <div className='flex justify-between w-full'>
                        <Span classname="font-normal text-[14px] font-BYekan line-through">${price.toFixed(2)}</Span>
                        <Icon name="addcart" />
                    </div>
                </div>
            </Link>
        </div>
    )
}

export default ProductCartTopDiscount
