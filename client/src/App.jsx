import { RouterProvider } from "react-router-dom";
import router from "./routes";
import { SessionProvider } from "./context/SessionContext";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <div className="bg-slate-900 h-screen">
      <Toaster position="top-right" />
      <div className="flex justify-center items-center h-screen">
        <SessionProvider>
          <RouterProvider router={router} />
        </SessionProvider>
      </div>
    </div>
  );
}
