import { useNavigate } from "react-router";

export default function Project({ project, onEdit, onDelete }) {

    // navigate to project yasks
    const navigate = useNavigate();
    const handleTask = () => {
        navigate(`/projects/${project._id}/tasks`);
    }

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

            <p>
                Created: {new Date(project.createdAt).toLocaleDateString()}
            </p>

            {/* Project action buttons */}
            <div className="project-actions">

                {/* Edit project */}
                <button onClick={() => onEdit(project)}>
                    Edit
                </button>

                {/* Delete project */}
                <button onClick={() => onDelete(project._id)}>
                    Delete
                </button>

                {/* Navigate to project tasks */}
                <button onClick={handleTask}>
                    View Tasks
                </button>

            </div>
        </div>
    );
}