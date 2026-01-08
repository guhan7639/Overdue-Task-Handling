"use client";

import { useState } from 'react';
import TaskList from '@/components/TaskList';
import ActivityLogView from '@/components/ActivityLogView';
import ExecutionSummary from '@/components/ExecutionSummary';
import OverdueToast from '@/components/OverdueToast';
import { useOverdueDetector } from '@/hooks/useOverdueDetector';

export default function Dashboard() {
  const [lastOverdue, setLastOverdue] = useState<string | null>(null);

  // Initialize the overdue detection logic
  useOverdueDetector((title) => {
    setLastOverdue(title);
  });

  return (
    <main className="container">
      <section>
        <h1 style={{ marginBottom: '2rem', fontSize: '2rem', fontWeight: 800 }}>
          Task <span style={{ color: 'var(--primary)' }}>Guard</span>
        </h1>

        <ExecutionSummary />
        <TaskList />
      </section>

      <aside>
        <ActivityLogView />
      </aside>

      <OverdueToast message={lastOverdue} />
    </main>
  );
}
