import AppLayout from '../../components/layout/AppLayout';
import GrievanceTable from '../../components/common/GrievanceTable';
import { mockGrievances } from '../../utils/mockData';
import '../pages.css';

export default function GrievanceListPage() {
  return (
    <AppLayout title="All Grievances">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Grievance Registry 📝</h2>
          <p>View and manage all submitted grievances across departments.</p>
        </div>
        <GrievanceTable grievances={mockGrievances} showAssigned />
      </div>
    </AppLayout>
  );
}
