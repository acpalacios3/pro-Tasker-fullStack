import { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { createTask, getTasks } from "../services/taskService";
import TaskForm from "../components/Task/TaskForm";
import TaskList from "../components/Task/TaskList";

export default function ProjectTasks() {

    // get the project ID from the URL
    const { projectId } = useParams();

    // access the authentication context
    const { token } = useContext(AuthContext);

    // store success and error messages
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    // store tasks received from the backend
    const [tasks, setTasks] = useState([]);

    // get all tasks belonging to the selected project
    useEffect(() => {

        const loadTasks = async () => {
            try {
                const data = await getTasks(projectId, token);
                setTasks(data);

            } catch (err) {
                setError(err.message);
            }
        };

        if (projectId && token) {
            loadTasks();
        }

    }, [projectId, token]); // re-run the query if the project or token changes


    // create a new task in the backend
    const handleAddTask = async (formData) => {
        try {
            setError("");
            setSuccess("");

            // send task data to the backend
            await createTask(projectId, formData, token);

            // refresh the task list
            const data = await getTasks(projectId, token);
            setTasks(data);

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
            {/* Display task list */}
            <TaskList tasks={tasks} />

        </div>
    );
}