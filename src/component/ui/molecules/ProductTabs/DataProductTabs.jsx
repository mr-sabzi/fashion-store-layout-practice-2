import { useSelector } from "react-redux";
import H2 from "../../atom/h2/H2";
import P from "../../atom/p/P";
import { useActiveTab } from "../../../../context/activetabproductdeatails/ActiveTabProductDeatails";
import Icon from "../../atom/icon/Icon";
import Span from "../../atom/span/Span";
import StarsReveiwe from "../../molecules/starsreveiwe/StarsReveiwe"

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
    
    <div className="w-full rtl border-dashed border-b-2 pb-20">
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
                <td className="p-2 font-bold text-[22px] py-3 flex items-center ">
                  {item.name}
                </td>
                <td className="p-2 w-[70%] py-3">
                  {no(productDeatails?.[item.key])}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {activeHead === "rewies" && (
        <div className="w-full flex   ">
          <div className="w-[60%] h-full flex flex-col justify-between ">
            {productDeatails?.reviews?.map((rev, index) => {
              const rating = Math.round(rev.rating || 0);
              const totalStars = 5;

              return (
                <div key={index} className=" border-b-2 pb-11 mt-11">
                  <div className="flex gap-3">
                    <Icon name="Profilee" />
                    <div>
                      <div className="flex">
                        <h3 className="font-bold text-lg mb-1">
                          {rev.reviewerName} .{" "}
                        </h3>
                        <Span> دیروز</Span>
                      </div>

                      <div className="flex mb-2">
                        {[...Array(totalStars)].map((_, i) => (
                          <span
                            key={i}
                            className="text-yellow-400 text-xl mr-1"
                          >
                            {i < rating ? (
                              <Icon name="starsP" />
                            ) : (
                              <Icon name="starsK" />
                            )}
                          </span>
                        ))}
                      </div>

                      <P classname="text-gray-700 mb-2 mt-5">{rev.comment}</P>

                      <P classname="text-sm flex  gap-3  h-4 items-center mt-3">
                    <Span classname="cursor-pointer text-[17px]"> پاسخ</Span>   
                        <Span classname="flex items-center gap-1 ">
                       <Span classname="cursor-pointer">  <Icon name="LikeD" /> </Span> 3
                        </Span>
                        <Span classname="flex  gap-1">
                      <Span classname="cursor-pointer"> <Icon name="dLikeD" /></Span>   0
                        </Span>
                      </P>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="w-[40%] h-full ">  
              <StarsReveiwe reviews={productDeatails?.reviews} />
              </div>
        </div>
      )}
    </div>
  );
}
