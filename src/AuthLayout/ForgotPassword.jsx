import { Form, Formik } from "formik";
import * as Yup from "yup";
import Input from "../Components/Input";
import Button from "../Components/Button";
import { MdOutlineMail } from "react-icons/md";
import { IoKeyOutline } from "react-icons/io5";
import { GoArrowRight } from "react-icons/go";
import { Link, useNavigate } from "react-router";
import { useContext } from "react";
import { globalStore } from "../stores/MainStore";
import axios from "axios";
import toast from "react-hot-toast";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const { email: savedEmail, setEmail } = useContext(globalStore) || {};
  const initialEmail = savedEmail || localStorage.getItem("email") || "";

  const forgotSchema = Yup.object({
    email: Yup.string()
      .email("Please enter a valid email address")
      .required("Email is required"),
  });

  const handleSendCode = async (values, { setSubmitting }) => {
    const targetEmail = values.email.trim();

    try {
      await axios.post(
        "https://linkvault-opal-ten.vercel.app/auth/forgot-password",
        { email: targetEmail }
      );

      setEmail?.(targetEmail);
      localStorage.setItem("email", targetEmail);
      localStorage.setItem("otpPurpose", "reset");

      toast.success("Verification code sent to your email");
      navigate("/otp", { state: { purpose: "reset" } });
    } catch (err) {
      const msg =
        err.response?.data?.message || "Failed to send verification code";
      toast.error(Array.isArray(msg) ? msg.join(" • ") : msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-secondary pt-4 lg:min-h-screen xl:pt-16 flex flex-col items-center lg:pt-14 md:pt-10 font-display font-light">
      <p className="flex justify-center items-center gap-1.5 mb-4 text-[#8EC5FF] bg-[#16245666] rounded-2xl border border-[#1C398E80] py-1 px-3">
        <span>
          <IoKeyOutline />
        </span>
        Account Recovery
      </p>
      <h1 className="text-2xl md:text-3xl xl:text-4xl text-primary font-bold mb-4">
        Forgot your password?
      </h1>
      <p className="w-[70%] mb-3 lg:w-[28%] md:w-[35%] text-center text-sm leading-[22.75px] text-[#90A1B9] lg:mb-8 md:mb-6">
        Enter the email address associated with your account and we will send
        you a verification code.
      </p>

      <Formik
        enableReinitialize
        initialValues={{ email: initialEmail }}
        validationSchema={forgotSchema}
        onSubmit={handleSendCode}
      >
        {({ isSubmitting }) => (
          <Form className="w-[70%] flex flex-col gap-4 lg:w-[30%] md:w-[40%] bg-[#0F172BF2] border border-[#1D293D] rounded-2xl p-[31.8px]">
            <Input
              type="email"
              name="email"
              placeholder="you@domain.com"
              icon={<MdOutlineMail className="text-[#51A2FF]" />}
            />

            <Button
              nameofButton={isSubmitting ? "Sending..." : "Send Reset Code"}
              color="primary"
              className="w-full"
              typeBtn="submit"
              iconLeft={<IoKeyOutline />}
            />

            <Link
              to="/login"
              className="flex cursor-pointer text-[#90A1B9] justify-center items-center text-sm gap-1 mt-1 hover:text-white"
            >
              <GoArrowRight className="text-xl rotate-180" />
              Back to Sign In
            </Link>
          </Form>
        )}
      </Formik>
    </div>
  );
}
