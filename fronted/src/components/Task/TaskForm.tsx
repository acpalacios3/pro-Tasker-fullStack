import { useState } from "react";

export default function TaskForm({ onSubmit }) {

    // Store form data
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        status: "To Do",
        dueDate: ""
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
        event.preventDefault();

        // Send task data to the parent component
        onSubmit(formData);

        // Clear the form
        setFormData({
            title: "",
            description: "",
            status: "To Do",
            dueDate: ""
        });
    };

    return (
    <div className="task-container">
        <h2>Create Task</h2>

        <form className="task-group" onSubmit={handleSubmit}>

            <div className="task-field">
                <label>Task Title:</label>
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter task title"
                    required
                />
            </div>

            <div className="task-field">
                <label>Description:</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter task description"
                />
            </div>

            <div className="task-field">
                <label>Status:</label>
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Done">Done</option>
                </select>
            </div>

            <div className="task-field">
                <label>Due Date:</label>
                <input
                    type="date"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                />
            </div>

            <button type="submit">Create Task</button>

        </form>
    </div>
);
}