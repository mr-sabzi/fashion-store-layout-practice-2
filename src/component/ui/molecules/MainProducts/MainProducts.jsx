import Img from "../../atom/img/Img";
import P from "../../atom/p/P";
import Span from "../../atom/span/Span";
import { Link } from "react-router-dom";

export default function MainProducts({ data }) {
  console.log(data);
  
  return (
    <div className="w-[80%] mt-5">
      <div className="gap-10 w-full grid-cols-5 grid">
        {data.map((item, index) => (
          <Link key={item.id} to={`/product/${item.id}`}>
            {item.discountPercentage > 10 && (
              <div className="w-[83px] h-[83px] absolute bg-[url(src/assets/images/Vector.png)]">
                  <P classname="font-normal font-Inter text-[16px] z-10 transform rotate-[-45deg] absolute top-[22%] left-[10%]">{item.discountPercentage} %</P>
              </div>
            )}
            {console.log(item.discountPercentage)}
            <div
              key={index}
              className="h-[330px] w-[223px] justify-between flex flex-col bg-white rounded-[13px] overflow-hidden shadow-shadow3 p-4"
            >
              <Img classname="h-[170px]" src={item.thumbnail} />
              <P>{item.title}</P>
              <div className="flex justify-between">
                <Span classname={`rtl font-vazir w-full ${item.discountPercentage > 10 && "line-through"} flex justify-center`}>
                  {item.price} تومان
                </Span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
