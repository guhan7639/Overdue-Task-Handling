"use client";

import { useEffect, useRef } from 'react';
import { getTasks, updateTaskStatus } from '../store/taskStore';

export const useOverdueDetector = (onOverdueDetected?: (taskTitle: string) => void) => {
    const lastChecked = useRef<number>(0);

    const checkOverdue = () => {
        const now = new Date();
        const tasks = getTasks();
        let detected = false;

        tasks.forEach((task) => {
            if (task.status === 'PENDING') {
                const dueDate = new Date(task.dueDate);
                if (dueDate < now) {
                    updateTaskStatus(task.id, 'OVERDUE', 'System: Due date passed');
                    if (onOverdueDetected) {
                        onOverdueDetected(task.title);
                    }
                    detected = true;
                }
            }
        });

        if (detected) {
            // Trigger a custom event so other components can refresh
            window.dispatchEvent(new Event('storage-update'));
        }
    };

    useEffect(() => {
        // Initial check
        checkOverdue();

        // Periodic check every 10 seconds
        const interval = setInterval(checkOverdue, 10000);
        return () => clearInterval(interval);
    }, []);
};
