const API_URL = 'http://localhost:3000/todos';

// GET all tasks
export const getTasks = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error('Failed to fetch tasks');
    }
    return response.json();
};

// POST a new task
export const addTask = async (text) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, completed: false }),
    });
    if (!response.ok) {
        throw new Error('Failed to add task');
    }
    return response.json();
};

// PATCH (update) a task's completed status
export const toggleTaskComplete = async (id, currentStatus) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ completed: !currentStatus }),
    });
    if (!response.ok) {
        throw new Error('Failed to update task');
    }
    return response.json();
};

// DELETE a task
export const deleteTask = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) {
        throw new Error('Failed to delete task');
    }
    return response.json();
};

