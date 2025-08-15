import Button from "../../atom/button/Button";
import P from "../../atom/p/P";

function CategoryContent2({ index, img, text }) {
    console.log(img);

    return (
        <div className={`w-[33.33%] h-full flex flex-col justify-center items-end gap-3 p-3 rounded-[28px] ${index === 0 && "bg-categoryimgfight"} ${index === 1 && "bg-categoryimgbuilding"} ${index === 2 && "bg-categoryimgpants"} text-white`}>
            <P classname="font-MjBeirutLight text-[24px]">{text}</P>
            <Button classname="bg-[#666666B2] px-[17px] rounded-[30px]">مشاهده </Button>
        </div>
    )
}

export default CategoryContent2
