import { useState, useEffect } from 'react';
import { feeAPI, userAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import toast, { Toaster } from 'react-hot-toast';
import { HiOutlinePlus } from 'react-icons/hi';

const Fees = () => {
  const [fees, setFees] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ student: '', amount: '', dueDate: '' });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [feeRes, userRes] = await Promise.all([feeAPI.getAllFees(), userAPI.getAll()]);
      setFees(Array.isArray(feeRes.data) ? feeRes.data : []);
      const allUsers = Array.isArray(userRes.data) ? userRes.data : [];
      setStudents(allUsers.filter(u => u.role === 'student'));
    } catch { toast.error('Failed to load data'); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await feeAPI.assign(form);
      toast.success('Fee assigned');
      setShowModal(false);
      setForm({ student: '', amount: '', dueDate: '' });
      fetchData();
    } catch { toast.error('Failed to assign fee'); }
  };

  const columns = [
    { header: 'Student', render: (r) => r.student?.name || '—' },
    { header: 'Amount', render: (r) => `₹${r.amount}` },
    { header: 'Due Date', render: (r) => new Date(r.dueDate).toLocaleDateString() },
    { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { header: 'Fine', render: (r) => r.fine ? `₹${r.fine}` : '—' },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-surface-100">Fee Management</h1>
          <p className="text-surface-400 mt-1">Assign and track hostel fees</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary px-4 py-2.5 text-sm flex items-center gap-2">
          <HiOutlinePlus size={18} /> Assign Fee
        </button>
      </div>
      <div className="animate-fade-in-up">
        <DataTable columns={columns} data={fees} loading={loading} emptyMessage="No fee records" />
      </div>
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Assign Fee">
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput label="Student" type="select" name="student" value={form.student}
            onChange={(e) => setForm({ ...form, student: e.target.value })} required
            options={students.map(s => ({ value: s._id, label: `${s.name} (${s.email})` }))} />
          <FormInput label="Amount (₹)" type="number" name="amount" value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
          <FormInput label="Due Date" type="date" name="dueDate" value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })} required />
          <button type="submit" className="btn-primary w-full py-3 text-sm">Assign Fee</button>
        </form>
      </Modal>
    </div>
  );
};

export default Fees;
