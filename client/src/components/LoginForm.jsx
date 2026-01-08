import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { login, logoutUser, register } from "../service/authApi.js";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import toast from "react-hot-toast";

const LoginForm = ({ onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState();
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log("called");
    setLoading(true);

    try {
      const { data } = await login(username, password);
      // console.log("api called");

      // setMessage(data.message);
      toast.success(data.message);

      setUsername("");
      setPassword("");
      setError("");
      onLoginSuccess(data);
    } catch (error) {
      console.log("the error is ", error);
      setUsername("");
      setPassword("");
      setMessage("");

      setError(error.response.data.message || "Invalid login credentials");
    } finally {
      setLoading(false);
    }
  };
  // console.log("error", error);

  const handleRegister = async (e) => {
    e.preventDefault();
    // console.log("usernmae", username);
    // console.log("password", password);
    if (!username || !password || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    // 👤 Username length validation
    if (username.trim().length < 3) {
      toast.error("Username must be at least 3 characters long");
      return;
    }

    // 🔐 Password length validation
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }

    // 🔁 Password match validation
    if (password !== confirmPassword) {
      toast.error("Password and Confirm Password must be the same");
      return;
    }

    setLoading(true);
    try {
      const { data } = await register(username, password);
      console.log("reg response", data);

      setIsRegister(false);
      // setMessage(data.message);
      toast.success(data.message);
      setUsername("");
      setPassword("");
      setConfirmPassword("");
      setError("");
    } catch (error) {
      console.log("the error is ", error);
      setUsername("");
      setPassword("");
      setConfirmPassword("");
      setMessage("");
      setError(
        error.response.data.message.errorResponse.errmsg ||
          "something went wrong during user reigstration"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterToggle = () => {
    setIsRegister(!isRegister);
    setError("");
    setMessage("");
  };
  return (
    <form
      className="bg-white rounded-lg shadow-md w-full max-w-sm mx-auto"
      onSubmit={isRegister ? handleRegister : handleLogin}
    >
      <div className="pt-6 ">
        <h2 className="text-3xl text-center font-extralight">
          {isRegister ? "Create An Account" : "Login"}
        </h2>
      </div>

      <hr className="text-gray-200 my-6" />
      <p className="text-center text-gray-600 text-lg font-light">
        {isRegister
          ? "Looks like you are new here"
          : "We are glad to see you again!!!"}
      </p>
      <div className="p-6">
        <div className="mb-4">
          <label className="text-gray-600 text-sm">Username</label>
          <input
            label="username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError("");
            }}
            type="text"
            className="w-full p-2 border rounded mt-2"
            placeholder="Enter your username"
          />
        </div>
        <div className="mb-4 relative">
          <label className="text-gray-600 text-sm">Password</label>

          <input
            value={password}
            type={showPassword ? "text" : "password"}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            className="w-full p-2 border rounded mt-2 pr-10"
            placeholder="Enter your password"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[38px] text-gray-500 hover:text-gray-700"
          >
            {showPassword ? <FaEye /> : <FaEyeSlash />}
          </button>
        </div>

        {isRegister ? (
          <div className="mb-4 relative">
            <label className="text-gray-600 text-sm">Confirm Password</label>
            <input
              label="Confirm Password"
              value={confirmPassword}
              type={showConfirmPassword ? "text" : "password"}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setError("");
              }}
              className="w-full p-2 border rounded mt-2"
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-[38px] text-gray-500 hover:text-gray-700"
            >
              {showConfirmPassword ? <FaEye /> : <FaEyeSlash />}
            </button>
          </div>
        ) : (
          ""
        )}

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        {/* {message && <p className="text-green-600 text-sm mb-3">{message}</p>} */}

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-md text-white flex justify-center items-center
    ${
      loading
        ? "bg-blue-300 cursor-not-allowed"
        : "bg-blue-400 hover:bg-blue-500"
    }
  `}
        >
          {loading ? (
            <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
          ) : isRegister ? (
            "Register"
          ) : (
            "Login"
          )}
        </button>

        <p className="pt-4 text-center text-gray-600 text-sm">
          {isRegister ? "Already have an account?" : "Don't have an account?"}

          <button
            type="button"
            onClick={handleRegisterToggle}
            className="ml-1 text-blue-600 hover:underline font-medium"
          >
            {isRegister ? "Login" : "Create Account"}
          </button>
        </p>
      </div>
    </form>
  );
};

export default LoginForm;
