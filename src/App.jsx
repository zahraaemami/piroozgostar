import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Login from "./pages/login/Login";
import Home from "./pages/home/Home";
import Tag from "./pages/tag/Tag";
import PrivateRoute from "./components/privateRoute/PrivateRoute";

export default function App() {
  return (
    <Routes>
      {/* 1. صفحه لاگین کاملاً خارج از Layout */}
      <Route path="/login" element={<Login />} />

      {/* 2. بقیه صفحات داخل Layout با <Outlet/> */}
      <Route element={<Layout />}>
        {/* ریشه */}
        <Route path="/" element={<Home />} />

        {/* صفحات محافظت‌شده */}
        <Route element={<PrivateRoute />}>
          <Route path="/tag" element={<Tag />} />
        </Route>

        {/* هر آدرس دیگه */}
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    </Routes>
  );
}
