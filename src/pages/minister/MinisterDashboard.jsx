import {
  CalendarFilled,
  DocumentTextFilled,
  CheckmarkCircleFilled,
  PeopleFilled,
  StarFilled,
} from '@fluentui/react-icons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import AppLayout from '../../components/layout/AppLayout';
import StatCard from '../../components/common/StatCard';
import { mockGrievances, mockAppointments, mockTrendData } from '../../utils/mockData';
import { STATUS_CONFIG } from '../../utils/constants';
import useAuthStore from '../../store/authStore';
import '../pages.css';

export default function MinisterDashboard() {
  const { user } = useAuthStore();

  const todayAppointments = mockAppointments.filter(a => a.date === '2026-03-14');
  const vipGrievances = mockGrievances.filter(g => g.priority === 'vip');
  const needApproval = mockGrievances.filter(g => g.status === 'review');

  return (
    <AppLayout title="Executive Dashboard">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Good evening, Minister 🏛️</h2>
          <p>Your executive overview for {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}.</p>
        </div>

        <div className="dashboard__stats">
          <StatCard title="Today's Appointments" value={todayAppointments.length} icon={CalendarFilled} color="#2563EB" delay={0} />
          <StatCard title="Awaiting Approval" value={needApproval.length} icon={DocumentTextFilled} color="#7C3AED" delay={60} />
          <StatCard title="VIP Cases" value={vipGrievances.length} icon={StarFilled} color="#D97706" delay={120} />
          <StatCard title="Resolved This Month" value={14} icon={CheckmarkCircleFilled} color="#059669" trend="up" trendValue="18%" delay={180} />
        </div>

        <div className="dashboard__two-col">
          {/* Appointments */}
          <div className="dashboard__section">
            <div className="dashboard__section-header">
              <h3>Today's Schedule</h3>
              <span className="dashboard__section-link">Full Calendar →</span>
            </div>
            <div className="dashboard__card">
              <div className="appointment-list">
                {todayAppointments.map((apt) => (
                  <div key={apt.id} className="appointment-item">
                    <div className="appointment-item__time-block">
                      <span className="appointment-item__time">{apt.startTime}</span>
                      <span className="appointment-item__ampm">{parseInt(apt.startTime) >= 12 ? 'PM' : 'AM'}</span>
                    </div>
                    <div className="appointment-item__info">
                      <div className="appointment-item__title">{apt.title}</div>
                      <div className="appointment-item__by">by {apt.requester}</div>
                    </div>
                    {apt.isVip && <span className="appointment-item__vip">VIP</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Trend Chart */}
          <div className="dashboard__section">
            <div className="dashboard__section-header">
              <h3>Resolution Trend</h3>
            </div>
            <div className="dashboard__card">
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={mockTrendData}>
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
                    <Line type="monotone" dataKey="submitted" stroke="var(--chart-1)" strokeWidth={2} dot={{ r: 4 }} name="Submitted" />
                    <Line type="monotone" dataKey="resolved" stroke="var(--chart-3)" strokeWidth={2} dot={{ r: 4 }} name="Resolved" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Approvals */}
        <div className="dashboard__section">
          <div className="dashboard__section-header">
            <h3>Pending Approvals</h3>
          </div>
          <div className="dashboard__card">
            {needApproval.length > 0 ? (
              <div className="appointment-list">
                {needApproval.map((g) => (
                  <div key={g.id} className="appointment-item">
                    <div className="appointment-item__time-block" style={{ background: STATUS_CONFIG[g.status]?.bg }}>
                      <span className="appointment-item__time" style={{ color: STATUS_CONFIG[g.status]?.color, fontSize: '0.65rem' }}>
                        {STATUS_CONFIG[g.status]?.label}
                      </span>
                    </div>
                    <div className="appointment-item__info">
                      <div className="appointment-item__title">{g.subject}</div>
                      <div className="appointment-item__by">{g.trackingId} · {g.category}</div>
                    </div>
                    {g.priority === 'vip' && <span className="appointment-item__vip">VIP</span>}
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state__icon">✅</div>
                <div className="empty-state__title">All caught up!</div>
                <div className="empty-state__desc">No pending approvals at the moment.</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
