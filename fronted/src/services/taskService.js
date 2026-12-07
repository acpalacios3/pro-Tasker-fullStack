import { BASE_URL } from "../config";


// Create a new task inside a project
export const createTask = async (projectId, taskData, token) => {

    const response = await fetch(
        `${BASE_URL}/api/projects/${projectId}/tasks`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(taskData)
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Error creating task");
    }

    return data;
};

// get all tasks belonging to a project
export const getTasks = async (projectId, token) => {

    const response = await fetch(
        `${BASE_URL}/api/projects/${projectId}/tasks`,
        {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Error getting tasks");
    }

    return data;
};

// Update an existing task
export const updateTask = async (projectId, taskId, taskData, token) => {

    const response = await fetch(
        `${BASE_URL}/api/projects/${projectId}/tasks/${taskId}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(taskData)
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Error updating task");
    }

    return data;
};


// Delete an existing task
export const deleteTask = async (projectId, taskId,token) => {

    const response = await fetch(`${BASE_URL}/api/projects/${projectId}/tasks/${taskId}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Error deleting task");
    }

    return data;
};

