import { Formik, Form } from "formik";
import Input from "../Components/Input";
import { MdOutlineMail } from "react-icons/md";
import Button from "../Components/Button";
import { FiSend } from "react-icons/fi";
import { GoArrowRight } from "react-icons/go";
import { GoArrowLeft } from "react-icons/go";
import {  useNavigate } from "react-router";
export default function ForgotPassword() {
  const navigate=useNavigate()
  return (
    <div className="bg-secondary pt-4  min-h-screen xl:pt-16  flex flex-col items-center lg:pt-14 md:pt-10 font-display font-light ">
      <h1 className=" text-2xl md:text-3xl xl:text-4xl text-primary font-bold mb-4">
        Reset your password
      </h1>
      <p className="w-[70%] mb-3  lg:w-[28%] md:w-[35%] text-center text-sm leading-[22.75px] text-[#90A1B9] lg:mb-8 md:mb-6">
        Forgot your password? Enter your email address and we will send you a
        6-digit verification code to reset it.
      </p>
      <Formik
        initialValues={{
          REGISTERED_EMAIL: "",
        }}
        onSubmit={(values, { resetForm }) => {
          console.log(values);
          resetForm();
        }}
      >
        <Form className="w-[70%] flex flex-col gap-4 lg:w-[30%] md:w-[40%] bg-[#0F172BF2] border border-[#1D293D] rounded-2xl p-[31.8px] ">
          <Input
            type="email"
            name="REGISTERED_EMAIL"
            placeholder="you@domain.com"
            icon={<MdOutlineMail />}
          />
          <Button
          className={""}
            to="/otp"
            nameofButton="Send verification code"
            color="primary"
            typeBtn="submit"
            text="Send verification code"
            iconLeft={<FiSend />}
            iconRight={<GoArrowRight />}
          />
          <button
          type="button"
          onClick={
            ()=>navigate("/login")

          }
            className=" flex cursor-pointer items-center justify-center gap-1 text-sm text-[#90A1B9] hover:underline">
            <span>
              <GoArrowLeft className="text-sm hover:-translate-x-1 transition-transform duration-300" />
            </span>
            Back to Sign In
          </button>
        </Form>
      </Formik>
    </div>
  );
}
