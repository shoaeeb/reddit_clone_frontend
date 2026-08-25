import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = ({ isAuthenticated }) => {
  if (isAuthenticated) {
    return <Navigate to="/feed" replace />;
  }
  return <Outlet />;
};

export default PublicRoute;
