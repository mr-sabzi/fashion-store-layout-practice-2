import H1 from "../../atom/h1/H1";
import Span from "../../atom/span/Span";
import Icon from "../../atom/icon/Icon";
export default function HeaderProducts() {
  return (
    <>
      <div className="w-4/5 h-40 mt-10 flex items-end justify-around flex-col border-b-2  border-[#00000066]">
        <H1 classname="text-[35px] font-medium ">جدیدترین محصولات</H1>
        <div className="w-[46%] rtl  flex  justify-between items-end">
          <Span>
            <Icon name="Sorting" />
          </Span>
          <Span classname="text-[22px]">مرتب سازی:</Span>
          <ul className="flex w-[77%]  justify-between rtl font-vazir">
            <li className="text-[22px]">جدیدترین</li>
            <li className="text-[22px]">پربازدیدترین</li>
            <li className="text-[22px]">ارزان ترین</li>
            <li className="text-[22px]"> گران ترین</li>
            <li className="text-[22px]">پرفروش ترین</li>
          </ul>
        </div>
      </div>
      
    </>
  );
}
