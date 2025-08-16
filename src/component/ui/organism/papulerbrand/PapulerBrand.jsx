import React from 'react'
import PapulerBrandContent from '../../molecules/PapulerBrandcontent/PapulerBrandContent'
const imgs = ["src/assets/images/Rectangle76.png","src/assets/images/Rectangle77.png","src/assets/images/Rectangle78.png","src/assets/images/Rectangle79.png","src/assets/images/Rectangle80.png"]
function PapulerBrand() {
    return (
        <div className='w-[78.33%] my-[60px]'>
                <PapulerBrandContent imgs={imgs}/>
        </div>
    )
}

export default PapulerBrand
