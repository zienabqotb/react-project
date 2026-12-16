import { Formik, Field, Form } from "formik";
import Input from "../Components/Input";
import { RiUser3Line } from "react-icons/ri";
import { MdOutlineMail } from "react-icons/md";
import { MdLockOutline } from "react-icons/md";
import Button from "../Components/Button";
import { FiUserPlus } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { BsGithub } from "react-icons/bs";
import { GoArrowRight } from "react-icons/go";
import { Link, useNavigate } from "react-router";
import * as YUP from "yup";
import axios from "axios";
import toast from "react-hot-toast";
import { useContext } from "react";
import { globalStore } from "../stores/MainStore";
import { useGoogleLogin } from "@react-oauth/google";

export default function Register() {
  const navigate = useNavigate();
  const { setEmail } = useContext(globalStore) || {};

  const handleGoogleRegister = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const res = await axios.post(
          "https://linkvault-opal-ten.vercel.app/auth/google",
          {
            accessToken: tokenResponse.access_token,
          },
        );

        const appToken =
          res.data?.accessToken ||
          res.data?.token ||
          res.data?.data?.accessToken;

        if (appToken) {
          localStorage.setItem("token", appToken);
        }

        const userEmail = res.data?.user?.email || res.data?.email || "";
        if (userEmail) {
          setEmail?.(userEmail);
          localStorage.setItem("email", userEmail);
        }

        toast.success("Account created with Google");
        setTimeout(() => {
          navigate("/home");
        }, 1000);
      } catch (err) {
        console.log("Google register error:", err.response?.data);
        toast.error(err.response?.data?.message || "Google sign-up failed");
      }
    },
    onError: () => {
      toast.error("Google sign-up failed");
    },
  });

  let handleRegister = async (values) => {
    const { fullName, email, password, confirm_Password } = values;
    if (password !== confirm_Password) {
      toast.error("password must be the same confirm password");
    } else {
      await axios
        .post("https://linkvault-opal-ten.vercel.app/auth/signup", {
          name: fullName,
          email,
          password,
          confirmPassword: confirm_Password,
        })
        .then((res) => {
          console.log(res);

          toast.success(" Register are successfully");
          setEmail?.(email);
          localStorage.setItem("email", email);
          setTimeout(() => {
            navigate("/otp");
          }, 2000);
        })
        .catch((err) => {
          console.log(err);
          toast.error("there is somthing wrong try Again");
        });
    }
  };

  const registerSchema = YUP.object({
    fullName: YUP.string().required(),
    email: YUP.string().required().email(),
    password: YUP.string()
      .required()
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])\S{8,128}$/,
        "Password must contain uppercase, lowercase, number, and special character",
      ),
    confirm_Password: YUP.string()
      .required()
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])\S{8,128}$/,
        "confirm Password must contain uppercase, lowercase, number, and special character",
      ),
  });

  return (
    <div className="bg-secondary pt-4 lg:min-h-screen xl:pt-16 flex flex-col items-center lg:pt-14 md:pt-10 font-display font-light">
      <h1 className="text-2xl md:text-3xl xl:text-4xl text-primary font-bold mb-4">
        Create your account
      </h1>
      <p className="w-[70%] mb-3 lg:w-[28%] md:w-[35%] text-center text-sm leading-[22.75px] text-[#90A1B9] lg:mb-8 md:mb-6">
        Join LinkVault to store, tag, and organize all your essential bookmarks
        in one secure vault.
      </p>
      <Formik
        initialValues={{
          fullName: "",
          email: "",
          password: "",
          confirm_Password: "",
          agreeToTerms: false,
        }}
        validationSchema={registerSchema}
        onSubmit={(values, { resetForm }) => {
          handleRegister(values);
          resetForm();
        }}
      >
        <Form className="w-[70%] flex flex-col gap-4 lg:w-[30%] md:w-[40%] bg-[#0F172BF2] border border-[#1D293D] rounded-2xl p-[31.8px]">
          <Input
            type="text"
            name="fullName"
            placeholder="Sarah Connor"
            icon={<RiUser3Line />}
          />
          <Input
            type="email"
            name="email"
            placeholder="you@domain.com"
            icon={<MdOutlineMail />}
          />
          <Input
            type="password"
            name="password"
            placeholder="At least 8 characters"
            icon={<MdLockOutline />}
          />
          <Input
            type="password"
            name="confirm_Password"
            placeholder="Repeat your password"
            icon={<MdLockOutline />}
          />
          <label className="flex items-center gap-2">
            <Field
              type="checkbox"
              name="agreeToTerms"
              className="w-4 h-4 rounded border-gray-300 accent-primary cursor-pointer"
            />
            <p className="text-[12px] leading-4.5 text-[#90A1B9]">
              I agree to LinkVault's
              <span className="underline">Terms of Service</span> and{" "}
              <span className="text-primary">Privacy Policy</span>.
            </p>
          </label>
          <Button
            nameofButton="Create Account"
            iconLeft={<FiUserPlus />}
            color="primary"
            typeBtn="submit"
          />
          <div className="flex items-center gap-2 text-[#90A1B9] text-[12px] leading-4.5">
            <div className="w-[33%] h-0.5 bg-[#1D293D]" />
            <p>OR SIGN UP WITH</p>
            <div className="w-[33%] h-0.5 bg-[#1D293D]" />
          </div>
          <div className="flex justify-center gap-4">
            <Button
              nameofButton="Google"
              iconLeft={<FcGoogle />}
              color="secondary"
              borderColor={"#1D293D"}
              className="flex-1"
              typeBtn="button"
              onClick={() => handleGoogleRegister()}
            />
            <Button
              nameofButton="GitHub"
              iconLeft={<BsGithub />}
              color="secondary"
              className="flex-1"
              borderColor={"#1D293D"}
              typeBtn="button"
            />
          </div>
          <p className="md:pt-8 flex justify-center items-center text-[12px] leading-4 gap-1.5 text-[#90A1B9]">
            Already have an account?
            <span className="text-primary cursor-pointer flex md:gap-1.5 items-center justify-center hover:underline">
              <Link to="/login">Sign in</Link>
              <GoArrowRight className="text-sm hover:translate-x-1 transition-transform duration-300" />
            </span>
          </p>
        </Form>
      </Formik>
    </div>
  );
}
