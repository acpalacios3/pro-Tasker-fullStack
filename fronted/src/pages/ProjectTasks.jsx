import { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { createTask, getTasks, updateTask, deleteTask } from "../services/taskService";
import { getProjectById } from "../services/projectService";
import TaskForm from "../components/Task/TaskForm";
import TaskList from "../components/Task/TaskList";
import { useNavigate } from "react-router-dom";

export default function ProjectTasks() {

    const navigate = useNavigate();

    // get the project ID from the URL
    const { projectId } = useParams();

    // access the authentication context
    const { token, user } = useContext(AuthContext);

    // store success and error messages
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    // store tasks received from the backend
    const [tasks, setTasks] = useState([]);

    // store the selected project received from the backend
    const [project, setProject] = useState(null);


    // Check if the logged-in user is the project owner
    const ownerId = project?.owner?._id || project?.owner;

    const isOwner = ownerId?.toString() === user?._id?.toString();

    // store search text and selected status filter
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    // store the task selected for editing
    const [selectedTask, setSelectedTask] = useState(null);

    // Filter tasks by title and status
    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === "All" || task.status === statusFilter;

        return matchesSearch && matchesStatus;
    });


    // get all tasks belonging to the selected project
    useEffect(() => {

        const loadTasks = async () => {
            try {

                const projectData = await getProjectById(projectId, token);
                setProject(projectData);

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
        <div className="project-tasks-container">
            {/* Back to Projects */}
            <button 
                className="back-to-projects"
                onClick={() => navigate("/dashboard")}>
                ← Back to Projects
            </button>

            <h1 className="project-tasks-title">
                {project?.name || "Project Tasks"}
            </h1>
            

            {success && <p>{success}</p>}
            {error && <p>{error}</p>}

            {/* Task creation form */}
            {/* <TaskForm onSubmit={handleAddTask} /> */}

            {(isOwner || selectedTask) && (
                <TaskForm
                    onSubmit={handleTaskSubmit}
                    taskToEdit={selectedTask}
                />
            )}

            {/* Search and filter tasks */}
            <div className="task-filters">

                {/* Search tasks by title */}
                <input
                    type="text"
                    placeholder="Search tasks by title..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                {/* Filter tasks by status */}
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="All">All Statuses</option>
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Done">Done</option>
                </select>

            </div>

            {/* Display task list */}
            <TaskList
                // tasks={tasks}
                tasks={filteredTasks}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                isOwner={isOwner}
            />

        </div>
    );
}