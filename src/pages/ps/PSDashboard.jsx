import { useState } from 'react';
import {
  CalendarFilled,
  DocumentTextFilled,
  CheckmarkCircleFilled,
  PeopleFilled,
  ClipboardTaskFilled,
  ArrowTrendingFilled,
  PersonRegular,
  ClockRegular,
  CalendarRegular,
  DocumentBulletListRegular,
  ArrowForwardRegular,
  CheckmarkCircleRegular,
  CheckmarkRegular,
  DismissRegular,
  SendRegular,
  NotepadRegular,
  PersonCallRegular,
  AlertRegular,
} from '@fluentui/react-icons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import AppLayout from '../../components/layout/AppLayout';
import StatCard from '../../components/common/StatCard';
import { mockGrievances, mockAppointments, mockTrendData, mockMeetings } from '../../utils/mockData';
import { STATUS_CONFIG, PRIORITY_CONFIG } from '../../utils/constants';
import useAuthStore from '../../store/authStore';
import './PSDashboard.css';
import '../pages.css';

// Visitor log mock data
const mockVisitors = [
  { id: 'v1', name: 'Kishan Sangh President', purpose: 'Farmers Union Delegation', time: '11:30', status: 'waiting', priority: 'high' },
  { id: 'v2', name: 'Dr. Meena Rao', purpose: 'Health Department Review', time: '12:15', status: 'scheduled', priority: 'medium' },
  { id: 'v3', name: 'MLA Suresh Patil', purpose: 'Constituency Development', time: '13:00', status: 'scheduled', priority: 'vip' },
  { id: 'v4', name: 'Block Dev. Officer', purpose: 'Infrastructure Progress Report', time: '14:30', status: 'scheduled', priority: 'medium' },
];

// Daily briefing items
const mockBriefingItems = [
  { id: 'b1', title: 'VIP Grievances Summary', status: 'done', type: 'report' },
  { id: 'b2', title: "Today's Schedule Finalized", status: 'done', type: 'schedule' },
  { id: 'b3', title: 'Pending Approvals Brief', status: 'in_progress', type: 'approval' },
  { id: 'b4', title: 'Media Coverage Synopsis', status: 'pending', type: 'media' },
  { id: 'b5', title: 'Department Status Updates', status: 'pending', type: 'report' },
];

// File dispatch mock
const mockFileStatus = [
  { desk: 'Revenue', files: 3, urgent: 1 },
  { desk: 'Education', files: 5, urgent: 0 },
  { desk: 'Health', files: 2, urgent: 2 },
  { desk: 'PWD', files: 4, urgent: 1 },
  { desk: 'Agriculture', files: 1, urgent: 0 },
];

