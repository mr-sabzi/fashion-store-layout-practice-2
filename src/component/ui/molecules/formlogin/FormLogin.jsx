import { useForm } from "react-hook-form";
import Form from "../../atom/form/Form";
import P from "../../atom/p/P";
import Input from "../../atom/input/Input";
import Button from "../../atom/button/Button";
import Icon from "../../atom/icon/Icon";
import { useState } from "react";
import Img from "../../atom/img/Img";
import H1 from "../../atom/h1/H1";
import Span from "../../atom/span/Span";
import { Link } from "react-router-dom";

export default function FormLogin() {
    const { register, handleSubmit, watch, formState: { errors } } = useForm({
        mode: "all"
    });
    const [eye, setEye] = useState(false)

    return (
        <div className="w-[87%] h-fit flex justify-between font-vazir font-bold">
            <div className="w-1/2">
                <Img src="src/assets/images/sport.png" classname="w-full" />
                
            </div>
            <div className="w-[460px] flex flex-col items-end gap-4 mt-[50px]">
                <H1 classname="border-r-[5px] border-yellowc text-right text-[36px] pr-[1rem] mb-[40px]">ایجاد حساب کاربری</H1>
                <Form onsubmit={handleSubmit((data) => {
                    alert("موفق")
                    navigate('/login')

                })} classname=" flex flex-col items-end">
                    <Input type="text"  {...register('number', { required: "شماره موبایل الزامی است!", maxLength: { value: 11, message: "لطفا شماره موبایل را درست وارد کنید" }, minLength: { value: 10 || 11, message: " لطفا شماره موبایل را درست وارد کنید" }, pattern: { value: /^[0-9]+$/, message: "فقط عدد میتوان وارد کرد" } })} classname="inputsignup text-[#333333B2] text-[16px] outline-none" placholder="شماره موبایل " />
                    <P classname="errorfield">{errors?.number?.message}</P>
                    <div className="inputsignup flex justify-between">
                        <Button type="button" onclick={() => setEye(!eye)}>
                            <Icon name={!eye ? "noteye" : "eye"} />
                        </Button>
                        <Input type={!eye ? "password" : "text"} {...register('password', { required: "!پسورد الزامی است", minLength: { value: 8, message: " نباید از 8 کارکتر کمتر باشد" } })} classname="w-full text-right text-[#333333B2] text-[16px] outline-none border-0" placholder="رمز عبور" />
                    </div>
                    <P classname="errorfield">{errors?.password?.message}</P>

                    <P classname="text-yellowc font-vazir font-normal tex-[14px] m-2">فراموشی رمزعبور</P>
                    <Button type="submit" classname="w-[460px] text-center bg-yellowc text-white rounded-[10px] mt-[20px] p-[10px] active::bg-black">ثبت نام</Button>
                </Form>
                <P classname="w-[460px] text-[14px] text-[#333333] font-yekan font-medium text-center ">
                    من هنوز ثبت نام نکرده ام ؟
                    <Link to="/signup"><Span classname="font-black text-yellowc font-yekan"> صحفه ثبت نام </Span></Link>
                </P>
            </div>
        </div>
    )
}