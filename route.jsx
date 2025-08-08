import { Navigate, Route, Routes } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout';
import ProtectedRoute from './ProtectedRoute';
import DashboardLayout from '../layouts/DashboardLayout';
import Dashboard from '../pages/Dashboard/Dashboard';
import MigrationSetupLayout from '../layouts/MigrationSetupLayout';
import LoginComponent from '../pages/Auth/SignUp';
import SignInComponent from '../pages/Auth/SignInComponent';
import { useUser } from "../context/UserContext";

const RouteConfig = () => {
  const { userAuthenticated } = useUser();
  return (
    <Routes>

      <Route
        path="/"
        element={<Navigate to={userAuthenticated ? "/dashboard" : "/sign-in"} />}
      />

      <Route element={<AuthLayout />}>
        <Route path="/sign-in" element={<SignInComponent />} />
        <Route path="/sign-up" element={<LoginComponent />} />
      </Route>
      {/* <Route>
        <Route path="/sign-up" element={<LoginComponent />} />
      </Route> */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/migration/setup" element={<MigrationSetupLayout />} />
        </Route>
      </Route>

    </Routes>
  )
};

export default RouteConfig;
