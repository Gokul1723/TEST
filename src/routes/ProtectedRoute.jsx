import { Navigate, Outlet } from 'react-router-dom';
import { useUser } from "../contexts/UserContext";


const ProtectedRoute = () => {
  const { userAuthenticated } = useUser();
  return userAuthenticated ? <Outlet /> : <Navigate to="/sign-in" />;
};

export default ProtectedRoute;
