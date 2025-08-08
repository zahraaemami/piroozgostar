import React from "react";
import { UseStodioRentalContext } from "../../context/StodioRentalContext";
import { Navigate, Outlet } from "react-router-dom";

function PrivateRoute() {
  const { isLogin } = UseStodioRentalContext();

  return isLogin ? <Outlet /> : <Navigate to="/login" />;
}

export default PrivateRoute;
