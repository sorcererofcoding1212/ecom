import type { ReactNode } from "react";
import { useUserSession } from "../hooks/useUserSession";
import { PageLoader } from "./PageLoader";
import { Navigate } from "react-router-dom";

interface AuthRouteProps {
  children: ReactNode;
}

export const AuthRoute = ({ children }: AuthRouteProps) => {
  const { user, loading } = useUserSession();

  if (loading) return <PageLoader />;

  return !user ? children : <Navigate to={"/"} replace={true} />;
};
