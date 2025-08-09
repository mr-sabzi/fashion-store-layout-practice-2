import Footer from "../../ui/organism/Footer/Footer";
import Header from "../../ui/organism/header/Header";

export default function Layout() {
    return (
        <>
            <div><Header /></div>
            <div>{children}</div>
            <div><Footer /></div>
        </>
    )
}