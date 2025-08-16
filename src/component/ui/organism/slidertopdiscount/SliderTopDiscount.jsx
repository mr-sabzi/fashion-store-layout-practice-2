import { useRef } from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard } from 'swiper/modules'
import 'swiper/css';
import { useSelector } from 'react-redux';
import ProductCartTopDiscount from '../../molecules/productcarttopdiscount/ProductCartTopDiscount';
import BtnLeftArrowSlider from '../../molecules/btnleftarrowslider/BtnLeftArrowSlider';
import H1 from '../../atom/h1/H1';
import ContenSliderTopDiscount from '../../molecules/contenslidertopdiscount/ContenSliderTopDiscount';
function SliderTopDiscount() {
    const { loading, product, error } = useSelector((store) => store.product)
    const sortByDiscount = [...product].sort((a, b) => b.discountPercentage - a.discountPercentage).slice(0, 9)
    const swiperRef = useRef(null);
    if (loading) return <H1>ffff</H1>
    if (error) return <H1>{error}</H1>
    return (
        <div className='w-[78.33%] h-[460px] bg-[#F0C400] flex flex-row-reverse items-end relative rounded-[31px] py-[20px]'>
            <ContenSliderTopDiscount />
            <BtnLeftArrowSlider btn={swiperRef} type="right1" />
            <Swiper
            modules={[Keyboard]}
                onSwiper={(swiper) => swiperRef.current = swiper}
                slidesPerView={4}
                loop={true}
                keyboard={{
                    enabled: true,
                }}
                spaceBetween={20}
                className='slidertopdiscount w-[100%] h-96 my-10px'
            >
                {sortByDiscount.map((item) => (
                    <SwiperSlide>
                        <ProductCartTopDiscount {...item} />
                    </SwiperSlide>
                ))}
            </Swiper>
            <BtnLeftArrowSlider btn={swiperRef} type="left1" />
        </div>
    )
}

export default SliderTopDiscount
