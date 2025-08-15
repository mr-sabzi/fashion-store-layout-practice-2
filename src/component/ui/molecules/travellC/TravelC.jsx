import Img from "../../atom/img/Img"

function TravelC({thumbnail, id, index}) {
    return (
        <div className={`w-[24%] bg-green-700 grid place-items-center rounded-[10px] ${index === 0 && "h-[293px] bg-gradient-to-t from-[#212121] to-[#477558]"} ${index === 1 && "h-[293px] bg-gradient-to-t from-[#5f4233] to-[#373737]"} ${index === 2 && "h-[435px] bg-gradient-to-t from-[#a6998d] to-[#3d3732]"} ${index === 3 && "h-[435px] bg-gradient-to-t from-[#ffe5bd] to-[#292929]"} ${index === 4 && "h-[435px] lg:mt-[-140px] bg-gradient-to-t from-[#ba2639] to-[#232323]"} ${index === 5 && "[435px] lg:mt-[-140px] bg-gradient-to-t from-[#767676] to-[#d6d6d8]"} ${index === 6 && "h-[293px] bg-gradient-to-t from-[#010103] to-[#9a8762]"} ${index === 7 && "h-[293px] bg-gradient-to-t from-[#f8cf76] to-[#774e33]"}`}>
            <Img src={thumbnail} />
        </div>
    )
}

export default TravelC
