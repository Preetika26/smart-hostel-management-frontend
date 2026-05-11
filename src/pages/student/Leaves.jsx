import { useState, useEffect } from 'react';
import { leaveAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import toast, { Toaster } from 'react-hot-toast';
import { HiOutlinePlus } from 'react-icons/hi';

const Leaves = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ fromDate: '', toDate: '', reason: '' });

  useEffect(() => { fetchLeaves(); }, []);

  const fetchLeaves = async () => {
    try {
      const res = await leaveAPI.getMyLeaves();
      setLeaves(res.data || []);
    } catch { toast.error('Failed to load your leaves'); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await leaveAPI.apply(form);
      toast.success('Leave application submitted');
      setShowModal(false);
      setForm({ fromDate: '', toDate: '', reason: '' });
      fetchLeaves();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to apply'); }
  };

  const columns = [
    { header: 'From', render: (r) => new Date(r.fromDate).toLocaleDateString() },
    { header: 'To', render: (r) => new Date(r.toDate).toLocaleDateString() },
    { header: 'Reason', accessor: 'reason' },
    { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-surface-100">My Leaves</h1>
          <p className="text-surface-400 mt-1">Apply for and track your leave requests</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary px-4 py-2.5 text-sm flex items-center gap-2">
          <HiOutlinePlus size={18} /> Apply Leave
        </button>
      </div>

      <div className="animate-fade-in-up">
        <DataTable columns={columns} data={leaves} loading={loading} emptyMessage="No leave records found" />
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Apply for Leave">
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput label="From Date" type="date" name="fromDate" value={form.fromDate} onChange={(e) => setForm({ ...form, fromDate: e.target.value })} required />
          <FormInput label="To Date" type="date" name="toDate" value={form.toDate} onChange={(e) => setForm({ ...form, toDate: e.target.value })} required />
          <FormInput label="Reason" type="textarea" name="reason" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} required />
          <button type="submit" className="btn-primary w-full py-3 text-sm">Submit Application</button>
        </form>
      </Modal>
    </div>
  );
};

export default Leaves;
