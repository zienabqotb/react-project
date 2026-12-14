import { useContext } from "react";
import { useNavigate } from "react-router";
import { MdLogout } from "react-icons/md";
import toast from "react-hot-toast";
import { globalStore } from "../stores/MainStore";

export default function Nav({ className = "" }) {
  const navigate = useNavigate();
  const { setEmail } = useContext(globalStore) || {};

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("otpCode");
    localStorage.removeItem("otpPurpose");

    setEmail?.("");
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  return (
    <div className="w-full flex justify-center px-4">
      <nav
        className={`w-full max-w-2xl bg-[#0F172B] border border-[#1E293B] rounded-2xl px-6 py-3.5 shadow-lg flex items-center justify-between ${className}`}
      >
        <span className="text-sm md:text-base font-semibold tracking-wide text-[#E2E8F0]">
          Nav
        </span>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#162456] hover:bg-[#1E3A8A] text-[#93C5FD] hover:text-white border border-[#1E3A8A]/70 transition cursor-pointer text-sm font-medium"
        >
          <MdLogout className="text-lg" />
          <span>Log Out</span>
        </button>
      </nav>
    </div>
  );
}
