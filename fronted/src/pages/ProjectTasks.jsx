import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { createTask } from "../services/taskService";
import TaskForm from "../components/Task/TaskForm";

export default function ProjectTasks() {

    // get the project ID from the URL
    const { projectId } = useParams();

    // access the authentication context
    const { token } = useContext(AuthContext);

    // store success and error messages
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    // create a new task in the backend
    const handleAddTask = async (formData) => {
        try {
            setError("");
            setSuccess("");

            // send task data to the backend
            await createTask(projectId, formData, token);

            setSuccess("Task created successfully!");

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h1>Project Tasks</h1>

            {success && <p>{success}</p>}
            {error && <p>{error}</p>}

            {/* Task creation form */}
            <TaskForm onSubmit={handleAddTask} />

        </div>
    );
}