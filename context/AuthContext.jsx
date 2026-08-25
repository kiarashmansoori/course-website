"use client";
import "@/lib/interceptor";
import axios from "axios";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const AuthContext = createContext();
export function AuthProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await axios.get("/api/auth/me", { withCredentials: true });

        if (res.data.success) {
          setUser(res.data.user);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.log(error.message);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const logout = async () => {
    try {
      const res = axios.post("/api/auth/logout", { withCredentials: true });

      if ((await res).data.success) {
        toast.success("با موفقیت خارج شدید");
        setUser(null);
        router.push("/auth");
      } else {
        toast.error("خطا هنگام خروج از حساب کابربری");
      }
    } catch (error) {
      console.log(error.message);
      toast.error("خطایی رخ داده لطفا مجدد تلاش کنید");
    }
  };

  const refreshUser = async () => {
    try {
      const res = await axios.get("/api/auth/me", { withCredentials: true });

      if (res.data.success) {
        setUser(res.data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.log(error.message);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const value = {
    setUser,
    user,
    loading,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  return context;
}
