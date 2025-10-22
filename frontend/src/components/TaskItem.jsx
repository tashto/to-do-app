import React from 'react';

function TaskItem({ task, onToggle, onDelete }) {
    return (
        <li className="flex items-center p-4 bg-slate-50 rounded-lg shadow-sm transition hover:shadow-md hover:bg-white">
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id, task.completed)}
                className="h-6 w-6 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <span className={`ml-4 flex-grow text-slate-800 ${task.completed ? 'line-through text-slate-400' : ''}`}>
                {task.text}
            </span>
            <button onClick={() => onDelete(task.id)} className="text-red-400 hover:text-red-600 font-semibold transition">
                Delete
            </button>
        </li>
    );
}

export default TaskItem;

