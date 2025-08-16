import CategoryContent1 from "../../molecules/categorycontent1/CategoryContent1";
const dataCategory1 = [
    { img: "src/assets/images/msg.png", text: "به راحتی هرجایی آشپزی کنید! با محصوات بولین", },
    { img: "src/assets/images/LI_prev.png", text: "کوهنوردی اسان با بهترین باتوم ها", }
]
export default function Category1() {
    return (
        <div className="w-[78.33%] h-[248px] gap-3 flex justify-center">
            {dataCategory1.map((item,index) => (
                <CategoryContent1 key={index} index={index} {...item}/>
            ))}

        </div>
    )
}