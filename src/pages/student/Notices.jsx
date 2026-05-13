import { useState, useEffect } from 'react';
import { noticeAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import toast, { Toaster } from 'react-hot-toast';
import { resolveFileUrl } from '../../utils/fileUrl';

const Notices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchNotices(); }, []);

  const fetchNotices = async () => {
    try {
      const res = await noticeAPI.getAll();
      setNotices(res.data.notices || []);
    } catch { toast.error('Failed to load notices'); }
    finally { setLoading(false); }
  };

  const columns = [
    { header: 'Title', accessor: 'title' },
    { header: 'Type', render: (r) => <StatusBadge status={r.type} /> },
    { header: 'Description', accessor: 'description' },
    { header: 'Date', render: (r) => new Date(r.createdAt).toLocaleDateString() },
    { header: 'Action', render: (r) => r.fileUrl ? <a href={resolveFileUrl(r.fileUrl)} target="_blank" rel="noreferrer" className="text-brand-400 hover:underline text-xs">View File</a> : '—' },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-bold text-surface-100">Notices & Rules</h1>
        <p className="text-surface-400 mt-1">Stay updated with hostel announcements</p>
      </div>

      <div className="animate-fade-in-up">
        <DataTable columns={columns} data={notices} loading={loading} emptyMessage="No notices posted yet" />
      </div>
    </div>
  );
};

export default Notices;
