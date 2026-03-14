import './StatCard.css';

export default function StatCard({ title, value, subtitle, icon: Icon, trend, trendValue, color, delay = 0 }) {
  const trendClass = trend === 'up' ? 'stat-card__trend--up' : trend === 'down' ? 'stat-card__trend--down' : '';

  return (
    <div className="stat-card animate-fade-in-up" style={{ animationDelay: `${delay}ms` }}>
      <div className="stat-card__header">
        <div className="stat-card__icon-wrap" style={{ background: color ? `${color}14` : undefined, color: color || undefined }}>
          {Icon && <Icon />}
        </div>
        {trend && (
          <span className={`stat-card__trend ${trendClass}`}>
            {trend === 'up' ? '↑' : '↓'} {trendValue}
          </span>
        )}
      </div>
      <div className="stat-card__value">{value}</div>
      <div className="stat-card__title">{title}</div>
      {subtitle && <div className="stat-card__subtitle">{subtitle}</div>}
      <div className="stat-card__glow" style={{ background: color || undefined }} />
    </div>
  );
}
