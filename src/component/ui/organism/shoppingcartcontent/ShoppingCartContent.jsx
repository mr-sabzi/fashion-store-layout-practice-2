import React from 'react'
import TitleShopping from '../../molecules/titleshopping/TitleShopping'
import ProductAdde from '../../molecules/productadded/ProductAdde'
import TotalPriceProductAdded from '../../molecules/totalpriceproductadded/TotalPriceProductAdded'

function ShoppingCartContent() {
    return (
        <div className='flex flex-col items-center gap-4'>
            <TitleShopping />
            <div className='flex gap-9 '>
                <TotalPriceProductAdded />
                <ProductAdde />
            </div>
        </div>
    )
}

export default ShoppingCartContent
