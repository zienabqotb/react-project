import { Formik, Form, Field } from "formik";
import Input from "../../Components/Input";
import { MdOutlineMail } from "react-icons/md";
import { MdLockOutline } from "react-icons/md";
import Button from "../../Components/Button";
import { GoSignIn } from "react-icons/go";
import { FcGoogle } from "react-icons/fc";
import { BsGithub } from "react-icons/bs";
import { GoArrowRight } from "react-icons/go";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import axios from "axios";
import { useContext } from "react";
import { globalStore } from "../../stores/MainStore";
import { useGoogleLogin } from "@react-oauth/google";

export default function Login() {
  const navigate = useNavigate();
  const { setEmail } = useContext(globalStore) || {};

  const handleGoogleLogin = useGoogleLogin({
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

        toast.success("Signed in with Google");
        setTimeout(() => {
          navigate("/home");
        }, 1000);
      } catch (err) {
        console.log("Google login error:", err.response?.data);
        toast.error(err.response?.data?.message || "Google sign-in failed");
      }
    },
    onError: () => {
      toast.error("Google sign-in failed");
    },
  });

  let handleLogin = async (values) => {
    const { email, password } = values;

    await axios
      .post("https://linkvault-opal-ten.vercel.app/auth/login", {
        email,
        password,
      })
      .then((res) => {
        console.log(res);

        const token =
          res.data?.accessToken ||
          res.data?.token ||
          res.data?.data?.accessToken;
        if (token) {
          localStorage.setItem("token", token);
        }

        setEmail?.(email);
        localStorage.setItem("email", email);
        toast.success("Logged in successfully");

        setTimeout(() => {
          navigate("/home");
        }, 1000);
      })
      .catch((err) => {
        console.log("Login error response:", err.response?.data);
        const msg = err.response?.data?.message || "Invalid email or password";
        toast.error(msg);

        if (msg.toLowerCase().includes("verify")) {
          setEmail?.(email);
          localStorage.setItem("email", email);
          navigate("/otp");
        }
      });
  };

  return (
    <div className="bg-secondary pt-4 lg:min-h-screen xl:pt-16 flex flex-col items-center lg:pt-14 md:pt-10 font-display font-light">
      <h1 className="text-2xl md:text-3xl xl:text-4xl text-primary font-bold mb-4">
        Welcome back
      </h1>
      <p className="w-[70%] mb-3 lg:w-[28%] md:w-[35%] text-center text-sm leading-[22.75px] text-[#90A1B9] lg:mb-8 md:mb-6">
        Sign in to your LinkVault account to access your saved links and
        collections.
      </p>
      <Formik
        initialValues={{
          email: "",
          password: "",
          rememberMe: false,
        }}
        onSubmit={(values, { resetForm }) => {
          handleLogin(values);
          resetForm();
        }}
      >
        <Form className="w-[70%] flex flex-col gap-4 lg:w-[30%] md:w-[40%] bg-[#0F172BF2] border border-[#1D293D] rounded-2xl p-[31.8px]">
          <Input
            type="email"
            name="email"
            placeholder="you@example.com"
            icon={<MdOutlineMail />}
          />

          <Input
            type="password"
            name="password"
            placeholder="••••••••"
            icon={<MdLockOutline />}
          />
          <Link
            to="/forgotpassword"
            className="text-xs text-[#51A2FF] hover:underline"
          >
            forgot password?
          </Link>

          <label className="flex items-center gap-2">
            <Field
              type="checkbox"
              name="rememberMe"
              className="w-4 h-4 rounded border-gray-300 accent-primary cursor-pointer"
            />
            <p className="text-[12px] leading-4.5 text-[#90A1B9]">
              Remember me on this device
            </p>
          </label>
          <Button
            nameofButton="Sign In"
            color="primary"
            className="w-full"
            typeBtn="submit"
            iconLeft={<GoSignIn className="rotate-180 text-xl" />}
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
              onClick={() => handleGoogleLogin()}
            />
            <Button
              nameofButton="GitHub"
              icon={<BsGithub />}
              color="secondary"
              className="flex-1"
              borderColor={"#1D293D"}
              typeBtn="button"
            />
          </div>
          <p className="md:pt-8 flex justify-center items-center text-[12px] leading-4 gap-1.5 text-[#90A1B9]">
            Don't have an account?
            <span className="text-primary cursor-pointer flex md:gap-1.5 items-center justify-center hover:underline">
              <Link to="/">Create one now</Link>
              <GoArrowRight className="text-sm hover:translate-x-1 transition-transform duration-300" />
            </span>
          </p>
        </Form>
      </Formik>
    </div>
  );
}
