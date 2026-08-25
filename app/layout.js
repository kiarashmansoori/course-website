import { Toaster } from "react-hot-toast";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CardProvider } from "@/context/cartContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="rtl">
      <body className="bg-stone-100">
        <AuthProvider>
          <CardProvider>
            <Toaster />
            {children}
          </CardProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
