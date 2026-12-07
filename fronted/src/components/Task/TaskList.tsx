import Task from "./Task";

export default function TaskList({ tasks, onEdit, onDelete }) {
    return (
        <div>
            <h2>Task List</h2>
            
            {tasks.map((task) => (
                <Task
                    key={task._id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}