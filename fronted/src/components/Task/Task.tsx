export default function Task({ task, onEdit, onDelete, isOwner}) {

    return (
        <div className="task-card">

            <div className="task-header">
                <div>
                    <h3 className="task-title">{task.title}</h3>

                    <p className="task-description">
                        {task.description}
                    </p>
                </div>

                <div className="task-actions">

                    <span className={`task-status ${task.status.toLowerCase().replace(" ", "-")}`}>
                        {task.status}
                    </span>

                    {/* Edit task */}
                    <button onClick={() => onEdit(task)}>
                        Edit
                    </button>

                    {/* Delete task */}
                    {isOwner && (
                    <button onClick={() => onDelete(task._id)}>
                        Delete
                    </button>
                    )}

                </div>

            </div>

            <div className="task-details">

                {task.dueDate && (
                    <p>
                        <strong>Due Date:</strong>{" "}
                        {new Date(task.dueDate).toLocaleDateString()}
                    </p>
                )}

            </div>

        </div>
    );
}