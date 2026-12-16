import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { useContext } from "react";
import { globalStore } from "../../stores/MainStore";
import { FcGoogle } from "react-icons/fc";
import Button from "../../Components/Button";

export function GoogleAuthButton() {
  const navigate = useNavigate();
  const { setEmail } = useContext(globalStore) || {};

  const loginWithGoogle = useGoogleLogin({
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
        }, 800);
      } catch (err) {
        console.log("Google login error:", err.response?.data);
        toast.error(err.response?.data?.message || "Google sign-in failed");
      }
    },
    onError: () => {
      toast.error("Google sign-in was cancelled or failed");
    },
  });

  return (
    <Button
      nameofButton="Google"
      iconLeft={<FcGoogle />}
      color="secondary"
      borderColor={"#1D293D"}
      className="flex-1"
      typeBtn="button"
      onClick={() => loginWithGoogle()}
    />
  );
}
