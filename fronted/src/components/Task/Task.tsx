export default function Task({ task }) {

    return (
        <div className="task-card">

            <h3 className="task-title">{task.title}</h3>
            <p className="task-description">
                {task.description}
            </p>

            <div className="task-details">
                <p>
                    <strong>Status:</strong> {task.status}
                </p>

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