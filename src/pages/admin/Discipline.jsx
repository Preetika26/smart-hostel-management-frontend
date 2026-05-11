import { useState, useEffect } from 'react';
import { disciplineAPI, userAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import toast, { Toaster } from 'react-hot-toast';
import { HiOutlinePlus } from 'react-icons/hi';

const Discipline = () => {
  const [records, setRecords] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ studentId: '', violation: '', type: 'Warning', actionTaken: '' });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [discRes, userRes] = await Promise.all([disciplineAPI.getAllViolations(), userAPI.getAll()]);
      setRecords(discRes.data.records || []);
      const allUsers = Array.isArray(userRes.data) ? userRes.data : [];
      setStudents(allUsers.filter(u => u.role === 'student'));
    } catch { toast.error('Failed to load data'); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await disciplineAPI.record(form);
      toast.success('Violation recorded');
      setShowModal(false);
      setForm({ studentId: '', violation: '', type: 'Warning', actionTaken: '' });
      fetchData();
    } catch { toast.error('Failed to record'); }
  };

  const columns = [
    { header: 'Student', render: (r) => r.student?.name || '—' },
    { header: 'Violation', accessor: 'violation' },
    { header: 'Type', render: (r) => <StatusBadge status={r.type} /> },
    { header: 'Action Taken', render: (r) => r.actionTaken || '—' },
    { header: 'Issued By', render: (r) => r.issuedBy?.name || '—' },
    { header: 'Date', render: (r) => new Date(r.createdAt).toLocaleDateString() },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-surface-100">Discipline Records</h1>
          <p className="text-surface-400 mt-1">Track discipline violations</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary px-4 py-2.5 text-sm flex items-center gap-2">
          <HiOutlinePlus size={18} /> Record Violation
        </button>
      </div>
      <div className="animate-fade-in-up">
        <DataTable columns={columns} data={records} loading={loading} emptyMessage="No records" />
      </div>
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Record Violation">
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput label="Student" type="select" name="studentId" value={form.studentId}
            onChange={(e) => setForm({ ...form, studentId: e.target.value })} required
            options={students.map(s => ({ value: s._id, label: s.name }))} />
          <FormInput label="Violation" name="violation" value={form.violation}
            onChange={(e) => setForm({ ...form, violation: e.target.value })} required />
          <FormInput label="Type" type="select" name="type" value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            options={[{ value: 'Warning', label: 'Warning' }, { value: 'Notice', label: 'Notice' }, { value: 'Strict Action', label: 'Strict Action' }]} />
          <FormInput label="Action Taken" name="actionTaken" value={form.actionTaken}
            onChange={(e) => setForm({ ...form, actionTaken: e.target.value })} />
          <button type="submit" className="btn-primary w-full py-3 text-sm">Record</button>
        </form>
      </Modal>
    </div>
  );
};

export default Discipline;
