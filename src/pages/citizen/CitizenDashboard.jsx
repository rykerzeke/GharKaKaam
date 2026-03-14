import {
  DocumentTextFilled,
  ClockFilled,
  CheckmarkCircleFilled,
  WarningFilled,
} from '@fluentui/react-icons';
import AppLayout from '../../components/layout/AppLayout';
import StatCard from '../../components/common/StatCard';
import GrievanceTable from '../../components/common/GrievanceTable';
import { mockGrievances } from '../../utils/mockData';
import useAuthStore from '../../store/authStore';
import '../pages.css';

export default function CitizenDashboard() {
  const { user } = useAuthStore();
  const myGrievances = mockGrievances.filter(g => g.citizenName === 'Amit Patel');

  return (
    <AppLayout title="Citizen Dashboard">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Welcome, {user?.name?.split(' ')[0] || 'Citizen'} 👋</h2>
          <p>Track your grievances and submit new requests from your personal dashboard.</p>
        </div>

        <div className="dashboard__stats">
          <StatCard
            title="Total Submitted"
            value={myGrievances.length}
            icon={DocumentTextFilled}
            color="#2563EB"
            delay={0}
          />
          <StatCard
            title="In Progress"
            value={myGrievances.filter(g => g.status === 'in_progress').length}
            icon={ClockFilled}
            color="#D97706"
            delay={60}
          />
          <StatCard
            title="Resolved"
            value={myGrievances.filter(g => g.status === 'resolved').length}
            icon={CheckmarkCircleFilled}
            color="#059669"
            trend="up"
            trendValue="100%"
            delay={120}
          />
          <StatCard
            title="Pending Action"
            value={myGrievances.filter(g => ['submitted', 'triaged'].includes(g.status)).length}
            icon={WarningFilled}
            color="#DC2626"
            delay={180}
          />
        </div>

        <div className="dashboard__section">
          <div className="dashboard__section-header">
            <h3>My Grievances</h3>
            <span className="dashboard__section-link">View All →</span>
          </div>
          <GrievanceTable grievances={myGrievances} />
        </div>
      </div>
    </AppLayout>
  );
}
