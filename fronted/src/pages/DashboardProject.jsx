import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { createProject, getProjects, updateProject, deleteProject, addCollaborator } from "../services/projectService";
import ProjectForm from "../components/Project/ProjectForm";
import ProjectList from "../components/Project/ProjectList";
import { getTasks } from "../services/taskService";
import Spinner from "../components/Spinner";


export default function DashboardProject() {

    // access the authentication context
    const { token } = useContext(AuthContext);

    // store error and sucess messages
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // status for the when load projects
    const [loading, setLoading] = useState(true);

    // (GET )state for storing projects received from the backend
    const [projects, setProjects] = useState([]);

    // (PUT) store the project selected for editing
    const [selectedProject, setSelectedProject] = useState(null);

    // (POST, PUT) handle project creation and update 
    const handleProjectSubmit = async (formData, projectToEdit) => {
        try {
            setError("");
            setSuccess("");

            // check if it is updating or creating a project
            if (projectToEdit) {
                await updateProject(projectToEdit._id, formData, token);
                setSuccess("Project updated successfully!");
            } else {
                // send project data to the backend
                await createProject(formData, token);
                setSuccess("Project created successfully!");
            }


            // (GET, POST ) refres the project list
            //================================== */  
            const data = await getProjects(token);

            // Sort projects from newest to oldest
            const sortedProjects = [...data].sort(
                (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
            );

            setProjects(sortedProjects);
            //==================================

            // clear the selected project
            setSelectedProject(null);

        } catch (err) {
            setError(err.message);
        }
    };


    // (PUT) select a project to edit
    const handleEditProject = (project) => {
        setSelectedProject(project); //select the project

        setSuccess("");
        setError("");
    };


    // get projects from the backend
    useEffect(() => {

        const loadProjects = async () => {
            try {
                setLoading(true);

                const data = await getProjects(token);

                // Sort projects from newest to oldest
                const sortedProjects = [...data].sort(
                    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
                );

                setProjects(sortedProjects);
                console.log("Projects:", data);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            loadProjects();
        }

    }, [token]);

    
    if (loading) {
        return <Spinner />;
    }


    // Handle project deletion
    const handleDeleteProject = async (id) => {

        try {
            setError("");
            setSuccess("");

            // Get all tasks
            const tasks = await getTasks(id, token);

            // Count tasks associated with this project
            const projectTasks = tasks.filter(
                (task) => task.project === id || task.project?._id === id
            );

            const taskCount = tasks.length;

            // Ask for confirmation before deleting
            const confirmMessage = taskCount > 0
                ? `Are you sure you want to delete this project?

                This project contains ${taskCount} task(s).
                All associated tasks will also be deleted.`
                : "Are you sure you want to delete this project?";

            const confirmDelete = window.confirm(confirmMessage);

            // Stop if the user cancels
            if (!confirmDelete) {
                return;
            }

            // Delete the project from the backend
            await deleteProject(id, token);

            // Refresh the project list
            const data = await getProjects(token);

            // Sort projects from newest to oldest
            const sortedProjects = [...data].sort(
                (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
            );

            setProjects(sortedProjects);

            setSuccess("Project deleted successfully!");

        } catch (err) {
            setError(err.message);
        }
    };


    // Handle adding a collaborator to a project
    const handleAddCollaborator = async (projectId, email) => {
        try {
            setError("");
            setSuccess("");

            await addCollaborator(projectId, email, token);

            // Refresh the project list
            const data = await getProjects(token);

            // Sort projects from newest to oldest
            const sortedProjects = [...data].sort(
                (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
            );

            setProjects(sortedProjects);
            setSuccess("Collaborator added successfully!");

            return { success: true };

        } catch (err) {
            return {
                success: false,
                message: err.message
            };
        }
    };




    return (
        <div className="dashboard-container">
            <h1>My Projects</h1>
            {success && <p>{success}</p>}
            {error && <p>{error}</p>}

            {/* Project form */}
            {/* <ProjectForm onSubmit={handleAddProject}  */}
            <ProjectForm
                onSubmit={handleProjectSubmit}

                // (PUT) submit the project via the form for edit
                //selectedProject: is the state of the selected project.
                // projectToEdit: is the prop that indicates that this project will be used for editing.
                projectToEdit={selectedProject}
            />

            {/* Display project list */}
            <ProjectList
                projects={projects}
                // onEdit={handleAddProject}
                onEdit={handleEditProject}
                // onDelete={(id) => console.log("Delete project:", id)}
                onDelete={handleDeleteProject}
                onAddCollaborator={handleAddCollaborator}
            />

        </div>
    );
}
