import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { createProject, getProjects } from "../services/projectService";
import ProjectForm from "../components/Project/ProjectForm";
import ProjectList from "../components/Project/ProjectList";

export default function DashboardProject() {

    // access the authentication context
    const { token } = useContext(AuthContext);

    // store error and sucess messages
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(""); 

    // state for storing projects received from the backend
    const [projects, setProjects] = useState([]);
    
        // create a new project in backend Mongodb
    const handleAddProject = async (formData) => {
        try {
            setError("");
            setSuccess("");
            // send project data to the backend
            await createProject(formData, token);


            // After successfully creating a project, it is necessary to check the updated list of projects again.
            //================================== */  
            const data = await getProjects(token);
            setProjects(data);
            //==================================

            
            setSuccess("Project created successfully!");


        } catch (err) {
            setError(err.message);
        }
    };


    // get all projects from the backend
    useEffect(() => {

    const loadProjects = async () => {
        try {
            const data = await getProjects(token);
            setProjects(data);
            console.log("Projects:", data);

        } catch (err) {
            setError(err.message);
        }
    };

    if (token) {
        loadProjects();
    }

    }, [token]);

    return (
        <div>
            <h1>My Projects</h1>
            {success && <p>{success}</p>}
            {error && <p>{error}</p>}

            {/* Project creation form */}
            <ProjectForm onSubmit={handleAddProject} />

            {/* Display project list */}
            <ProjectList
                projects={projects}
                onEdit={(project) => console.log("Edit project:", project)}
                onDelete={(id) => console.log("Delete project:", id)}
            />

        </div>
    );
}
