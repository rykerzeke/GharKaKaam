import { useState } from 'react';
import {
  CalendarFilled,
  ClockFilled,
  CheckmarkCircleFilled,
  DocumentTextFilled,
  PeopleFilled,
  LocationFilled,
  ArrowLeftRegular,
  ChevronDownRegular,
  ChevronUpRegular,
  StarFilled,
  NotepadRegular,
  TaskListSquareLtrFilled,
  CheckmarkSquareFilled,
  DismissSquareRegular,
  ClockRegular,
} from '@fluentui/react-icons';
import AppLayout from '../../components/layout/AppLayout';
import { mockMeetings, MEETING_STATUSES } from '../../utils/mockData';
import { PRIORITY_CONFIG } from '../../utils/constants';
import '../pages.css';
import './MeetingsPage.css';

const TYPE_ICONS = {
  review: '📋', delegation: '🤝', internal: '🏢', coordination: '🔗', emergency: '🚨',
};

const ACTION_STATUS = {
  completed: { label: 'Done', color: '#059669', bg: 'rgba(5,150,105,0.1)', icon: CheckmarkSquareFilled },
  in_progress: { label: 'In Progress', color: '#D97706', bg: 'rgba(217,119,6,0.1)', icon: ClockRegular },
  pending: { label: 'Pending', color: '#64748B', bg: 'rgba(100,116,139,0.1)', icon: DismissSquareRegular },
};

