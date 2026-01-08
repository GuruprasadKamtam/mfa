import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSession } from "../context/SessionContext";
import { logoutUser } from "../service/authApi";

const HomePage = () => {
  const navigate = useNavigate();

  const { user, logout } = useSession();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);

    try {
      const { data } = await logoutUser();
      logout(data);
      navigate("/");
    } catch (error) {
      console.log("Error", error.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-md mx-auto mt-10">
      <h2 className="text-xl font-semibold mb-4">Welcome ,{user.username}!</h2>
      <p>You have successfully logged in and verified your 2FA</p>
      <button
        onClick={handleLogout}
        disabled={loading}
        className="mt-4 bg-red-500 text-white px-4 py-2 rounded flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {loading && (
          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
        )}

        {loading ? "Logging out..." : "Logout"}
      </button>
    </div>
  );
};

export default HomePage;
