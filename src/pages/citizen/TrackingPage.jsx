import { useState } from 'react';
import { SearchRegular } from '@fluentui/react-icons';
import AppLayout from '../../components/layout/AppLayout';
import { mockGrievances } from '../../utils/mockData';
import { STATUS_CONFIG } from '../../utils/constants';
import '../pages.css';
import './TrackingPage.css';

export default function TrackingPage() {
  const [trackingId, setTrackingId] = useState('');
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const found = mockGrievances.find(g =>
      g.trackingId.toLowerCase() === trackingId.trim().toLowerCase()
    );
    setResult(found || null);
    setSearched(true);
  };

  return (
    <AppLayout title="Track Grievance">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Track Your Grievance 🔍</h2>
          <p>Enter your tracking ID to view real-time status updates.</p>
        </div>

        <form className="tracking-search animate-fade-in-up" style={{ animationDelay: '80ms' }} onSubmit={handleSearch}>
          <div className="tracking-search__input-wrap">
            <SearchRegular className="tracking-search__icon" />
            <input
              type="text"
              className="tracking-search__input"
              placeholder="Enter Tracking ID (e.g., TRK-2026-0001)"
              value={trackingId}
              onChange={e => setTrackingId(e.target.value)}
            />
          </div>
          <button type="submit" className="tracking-search__btn">Search</button>
        </form>

        {searched && result && (
          <div className="tracking-result dashboard__card animate-fade-in-up" style={{ animationDelay: '120ms' }}>
            <div className="tracking-result__header">
              <div>
                <h3 style={{ fontFamily: 'var(--font-heading)' }}>{result.subject}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginTop: 4 }}>
                  {result.trackingId} · {result.category} · {result.location}
                </p>
              </div>
              <span className="grievance-table__status" style={{ color: STATUS_CONFIG[result.status]?.color, background: STATUS_CONFIG[result.status]?.bg, fontSize: 'var(--text-sm)', padding: '4px 14px' }}>
                {STATUS_CONFIG[result.status]?.label}
              </span>
            </div>

            <h4 style={{ fontFamily: 'var(--font-heading)', marginTop: 'var(--space-6)', marginBottom: 'var(--space-4)' }}>Status Timeline</h4>
            <div className="dashboard__timeline">
              {result.timeline.map((t, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-item__dot-col">
                    <div className="timeline-item__dot" style={{ background: STATUS_CONFIG[t.status]?.color }} />
                    {i < result.timeline.length - 1 && <div className="timeline-item__line" />}
                  </div>
                  <div className="timeline-item__content">
                    <div className="timeline-item__title">{t.note}</div>
                    <div className="timeline-item__time">
                      {new Date(t.date).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {searched && !result && (
          <div className="dashboard__card animate-fade-in-up" style={{ animationDelay: '120ms' }}>
            <div className="empty-state">
              <div className="empty-state__icon">🔍</div>
              <div className="empty-state__title">No grievance found</div>
              <div className="empty-state__desc">
                We couldn't find a grievance with that tracking ID. Please check and try again.
                <br /><br />
                <em style={{ fontSize: 'var(--text-xs)' }}>Try: TRK-2026-0001, TRK-2026-0004, etc.</em>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
