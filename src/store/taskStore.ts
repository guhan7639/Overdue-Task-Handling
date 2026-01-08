import { Task, ActivityLog } from '../types';

const TASKS_KEY = 'tasks_v1';
const LOGS_KEY = 'logs_v1';

export const getTasks = (): Task[] => {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(TASKS_KEY);
    return stored ? JSON.parse(stored) : [];
};

export const saveTasks = (tasks: Task[]) => {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};

export const getLogs = (): ActivityLog[] => {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(LOGS_KEY);
    return stored ? JSON.parse(stored) : [];
};

export const addLog = (log: Omit<ActivityLog, 'id' | 'timestamp'>) => {
    const logs = getLogs();
    const newLog: ActivityLog = {
        ...log,
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toISOString(),
    };
    localStorage.setItem(LOGS_KEY, JSON.stringify([newLog, ...logs]));
};

export const updateTaskStatus = (taskId: string, newStatus: Task['status'], reason: string) => {
    const tasks = getTasks();
    const updatedTasks = tasks.map((t) => {
        if (t.id === taskId && t.status !== newStatus) {
            addLog({
                taskId: t.id,
                taskTitle: t.title,
                action: `Status changed to ${newStatus}`,
                details: reason,
            });
            return { ...t, status: newStatus };
        }
        return t;
    });
    saveTasks(updatedTasks);
    return updatedTasks;
};
