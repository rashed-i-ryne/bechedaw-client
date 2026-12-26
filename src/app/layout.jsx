import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import ToastProvider from "@/components/ToastProvider";
import BechedawAssistant from "@/components/BechedawAssistant";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Bechedaw.com — Verified Pre-Owned Marketplace",
  description: "Buy and sell verified second-hand products securely across Bangladesh.",
};

const RootLayout = ({ children }) => (
  <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
    <body className="font-sans antialiased">
      <ToastProvider />
      {children}
      <BechedawAssistant />
    </body>
  </html>
);

export default RootLayout;