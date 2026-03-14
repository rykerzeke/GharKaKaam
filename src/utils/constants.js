// ── Grievance Categories ──
export const GRIEVANCE_CATEGORIES = [
  { id: 'agriculture', label: 'Agriculture', icon: 'Leaf', color: '#059669' },
  { id: 'health', label: 'Health', icon: 'Heart', color: '#DC2626' },
  { id: 'education', label: 'Education', icon: 'Book', color: '#2563EB' },
  { id: 'pwd', label: 'Public Works', icon: 'Building', color: '#D97706' },
  { id: 'it', label: 'Information Tech', icon: 'Desktop', color: '#7C3AED' },
  { id: 'finance', label: 'Finance', icon: 'Money', color: '#0891B2' },
  { id: 'other', label: 'Other', icon: 'MoreHorizontal', color: '#64748B' },
];

// ── Status Config ──
export const STATUS_CONFIG = {
  submitted: { label: 'Submitted', color: '#6366F1', bg: 'rgba(99,102,241,0.1)' },
  triaged: { label: 'Triaged', color: '#0891B2', bg: 'rgba(8,145,178,0.1)' },
  in_progress: { label: 'In Progress', color: '#D97706', bg: 'rgba(217,119,6,0.1)' },
  review: { label: 'Under Review', color: '#7C3AED', bg: 'rgba(124,58,237,0.1)' },
  approved: { label: 'Approved', color: '#059669', bg: 'rgba(5,150,105,0.1)' },
  resolved: { label: 'Resolved', color: '#10B981', bg: 'rgba(16,185,129,0.1)' },
  rejected: { label: 'Rejected', color: '#DC2626', bg: 'rgba(220,38,38,0.1)' },
  escalated: { label: 'Escalated', color: '#EF4444', bg: 'rgba(239,68,68,0.1)' },
};

// ── Priority Config ──
export const PRIORITY_CONFIG = {
  low: { label: 'Low', color: '#64748B' },
  medium: { label: 'Medium', color: '#D97706' },
  high: { label: 'High', color: '#DC2626' },
  vip: { label: 'VIP', color: '#7C3AED' },
};

// ── Role Labels ──
export const ROLE_LABELS = {
  minister: 'Minister',
  ps: 'Private Secretary',
  staff: 'Office Staff',
  citizen: 'Citizen',
};
