import React from 'react';
import TaskItem from './AddTaskForm.jsx';

function TaskList({ tasks, onToggle, onDelete }) {
    if (tasks.length === 0) {
        return (
            <p className="text-center py-10 text-slate-500">
                You have no tasks yet. Add one above!
            </p>
        );
    }

    return (
        <ul className="space-y-3 h-96 overflow-y-auto pr-2">
            {tasks.map(task => (
                <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
            ))}
        </ul>
    );
}

export default TaskList;

