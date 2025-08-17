import React from 'react'
import { useActiveTab } from '../../../../context/activetabproductdeatails/ActiveTabProductDeatails'
import Button from '../../atom/button/Button';
const btnstabs = [
    { typetabs: "des",text:"توضیحات" },
    { typetabs: "items",text:"مشخصات " },
    { typetabs: "rewies",text:"نظرات" },
]
function BtnActiveTab() {
    const { activeHead, setactiveHead } = useActiveTab()
    console.log(activeHead);
    return (
        <div className="flex border-b ">
            {btnstabs.map((item) => (

                <Button
                    classname={`px-4 py-2  ${activeHead === item.typetabs
                  ? "border-b-2 border-[#F0C400]  text-[#F0C400]"
                            : ""
                        }`}
                    onclick={() => setactiveHead(item.typetabs)}
                >
                    {item.text}
                </Button>
            ))}
        </div>
    )
}

export default BtnActiveTab
