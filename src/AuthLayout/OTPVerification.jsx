import { Field, Form, Formik } from "formik";
import Input from "../Components/Input";
import { MdOutlineMail } from "react-icons/md";
import * as Yup from "yup";
import { MdOutlineDone } from "react-icons/md";
import { GoArrowRight } from "react-icons/go";
import { Link, useNavigate } from "react-router";

export default function OTPVerification() {
  const navigate = useNavigate();
  const otpSchema = Yup.object({
    otp: Yup.string()
      .matches(/^\d{6}$/, "Please enter the 6-digit verification code")
      .required("Verification code is required"),
  });
  return (
    <div className="bg-secondary pt-4 lg:min-h-screen xl:pt-16  flex flex-col items-center lg:pt-14 md:pt-10 font-display font-light ">
      <h1 className=" text-2xl md:text-3xl xl:text-4xl text-primary font-bold mb-4">
        Enter verification code
      </h1>
      <p className="w-[70%] mb-3  lg:w-[28%] md:w-[35%] text-center text-sm leading-[22.75px] text-[#90A1B9] lg:mb-9 md:mb-6">
        We sent a 6-digit confirmation code to your email. Enter it below to
        verify your identity.
      </p>
      <Formik
        initialValues={{
          otp: "",
        }}
        validationSchema={otpSchema}
        onSubmit={(values, actions) => {
          console.log(values);
          actions.setSubmitting(false);
          actions.resetForm();
        }}
      >
        <Form className="relative  flex flex-col gap-4 lg:w-[35%] md:w-[50%] w-full bg-[#0F172BF2] border border-[#1D293D] rounded-2xl p-[31.8px] ">
          <Input
            name={"Email"}
            type={"email"}
            icon={<MdOutlineMail className="text-[#51A2FF]" />}
            placeholder="alex@example.com"
          />
          <button
            type="button"
            className="absolute right-9 text-xs font-medium text-sky-400 transition hover:text-sky-300 cursor-pointer"
          >
            Change
          </button>
          <p className="md:w-[70%] lg:w-full text-center text-sm leading-[22.75px] text-[#CAD5E2] md:mt-4">
            6-DIGIT SECURITY CODE
          </p>
          <div className="flex gap-3  justify-center">
            <Field
              className="md:w-12 w-9 h-14  rounded-2xl border border-[#314158] text-[#1D293DE5] focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 focus:outline-none "
              name="otp"
              type="text"
              placeholder=" "
            />
            <Field
              className="md:w-12 w-9 h-14  rounded-2xl border border-[#314158] text-[#1D293DE5] focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 focus:outline-none "
              name="otp"
              type="text"
              placeholder=" "
            />
            <Field
              className="md:w-12 w-9 h-14  rounded-2xl border border-[#314158] text-[#1D293DE5] focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 focus:outline-none "
              name="otp"
              type="text"
              placeholder=" "
            />
            <Field
              className="md:w-12 w-9 h-14  rounded-2xl border border-[#314158] text-[#1D293DE5] focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 focus:outline-none "
              name="otp"
              type="text"
              placeholder=" "
            />
            <Field
              className="md:w-12 w-9 h-14  rounded-2xl border border-[#314158] text-[#1D293DE5] focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 focus:outline-none "
              name="otp"
              type="text"
              placeholder=" "
            />
            <Field
              className="md:w-12 w-9 h-14  rounded-2xl border border-[#314158] text-[#1D293DE5] focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 focus:outline-none "
              name="otp"
              type="text"
              placeholder=" "
            />
          </div>
          <button
            type="button"
            className="border border-[#1D293D99] p-3 text-[#90A1B9] rounded-2xl mt-3 bg-[#1D293D4D] "
          >
            Didn't get a code?{" "}
            <span className="hover:underline cursor-pointer">Resend in</span>{" "}
            <span className="text-[#E2E8F0]">00:36</span>
          </button>
          <button
          type="submit"
            onClick={() => navigate("/resetPassword")}
            className="w-full flex cursor-pointer  justify-center items-center gap-1 border  p-3 text-[#0F172B] rounded-2xl mt-3 bg-primary "
          >
            <span>
              <MdOutlineDone className="text-xl" />
            </span>
            Verify & Continue
            <span>
              <GoArrowRight className="text-xl hover:translate-x-1 transition-transform duration-300 " />
            </span>
          </button>
          <button
            type="button"
            onClick={() => navigate("/forgotpassword")}
            className="flex cursor-pointer text-[#90A1B9] justify-center items-center text-sm gap-1 "
          >
            <span>
              {" "}
              <GoArrowRight className="text-xl rotate-180 hover:-translate-x-1 transition-transform duration-300 " />
            </span>{" "}
            Back to Request Code
          </button>
        </Form>
      </Formik>
    </div>
  );
}
