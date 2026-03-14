import { STATUS_CONFIG, PRIORITY_CONFIG } from '../../utils/constants';
import './GrievanceTable.css';

export default function GrievanceTable({ grievances, onRowClick, showAssigned = false }) {
  return (
    <div className="grievance-table-wrap animate-fade-in-up" style={{ animationDelay: '150ms' }}>
      <div className="grievance-table-scroll">
        <table className="grievance-table">
          <thead>
            <tr>
              <th>Tracking ID</th>
              <th>Subject</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Status</th>
              {showAssigned && <th>Assigned To</th>}
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {grievances.map((g) => {
              const statusCfg = STATUS_CONFIG[g.status] || {};
              const priorityCfg = PRIORITY_CONFIG[g.priority] || {};
              return (
                <tr key={g.id} onClick={() => onRowClick?.(g)} className="grievance-table__row">
                  <td className="grievance-table__id">{g.trackingId}</td>
                  <td className="grievance-table__subject">
                    <span>{g.subject}</span>
                    <span className="grievance-table__location">{g.location}</span>
                  </td>
                  <td>
                    <span className="grievance-table__category">{g.category}</span>
                  </td>
                  <td>
                    <span className="grievance-table__priority" style={{ color: priorityCfg.color }}>
                      {priorityCfg.label}
                    </span>
                  </td>
                  <td>
                    <span
                      className="grievance-table__status"
                      style={{ color: statusCfg.color, background: statusCfg.bg }}
                    >
                      {statusCfg.label}
                    </span>
                  </td>
                  {showAssigned && <td>{g.assignedTo || '—'}</td>}
                  <td className="grievance-table__date">
                    {new Date(g.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric', month: 'short',
                    })}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
