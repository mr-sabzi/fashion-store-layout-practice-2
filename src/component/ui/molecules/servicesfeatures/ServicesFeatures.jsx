import Icon from "../../atom/icon/Icon";
import Ul from "../../atom/ul/Ul"
import Span from "../../atom/span/Span"
import Li from "../../atom/li/Li"
import P from "../../atom/p/P";
export default function ServicesFeatures({ data, links }) {
    console.log(links);

    return (
        <div className="w-full flex items-center gap-32 p-6 justify-end text-white ">
            {links.map((item) => (
                <div className="h-full mr-[20px] font-vazir flex flex-col gap-5">
                    <P classname="text-[26px] font-semibold">{item.title}</P>
                    <Ul classname="text-right flex flex-col gap-3">
                        {item.link.map((item) => (
                            <Li classname="font-normal">{item}</Li>
                        ))}
                    </Ul>
                </div>
            ))}
            <div className="flex gap-10">
                <Ul classname="flex flex-col gap-[10px]">
                    {data.map((item) => (
                        <Li classname="flex justify-end gap-2 items-center">
                            <Span>{item.text}</Span>
                            <Icon name={item.icon} />
                        </Li>
                    ))}
                </Ul>
                <Icon name="logo" />
            </div>
        </div>
    )
}