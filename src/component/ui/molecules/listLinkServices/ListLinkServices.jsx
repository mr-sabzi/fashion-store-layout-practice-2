import Icon from "../../atom/icon/Icon";
import Img from "../../atom/img/Img";
import P from "../../atom/p/P"
export default function ListLinkServices({list}){
    console.log(list);
    
    return(
        <div className="w-[80.48%] border-b border-white1/4 border-solid flex justify-between flex-row-reverse pt-[30px] pb-12">
            {list.map((item,index)=>(
                <div key={index} className="h-[140px] flex flex-col justify-between items-center">
                    {/* <Img src={item.img} classname="w-[117px]" /> */}
                    <Icon name={item.icon} />
                    <P classname="text-white font-normal font-vazir text-[16px]">{item.text}</P>
                </div>
            ))}
        </div>
    )
}