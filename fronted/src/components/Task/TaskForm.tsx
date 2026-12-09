import { useState, useEffect } from "react";

// taskToEdit will receive the selected task from ProjectTasks.jsx
export default function TaskForm({ onSubmit, taskToEdit }) {

    // Store form data
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        status: "To Do",
        dueDate: ""
    });

    const [errors, setErrors] = useState({
        title: "",
        description: ""
    });

    // load task data when a task is selected for editing
    useEffect(() => {

        if (taskToEdit) {
            setFormData({
                title: taskToEdit.title || "",
                description: taskToEdit.description || "",
                status: taskToEdit.status || "To Do",

                // split("T") splits the text each time it encounters the letter "T", the result is an array and select the first element of the array[0].
                dueDate: taskToEdit.dueDate
                    ? new Date(taskToEdit.dueDate).toISOString().split("T")[0]  // 
                    : ""
            });

        } else {
            setFormData({
                title: "",
                description: "",
                status: "To Do",
                dueDate: ""
            });
        }

    }, [taskToEdit]);


    // Update form data when user types
    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });

        // Clear the field error when the user starts typing
        setErrors({
            ...errors,
            [event.target.name]: ""
        });


    };

    // Handle form submission
    const handleSubmit = async (event) => {
        event.preventDefault();

        const newErrors = {
            title: "",
            description: ""
        };

        // Validate title
        if (!formData.title.trim()) {
            newErrors.title = "Task title is required.";
        }

        // Validate description
        if (!formData.description.trim()) {
            newErrors.description = "Task description is required.";
        }

        setErrors(newErrors);

        // Stop submission if there are validation errors
        if (Object.values(newErrors).some(error => error !== "")) {
            return;
        }

        // Send form data and selected task to the parent
        const success = await onSubmit(formData, taskToEdit);

        // Clear the form only if the operation was successful
        if (success) {
            setFormData({
                title: "",
                description: "",
                status: "To Do",
                dueDate: ""
            });

            setErrors({
                title: "",
                description: ""
            });
        }
    };

    return (
        <div className="task-container">

            <h2>{taskToEdit ? "Edit Task" : "Create Task"}</h2>

            <form className="task-group" onSubmit={handleSubmit} noValidate>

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
                    {errors.title && (
                        <p className="error-message">{errors.title}</p>
                    )}
                </div>

                <div className="task-field">
                    <label>Description:</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter task description"
                        required
                    />

                    {errors.description && (
                        <p className="error-message">{errors.description}</p>
                    )}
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

                <button type="submit" className="task-submit-button">
                    {taskToEdit ? "Update Task" : "Create Task"}
                </button>

            </form>
        </div>
    );
}