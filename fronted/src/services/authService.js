
import { BASE_URL } from "../config";


// Register a new user sends the forms data to the backend
export const registerUser = async (userData) => {
    const response = await fetch(`${BASE_URL}/api/users/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Error registering user");
    }

    return data;
};

// Login an existing user
export const loginUser = async (userData) => {
    const response = await fetch(`${BASE_URL}/api/users/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Error logging in");
    }

    return data;
};