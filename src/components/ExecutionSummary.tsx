"use client";

import { useState, useEffect } from 'react';
import { getTasks } from '../store/taskStore';

export default function ExecutionSummary() {
    const [stats, setStats] = useState({ total: 0, pending: 0, overdue: 0 });

    const loadStats = () => {
        const tasks = getTasks();
        setStats({
            total: tasks.length,
            pending: tasks.filter(t => t.status === 'PENDING').length,
            overdue: tasks.filter(t => t.status === 'OVERDUE').length,
        });
    };

    useEffect(() => {
        loadStats();
        const handleUpdate = () => loadStats();
        window.addEventListener('storage-update', handleUpdate);
        return () => window.removeEventListener('storage-update', handleUpdate);
    }, []);

    return (
        <div className="summary-panel">
            <div className="stat-card">
                <span className="stat-value">{stats.total}</span>
                <span className="stat-label">Total Tasks</span>
            </div>
            <div className="stat-card" style={{ borderLeft: '4px solid #f59e0b' }}>
                <span className="stat-value" style={{ color: '#f59e0b' }}>{stats.pending}</span>
                <span className="stat-label">Pending</span>
            </div>
            <div className="stat-card" style={{ borderLeft: '4px solid #ef4444' }}>
                <span className="stat-value" style={{ color: '#ef4444' }}>{stats.overdue}</span>
                <span className="stat-label">Overdue</span>
            </div>
        </div>
    );
}
