import { Form, Formik } from "formik";
import Input from "../Components/Input";
import { MdOutlineMail } from "react-icons/md";
import * as Yup from "yup";
import { MdOutlineDone } from "react-icons/md";
import { GoArrowRight } from "react-icons/go";
import { useLocation, useNavigate } from "react-router";
import { useContext, useEffect, useRef, useState } from "react";
import { globalStore } from "../stores/MainStore";
import axios from "axios";
import toast from "react-hot-toast";

export default function OTPVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const { email: savedEmail } = useContext(globalStore) || {};
  const currentEmail = savedEmail || localStorage.getItem("email") || "";
  const purpose =
    location.state?.purpose || localStorage.getItem("otpPurpose") || "login";

  const [digits, setDigits] = useState(["", "", "", ""]);
  const [secondsLeft, setSecondsLeft] = useState(36);
  const [isResending, setIsResending] = useState(false);
  const inputsRef = useRef([]);

  const otpSchema = Yup.object({
    otp: Yup.string()
      .matches(/^\d{4}$/, "Please enter the 4-digit verification code")
      .required("Verification code is required"),
  });

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formatTimer = (totalSeconds) => {
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const secs = String(totalSeconds % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  const handleDigitChange = (e, index, setFieldValue) => {
    const val = e.target.value.replace(/[^0-9]/g, "").slice(-1);
    const next = [...digits];
    next[index] = val;
    setDigits(next);
    setFieldValue("otp", next.join(""));

    if (val && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleResendCode = async (formEmail) => {
    const targetEmail = formEmail || currentEmail;
    if (secondsLeft > 0 || isResending) return;

    if (!targetEmail) {
      toast.error("Please enter your email first");
      return;
    }

    try {
      setIsResending(true);
      await axios.post(
        "https://linkvault-opal-ten.vercel.app/auth/resend-otp",
        { email: targetEmail }
      );
      toast.success("A new verification code has been sent");
      setSecondsLeft(36);
    } catch (error) {
      console.log("Resend error:", error.response?.data);
      toast.error(
        error.response?.data?.message || "Failed to resend verification code"
      );
    } finally {
      setIsResending(false);
    }
  };

  const redirectAfterVerify = (otpValue) => {
    localStorage.setItem("otpCode", otpValue);
    localStorage.removeItem("otpPurpose");

    if (purpose === "reset") {
      toast.success("Code verified. Reset your password now.");
      navigate("/resetPassword");
    } else {
      toast.success("Email verified! Please sign in.");
      navigate("/login");
    }
  };

  return (
    <div className="bg-secondary pt-4 lg:min-h-screen xl:pt-16 flex flex-col items-center lg:pt-14 md:pt-10 font-display font-light">
      <h1 className="text-2xl md:text-3xl xl:text-4xl text-primary font-bold mb-4">
        Enter verification code
      </h1>
      <p className="w-[70%] mb-3 lg:w-[28%] md:w-[35%] text-center text-sm leading-[22.75px] text-[#90A1B9] lg:mb-9 md:mb-6">
        We sent a 4-digit confirmation code to your email. Enter it below to
        verify your identity.
      </p>

      <Formik
        enableReinitialize
        initialValues={{
          Email: currentEmail,
          otp: "",
        }}
        validationSchema={otpSchema}
        onSubmit={async (values, actions) => {
          try {
            await axios.post(
              "https://linkvault-opal-ten.vercel.app/auth/verify-otp",
              {
                email: values.Email || currentEmail,
                otp: values.otp,
              }
            );

            redirectAfterVerify(values.otp);
          } catch (error) {
            console.log("Verify error:", error.response?.data);
            const msg =
              error.response?.data?.message || "Invalid verification code";

            if (purpose === "reset" && msg.toLowerCase().includes("already verified")) {
              redirectAfterVerify(values.otp);
            } else if (msg.toLowerCase().includes("already verified")) {
              localStorage.removeItem("otpPurpose");
              toast.success("Your account is already verified. Please sign in.");
              navigate("/login");
            } else {
              toast.error(msg);
            }
          } finally {
            actions.setSubmitting(false);
          }
        }}
      >
        {({ values, setFieldValue, errors, touched, isSubmitting }) => (
          <Form className="relative flex flex-col gap-4 lg:w-[35%] md:w-[50%] w-full bg-[#0F172BF2] border border-[#1D293D] rounded-2xl p-[31.8px]">
            <Input
              name={"Email"}
              type={"email"}
              icon={<MdOutlineMail className="text-[#51A2FF]" />}
              placeholder={currentEmail || "Enter your email"}
            />

            <button
              type="button"
              onClick={() => navigate("/forgotpassword")}
              className="text-right text-xs font-medium text-sky-400 transition hover:text-sky-300 cursor-pointer"
            >
              Change
            </button>

            <p className="md:w-[70%] lg:w-full text-center text-sm leading-[22.75px] text-[#CAD5E2] md:mt-2">
              4-DIGIT SECURITY CODE
            </p>

            <div className="flex gap-3 justify-center">
              {digits.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputsRef.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleDigitChange(e, index, setFieldValue)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="md:w-12 w-9 h-14 text-center text-lg font-semibold text-white bg-[#1D293DCC] rounded-2xl border border-[#314158] focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 focus:outline-none"
                />
              ))}
            </div>

            {errors.otp && touched.otp && (
              <p className="text-center text-xs text-rose-400">{errors.otp}</p>
            )}

            <button
              type="button"
              onClick={() => handleResendCode(values.Email)}
              disabled={secondsLeft > 0 || isResending}
              className="border border-[#1D293D99] p-3 text-[#90A1B9] rounded-2xl mt-3 bg-[#1D293D4D] disabled:cursor-not-allowed"
            >
              Didn't get a code?{" "}
              {secondsLeft > 0 ? (
                <>
                  <span>Resend in</span>{" "}
                  <span className="text-[#E2E8F0]">
                    {formatTimer(secondsLeft)}
                  </span>
                </>
              ) : (
                <span className="text-sky-400 hover:underline cursor-pointer">
                  {isResending ? "Sending..." : "Resend code"}
                </span>
              )}
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex cursor-pointer justify-center items-center gap-1 border p-3 text-[#0F172B] rounded-2xl mt-3 bg-primary disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <MdOutlineDone className="text-xl" />
              {isSubmitting ? "Verifying..." : "Verify & Continue"}
              <GoArrowRight className="text-xl hover:translate-x-1 transition-transform duration-300" />
            </button>

            <button
              type="button"
              onClick={() =>
                navigate(purpose === "reset" ? "/forgotpassword" : "/login")
              }
              className="flex cursor-pointer text-[#90A1B9] justify-center items-center text-sm gap-1"
            >
              <GoArrowRight className="text-xl rotate-180 hover:-translate-x-1 transition-transform duration-300" />
              {purpose === "reset" ? "Back to Request Code" : "Back to Sign In"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
