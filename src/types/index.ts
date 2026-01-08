export type TaskStatus = 'PENDING' | 'OVERDUE' | 'COMPLETED';

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string; // ISO string
  status: TaskStatus;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  taskId: string;
  taskTitle: string;
  action: string;
  timestamp: string;
  details?: string;
}
