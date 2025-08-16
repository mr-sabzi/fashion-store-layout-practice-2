import H1 from "../../atom/h1/H1"
import Img from "../../atom/img/Img"
import { Palette } from "color-thief-react"
function TravelC({ thumbnail, id, index }) {
    return (
        <Palette src={thumbnail} crossOrigin="anonymous" format="hex" colorCount={2}>
            {({ data, loading }) => {
                if (loading) return <H1>loding ...</H1>
                const gradient = data ? `linear-gradient(to right ,${data[0]},${data[1]})` : '#000'
                console.log(data);
                return (
                    <div className={`w-[24%] bg-green-700 grid place-items-center rounded-[10px] ${index === 0 && "h-[293px]"} ${index === 1 && "h-[293px] "} ${index === 2 && "h-[435px] "} ${index === 3 && "h-[435px] "} ${index === 4 && "h-[435px] lg:mt-[-140px] "} ${index === 5 && "[435px] lg:mt-[-140px] "} ${index === 6 && "h-[293px] "} ${index === 7 && "h-[293px] "}`} style={{ background: gradient }}>
                        <Img crossOrigin="anonymous" src={thumbnail} />
                    </div>
                )
            }}
        </Palette>
    )
}

export default TravelC
