import Task from "../models/Task.js";
import Project from "../models/Project.js";

// POST /api/projects/:projectId/tasks
// Create a new task inside a project
export const createTask = async (req, res) => {

    try {
        // Find the project by ID
        const project = await Project.findById(req.params.projectId);

        // Check if the project exists
        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // Check if the logged-in user owns the project
        if (project.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "User is not authorized to create tasks in this Project."
            });
        }

        // Get task information from request body
        const { title, description, status, dueDate } = req.body;

        // Create a new task and relate it with the project
        const task = await Task.create({
            title,
            description,
            status,
            dueDate,
            project: project._id,
            createdBy: req.user._id
        });

        // Return the created task
        res.status(201).json(task);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: err.message
        });
    }
};

// GET /api/projects/:projectId/tasks
// Get all tasks belonging to a project
export const getProjectTasks = async (req, res) => {
    try {
        // Find the project by ID
        const project = await Project.findById(req.params.projectId);

        // Check if the project exists
        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // Check if the logged-in user is the owner or a collaborator
        const isOwner = project.owner.toString() === req.user._id.toString();

        const isCollaborator = project.collaborators.some(
            (collaborator) => collaborator.toString() === req.user._id.toString()
        );

        if (!isOwner && !isCollaborator) {
            return res.status(403).json({
                message: "User is not authorized to access this Project."
            });
        }

        // Find all tasks that belong to this project
        const tasks = await Task.find({
            project: project._id
        });

        res.status(200).json(tasks);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: err.message
        });
    }
};



// GET /api/projects/:projectId/tasks/:taskId
// Get a specific task from a project
export const getTask = async (req, res) => {
    try {
        // Find the project by ID
        const project = await Project.findById(req.params.projectId);

        // Check if the project exists
        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // Check if the logged-in user is the owner or a collaborator
        const isOwner = project.owner.toString() === req.user._id.toString();

        const isCollaborator = project.collaborators.some(
            (collaborator) => collaborator.toString() === req.user._id.toString()
        );

        if (!isOwner && !isCollaborator) {
            return res.status(403).json({
                message: "User is not authorized to access this Project."
            });
        }

        // Find the task inside this project
        const task = await Task.findOne({
            _id: req.params.taskId,
            project: project._id
        });

        // Check if the task exists
        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        // Return the task
        res.status(200).json(task);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: err.message
        });
    }
};

// PUT /api/projects/:projectId/tasks/:taskId
// Update a task
export const updateTask = async (req, res) => {
    try {
        // Find the project by ID
        const project = await Project.findById(req.params.projectId);

        // Check if the project exists
        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // Check if the logged-in user is the owner or a collaborator
        const isOwner = project.owner.toString() === req.user._id.toString();

        const isCollaborator = project.collaborators.some(
            (collaborator) => collaborator.toString() === req.user._id.toString()
        );

        if (!isOwner && !isCollaborator) {
            return res.status(403).json({
                message: "User is not authorized to update this Task."
            });
        }

        // Find the task inside this project
        const task = await Task.findOne({
            _id: req.params.taskId,
            project: project._id
        });

        // Check if the task exists
        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        // Update the task
        // new: true returns the task after updating it.
        // runValidators: true runs the validations defined in the Task model.
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.taskId,
            {
                title: req.body.title,
                description: req.body.description,
                status: req.body.status,
                dueDate: req.body.dueDate
            },
            { new: true, runValidators: true }
        );

        // Return the updated task
        res.status(200).json(updatedTask);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: err.message
        });
    }
};

// DELETE /api/projects/:projectId/tasks/:taskId
// Delete a task
export const deleteTask = async (req, res) => {
    try {
        // Find the project by ID
        const project = await Project.findById(req.params.projectId);

        // Check if the project exists
        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // Check if the logged-in user owns the project
        if (project.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "User is not authorized to delete this Task."
            });
        }

        // Find the task inside this project
        const task = await Task.findOne({
            _id: req.params.taskId,
            project: project._id
        });

        // Check if the task exists
        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        // Delete the task
        await Task.findByIdAndDelete(req.params.taskId);

        // Return success message
        res.status(200).json({
            message: "Task deleted successfully!"
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: err.message
        });
    }
};