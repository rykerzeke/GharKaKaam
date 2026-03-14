import {
  PlugConnectedRegular,
  CloudRegular,
  CheckmarkCircleFilled,
  PlugDisconnectedRegular,
  ArrowSyncRegular,
  LinkRegular,
} from '@fluentui/react-icons';
import AppLayout from '../../components/layout/AppLayout';
import '../pages.css';

const INTEGRATIONS = [
  {
    id: 'agri',
    name: 'Agriculture Department',
    description: 'Land records, crop data, and farmer subsidies',
    status: 'connected',
    lastSync: '14 Mar 2026, 02:30 PM',
    icon: '🌾',
    endpoint: 'api.agri.gov.in',
  },
  {
    id: 'health',
    name: 'Health Department',
    description: 'Hospital data, medicine distribution, PHC reports',
    status: 'connected',
    lastSync: '14 Mar 2026, 01:45 PM',
    icon: '🏥',
    endpoint: 'api.health.gov.in',
  },
  {
    id: 'edu',
    name: 'Education Department',
    description: 'School enrollment, teacher transfers, exam data',
    status: 'disconnected',
    lastSync: '13 Mar 2026, 11:00 AM',
    icon: '📚',
    endpoint: 'api.education.gov.in',
  },
  {
    id: 'pwd',
    name: 'Public Works Department',
    description: 'Road projects, building construction, tenders',
    status: 'connected',
    lastSync: '14 Mar 2026, 12:00 PM',
    icon: '🏗️',
    endpoint: 'api.pwd.gov.in',
  },
  {
    id: 'it',
    name: 'IT Department',
    description: 'Digital services, e-governance portals, connectivity',
    status: 'connected',
    lastSync: '14 Mar 2026, 03:00 PM',
    icon: '💻',
    endpoint: 'api.it.gov.in',
  },
  {
    id: 'finance',
    name: 'Finance Department',
    description: 'Budget allocation, expenditure tracking, grants',
    status: 'connected',
    lastSync: '14 Mar 2026, 10:30 AM',
    icon: '💰',
    endpoint: 'api.finance.gov.in',
  },
  {
    id: 'social',
    name: 'Social Media (X/Twitter)',
    description: 'Public sentiment analysis, mentions, and trends',
    status: 'connected',
    lastSync: '14 Mar 2026, 03:15 PM',
    icon: '📱',
    endpoint: 'api.x.com',
  },
  {
    id: 'weather',
    name: 'Weather Services',
    description: 'Regional weather data, alerts, and forecasts',
    status: 'connected',
    lastSync: '14 Mar 2026, 03:20 PM',
    icon: '🌤️',
    endpoint: 'api.imd.gov.in',
  },
];

export default function IntegrationsPage() {
  const connected = INTEGRATIONS.filter(i => i.status === 'connected').length;

  return (
    <AppLayout title="Integrations">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Integration Hub 🔗</h2>
          <p>
            {connected}/{INTEGRATIONS.length} services connected. Monitor external department connections and data feeds.
          </p>
        </div>

        <div className="integrations-grid animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          {INTEGRATIONS.map((integration) => (
            <div key={integration.id} className={`integration-card integration-card--${integration.status}`}>
              <div className="integration-card__header">
                <div className="integration-card__icon">{integration.icon}</div>
                <div className={`integration-card__status-badge integration-card__status-badge--${integration.status}`}>
                  {integration.status === 'connected' ? (
                    <><CheckmarkCircleFilled /> Connected</>
                  ) : (
                    <><PlugDisconnectedRegular /> Offline</>
                  )}
                </div>
              </div>
              <h4 className="integration-card__name">{integration.name}</h4>
              <p className="integration-card__desc">{integration.description}</p>
              <div className="integration-card__footer">
                <div className="integration-card__meta">
                  <span className="integration-card__endpoint">
                    <LinkRegular /> {integration.endpoint}
                  </span>
                  <span className="integration-card__sync">
                    <ArrowSyncRegular /> {integration.lastSync}
                  </span>
                </div>
                <button className="integration-card__action" title={integration.status === 'connected' ? 'Sync Now' : 'Reconnect'}>
                  {integration.status === 'connected' ? <ArrowSyncRegular /> : <PlugConnectedRegular />}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
