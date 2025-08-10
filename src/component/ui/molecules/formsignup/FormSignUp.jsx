import Input from "../../atom/input/Input";
import Form from "../../atom/form/Form";
import H1 from "../../atom/h1/H1";
import Img from "../../atom/img/Img";
import Span from "../../atom/span/Span";
import Button from "../../atom/button/Button";
import { Link } from "react-router-dom";
import P from "../../atom/p/P";
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom";
import Icon from "../../atom/icon/Icon";
import { useState } from "react";

export default function FormSignUp() {
    const { register, handleSubmit, watch, formState: { errors } } = useForm({
        mode: "all"
    });
    const password = watch("password")
    const navigate = useNavigate()
    const [eye, setEye] = useState(false)
    const [eye1, setEye1] = useState(false)
    return (
        <div className="w-[87%] h-fit flex justify-between font-vazir font-bold">
            <div className="w-1/2">
                <Img src="src/assets/images/sport.png" classname="w-full" />
            </div>
            <div className="w-[460px] flex flex-col items-end">
                <H1 classname="border-r-[5px] border-yellowc text-right text-[36px] pr-[1rem] m-[16px] mb-[20px]">ایجاد حساب کاربری</H1>
                <Form onsubmit={handleSubmit((data) => {
                    alert("موفق")
                    navigate('/login')

                })} classname=" flex flex-col items-end">

                    <div className="w-full flex flex-wrap justify-end items-center flex-row-reverse gap-x-[20px] ">

                        <Input type="text" {...register('name', { required: "!نام الزامی است" })} placholder="نام " classname="border rounded-[10px] w-[47.5%] border-[#333333B2] text-right outline-none p-[10px] text-[#333333B2]" />

                        <Input type="text" placholder="نام خانوادگی" classname="border rounded-[10px] w-[47.5%] border-[#333333B2] text-right outline-none p-[10px] text-[#333333B2]" />

                        <P classname="errorfield">{errors?.name?.message}</P>
                    </div>
                    <Input type="text"  {...register('number', { required: "شماره موبایل الزامی است!", maxLength: { value: 11, message: "لطفا شماره موبایل را درست وارد کنید" }, minLength: { value: 10 || 11, message: " لطفا شماره موبایل را درست وارد کنید" }, pattern: { value: /^[0-9]+$/, message: "فقط عدد میتوان وارد کرد" } })} classname="inputsignup outline-none" placholder="شماره موبایل " />
                    <P classname="errorfield">{errors?.number?.message}</P>
                    <div className="inputsignup flex justify-between">
                        <Button type="button" onclick={() => setEye(!eye)}>
                            <Icon name={!eye ? "noteye" : "eye"} />
                        </Button>
                        <Input type={!eye ? "password" : "text"} {...register('password', { required: "!پسورد الزامی است", minLength: { value: 8, message: " نباید از 8 کارکتر کمتر باشد" } })} classname="w-full text-right outline-none border-0" placholder="رمز عبور" />
                    </div>
                    <P classname="errorfield">{errors?.password?.message}</P>

                    <div className="inputsignup flex justify-between">
                        <Button type="button" onclick={() => setEye1(!eye1)}>
                            <Icon name={!eye1 ? "noteye" : "eye"} />
                        </Button>
                        <Input type={!eye1 ? "password" : "text"} {...register('confrimpassword', { required: "تایید رمز عبور!", validate: (value) => value === password || "رمز عبور یکسان نیست!" })} classname="w-full text-right outline-none border-0" placholder="تایید رمز عبور" />
                    </div>

                    <P classname="errorfield">{errors?.confrimpassword?.message}</P>

                    <div className="flex gap-3">
                        <Span classname={`${errors.chek ? "errorfield text-red-600" : "text-bluec1"}`}>{errors.chek ? errors.chek.message : "پذیرفتن حریم خصوصی"}</Span>
                        <Input type="checkbox" {...register("chek", { required: "حریم خصوصی  را باید پذیرفت!" })} />
                    </div>
                    <Button type="submit" classname="w-[460px] text-center bg-yellowc text-white rounded-[10px] p-[10px] active::bg-black">ثبت نام</Button>
                </Form>
                <P classname="w-[460px] text-[14px] font-yekan font-medium text-center m-[10px]">
                    من قبلا ثبت نام کرده ام ؟
                    <Link to="/login"><Span classname="font-black text-yellowc font-yekan"> صحفه ورود</Span></Link>
                </P>
            </div>
        </div>
    )
}