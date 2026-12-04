import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "./index.css";
import AuthProvider from "./context/AuthProvider";
import router from "./routes/Router";
import SetupNotice from "./components/SetupNotice";
import { isFirebaseConfigured } from "./firebase/firebase.config";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {isFirebaseConfigured ? (
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    ) : (
      <SetupNotice />
    )}
  </StrictMode>
);
