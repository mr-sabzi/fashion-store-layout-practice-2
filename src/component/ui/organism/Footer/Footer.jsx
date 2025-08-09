import { useLocation } from "react-router-dom";
import FooterC from "../../molecules/footerC/FooterC";
import ListLinkServices from "../../molecules/listLinkServices/ListLinkServices";
import ServicesFeatures from "../../molecules/servicesfeatures/ServicesFeatures";

const ListServices = [
    { icon: "Support", text: "ارائه بهترین خدمات" },
    { icon: "Support", text: "ارسال سریع به سراسر ایران" },
    { icon: "Support", text: "پشتیبانی 24 ساعته" },
    { icon: "Support", text: "7روز ضمانت بازگشت" },
    { icon: "Support", text: "ضمانت اصالت کالا" },
]
const dataContactus = [
    { icon: "phone", text: "09125854944" },
    { icon: "phonehome", text: "021-3266641" },
    { icon: "location", text: "همدان,خیابان جمهوری,پاساژ سعیدیه,پلاک 290" },
    { icon: "time", text: "از شنبه تا پنجشنبه از ساعت 10:00 تا 21:00" },
]
const datalinklist = [
    { title: "خدمات مشتریان", link: ["درباره ما", "قوانین", "سوالات متداول"] },
    { title: "لینک های مفید", link: ["درباره ما", "قوانین", "سوالات متداول"] }
]
export default function Footer() {
    const location = useLocation()
    return (
        <div className={`w-full h-[740px] bg-khakestary mt-[60px] flex flex-col items-center ${location.pathname === "/login" || location.pathname === "/signup" ? "hidden" : ""} `}>
            <ListLinkServices list={ListServices} />
            <ServicesFeatures data={dataContactus} links={datalinklist}/>
            <FooterC />
        </div>
    )
}