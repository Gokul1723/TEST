import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from '../layout/DashboardLayout';
import CustomerDetails from '../pages/Dashboard/CustomerDetails';
import Dashboard from '../pages/Dashboard/Dashboard';
import { CurrentPageProvider } from '../contexts/currentPageContext';
import AuthLayout from '../layout/AuthLayout';
import ProtectedRoute from './ProtectedRoute';
import SignIn from '../pages/Auth/SignIn';
import SignUp from '../pages/Auth/SignUp';

import { useUser } from "../contexts/UserContext";


const RouteConfig = () => {

    const { userAuthenticated } = useUser();
    return (
        <Routes>

            <Route
                path="/"
                element={<Navigate to={userAuthenticated ? "/dashboard" : "/sign-in"} />}
            />

            <Route element={<AuthLayout />}>
                <Route path="/sign-in" element={<SignIn />} />
                <Route path="/sign-up" element={<SignUp />} />
            </Route>

            {/*<Route element={<ProtectedRoute />}>*/}

            {/* <Route
                path="/"
                element={<Navigate to={"/dashboard"} />}
            /> */}

            <Route element={<CurrentPageProvider><DashboardLayout /></CurrentPageProvider>}>

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />
                <Route
                    path="/customer-details"
                    element={<CustomerDetails />}
                />

            </Route>
            {/*</Route>*/}

        </Routes>
    )
};

export default RouteConfig;
