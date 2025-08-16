import React from 'react'
import H1 from '../../atom/h1/H1'

function TitleShopping() {
    return (
        <div className=' flex w-[90%] items-center gap-3 my-[60px]'>
            <div className="w-full h-[2px] bg-[#00000087]"> </div>
            <H1 classname="whitespace-nowrap text-yellowc text-[32px] font-normal font-vazir " >سبد خرید شما</H1>
        </div>
    )
}

export default TitleShopping
