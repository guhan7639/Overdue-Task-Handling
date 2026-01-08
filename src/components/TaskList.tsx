"use client";

import { useState, useEffect } from 'react';
import { getTasks, saveTasks, addLog } from '../store/taskStore';
import { Task } from '../types';

export default function TaskList() {
    const [tasks, setTasks] = useState<Task[]>([]);

    const [newTitle, setNewTitle] = useState("");
    const [newDueDate, setNewDueDate] = useState("");

    const loadTasks = () => {
        setTasks(getTasks());
    };

    useEffect(() => {
        loadTasks();
        const handleUpdate = () => loadTasks();
        window.addEventListener('storage-update', handleUpdate);
        return () => window.removeEventListener('storage-update', handleUpdate);
    }, []);

    const addTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTitle.trim() || !newDueDate) return;

        const newTask: Task = {
            id: Math.random().toString(36).substr(2, 9),
            title: newTitle,
            description: "No description provided",
            dueDate: new Date(newDueDate).toISOString(),
            status: 'PENDING',
            createdAt: new Date().toISOString(),
        };

        const updated = [newTask, ...tasks];
        saveTasks(updated);
        setTasks(updated);
        addLog({
            taskId: newTask.id,
            taskTitle: newTask.title,
            action: "Task Created",
        });

        setNewTitle("");
        setNewDueDate("");
    };

    const addQuickTask = (isOverdue: boolean) => {
        const title = isOverdue ? "Overdue Example Task" : "New Pending Task";
        const dueDate = isOverdue
            ? new Date(Date.now() - 100000).toISOString()
            : new Date(Date.now() + 60000).toISOString();

        const newTask: Task = {
            id: Math.random().toString(36).substr(2, 9),
            title,
            description: "Quick task description",
            dueDate,
            status: 'PENDING',
            createdAt: new Date().toISOString(),
        };

        const updated = [newTask, ...tasks];
        saveTasks(updated);
        setTasks(updated);
        addLog({
            taskId: newTask.id,
            taskTitle: newTask.title,
            action: "Task Created",
        });
    };

    const [editingId, setEditingId] = useState<string | null>(null);
    const [editValue, setEditValue] = useState("");

    const handleEdit = (task: Task) => {
        setEditingId(task.id);
        setEditValue(task.title);
    };

    const saveEdit = (id: string) => {
        const updated = tasks.map(t => t.id === id ? { ...t, title: editValue } : t);
        saveTasks(updated);
        setTasks(updated);
        addLog({
            taskId: id,
            taskTitle: editValue,
            action: "Task Edited",
        });
        setEditingId(null);
    };

    const clearData = () => {
        localStorage.clear();
        setTasks([]);
        window.dispatchEvent(new Event('storage-update'));
    };

    return (
        <div className="card">
            <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2 className="title">Task Management</h2>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => addQuickTask(false)} className="btn-primary" style={{ background: '#10b981', padding: '0.35rem 0.75rem', fontSize: '0.85rem' }}>+ Pending</button>
                        <button onClick={() => addQuickTask(true)} className="btn-primary" style={{ background: '#f59e0b', padding: '0.35rem 0.75rem', fontSize: '0.85rem' }}>+ Overdue</button>
                    </div>
                </div>

                <form onSubmit={addTask} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem', borderTop: '1px solid #eee', paddingTop: '1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <input
                            type="text"
                            placeholder="Enter task name..."
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            style={{ flex: 1, padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}
                            required
                        />
                        <input
                            type="datetime-local"
                            value={newDueDate}
                            onChange={(e) => setNewDueDate(e.target.value)}
                            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}
                            required
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button type="submit" className="btn-primary" style={{ flex: 1, background: '#10b981' }}>Add Custom Task</button>
                        <button type="button" onClick={clearData} style={{ background: '#ef4444', color: 'white' }}>Reset All</button>
                    </div>
                </form>
            </div>

            <div>
                {tasks.length === 0 && <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No tasks found. Create one!</p>}
                {tasks.map(task => (
                    <div key={task.id} className="task-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ flex: 1 }}>
                            {editingId === task.id ? (
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <input
                                        value={editValue}
                                        onChange={(e) => setEditValue(e.target.value)}
                                        style={{ padding: '0.25rem', fontSize: '0.9rem', flex: 1 }}
                                    />
                                    <button onClick={() => saveEdit(task.id)} style={{ padding: '0 0.5rem', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px' }}>Save</button>
                                </div>
                            ) : (
                                <>
                                    <div style={{ fontWeight: 600 }}>{task.title}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                        Due: {new Date(task.dueDate).toLocaleString()}
                                    </div>
                                </>
                            )}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            {editingId !== task.id && (
                                <button
                                    onClick={() => handleEdit(task)}
                                    style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', fontSize: '0.85rem' }}
                                >
                                    Edit
                                </button>
                            )}
                            <span className={`badge ${task.status}`}>{task.status}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
