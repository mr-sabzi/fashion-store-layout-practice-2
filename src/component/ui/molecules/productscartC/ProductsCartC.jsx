import React from 'react'
import H1 from '../../atom/h1/H1'
import P from '../../atom/p/P'
import Button from '../../atom/button/Button'
import Icon from '../../atom/icon/Icon'
import Span from '../../atom/span/Span'
import Img from '../../atom/img/Img'
import { addcart, decrementnumbercart, removecart } from '../../../../features/shopingcart/cartSlice'
import { useDispatch, useSelector } from 'react-redux'

function ProductsCartC() {
    const dispatch = useDispatch()
    const store = useSelector((store) => store.shopingcart.cart)
    
    return (
        <>
            {store.length ? (
                <div className='flex flex-col w-full max-h-[510px] overflow-y-auto mh-full bg-white '>
                    {store.map((item) => (
                        <div className='flex flex-row-reverse gap-9 w-full min-h-[170px] border-b-[1px]  border-[#00000033] items-center'>
                            <div className='flex items-center gap-9 w-[60%] flex-row-reverse'>
                                <Img classname="w-[170px] h-full" src={item.thumbnail} />
                                <div className='flex flex-col items-end gap-3'>
                                    <Span>{item.title}</Span>
                                    <div className='flex items-center gap-4'>
                                        <Span>{item.color.name}</Span>
                                        <div className={`bg-[] rounded-full w-[15px] h-[15px]`} style={{background:`${item?.color?.code}`}}></div>
                                        
                                    </div>
                                </div>
                            </div>
                            <div className='w-[20%] h-full flex items-center justify-end'>
                                <div className='w-[107px] h-[34px] flex justify-between overflow-hidden rounded-[12px] border-[1px] border-[#00000080]'>
                                    <Button onclick={() => dispatch(decrementnumbercart(item))} disabled={item.qyn == 1} classname="w-[30px] border-r-[1px] border-[#00000080] h-full grid place-items-center">
                                        <Icon name="decrementNcart" />
                                    </Button>
                                    <div className='w-[60%] h-full flex items-center justify-center'>
                                        <Span>{item.qyn}</Span>
                                    </div>
                                    <Button onclick={() => dispatch(addcart(item))} disabled={item.qyn == item.stock} classname="w-[30px] border-l-[1px] border-[#00000080] h-full grid place-items-center">
                                        <Icon name="incrementNcart" />
                                    </Button>
                                </div>
                            </div>
                            <div className='w-[20%] h-full flex gap-16 justify-end'>
                                <Button onclick={() => dispatch(removecart(item))}>
                                    <Icon name="removeproductofcart" />
                                </Button>
                                <div className='flex flex-col gap-1'>
                                    <P classname='font-BYekan text-yellowc font-normal text-[18px]'>${(item.price * item.qyn - (item.price * item.qyn * item.discountPercentage / 100)).toFixed(2)}</P>
                                    <P classname='font-BYekan line-through text-[#00000099] font-normal text-[18px]'>${(item.price * item.qyn).toFixed(2)}</P>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <H1 classname="text-center text-yellowc text-[40px] p-10"> محصولی اضافه نشده</H1>
            )}
        </>
    )
}

export default ProductsCartC
