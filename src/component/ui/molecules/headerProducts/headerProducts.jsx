import H1 from "../../atom/h1/H1";
import Span from "../../atom/span/Span";
import Icon from "../../atom/icon/Icon";

export default function HeaderProducts({ setactiv, activ }) {
  const productsort = ["جدیدترین", "پربازدیدترین", "ارزان ترین", "گران ترین", "پرفروش ترین"];

  return (
    <div className="w-[81%] h-[7.5rem] mt-[1.875rem] flex items-end justify-around flex-col border-b-2 border-[#00000066]">
      <H1 classname="text-[26.25px] font-medium">{activ} محصولات</H1>
      <div className="w-[45%] rtl flex justify-between items-end">
        <Span>
          <Icon name="Sorting" />
        </Span>
        <Span classname="text-[16.5px] ">مرتب سازی:</Span>
        <ul className="flex w-[75.75%] justify-between rtl font-vazir">
          {productsort.map((cat) => (
            <li
              key={cat}
              className={`text-[16.5px] cursor-pointer transition-colors ${
                activ === cat ? "font-bold text-[#F0C400]" : "text-black"
              }`}
              onClick={() => setactiv(cat)}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
