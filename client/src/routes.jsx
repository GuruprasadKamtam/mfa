import { createBrowserRouter } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import Verify2Fa from "./pages/Verify2Fa";
import Setup2Fa from "./pages/Setup2Fa";


import Error from "./pages/Error";
import ProtectedRoute from "./components/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
    errorElement: <Error />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <HomePage />,
        errorElement: <Error />,
      },
      {
        path: "/setup-2fa",
        element: <Setup2Fa />,
        errorElement: <Error />,
      },
      {
        path: "/verify-2fa",
        element: <Verify2Fa />,
        errorElement: <Error />,
      },
    ],
  },
]);

export default router;
