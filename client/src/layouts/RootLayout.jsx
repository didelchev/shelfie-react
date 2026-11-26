import React, { useEffect } from "react";
import Navbar from "../components/navbar/Navbar";
import { Outlet, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTheme } from "../hooks/useTheme";

const RootLayout = () => {
  const { isDark } = useTheme();

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [location.pathname]);

  return (
    <>
      <Outlet />
      <ToastContainer position="bottom-left" theme={isDark ? "light" : "dark"} />
    </>
  );
};

export default RootLayout;