export default function PSDashboard() {
  const { user } = useAuthStore();
  const [_activeQuickAction, setActiveQuickAction] = useState(null);

  const todayAppointments = mockAppointments.filter(a => a.date === '2026-03-14');
  const pendingApprovals = mockGrievances.filter(g => g.status === 'review');
  const activeTasks = mockGrievances.filter(g => g.status === 'in_progress');
  const todayMeetings = mockMeetings?.filter(m => m.date === '14 Mar 2026') || [];
  const briefingDone = mockBriefingItems.filter(b => b.status === 'done').length;
  const briefingTotal = mockBriefingItems.length;

  return (
    <AppLayout title="PS Command Center">
      <div className="dashboard ps-dashboard">
        {/* Greeting */}
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Good afternoon, {user?.name || 'PS'} 📋</h2>
          <p>
            Office operations for {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}.
            <span className="ps-dashboard__briefing-status">
              Daily Briefing: {briefingDone}/{briefingTotal} ready
            </span>
          </p>
        </div>

        {/* Stat Cards */}
        <div className="dashboard__stats">
          <StatCard title="Minister's Appointments" value={todayAppointments.length} icon={CalendarFilled} color="#2563EB" delay={0} />
          <StatCard title="Approvals to Prepare" value={pendingApprovals.length} icon={DocumentTextFilled} color="#7C3AED" delay={60} />
          <StatCard title="Active Files" value={activeTasks.length} icon={ClipboardTaskFilled} color="#D97706" delay={120} />
          <StatCard title="Visitors Today" value={mockVisitors.length} icon={PeopleFilled} color="#0891B2" delay={180} />
        </div>

        {/* Quick Actions Bar */}
        <div className="ps-dashboard__quick-actions animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <h3 className="ps-dashboard__section-title">Quick Actions</h3>
          <div className="ps-dashboard__action-bar">
            <button className="ps-action-btn" onClick={() => setActiveQuickAction('schedule')}>
              <CalendarRegular />
              <span>Schedule Meeting</span>
            </button>
            <button className="ps-action-btn" onClick={() => setActiveQuickAction('note')}>
              <NotepadRegular />
              <span>Draft Note</span>
            </button>
            <button className="ps-action-btn" onClick={() => setActiveQuickAction('assign')}>
              <SendRegular />
              <span>Assign to Desk</span>
            </button>
            <button className="ps-action-btn" onClick={() => setActiveQuickAction('visitor')}>
              <PersonCallRegular />
              <span>Log Visitor</span>
            </button>
            <button className="ps-action-btn ps-action-btn--alert" onClick={() => setActiveQuickAction('escalate')}>
              <AlertRegular />
              <span>Escalate</span>
            </button>
          </div>
        </div>

        {/* Top Row: Today's Schedule + Visitor Queue */}
        <div className="dashboard__two-col">
          {/* Minister's Schedule */}
          <div className="dashboard__section">
            <div className="dashboard__section-header">
              <h3>Minister's Schedule</h3>
              <span className="dashboard__section-link">Manage →</span>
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
                {todayMeetings.length > 0 && (
                  <div className="ps-upcoming-meetings">
                    <div className="ps-upcoming-meetings__label">
                      <NotepadRegular /> {todayMeetings.length} meeting(s) scheduled
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Visitor Queue */}
          <div className="dashboard__section">
            <div className="dashboard__section-header">
              <h3>Visitor Queue</h3>
              <span className="dashboard__section-link">Full Register →</span>
            </div>
            <div className="dashboard__card">
              <div className="ps-visitor-list">
                {mockVisitors.map((visitor) => (
                  <div key={visitor.id} className={`ps-visitor-item ps-visitor-item--${visitor.status}`}>
                    <div className="ps-visitor-item__avatar">
                      <PersonRegular />
                    </div>
                    <div className="ps-visitor-item__info">
                      <div className="ps-visitor-item__name">{visitor.name}</div>
                      <div className="ps-visitor-item__purpose">{visitor.purpose}</div>
                    </div>
                    <div className="ps-visitor-item__meta">
                      <span className="ps-visitor-item__time">
                        <ClockRegular /> {visitor.time}
                      </span>
                      <span className={`ps-visitor-item__status ps-visitor-item__status--${visitor.status}`}>
                        {visitor.status === 'waiting' ? '⏳ Waiting' : '📅 Scheduled'}
                      </span>
                      {visitor.priority === 'vip' && <span className="appointment-item__vip">VIP</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Middle Row: Daily Briefing + Pending Approvals */}
        <div className="dashboard__two-col">
          {/* Daily Briefing Checklist */}
          <div className="dashboard__section">
            <div className="dashboard__section-header">
              <h3>Daily Briefing Prep</h3>
              <span className="ps-briefing-progress">
                {Math.round((briefingDone / briefingTotal) * 100)}% complete
              </span>
            </div>
            <div className="dashboard__card">
              <div className="ps-briefing-progress-bar">
                <div className="ps-briefing-progress-bar__fill" style={{ width: `${(briefingDone / briefingTotal) * 100}%` }} />
              </div>
              <div className="ps-briefing-list">
                {mockBriefingItems.map((item) => (
                  <div key={item.id} className={`ps-briefing-item ps-briefing-item--${item.status}`}>
                    <div className="ps-briefing-item__check">
                      {item.status === 'done' ? (
                        <CheckmarkCircleRegular />
                      ) : item.status === 'in_progress' ? (
                        <ClockRegular />
                      ) : (
                        <div className="ps-briefing-item__circle" />
                      )}
                    </div>
                    <div className="ps-briefing-item__title">{item.title}</div>
                    <span className={`ps-briefing-item__badge ps-briefing-item__badge--${item.status}`}>
                      {item.status === 'done' ? 'Done' : item.status === 'in_progress' ? 'In Progress' : 'Pending'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pending Approvals to Prepare */}
          <div className="dashboard__section">
            <div className="dashboard__section-header">
              <h3>Approvals to Prepare</h3>
              <span className="dashboard__section-link">View All →</span>
            </div>
            <div className="dashboard__card">
              {pendingApprovals.length > 0 ? (
                <div className="appointment-list">
                  {pendingApprovals.map((g) => (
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
                      <div className="ps-approval-actions">
                        <button className="ps-mini-btn ps-mini-btn--approve" title="Recommend Approval">
                          <CheckmarkRegular />
                        </button>
                        <button className="ps-mini-btn ps-mini-btn--review" title="Send for Review">
                          <ArrowForwardRegular />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-state__icon">✅</div>
                  <div className="empty-state__title">All prepared</div>
                  <div className="empty-state__desc">No pending approvals to prepare.</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Row: File Dispatch + Trend */}
        <div className="dashboard__two-col">
          {/* Department File Status */}
          <div className="dashboard__section">
            <div className="dashboard__section-header">
              <h3>Department File Status</h3>
              <span className="dashboard__section-link">File Movement →</span>
            </div>
            <div className="dashboard__card">
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockFileStatus} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-secondary)" />
                    <XAxis type="number" tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                    <YAxis dataKey="desk" type="category" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} width={80} />
                    <Tooltip
                      contentStyle={{
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-primary)',
                        borderRadius: '8px',
                        color: 'var(--text-primary)',
                        fontSize: '13px',
                      }}
                    />
                    <Bar dataKey="files" fill="var(--accent-primary)" radius={[0, 4, 4, 0]} name="Total Files" />
                    <Bar dataKey="urgent" fill="var(--accent-danger)" radius={[0, 4, 4, 0]} name="Urgent" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Resolution Trend */}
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
      </div>
    </AppLayout>
  );
}
