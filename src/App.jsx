import { Route, Routes } from "react-router";
import "./App.css";
import Register from "./AuthLayout/Register";
import Login from "./AuthLayout/Login";
import ForgotPassword from "./AuthLayout/ForgotPassword";
import Otp from "./AuthLayout/OTPVerification";
import ResetPassword from "./AuthLayout/ResetPassword";
export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgotPassword" element={<ForgotPassword />} />
        < Route path="/otp" element={<Otp />} />
        <Route path="/resetPassword" element={<ResetPassword />} />
      </Routes>
    </div>
  );
}