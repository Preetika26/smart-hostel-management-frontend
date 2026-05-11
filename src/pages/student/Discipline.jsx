import { useState, useEffect } from 'react';
import { disciplineAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import toast, { Toaster } from 'react-hot-toast';

const Discipline = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchRecords(); }, []);

  const fetchRecords = async () => {
    try {
      const res = await disciplineAPI.getMyViolations();
      setRecords(res.data.records || []);
    } catch { toast.error('Failed to load your records'); }
    finally { setLoading(false); }
  };

  const columns = [
    { header: 'Violation', accessor: 'violation' },
    { header: 'Type', render: (r) => <StatusBadge status={r.type} /> },
    { header: 'Action Taken', accessor: 'actionTaken' },
    { header: 'Date', render: (r) => new Date(r.createdAt).toLocaleDateString() },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-bold text-surface-100">My Discipline Records</h1>
        <p className="text-surface-400 mt-1">View any disciplinary actions recorded</p>
      </div>

      <div className="animate-fade-in-up">
        <DataTable columns={columns} data={records} loading={loading} emptyMessage="No disciplinary records found. Keep it up!" />
      </div>
    </div>
  );
};

export default Discipline;
