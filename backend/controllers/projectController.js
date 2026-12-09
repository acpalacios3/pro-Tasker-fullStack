// import { json } from "express";
import Project from "../models/Project.js";
import User from "../models/User.js";
import Task from "../models/Task.js";


// POST /api/projects - Create a new Project
export const createProject = async (req, res) => {
    try {
        const newProject = await Project.create({
            ...req.body,
            owner: req.user._id, // when you create a new project, it assigns the authenticated user as the owner
        });

        return res.status(201).json(newProject);

    } catch (err) {
        console.error(err);

        if (err.name === "ValidationError") {
            return res.status(400).json({
                message: err.message
            });
        }

        return res.status(500).json({
            message: "Error creating project."
        });
    }
};

// Get all projects belonging to the logged-in user or shared with them
export const getProjectsall = async (req, res) => {
    try {
        // Find projects owned by the user or where they are a collaborator
        const projects = await Project.find({
            $or: [
                { owner: req.user._id },
                { collaborators: req.user._id }
            ]

        }).populate("owner collaborators");  //use populate() to retrieve the names of the owner and collaborators instead of receiving only the user IDs; Mongoose also fetches their data from the User model

        //   console.log("GET PROJECTS - IDs:", projects.map(project => project._id.toString()));

        return res.status(200).json(projects);

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Error retrieving projects."
        });
    }
};


//return the projects where the user field matches the _id of the currently authenticated user (req.user._id).
// GET /api/project/id 

export const getProject = async (req, res) => {

    try {

        // find project by ID
        const project = await Project.findById(req.params.id);

        //check if the project exists
        if (!project) {
            return res.status(404).json({ message: 'No Project found with this id!' });

        }

        // Check if the logged-in user is the owner or a collaborator
        const isOwner = project.owner.toString() === req.user._id.toString();

        const isCollaborator = project.collaborators.some(
            (collaborator) => collaborator.toString() === req.user._id.toString()
        );

        if (!isOwner && !isCollaborator) {
            return res.status(403).json({
                message: 'User is not authorized to access this Project.'
            });
        }


        return res.status(200).json(project);

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Error retrieving project."
        });
    }
};

// PUT /api/project/:id - Update a project
export const updateProject = async (req, res) => {
    try {

        const project = await Project.findById(req.params.id)

        //check if project exists
        if (!project) {
            return res.status(404).json({ message: 'No Project found with this id!' });
        }

        // check if the logged-in user owns the project   
        if (project.owner.toString() != req.user._id.toString()) {
            return res.status(403).json({ message: 'User is not authorized to update this Project' });
        }

        // findByIdAndUpdate(): finds the project and updates it.
        // returnDocument: 'after' : returns the document after updating it.
        // { returnDocument: 'after' } is similar to { new: true }. It returns the updated document.
        // update the project after authorization
        const updatedProject = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: "after", runValidators: true }
        );

        console.log('successfully updated a Project');

        return res.status(200).json({
            message: "Project update successfully!",
            project: updatedProject
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Error update project"
        });
    }
};

// If the user is the owner, delete the project
// If the user is not the owner, return a 403 Forbidden status with an appropriate error message.
// DELETE /api/project/:id - Delete a project 
export const deleteProject = async (req, res) => {
    try {

        //find the project by its Id 
        const project = await Project.findById(req.params.id);

        //check if project exists
        if (!project) {
            return res.status(404).json({ message: 'No project found with this id!' });
        }

        //  This needs an authorization check
        if (project.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: 'User is not authorized to delete this Project'
            });
        }

        // Delete all tasks associated with this project
        await Task.deleteMany({ project: project._id });

        // If the user is the owner, delete the project
        await Project.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            message: 'Project deleted!'
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Error deleting project"
        });
    }
};


// Add a registered user as a project collaborator
export const addCollaborator = async (req, res) => {
    try {

        // Find the project by its ID
        const project = await Project.findById(req.params.id);

        // Check if the project exists
        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        // Only the project owner can add collaborators
        if (project.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Only the project owner can add collaborators."
            });
        }

        // Find the registered user by email
        const user = await User.findOne({
            email: req.body.email.trim().toLowerCase()
        });

        // Check if the user exists
        if (!user) {
            return res.status(404).json({
                message: "User not found. Please enter a registered user email."
            });
        }

        // Prevent the owner from adding themselves
        if (user._id.toString() === project.owner.toString()) {
            return res.status(400).json({
                message: "The project owner cannot be added as a collaborator."
            });
        }

        // Check if the user is already a collaborator
        if (project.collaborators.some(
            (collaborator) => collaborator.toString() === user._id.toString()
        )) {
            return res.status(400).json({
                message: "This user is already a collaborator."
            });
        }

        // Add the user to the collaborators array
        project.collaborators.push(user._id);

        await project.save();

        return res.status(200).json({
            message: "Collaborator added successfully!",
            project
        });

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "Error adding collaborator."
        });
    }
};
