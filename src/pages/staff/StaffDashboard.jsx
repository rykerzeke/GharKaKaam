import {
  TaskListSquareLtrFilled,
  ClockFilled,
  CheckmarkCircleFilled,
  ErrorCircleFilled,
  ArrowTrendingFilled,
} from '@fluentui/react-icons';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import AppLayout from '../../components/layout/AppLayout';
import StatCard from '../../components/common/StatCard';
import GrievanceTable from '../../components/common/GrievanceTable';
import { mockGrievances, mockTrendData } from '../../utils/mockData';
import useAuthStore from '../../store/authStore';
import '../pages.css';

export default function StaffDashboard() {
  const { user } = useAuthStore();

  const pending = mockGrievances.filter(g => ['submitted', 'triaged'].includes(g.status));
  const inProgress = mockGrievances.filter(g => g.status === 'in_progress');
  const breached = mockGrievances.filter(g => new Date(g.slaDeadline) < new Date() && !['resolved', 'approved'].includes(g.status));

  return (
    <AppLayout title="Staff Dashboard">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Good day, {user?.name?.split(' ')[0] || 'Staff'} 📋</h2>
          <p>Here's an overview of your task queue and pending actions.</p>
        </div>

        <div className="dashboard__stats">
          <StatCard title="Total Active" value={mockGrievances.length} icon={TaskListSquareLtrFilled} color="#2563EB" trend="up" trendValue="12%" delay={0} />
          <StatCard title="Pending Triage" value={pending.length} icon={ClockFilled} color="#D97706" delay={60} />
          <StatCard title="In Progress" value={inProgress.length} icon={ArrowTrendingFilled} color="#0891B2" delay={120} />
          <StatCard title="SLA Breached" value={breached.length} icon={ErrorCircleFilled} color="#DC2626" trend="down" trendValue="2" delay={180} />
        </div>

        <div className="dashboard__two-col">
          <div className="dashboard__section">
            <div className="dashboard__section-header">
              <h3>Monthly Trends</h3>
            </div>
            <div className="dashboard__card">
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockTrendData} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-secondary)" />
                    <XAxis dataKey="month" tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                    <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-primary)',
                        borderRadius: '8px',
                        color: 'var(--text-primary)',
                        fontSize: '13px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="submitted" fill="var(--chart-1)" radius={[4, 4, 0, 0]} name="Submitted" />
                    <Bar dataKey="resolved" fill="var(--chart-3)" radius={[4, 4, 0, 0]} name="Resolved" />
                    <Bar dataKey="pending" fill="var(--chart-4)" radius={[4, 4, 0, 0]} name="Pending" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="dashboard__section">
            <div className="dashboard__section-header">
              <h3>Recent Activity</h3>
            </div>
            <div className="dashboard__card">
              <div className="dashboard__timeline">
                {mockGrievances.slice(0, 4).map((g, i) => {
                  const lastEvent = g.timeline[g.timeline.length - 1];
                  return (
                    <div key={g.id} className="timeline-item">
                      <div className="timeline-item__dot-col">
                        <div className="timeline-item__dot" />
                        {i < 3 && <div className="timeline-item__line" />}
                      </div>
                      <div className="timeline-item__content">
                        <div className="timeline-item__title">{lastEvent.note}</div>
                        <div className="timeline-item__time">
                          {g.trackingId} · {new Date(lastEvent.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard__section">
          <div className="dashboard__section-header">
            <h3>All Grievances</h3>
            <span className="dashboard__section-link">Manage Queue →</span>
          </div>
          <GrievanceTable grievances={mockGrievances} showAssigned />
        </div>
      </div>
    </AppLayout>
  );
}
