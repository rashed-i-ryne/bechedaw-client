"use client";
import { Toaster } from "react-hot-toast";

const ToastProvider = () => (
  <Toaster
    position="top-right"
    toastOptions={{
      style: {
        background: "#1E293B",
        color: "#FAF9F6",
        borderRadius: "10px",
        fontSize: "14px",
      },
      success: { iconTheme: { primary: "#C2410C", secondary: "#FFFFFF" } },
    }}
  />
);

export default ToastProvider;