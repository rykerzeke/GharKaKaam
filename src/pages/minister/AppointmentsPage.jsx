import { CalendarFilled, StarFilled } from '@fluentui/react-icons';
import AppLayout from '../../components/layout/AppLayout';
import { mockAppointments } from '../../utils/mockData';
import '../pages.css';

const STATUS_COLORS = {
  confirmed: { color: '#059669', bg: 'rgba(5,150,105,0.1)' },
  scheduled: { color: '#2563EB', bg: 'rgba(37,99,235,0.1)' },
  completed: { color: '#64748B', bg: 'rgba(100,116,139,0.1)' },
  cancelled: { color: '#DC2626', bg: 'rgba(220,38,38,0.1)' },
};

export default function AppointmentsPage() {
  // Group by date
  const grouped = {};
  mockAppointments.forEach(apt => {
    if (!grouped[apt.date]) grouped[apt.date] = [];
    grouped[apt.date].push(apt);
  });

  return (
    <AppLayout title="Appointments">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Appointment Scheduler 📅</h2>
          <p>Manage and review your upcoming appointments.</p>
        </div>

        {Object.entries(grouped).map(([date, apts], gi) => (
          <div key={date} className="dashboard__section animate-fade-in-up" style={{ animationDelay: `${gi * 80}ms` }}>
            <div className="dashboard__section-header">
              <h3>{new Date(date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</h3>
              <span className="dashboard__section-link">{apts.length} appointment{apts.length > 1 ? 's' : ''}</span>
            </div>
            <div className="dashboard__card">
              <div className="appointment-list">
                {apts.map((apt) => {
                  const sc = STATUS_COLORS[apt.status] || STATUS_COLORS.scheduled;
                  return (
                    <div key={apt.id} className="appointment-item">
                      <div className="appointment-item__time-block">
                        <span className="appointment-item__time">{apt.startTime}</span>
                        <span className="appointment-item__ampm">{apt.endTime}</span>
                      </div>
                      <div className="appointment-item__info">
                        <div className="appointment-item__title">{apt.title}</div>
                        <div className="appointment-item__by">
                          Requested by {apt.requester}
                        </div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginTop: '4px' }}>
                          {apt.agenda}
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                        <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: sc.color, background: sc.bg, padding: '2px 10px', borderRadius: 'var(--radius-full)' }}>
                          {apt.status}
                        </span>
                        {apt.isVip && <span className="appointment-item__vip">⭐ VIP</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
