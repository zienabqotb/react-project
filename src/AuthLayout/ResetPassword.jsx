import { Form, Formik } from "formik";
import * as Yup from "yup";
import Input from "../Components/Input";
import Button from "../Components/Button";
import { MdOutlineMail } from "react-icons/md";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { MdLockOutline } from "react-icons/md";
import { IoKeyOutline } from "react-icons/io5";
import { useNavigate } from "react-router";
import { useContext } from "react";
import { globalStore } from "../stores/MainStore";
import axios from "axios";
import toast from "react-hot-toast";

export default function ResetPassword() {
  const navigate = useNavigate();
  const { email: savedEmail } = useContext(globalStore) || {};
  const currentEmail = savedEmail || localStorage.getItem("email") || "";
  const savedOtp = localStorage.getItem("otpCode") || "";

  const resetSchema = Yup.object({
    Email: Yup.string()
      .email("Please enter a valid email address")
      .required("Email is required"),
    New_password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .matches(/[a-z]/, "Must contain at least one lowercase letter")
      .matches(/[A-Z]/, "Must contain at least one uppercase letter")
      .matches(/\d/, "Must contain at least one number")
      .matches(/[^a-zA-Z0-9]/, "Must contain at least one special character")
      .required("New password is required"),
    confirm_New_password: Yup.string()
      .min(8, "Confirm password must be at least 8 characters")
      .oneOf([Yup.ref("New_password")], "Passwords must match")
      .required("Please confirm your password"),
  });

  const handleReset = async (values, { resetForm, setSubmitting }) => {
    const targetEmail = (values.Email || currentEmail || "").trim();
    const otpCode = String(localStorage.getItem("otpCode") || savedOtp || "").trim();

    if (!/^\d{4}$/.test(otpCode)) {
      toast.error("Verification code is missing or expired. Please request a new code.");
      navigate("/forgotpassword");
      return;
    }

    const payload = {
      email: targetEmail,
      otp: otpCode,
      newPassword: values.New_password,
      confirmNewPassword: values.confirm_New_password,
    };

    try {
      const res = await axios.post(
        "https://linkvault-opal-ten.vercel.app/auth/reset-password",
        payload
      );

      localStorage.removeItem("otpCode");
      localStorage.removeItem("email");
      toast.success(res.data?.message || "Password reset successfully");
      resetForm();
      navigate("/login");
    } catch (err) {
      const data = err.response?.data;
      console.log("Reset password full error:", data);
      console.log("Validation messages:", data?.message);

      const messageText = Array.isArray(data?.message)
        ? data.message.join(" • ")
        : data?.message || "Failed to reset password";

      toast.error(messageText);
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
        Security Verification
      </p>
      <h1 className="text-2xl md:text-3xl xl:text-4xl text-primary font-bold mb-4">
        Reset Your Password
      </h1>
      <p className="w-[70%] mb-3 lg:w-[28%] md:w-[35%] text-center text-sm leading-[22.75px] text-[#90A1B9] lg:mb-8 md:mb-6">
        Enter your verified email and choose a strong new password to complete
        the reset.
      </p>
      <Formik
        enableReinitialize
        initialValues={{
          Email: currentEmail,
          New_password: "",
          confirm_New_password: "",
        }}
        validationSchema={resetSchema}
        onSubmit={handleReset}
      >
        {({ isSubmitting }) => (
          <Form className="w-[70%] flex flex-col gap-4 lg:w-[30%] md:w-[40%] bg-[#0F172BF2] border border-[#1D293D] rounded-2xl p-[31.8px]">
            <div>
              <Input
                name={"Email"}
                type={"email"}
                icon={<MdOutlineMail className="text-[#51A2FF]" />}
                placeholder={currentEmail || "alex@example.com"}
              />
              <div className="absolute">
                <p className="absolute flex gap-0 lg:gap-0 lg:left-39 xl:left-70 md:left-38.5 bottom-3.5 left-36.5 text-[#00D492] text-xs font-medium">
                  <span className="flex justify-center items-center">
                    <MdOutlineVerifiedUser className="font-bold" />
                  </span>
                  Verified_Email
                </p>
              </div>
            </div>
            <Input
              type="password"
              name="New_password"
              placeholder="At least 8 characters"
              icon={<MdLockOutline />}
            />
            <Input
              type="password"
              name="confirm_New_password"
              placeholder="Repeat your new password"
              icon={<MdLockOutline />}
            />
            <Button
              nameofButton={isSubmitting ? "Resetting..." : "Reset Password"}
              color={"primary"}
              iconLeft={<IoKeyOutline />}
              typeBtn={"submit"}
            />
            <p className="flex cursor-pointer text-[#90A1B9] justify-center items-center text-[12px] gap-1">
              Remember your credentials?{" "}
              <span
                onClick={() => navigate("/login")}
                className="text-[#F1F5F9] hover:underline"
              >
                Sign In
              </span>
            </p>
          </Form>
        )}
      </Formik>
    </div>
  );
}
