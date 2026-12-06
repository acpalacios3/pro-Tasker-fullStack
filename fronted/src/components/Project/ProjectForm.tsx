import { useState } from "react";

export default function ProjectForm({ onSubmit }) {

    // Store form data
    const [formData, setFormData] = useState({
        name: "",
        description: ""
    });

    // Update form data when user types
    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    };

    // Handle form submission
    const handleSubmit = (event) => {
        event.preventDefault(); //prevents the browser from reloading the page

        onSubmit(formData); //sends the form data to the parent component; in this case, the parent component of ProjectForm.jsx is DashboardProject.jsx

        // Clear the form
        setFormData({
            name: "",
            description: ""
        });
    };

    return (
        <div className="project-form-container">
            <h2>Create Project</h2>

            <form className="project-form" onSubmit={handleSubmit}>

                <div>
                    <label>Project Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter project name"
                        required
                    />
                </div>

                <div>
                    <label>Description:</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter project description"
                    />
                </div>

                <button type="submit">Submit Project</button>

            </form>
        </div>
    );
}