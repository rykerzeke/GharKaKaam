import AppLayout from '../../components/layout/AppLayout';
import GrievanceTable from '../../components/common/GrievanceTable';
import { mockGrievances } from '../../utils/mockData';
import '../pages.css';

export default function TaskQueuePage() {
  const tasks = mockGrievances.filter(g => !['resolved', 'rejected'].includes(g.status));
  return (
    <AppLayout title="Task Queue">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Active Task Queue 📋</h2>
          <p>{tasks.length} active tasks requiring attention.</p>
        </div>
        <GrievanceTable grievances={tasks} showAssigned />
      </div>
    </AppLayout>
  );
}
