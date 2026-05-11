import { useState, useEffect } from 'react';
import { attendanceAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import toast, { Toaster } from 'react-hot-toast';

const Attendance = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchAttendance(); }, []);

  const fetchAttendance = async () => {
    try {
      const res = await attendanceAPI.getMyAttendance();
      setRecords(res.data || []);
    } catch { toast.error('Failed to load your attendance'); }
    finally { setLoading(false); }
  };

  const columns = [
    { header: 'Date', render: (r) => new Date(r.date).toLocaleDateString() },
    { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-bold text-surface-100">My Attendance</h1>
        <p className="text-surface-400 mt-1">View your attendance history</p>
      </div>

      <div className="animate-fade-in-up">
        <DataTable columns={columns} data={records} loading={loading} emptyMessage="No attendance records found" />
      </div>
    </div>
  );
};

export default Attendance;
