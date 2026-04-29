import type { ReactNode } from "react";
import { PageLoader } from "./PageLoader";
import { Navigate } from "react-router-dom";
import { useUserSession } from "../hooks/useUserSession";

interface ProtectedRouteProps {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user, loading } = useUserSession();

  if (loading) return <PageLoader />;

  return user ? children : <Navigate to={"/login"} replace={true} />;
};
