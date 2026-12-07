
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


// get the currently authenticated user
export const getCurrentUser = async (token) => {

    // Send a GET request to verify the token and retrieve the user
    const response = await fetch(`${BASE_URL}/api/users/current`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    // Convert the response into JSON
    const data = await response.json();

    // Handle errors returned by the backend
    if (!response.ok) {
        throw new Error(data.message || "Error verifying user session");
    }

    // Return the authenticated user's information
    return data.user;
};