import React, { useState } from "react";
import { reset2FA, verify2FA } from "../service/authApi";

const TwoFAVerification = ({ onVerifySuccess, onResetSuccess }) => {
  const [otp, setOtp] = useState("");
  const [error, setErrror] = useState("");

  const handleTokenVerification = async (e) => {
    e.preventDefault();
    try {
      const { data } = await verify2FA(otp);
      onVerifySuccess(data);
    } catch (error) {
      setOtp("");
      console.log("the error is", error.message);
      setErrror("Invalid Otp");
    }
  };

  const handleReset = async () => {
    try {
      const { data } = await reset2FA();
      console.log("reset data", data);

      onResetSuccess(data);
    } catch (error) {
      console.log("the error is", error);
      setErrror(error.message);
    }
  };

  return (
    <form
      className="bg-white rounded-lg shadow-md w-full max-w-sm mx-auto"
      onSubmit={handleTokenVerification}
    >
      <div className="pt-6 ">
        <h2 className="text-3xl text-center font-extralight">Validate TOTP </h2>
      </div>

      <hr className="text-gray-200 my-6" />
      <p className="text-center text-gray-600 text-lg font-light">
        Please Enter 6-digit Time based OTP to verify 2FA authentication
      </p>
      <div className="p-6">
        <div className="mb-4">
          <label className="text-gray-600 text-sm">TOTP</label>
          <input
            label="TOTP"
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value);
            }}
            type="text"
            className="w-full p-2 border rounded mt-2"
            placeholder="Enter your TOTP"
          />
        </div>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        {/* {message && <p className="text-green-600 text-sm mb-3">{message}</p>} */}

        <button
          type="submit"
          className="w-full bg-blue-400 text-white py-2 rounded-md mb-3"
        >
          Verify TOTP{" "}
        </button>

        <button
          type="submit"
          className="w-full bg-slate-400 text-white py-2 rounded-md"
          onClick={handleReset}
        >
          Reset 2FA
        </button>
      </div>
    </form>
  );
};

export default TwoFAVerification;
