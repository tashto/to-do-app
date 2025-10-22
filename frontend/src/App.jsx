import React, { useState, useEffect } from 'react';
import { getTasks, addTask, toggleTaskComplete, deleteTask } from './services/todoService';
import AddTaskForm from './components/AddTaskForm';
import TaskList from './components/TaskList';

function App() {
    const [tasks, setTasks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchTasks = async () => {
        try {
            const fetchedTasks = await getTasks();
            setTasks(fetchedTasks.sort((a, b) => b.id - a.id));
        } catch (error) {
            console.error("Error fetching tasks:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleAddTask = async (text) => {
        await addTask(text);
        fetchTasks();
    };

    const handleToggleTask = async (taskId, status) => {
        await toggleTaskComplete(taskId, status);
        fetchTasks();
    };

    const handleDeleteTask = async (taskId) => {
        await deleteTask(taskId);
        fetchTasks();
    };

    return (
        // This div centers the entire application on the screen
        <div className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-100">
            <div className="w-full max-w-2xl mx-auto">
                {/* This is the main card with the shadow and rounded corners */}
                <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-2xl">

                    <header className="p-6 text-center">
                        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
                            To-Do List
                        </h1>
                        <p className="text-slate-500 mt-2">Your personal productivity hub.</p>
                    </header>

                    {/* This is the form section */}
                    <div className="p-6 border-t border-slate-200">
                        <AddTaskForm onAddTask={handleAddTask} />
                    </div>

                    {/* This is the task list section */}
                    <div className="px-6 pb-6">
                        {isLoading ? (
                            <div className="text-center py-10 text-slate-500">Loading your tasks...</div>
                        ) : (
                            <TaskList tasks={tasks} onToggle={handleToggleTask} onDelete={handleDeleteTask} />
                        )}
                    </div>
                </div>

                <footer className="text-center mt-8 text-sm text-slate-500">
                    <p>Have a great and productive day!</p>
                </footer>
            </div>
        </div>
    );
}

export default App;

