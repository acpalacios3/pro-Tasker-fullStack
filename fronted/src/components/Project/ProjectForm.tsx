import { useState, useEffect } from "react";

export default function ProjectForm({ onSubmit, projectToEdit }) {

    const [errors, setErrors] = useState({
        name: "",
        description: ""
    });

    // Store form data
    const [formData, setFormData] = useState({
        name: "",
        description: ""
    });


    // (PUT) load project data when a project is selected for editing
    useEffect(() => {

        if (projectToEdit) {
            setFormData({
                name: projectToEdit.name || "",
                description: projectToEdit.description || ""
            });
        } else {
            setFormData({
                name: "",
                description: ""
            });
        }

    }, [projectToEdit]);


    // Update form data when user types
    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });

        // Clear the error when the user starts typing
        setErrors({
            ...errors,
            [event.target.name]: ""
        });
    };


    // Handle form submission
    const handleSubmit = (event) => {
        event.preventDefault(); //prevents the browser from reloading the page

        const newErrors = {
            name: "",
            description: ""
        };

        // Validate project name

        if (!formData.name.trim()) {
            newErrors.name = "Project name is required.";
        }

        // Validate project description

        if (!formData.description.trim()) {
            newErrors.description = "Project description is required.";
        }

        setErrors(newErrors);

        if (Object.values(newErrors).some(error => error !== "")) {
            return;
        }



        //sends the form data and selected project to the parent component; in this case, the parent component of ProjectForm.jsx is DashboardProject.jsx
        // projectToEdit identifies the project to be update. If it is null, if it is null a new project is created.
        onSubmit(formData, projectToEdit);

        // Clear the form
        setFormData({
            name: "",
            description: ""
        });
    };

    return (
        <div className="project-form-container">

            <h2>{projectToEdit ? "Edit Project" : "Create Project"}</h2>

            <form className="project-form" onSubmit={handleSubmit} noValidate>

                <div className="form-group">
                    <label htmlFor="project-name">Project Name</label>
                    <input
                        type="text"
                        name="name"
                        id="project-name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter project name"
                        required

                    />
                    {errors.name && (
                        <p className="error-message">{errors.name}</p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="project-description">Description</label>
                    <textarea
                        name="description"
                        id="project-description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter project description"
                        rows={4}
                        required

                    />
                    {errors.description && (
                        <p className="error-message">{errors.description}</p>
                    )}
                </div>

                {/* Submit button for creating or updating a project */}
                <button type="submit" className="project-form-button">
                    {projectToEdit ? "Update Project" : "Create Project"}
                </button>

            </form>
        </div>
    );
}