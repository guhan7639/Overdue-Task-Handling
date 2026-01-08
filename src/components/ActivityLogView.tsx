"use client";

import { useState, useEffect } from 'react';
import { getLogs } from '../store/taskStore';
import { ActivityLog } from '../types';

export default function ActivityLogView() {
    const [logs, setLogs] = useState<ActivityLog[]>([]);

    const loadLogs = () => {
        setLogs(getLogs());
    };

    useEffect(() => {
        loadLogs();
        const handleUpdate = () => loadLogs();
        window.addEventListener('storage-update', handleUpdate);
        return () => window.removeEventListener('storage-update', handleUpdate);
    }, []);

    return (
        <div className="card">
            <h2 className="title" style={{ fontSize: '1.25rem' }}>Activity Trail</h2>
            <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                {logs.length === 0 && <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>No activity logged yet.</p>}
                {logs.map(log => (
                    <div key={log.id} className="log-item">
                        <div style={{ fontWeight: 600 }}>{log.taskTitle}</div>
                        <div>{log.action}</div>
                        {log.details && <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>{log.details}</div>}
                        <div className="log-timestamp">{new Date(log.timestamp).toLocaleTimeString()}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
