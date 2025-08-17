import React from 'react'
import BtnActiveTab from '../../molecules/BtnActiveTab/BtnActiveTab'
import DataProductTabs from '../../molecules/ProductTabs/DataProductTabs'

function ProductsTab() {
    return (
        <div className='flex justify-center w-full mt-16 rtl'>
            <div className='w-[80%] h-36'>
                <BtnActiveTab />
                <DataProductTabs />
            </div>
        </div>
    )
}

export default ProductsTab
