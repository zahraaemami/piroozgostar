import React, { createContext, useContext, useEffect, useState } from "react";
import { login } from "../services/api";

interface IStodioRentalProvider {
  children: React.ReactNode;
}

interface IStodioRentalContext {
  isLogin: boolean;
  handleLogin: (username: string, password: string) => Promise<void>;
  handleLogout: () => void;
}

export const StodioRentalContext = createContext({} as IStodioRentalContext);

export const UseStodioRentalContext = () => useContext(StodioRentalContext);

export function StodioRentalProvider({ children }: IStodioRentalProvider) {
  const [isLogin, setIsLogin] = useState(false);

  // ورود کاربر با هندل کردن خطا
  const handleLogin = async (username: string, password: string) => {
    try {
      const data = await login(username, password);
      localStorage.setItem("access_token", data.access);
      localStorage.setItem("refresh_token", data.refresh);
      setIsLogin(true);
    } catch (error) {
      // خطا را دوباره به کامپوننت لاگین برمی‌گردانیم
      throw error;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setIsLogin(false);
  };

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) setIsLogin(true);
  }, []);

  return (
    <StodioRentalContext.Provider value={{ isLogin, handleLogin, handleLogout }}>
      {children}
    </StodioRentalContext.Provider>
  );
}


