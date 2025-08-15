import CategoryContent2 from "../../molecules/categorycontent2/CategoryContent2"

const data = [
    { img: "categoryimgbuilding", text: "یه مبارزه جذاب با بهترین دستکش ها " },
    { img: "categoryimgpants ", text: "ست بدنسازیت رو از اینجا بگیر!" },
    { img: "categoryimgfight", text: "بهترین شلوار های کوهنوردی" },
]
function Category2() {
    console.log(data[0].img);

    return (
        <div className={`w-[78.33%] h-[248px] gap-3 flex justify-center `}>
            {data.map((item, index) => (
                <CategoryContent2 index={index} {...item} />
            ))}
        </div>
    )
}

export default Category2
