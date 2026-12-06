import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { createProject } from "../services/projectService";
import ProjectForm from "../components/Project/ProjectForm";

export default function DashboardProject() {

    // access the authentication context
    const { token } = useContext(AuthContext);

    // store error and sucess messages
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(""); 
    
        // create a new project in backend Mongodb
    const handleAddProject = async (formData) => {
        try {
            setError("");
            setError("");
            // send project data to the backend
            await createProject(formData, token);

            setSuccess("Project created successfully!");


        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h1>My Projects</h1>
            {success && <p>{success}</p>}
            {error && <p>{error}</p>}

            {/* Project creation form */}
            <ProjectForm onSubmit={handleAddProject} />
        </div>
    );
}
