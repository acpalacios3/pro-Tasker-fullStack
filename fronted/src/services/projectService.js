import { BASE_URL } from "../config";

// Create a new project
export const createProject = async (projectData, token) => {

    // Make a POST request to the backend
    const response = await fetch(`${BASE_URL}/api/projects`, {
        method: "POST", //send a POST request to /api/projects
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}` //send the token to identify the user
        },
        body: JSON.stringify(projectData)
    });

    // convert the backend response into JavaScript data
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Error creating project");
    }

    // Return the created project
    return data;
};



// Get all projects
export const getProjects = async (token) => {

    // make a GET request to the backend.
    const response = await fetch(`${BASE_URL}/api/projects`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}` //sends the JWT token to identify the user
        }
    });

    // converts the backend response into JavaScript data.
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Error getting projects");
    }
    // returns the received projects
    return data;
};
