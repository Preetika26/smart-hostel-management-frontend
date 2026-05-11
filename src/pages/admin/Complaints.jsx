import { useState, useEffect } from 'react';
import { complaintAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import toast, { Toaster } from 'react-hot-toast';

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editModal, setEditModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ status: '', assignedTo: '' });

  useEffect(() => { fetchComplaints(); }, []);

  const fetchComplaints = async () => {
    try {
      const res = await complaintAPI.getAll();
      setComplaints(Array.isArray(res.data) ? res.data : []);
    } catch { toast.error('Failed to load complaints'); }
    finally { setLoading(false); }
  };

  const openUpdate = (c) => {
    setEditId(c._id);
    setForm({ status: c.status, assignedTo: c.assignedTo || '' });
    setEditModal(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await complaintAPI.updateStatus(editId, form);
      toast.success('Complaint updated');
      setEditModal(false);
      fetchComplaints();
    } catch { toast.error('Failed to update'); }
  };

  const columns = [
    { header: 'Student', render: (r) => r.student?.name || '—' },
    { header: 'Type', accessor: 'type' },
    { header: 'Description', render: (r) => <span className="line-clamp-2">{r.description}</span> },
    { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { header: 'Assigned To', render: (r) => r.assignedTo || '—' },
    { header: 'Date', render: (r) => new Date(r.createdAt).toLocaleDateString() },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-bold text-surface-100">Complaints</h1>
        <p className="text-surface-400 mt-1">Manage student complaints</p>
      </div>
      <div className="animate-fade-in-up">
        <DataTable columns={columns} data={complaints} loading={loading} emptyMessage="No complaints"
          actions={(row) => (
            <button onClick={() => openUpdate(row)} className="btn-primary px-3 py-1.5 text-xs">Update</button>
          )}
        />
      </div>
      <Modal isOpen={editModal} onClose={() => setEditModal(false)} title="Update Complaint">
        <form onSubmit={handleUpdate} className="space-y-4">
          <FormInput label="Status" type="select" name="status" value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })} required
            options={[{ value: 'Pending', label: 'Pending' }, { value: 'In Progress', label: 'In Progress' }, { value: 'Resolved', label: 'Resolved' }]} />
          <FormInput label="Assigned To" name="assignedTo" value={form.assignedTo}
            onChange={(e) => setForm({ ...form, assignedTo: e.target.value })} placeholder="Staff name" />
          <button type="submit" className="btn-primary w-full py-3 text-sm">Update</button>
        </form>
      </Modal>
    </div>
  );
};

export default Complaints;
