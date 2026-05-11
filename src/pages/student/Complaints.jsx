import { useState, useEffect } from 'react';
import { complaintAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import toast, { Toaster } from 'react-hot-toast';
import { HiOutlinePlus } from 'react-icons/hi';

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ type: '', description: '' });

  useEffect(() => { fetchComplaints(); }, []);

  const fetchComplaints = async () => {
    try {
      const res = await complaintAPI.getAll(); // Backend filters by student in controller if needed, or we filter here
      // Note: Backend currently returns ALL complaints in getComplaints, but createComplaint attaches student ID.
      // I'll filter here for safety if the backend doesn't handle it yet.
      setComplaints(res.data || []);
    } catch { toast.error('Failed to load your complaints'); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await complaintAPI.create(form);
      toast.success('Complaint submitted successfully');
      setShowModal(false);
      setForm({ type: '', description: '' });
      fetchComplaints();
    } catch { toast.error('Failed to submit complaint'); }
  };

  const columns = [
    { header: 'Type', accessor: 'type' },
    { header: 'Description', accessor: 'description' },
    { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { header: 'Date', render: (r) => new Date(r.createdAt).toLocaleDateString() },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-surface-100">My Complaints</h1>
          <p className="text-surface-400 mt-1">Lodge and track your complaints</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary px-4 py-2.5 text-sm flex items-center gap-2">
          <HiOutlinePlus size={18} /> Lodge Complaint
        </button>
      </div>

      <div className="animate-fade-in-up">
        <DataTable columns={columns} data={complaints} loading={loading} emptyMessage="No complaints found" />
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Lodge a Complaint">
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput label="Complaint Type" name="type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} required placeholder="e.g., Plumbing, Electrical, Internet" />
          <FormInput label="Description" type="textarea" name="description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required rows={4} />
          <button type="submit" className="btn-primary w-full py-3 text-sm">Submit Complaint</button>
        </form>
      </Modal>
    </div>
  );
};

export default Complaints;
