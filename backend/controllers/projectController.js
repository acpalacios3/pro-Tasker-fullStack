import Project from "../models/Project.js";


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

        return res.status(500).json({
            message: "Error creating project."
        });
    }
};