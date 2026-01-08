"use client";

import { useState, useEffect } from 'react';

export default function OverdueToast({ message }: { message: string | null }) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (message) {
            setVisible(true);
            const timer = setTimeout(() => setVisible(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [message]);

    if (!visible || !message) return null;

    return (
        <div style={{
            position: 'fixed',
            bottom: '1rem',
            right: '1rem',
            background: '#fee2e2',
            color: '#991b1b',
            padding: '1rem',
            borderRadius: '8px',
            border: '1px solid #f1aeb5',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            minWidth: '250px'
        }}>
            <div style={{ fontWeight: 700 }}>⚠️ Task Overdue!</div>
            <div style={{ fontSize: '0.875rem' }}>{message} has been marked as overdue.</div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Email Notification Simulated: [SENT]</div>
        </div>
    );
}
