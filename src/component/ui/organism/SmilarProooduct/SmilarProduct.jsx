import SmilarProductC from "../../molecules/smilarproductC/SmilarProductC"

function SmilarProduct({data, title}) {
    return (
        <div className="flex items-center justify-center my-[60px] w-full">
            <SmilarProductC title={title} data={data} />
        </div>
    )
}

export default SmilarProduct
