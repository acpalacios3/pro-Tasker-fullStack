import { createContext, useState, useEffect } from "react";
import { getCurrentUser } from "../services/authService";


// Create authentication context
export const AuthContext = createContext();

// Create Provider
export function AuthProvider({ children }) {

    // store the authenticated user
    const [user, setUser] = useState(null);


    // retrieves the token stored in the browser. If no token exists, it returns null.
    const [token, setToken] = useState(localStorage.getItem("token"));

    // track whether the session is being verified
    const [loading, setloading] = useState(true);

    // verify the user's session
    const verifySession = async () => {

        // If there is no token, there is no active session
        if (!token) {
            setUser(null);
            setloading(false);
            return;
        }

        setloading(true);

        try {
            // Request the current user from the backend
            const currentUser = await getCurrentUser(token);

            // Store the authenticated user's information
            setUser(currentUser);

        } catch (error) {

            // Clear the session if the token is invalid
            console.error("Session verification failed:", error.message);

            localStorage.removeItem("token");
            setToken(null);
            setUser(null);

        } finally {
            // Finish the session verification
            setloading(false);
        }
    };


    // Verify the token whenever it changes
    useEffect(() => {
        verifySession();
    }, [token]);


    // check authentication status
    const isAuthenticated = Boolean(user && token);

    // handle user login
    const login = (userData, authToken) => {
        setUser(userData);
        setToken(authToken);

        // save token in localStorage when the user logs in
        localStorage.setItem("token", authToken);
    };

    // handle user logout
    const logout = () => {
        setUser(null);
        setToken(null);

        // remove token from localStorage
        localStorage.removeItem("token");
    };


    // share authentication data with the application
    return (
        <AuthContext.Provider value={{ user, token, isAuthenticated, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}