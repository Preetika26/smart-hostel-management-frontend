import { useState, useEffect } from 'react';
import { leaveAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import toast, { Toaster } from 'react-hot-toast';
import { HiOutlineCheck, HiOutlineX } from 'react-icons/hi';

const Leaves = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchLeaves(); }, []);

  const fetchLeaves = async () => {
    try {
      const res = await leaveAPI.getAllLeaves();
      setLeaves(Array.isArray(res.data) ? res.data : []);
    } catch { toast.error('Failed to load'); }
    finally { setLoading(false); }
  };

  const handleStatus = async (id, status) => {
    try {
      await leaveAPI.updateStatus(id, { status });
      toast.success(`Leave ${status.toLowerCase()}`);
      fetchLeaves();
    } catch { toast.error('Failed to update'); }
  };

  const columns = [
    { header: 'Student', render: (r) => r.student?.name || '—' },
    { header: 'From', render: (r) => new Date(r.fromDate).toLocaleDateString() },
    { header: 'To', render: (r) => new Date(r.toDate).toLocaleDateString() },
    { header: 'Reason', accessor: 'reason' },
    { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-bold text-surface-100">Leave Requests</h1>
        <p className="text-surface-400 mt-1">Approve or reject leave applications</p>
      </div>
      <div className="animate-fade-in-up">
        <DataTable
          columns={columns}
          data={leaves}
          loading={loading}
          emptyMessage="No leave requests"
          actions={(row) =>
            row.status === "Pending" ? (
              <>
                <button
                  onClick={() => handleStatus(row._id, "Approved")}
                  className="btn-success px-3 py-1.5 text-xs flex items-center gap-1"
                >
                  <HiOutlineCheck size={14} /> Approve
                </button>

                <button
                  onClick={() => handleStatus(row._id, "Rejected")}
                  className="btn-danger px-3 py-1.5 text-xs flex items-center gap-1"
                >
                  <HiOutlineX size={14} /> Reject
                </button>
              </>
            ) : (
              <span className="text-gray-500 text-sm italic">
                Responded to request
              </span>
            )
          }
        />
      </div>
    </div>
  );
};

export default Leaves;
