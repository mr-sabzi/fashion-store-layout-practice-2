
import Icon from "../../atom/icon/Icon";
import P from "../../atom/p/P";
import Span from "../../atom/span/Span";

const ArryStars = [
  { id: "5", count: "7", darsad: "80%" },
  { id: "4", count: "3", darsad: "40%" },
      {id:"3" ,count:"2" , darsad:"20%" },
          {id:"2" ,count:"0" , darsad:"0%" },
              {id:"1" ,count:"0" , darsad:"0%" },
];

export default function StarsReveiwe({ reviews = [] }) {
  const totalStars = 5;
  const totalReviews = reviews.length;

  let miyangin = 0;
  if (totalReviews > 0) {
    let adad = 0;
    reviews.forEach((aa) => (adad += aa.rating));
    miyangin = (adad / totalReviews).toFixed(1);
  }

  return (
    <div className="w-full p-4  flex flex-col items-end">
      <div className="flex items-center justify-between w-[90%] border-b-2 border-dashed pb-5 ">
        <div className="flex">
          {[...Array(totalStars)].map((_, i) => (
            <Span key={i} className="text-yellow-400 text-xl mr-1">
              {i < Math.round(miyangin) ? (
                <Icon name="starsBP" />
              ) : (
                <Icon name="starsBK" />
              )}
            </Span>
          ))}
        </div>
        <span className="text-2xl font-bold mr-3">{miyangin}</span>
      </div>
      <div className="w-[100%] flex flex-col items-end ">
        {ArryStars.map((item)=>(
            <>
            <div className="flex w-[100%] justify-end items-center gap-4 mt-5">
                <P classname="text-xl font-bold">{item.id}</P>
                 <div className="w-[80%] bg-[#AAAAAA] h-5">
                    <div className="h-[100%] bg-[#F0C400] rounded-l-full" style={{width:`${item.darsad}`}}></div>
                </div>
                <P classname="text-2xl font-bold"> {item.count}</P>
            </div>
            </>
        ))}
      </div>
    </div>
  );
}
