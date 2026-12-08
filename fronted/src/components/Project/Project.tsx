import { useState, useContext} from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../../context/AuthContext";

export default function Project({ project, onEdit, onDelete, onAddCollaborator }) {

    // navigate to project yasks
    const navigate = useNavigate();

    // Get the logged-in user
    const { user } = useContext(AuthContext);

    // Check if the logged-in user is the project owner
    const isOwner = project.owner?._id === user?._id;

    // Store collaborator email
    const [collaboratorEmail, setCollaboratorEmail] = useState("");
    // Store collaborator messages
    const [collaboratorMessage, setCollaboratorMessage] = useState("");
    const [collaboratorError, setCollaboratorError] = useState(false);

    const handleTask = () => {
        navigate(`/projects/${project._id}/tasks`);
    }

    // Handle adding a collaborator
    const handleAddCollaborator = async (event) => {
        event.preventDefault();

        if (!collaboratorEmail.trim()) return;

        setCollaboratorMessage("");

        const result = await onAddCollaborator(project._id, collaboratorEmail);

        if (result.success) {
            setCollaboratorEmail("");
            setCollaboratorMessage("Collaborator added successfully!");
            setCollaboratorError(false);
        } else {
            setCollaboratorMessage(result.message);
            setCollaboratorError(true);
        }
    };


    return (
        <div className="project-card">
            <h3>{project.name}</h3>

            <p>Description: {project.description}</p>

            <p>Owner: {project.owner?.username || "Not assigned"}</p>

            <div className="project-collaborators">
                <p>Collaborators:</p>

                <ul>
                    {/* map: iterate through the list of collaborators and display their names */}
                    {project.collaborators?.map((collaborator) => (
                        <li key={collaborator._id}>
                            {collaborator.username}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Add a collaborator */}
            {isOwner && (
            <form onSubmit={handleAddCollaborator} className="collaborator-form">
                <input
                    type="email"
                    placeholder="Enter registered user's email"
                    value={collaboratorEmail}
                    onChange={(event) => setCollaboratorEmail(event.target.value)}
                    required
                    />

                    <button type="submit">Add Collaborator</button>
                </form>
            )}


            {/* Display collaborator success or error message */}
            {isOwner && collaboratorMessage && (
                <p className={collaboratorError ? "collaborator-error" : "collaborator-success"}>
                    {collaboratorMessage}
                </p>
            )}

            <p>
                Created: {new Date(project.createdAt).toLocaleDateString()}
            </p>

            {/* Project action buttons */}
            <div className="project-actions">
                {/* Owner actions */}
                {isOwner && (
                    <>
                        <button onClick={() => onEdit(project)}>
                            Edit
                        </button>

                        <button onClick={() => onDelete(project._id)}>
                            Delete
                        </button>
                    </>
                )}

                {/* Both owner and collaborator can view tasks */}
                <button onClick={handleTask}>
                    View Tasks
                </button>

            </div>
        </div>
    );
}