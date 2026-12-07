import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

// Protect routes that require authentication
export default function ProtectedRoute() {

    // get authentication status from AuthContext
    const { isAuthenticated, loading } = useContext(AuthContext);

    // wait until the session verification is complete
    if (loading) {
        return <p>Loading...</p>;
    }

    // redirect to login if the user is not authenticated
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // allow access to the protected route
    return <Outlet />;
}