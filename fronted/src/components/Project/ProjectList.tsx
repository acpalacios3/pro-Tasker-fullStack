import Project from "./Project";

export default function ProjectList({ projects, onEdit, onDelete, onAddCollaborator  }) {

    return (
        <div>
            <h2>Project List</h2>

            {projects.map((project) => (   
                < Project
                    key={project._id}
                    project={project}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onAddCollaborator={onAddCollaborator}
                />
            ))}
        </div>
    );
}
