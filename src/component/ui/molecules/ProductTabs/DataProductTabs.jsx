import { useSelector } from "react-redux";
import H2 from "../../atom/h2/H2";
import P from "../../atom/p/P";
import { useActiveTab } from "../../../../context/activetabproductdeatails/ActiveTabProductDeatails";

export default function DataProductTabs() {
  const { activeHead } = useActiveTab();
  const { productDeatails } = useSelector((store) => store.product);

  const no = (value) => {
    return value ? value : "-";
  };

  const ArryItems = [
    { name: "نام برند", key: "brand" },
    { name: "کاربرد", key: "category" },
    { name: "جنس رویه", key: "jenstop" },
    { name: "نوع كفی", key: "kafi" },
    { name: "جنس زیره", key: "zire" },
    { name: "وزن", key: "weight", unit: "کیلوگرم" },
    { name: "خاصیت ضد آب", key: "water" },
    { name: "سایر ویژگی‌ها", key: "otheroptions" },
  ];

  return (
    <div className="w-full rtl">
      {activeHead == "des" && (
        <div className="w-full h-full text-left mt-7">
          <H2 classname="font-bold text-[32px]">{productDeatails?.title}</H2>
          <P classname="text-[28px]">{productDeatails?.description}</P>
        </div>
      )}

      {activeHead === "items" && (
        <table className="w-full text-right mt-6">
          <tbody>
            {ArryItems.map((item) => (
              <tr className="border-b ">
                <td className="p-2 font-bold text-[22px] py-3 flex items-center ">{item.name}</td>
                <td className="p-2 w-[70%] py-3">
                  {no(productDeatails?.[item.key])}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {activeHead === "rewies" && <P>test</P>}
    </div>
  );
}
