const statusStyles = {
  // Generic
  Pending: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  'In Progress': 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  Resolved: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  Approved: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  Rejected: 'bg-red-500/15 text-red-400 border-red-500/30',
  Paid: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',

  // Attendance
  Present: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  Absent: 'bg-red-500/15 text-red-400 border-red-500/30',
  Late: 'bg-amber-500/15 text-amber-400 border-amber-500/30',

  // Discipline
  Warning: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  Notice: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  'Strict Action': 'bg-red-500/15 text-red-400 border-red-500/30',

  // Roles
  admin: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  warden: 'bg-brand-500/15 text-brand-400 border-brand-500/30',
  student: 'bg-sky-500/15 text-sky-400 border-sky-500/30',

  // Boolean
  Verified: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  Unverified: 'bg-red-500/15 text-red-400 border-red-500/30',

  // Notice types
  Rule: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  Alert: 'bg-red-500/15 text-red-400 border-red-500/30',
};

const StatusBadge = ({ status }) => {
  const style = statusStyles[status] || 'bg-surface-500/15 text-surface-400 border-surface-500/30';

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${style}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
