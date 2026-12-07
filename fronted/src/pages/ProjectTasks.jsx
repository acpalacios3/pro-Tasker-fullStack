import { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { createTask, getTasks, updateTask, deleteTask } from "../services/taskService";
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

    // store the task selected for editing
    const [selectedTask, setSelectedTask] = useState(null);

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


    // Handle task creation and update
    const handleTaskSubmit = async (formData, taskToEdit) => {
        try {
            setError("");
            setSuccess("");

            // Check if we are updating or creating a task
            if (taskToEdit) {
                await updateTask(
                    projectId,
                    taskToEdit._id,
                    formData,
                    token
                );

                setSuccess("Task updated successfully!");

            } else {
                await createTask(projectId, formData, token);

                setSuccess("Task created successfully!");
            }

            // Refresh the task list
            const data = await getTasks(projectId, token);
            setTasks(data);

            // Clear the selected task
            setSelectedTask(null);

            return true;

        } catch (err) {
            setError(err.message);
            return false;
        }
    };

    // select a task for editing
    const handleEditTask = (task) => {
        // the function receives the object of the selected task and stores it in selectedTask
        setSelectedTask(task);

        setSuccess("");
        setError("");
    };

    // Handle task deletion
    const handleDeleteTask = async (taskId) => {

        // ask for confirmation before deleting
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        // stop if the user cancels
        if (!confirmDelete) {
            return;
        }

        try {
            setError("");
            setSuccess("");

            // Delete the task from the backend
            await deleteTask(projectId, taskId, token);

            // Refresh the project list
            const data = await getTasks(projectId, token);
            setTasks(data);


            if (selectedTask?._id === taskId) {
                // Clear the selected task
                setSelectedTask(null);
            }

            setSuccess("task deleted successfully!");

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
            {/* <TaskForm onSubmit={handleAddTask} /> */}
            <TaskForm
                onSubmit={handleTaskSubmit}
                taskToEdit={selectedTask}
            />
            {/* Display task list */}
            <TaskList tasks={tasks}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
            />

        </div>
    );
}