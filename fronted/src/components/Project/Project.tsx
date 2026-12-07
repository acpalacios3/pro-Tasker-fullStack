import { useNavigate } from "react-router";

export default function Project({ project, onEdit, onDelete }) {
    
    // navigate to project yasks
    const navigate = useNavigate();
    const handleTask = () => {
        navigate(`/projects/${project._id}/tasks`);
    }

    return (
        <div>
            <h3>{project.name}</h3>

            <p>Description: {project.description}</p>

            <p>Owner: {project.owner?.username || "Not assigned"}</p>

            <p>Collaborators:</p>
            <ul>
                {/* map: iterate through the list of collaborators and display their names */}
                {project.collaborators?.map((collaborator) => (
                    <li key={collaborator._id}>
                        {collaborator.username}
                    </li>
                ))}
            </ul>

            <p>
                Created: {new Date(project.createdAt).toLocaleDateString()}
            </p>

            {/* Edit project */}
            <button onClick={() => onEdit(project)}>
                Edit
            </button>

            {/* Delete project */}
            <button onClick={() => onDelete(project._id)}>
                Delete
            </button>

            <button onClick={handleTask}>
                Task
            </button>


        </div>
    );
}