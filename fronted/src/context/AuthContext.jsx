import { createContext, useState, useEffect } from "react";

// Create authentication context
export const AuthContext = createContext();

// Create Provider
export function AuthProvider({ children }) {

    // store the authenticated user
    const [user, setUser] = useState(null);


    // retrieves the token stored in the browser. If no token exists, it returns null.
    const [token, setToken] = useState(localStorage.getItem("token"));

    // check authentication status
    const isAuthenticated = Boolean(token);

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
        <AuthContext.Provider value={{ user, token, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}