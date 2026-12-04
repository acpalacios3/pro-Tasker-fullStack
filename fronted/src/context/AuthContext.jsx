import { createContext, useState } from "react";

// Create authentication context
export const AuthContext = createContext();

// Create Provider
export function AuthProvider({ children }) {

    // store the authenticated user
    const [user, setUser] = useState(null);

    // store the authentication token
    const [token, setToken] = useState(null);

    // handle user login
    const login = (userData, authToken) => {
        setUser(userData);
        setToken(authToken);
    };

    // handle user logout
    const logout = () => {
        setUser(null);
        setToken(null);
    };

    // check authentication status
    const isAuthenticated = Boolean(token);
    
  // share authentication data with the application
    return (
        <AuthContext.Provider value={{ user, token, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}