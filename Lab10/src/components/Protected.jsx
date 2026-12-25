import { Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Protected({ admin, children }) {
  const { me } = useApp();
  if (!me) return <Navigate to="/login" replace />;
  if (admin && me.role !== "admin") return <Navigate to="/menu" replace />;
  return children;
}