export default function MeetingsPage() {
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [filter, setFilter] = useState('all');
  const [expandedAgenda, setExpandedAgenda] = useState({});

  const filtered = filter === 'all'
    ? mockMeetings
    : mockMeetings.filter(m => m.status === filter);

  const toggleAgenda = (meetingId) => {
    setExpandedAgenda(prev => ({ ...prev, [meetingId]: !prev[meetingId] }));
  };

  if (selectedMeeting) {
    return <MeetingDetail meeting={selectedMeeting} onBack={() => setSelectedMeeting(null)} />;
  }

  return (
    <AppLayout title="Meetings">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Meeting Workflow 📋</h2>
          <p>Schedule, track, and manage meetings with agenda, minutes, and action items.</p>
        </div>

        {/* Workflow Status Pipeline */}
        <div className="meetings-pipeline animate-fade-in-up" style={{ animationDelay: '80ms' }}>
          {Object.entries(MEETING_STATUSES).map(([key, cfg]) => {
            const count = mockMeetings.filter(m => m.status === key).length;
            return (
              <button
                key={key}
                className={`meetings-pipeline__stage ${filter === key ? 'meetings-pipeline__stage--active' : ''}`}
                onClick={() => setFilter(filter === key ? 'all' : key)}
                style={{ '--stage-color': cfg.color }}
              >
                <span className="meetings-pipeline__dot" style={{ background: cfg.color }} />
                <span className="meetings-pipeline__label">{cfg.label}</span>
                <span className="meetings-pipeline__count" style={{ color: cfg.color }}>{count}</span>
              </button>
            );
          })}
        </div>

        {/* Meeting Cards */}
        <div className="meetings-list">
          {filtered.map((meeting, i) => {
            const statusCfg = MEETING_STATUSES[meeting.status];
            const isExpanded = expandedAgenda[meeting.id];
            return (
              <div
                key={meeting.id}
                className="meeting-card animate-fade-in-up"
                style={{ animationDelay: `${100 + i * 60}ms` }}
              >
                {/* Card Header */}
                <div className="meeting-card__header">
                  <div className="meeting-card__header-left">
                    <span className="meeting-card__type">{TYPE_ICONS[meeting.type] || '📅'}</span>
                    <div>
                      <h4 className="meeting-card__title">{meeting.title}</h4>
                      <div className="meeting-card__meta">
                        <span>
                          <CalendarFilled style={{ fontSize: '0.8rem' }} />{' '}
                          {new Date(meeting.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                        <span>
                          <ClockFilled style={{ fontSize: '0.8rem' }} />{' '}
                          {meeting.startTime} — {meeting.endTime}
                        </span>
                        <span>
                          <LocationFilled style={{ fontSize: '0.8rem' }} />{' '}
                          {meeting.location}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="meeting-card__header-right">
                    {meeting.priority === 'vip' && (
                      <span className="meeting-card__vip"><StarFilled /> VIP</span>
                    )}
                    <span
                      className="meeting-card__status"
                      style={{ color: statusCfg?.color, background: statusCfg?.bg }}
                    >
                      {statusCfg?.label}
                    </span>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="meeting-card__info-bar">
                  <div className="meeting-card__info-chip">
                    <PeopleFilled style={{ fontSize: '0.85rem' }} />
                    {meeting.attendees.length} Attendees
                  </div>
                  <div className="meeting-card__info-chip">
                    <NotepadRegular style={{ fontSize: '0.85rem' }} />
                    {meeting.agenda.length} Agenda Items
                  </div>
                  {meeting.actionItems.length > 0 && (
                    <div className="meeting-card__info-chip">
                      <TaskListSquareLtrFilled style={{ fontSize: '0.85rem' }} />
                      {meeting.actionItems.length} Action Items
                    </div>
                  )}
                  {meeting.minutes && (
                    <div className="meeting-card__info-chip meeting-card__info-chip--green">
                      <DocumentTextFilled style={{ fontSize: '0.85rem' }} />
                      Minutes Recorded
                    </div>
                  )}
                </div>

                {/* Expandable Agenda */}
                <button className="meeting-card__agenda-toggle" onClick={() => toggleAgenda(meeting.id)}>
                  {isExpanded ? <ChevronUpRegular /> : <ChevronDownRegular />}
                  {isExpanded ? 'Hide Agenda' : 'Show Agenda'}
                </button>

                {isExpanded && (
                  <div className="meeting-card__agenda">
                    {meeting.agenda.map((item) => (
                      <div key={item.id} className={`meeting-card__agenda-item ${item.completed ? 'meeting-card__agenda-item--done' : ''}`}>
                        <span className="meeting-card__agenda-check">
                          {item.completed ? <CheckmarkCircleFilled style={{ color: 'var(--accent-success)' }} /> : <span className="meeting-card__agenda-bullet" />}
                        </span>
                        <div className="meeting-card__agenda-content">
                          <span className="meeting-card__agenda-title">{item.title}</span>
                          <span className="meeting-card__agenda-detail">{item.duration} · {item.presenter}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Card Actions */}
                <div className="meeting-card__actions">
                  <button className="meeting-card__action-btn meeting-card__action-btn--primary" onClick={() => setSelectedMeeting(meeting)}>
                    View Full Details →
                  </button>
                  {meeting.relatedGrievance && (
                    <span className="meeting-card__linked" title="Linked to grievance">
                      🔗 {meeting.relatedGrievance}
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="dashboard__card">
              <div className="empty-state">
                <div className="empty-state__icon">📅</div>
                <div className="empty-state__title">No meetings found</div>
                <div className="empty-state__desc">No meetings match the selected filter.</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

// ── Full Meeting Detail View ──
function MeetingDetail({ meeting, onBack }) {
  const statusCfg = MEETING_STATUSES[meeting.status];

  const completedActions = meeting.actionItems.filter(a => a.status === 'completed').length;
  const totalActions = meeting.actionItems.length;
  const progressPercent = totalActions > 0 ? Math.round((completedActions / totalActions) * 100) : 0;

  return (
    <AppLayout title={meeting.title}>
      <div className="dashboard">
        {/* Back + Header */}
        <button className="meeting-detail__back animate-fade-in-up" onClick={onBack}>
          <ArrowLeftRegular /> Back to Meetings
        </button>

        <div className="meeting-detail__header animate-fade-in-up" style={{ animationDelay: '60ms' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '1.5rem' }}>{TYPE_ICONS[meeting.type] || '📅'}</span>
              <h2 style={{ fontFamily: 'var(--font-heading)' }}>{meeting.title}</h2>
              {meeting.priority === 'vip' && <span className="meeting-card__vip"><StarFilled /> VIP</span>}
            </div>
            <div className="meeting-card__meta" style={{ marginTop: 'var(--space-2)' }}>
              <span><CalendarFilled style={{ fontSize: '0.8rem' }} /> {new Date(meeting.date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
              <span><ClockFilled style={{ fontSize: '0.8rem' }} /> {meeting.startTime} — {meeting.endTime}</span>
              <span><LocationFilled style={{ fontSize: '0.8rem' }} /> {meeting.location}</span>
            </div>
          </div>
          <span className="meeting-card__status" style={{ color: statusCfg?.color, background: statusCfg?.bg, fontSize: 'var(--text-sm)', padding: '6px 16px' }}>
            {statusCfg?.label}
          </span>
        </div>

        <div className="meeting-detail__grid">
          {/* Left Column */}
          <div className="meeting-detail__left">
            {/* Attendees */}
            <div className="dashboard__card animate-fade-in-up" style={{ animationDelay: '120ms' }}>
              <div className="dashboard__card-title"><PeopleFilled /> Attendees ({meeting.attendees.length})</div>
              <div className="meeting-attendees">
                {meeting.attendees.map((a, idx) => (
                  <div key={idx} className={`meeting-attendee ${a.attended ? '' : 'meeting-attendee--absent'}`}>
                    <div className="meeting-attendee__avatar">
                      {a.name.charAt(0)}
                    </div>
                    <div className="meeting-attendee__info">
                      <span className="meeting-attendee__name">{a.name}</span>
                      <span className="meeting-attendee__role">{a.designation} · {a.role}</span>
                    </div>
                    <span className={`meeting-attendee__status ${a.attended ? 'meeting-attendee__status--present' : 'meeting-attendee__status--absent'}`}>
                      {a.attended ? '✓ Present' : '✗ Absent'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Agenda */}
            <div className="dashboard__card animate-fade-in-up" style={{ animationDelay: '180ms' }}>
              <div className="dashboard__card-title"><NotepadRegular /> Agenda ({meeting.agenda.length} items)</div>
              <div className="meeting-agenda-detail">
                {meeting.agenda.map((item, idx) => (
                  <div key={item.id} className={`meeting-agenda-row ${item.completed ? 'meeting-agenda-row--done' : ''}`}>
                    <div className="meeting-agenda-row__number">{idx + 1}</div>
                    <div className="meeting-agenda-row__content">
                      <div className="meeting-agenda-row__title">{item.title}</div>
                      <div className="meeting-agenda-row__meta">
                        <span>⏱ {item.duration}</span>
                        <span>🎤 {item.presenter}</span>
                      </div>
                    </div>
                    <span className={`meeting-agenda-row__status ${item.completed ? 'meeting-agenda-row__status--done' : ''}`}>
                      {item.completed ? '✓ Covered' : 'Pending'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="meeting-detail__right">
            {/* Minutes */}
            <div className="dashboard__card animate-fade-in-up" style={{ animationDelay: '140ms' }}>
              <div className="dashboard__card-title"><DocumentTextFilled /> Meeting Minutes</div>
              {meeting.minutes ? (
                <div className="meeting-minutes">
                  <div className="meeting-minutes__summary">
                    <h5>Summary</h5>
                    <p>{meeting.minutes.summary}</p>
                  </div>

                  {meeting.minutes.keyDecisions.length > 0 && (
                    <div className="meeting-minutes__decisions">
                      <h5>Key Decisions</h5>
                      <ul>
                        {meeting.minutes.keyDecisions.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="meeting-minutes__meta">
                    <div>
                      <span>📝 Recorded by: <strong>{meeting.minutes.recordedBy}</strong></span>
                      <span>🕐 {new Date(meeting.minutes.recordedAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    {meeting.minutes.approvedBy && (
                      <div className="meeting-minutes__approved">
                        <CheckmarkCircleFilled style={{ color: 'var(--accent-success)' }} />
                        <span>Approved by <strong>{meeting.minutes.approvedBy}</strong> on {new Date(meeting.minutes.approvedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="meeting-minutes__empty">
                  <DocumentTextFilled style={{ fontSize: '2rem', color: 'var(--text-tertiary)', opacity: 0.4 }} />
                  <p>Minutes not yet recorded</p>
                  {(meeting.status === 'minutes_pending' || meeting.status === 'in_progress') && (
                    <button className="meeting-card__action-btn meeting-card__action-btn--primary" style={{ marginTop: 'var(--space-3)' }}>
                      Record Minutes
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Action Items */}
            <div className="dashboard__card animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="dashboard__card-title">
                <TaskListSquareLtrFilled /> Action Items
                {totalActions > 0 && (
                  <span style={{ marginLeft: 'auto', fontSize: 'var(--text-xs)', fontWeight: 600, color: progressPercent === 100 ? 'var(--accent-success)' : 'var(--text-tertiary)' }}>
                    {completedActions}/{totalActions} completed
                  </span>
                )}
              </div>

              {/* Progress Bar */}
              {totalActions > 0 && (
                <div className="meeting-actions__progress">
                  <div className="meeting-actions__progress-bar">
                    <div
                      className="meeting-actions__progress-fill"
                      style={{
                        width: `${progressPercent}%`,
                        background: progressPercent === 100 ? 'var(--accent-success)' : 'var(--accent-primary)',
                      }}
                    />
                  </div>
                  <span className="meeting-actions__progress-text">{progressPercent}%</span>
                </div>
              )}

              {meeting.actionItems.length > 0 ? (
                <div className="meeting-action-list">
                  {meeting.actionItems.map((action) => {
                    const aCfg = ACTION_STATUS[action.status] || ACTION_STATUS.pending;
                    const isOverdue = new Date(action.deadline) < new Date() && action.status !== 'completed';
                    return (
                      <div key={action.id} className={`meeting-action-item ${isOverdue ? 'meeting-action-item--overdue' : ''}`}>
                        <div className="meeting-action-item__header">
                          <span className="meeting-action-item__id">{action.id}</span>
                          <span className="meeting-action-item__status" style={{ color: aCfg.color, background: aCfg.bg }}>
                            {aCfg.label}
                          </span>
                        </div>
                        <div className="meeting-action-item__task">{action.task}</div>
                        <div className="meeting-action-item__meta">
                          <span>👤 {action.assignee}</span>
                          <span style={{ color: isOverdue ? 'var(--accent-danger)' : 'var(--text-tertiary)' }}>
                            📅 {new Date(action.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                            {isOverdue && ' ⚠️ Overdue'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="meeting-minutes__empty">
                  <TaskListSquareLtrFilled style={{ fontSize: '2rem', color: 'var(--text-tertiary)', opacity: 0.4 }} />
                  <p>No action items yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
