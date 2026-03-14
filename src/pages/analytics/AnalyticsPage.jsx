import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import AppLayout from '../../components/layout/AppLayout';
import { mockTrendData, mockDepartmentStats } from '../../utils/mockData';
import '../pages.css';

const COLORS = ['#2563EB', '#7C3AED', '#059669', '#D97706', '#DC2626', '#0891B2'];

const pieData = [
  { name: 'Agriculture', value: 45 },
  { name: 'Health', value: 38 },
  { name: 'Education', value: 52 },
  { name: 'Public Works', value: 67 },
  { name: 'IT', value: 23 },
  { name: 'Finance', value: 31 },
];

export default function AnalyticsPage() {
  return (
    <AppLayout title="Analytics & Reports">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Analytics Dashboard 📊</h2>
          <p>Insights across departments, trends, and performance scorecards.</p>
        </div>

        <div className="dashboard__two-col">
          {/* Trend Chart */}
          <div className="dashboard__card animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <div className="dashboard__card-title">Grievance Trends — 6 Months</div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-secondary)" />
                  <XAxis dataKey="month" tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                  <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-primary)', borderRadius: '8px', color: 'var(--text-primary)', fontSize: '13px' }} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line type="monotone" dataKey="submitted" stroke="var(--chart-1)" strokeWidth={2.5} dot={{ r: 4 }} name="Submitted" />
                  <Line type="monotone" dataKey="resolved" stroke="var(--chart-3)" strokeWidth={2.5} dot={{ r: 4 }} name="Resolved" />
                  <Line type="monotone" dataKey="pending" stroke="var(--chart-4)" strokeWidth={2.5} dot={{ r: 4 }} name="Pending" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="dashboard__card animate-fade-in-up" style={{ animationDelay: '150ms' }}>
            <div className="dashboard__card-title">Grievances by Department</div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                    {pieData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-primary)', borderRadius: '8px', color: 'var(--text-primary)', fontSize: '13px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Department Scorecards */}
        <div className="dashboard__section animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <div className="dashboard__section-header">
            <h3>Department Scorecards</h3>
          </div>
          <div className="users-table-wrap">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Total</th>
                  <th>Resolved</th>
                  <th>Pending</th>
                  <th>SLA Breaches</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {mockDepartmentStats.map((dept) => (
                  <tr key={dept.name}>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{dept.name}</td>
                    <td>{dept.total}</td>
                    <td style={{ color: 'var(--accent-success)', fontWeight: 600 }}>{dept.resolved}</td>
                    <td style={{ color: 'var(--accent-warning)', fontWeight: 600 }}>{dept.pending}</td>
                    <td style={{ color: dept.breached > 0 ? 'var(--accent-danger)' : 'var(--text-tertiary)', fontWeight: 600 }}>
                      {dept.breached}
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{
                          width: '60px', height: '6px', background: 'var(--bg-tertiary)', borderRadius: '3px', overflow: 'hidden'
                        }}>
                          <div style={{
                            width: `${dept.score}%`, height: '100%',
                            background: dept.score >= 80 ? 'var(--accent-success)' : dept.score >= 60 ? 'var(--accent-warning)' : 'var(--accent-danger)',
                            borderRadius: '3px',
                            transition: 'width 1s var(--ease-smooth)',
                          }} />
                        </div>
                        <span style={{ fontWeight: 600, fontSize: 'var(--text-xs)', color: dept.score >= 80 ? 'var(--accent-success)' : dept.score >= 60 ? 'var(--accent-warning)' : 'var(--accent-danger)' }}>
                          {dept.score}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Resolution Bar Chart */}
        <div className="dashboard__card animate-fade-in-up" style={{ animationDelay: '250ms' }}>
          <div className="dashboard__card-title">Department Performance Comparison</div>
          <div className="chart-container" style={{ height: '320px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockDepartmentStats} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-secondary)" />
                <XAxis dataKey="name" tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} />
                <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
                <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-primary)', borderRadius: '8px', color: 'var(--text-primary)', fontSize: '13px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="resolved" fill="var(--chart-3)" radius={[4, 4, 0, 0]} name="Resolved" />
                <Bar dataKey="pending" fill="var(--chart-4)" radius={[4, 4, 0, 0]} name="Pending" />
                <Bar dataKey="breached" fill="var(--chart-5)" radius={[4, 4, 0, 0]} name="Breached" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
