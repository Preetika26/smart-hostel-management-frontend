import { useState, useEffect } from 'react';
import { attendanceAPI, userAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import toast, { Toaster } from 'react-hot-toast';
import { HiOutlinePlus } from 'react-icons/hi';

const Attendance = () => {
  const [records, setRecords] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ student: '', date: '', status: 'Present' });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [attRes, userRes] = await Promise.all([attendanceAPI.getAllAttendance(), userAPI.getAll()]);
      setRecords(Array.isArray(attRes.data) ? attRes.data : []);
      const all = Array.isArray(userRes.data) ? userRes.data : [];
      setStudents(all.filter(u => u.role === 'student'));
    } catch { toast.error('Failed to load'); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await attendanceAPI.mark(form);
      toast.success('Attendance marked');
      setShowModal(false);
      setForm({ student: '', date: '', status: 'Present' });
      fetchData();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const columns = [
    { header: 'Student', render: (r) => r.student?.name || '—' },
    { header: 'Date', render: (r) => new Date(r.date).toLocaleDateString() },
    { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-surface-100">Attendance</h1>
          <p className="text-surface-400 mt-1">Mark and view attendance</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary px-4 py-2.5 text-sm flex items-center gap-2">
          <HiOutlinePlus size={18} /> Mark Attendance
        </button>
      </div>
      <div className="animate-fade-in-up">
        <DataTable columns={columns} data={records} loading={loading} emptyMessage="No records" />
      </div>
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Mark Attendance">
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput label="Student" type="select" name="student" value={form.student}
            onChange={(e) => setForm({ ...form, student: e.target.value })} required
            options={students.map(s => ({ value: s._id, label: s.name }))} />
          <FormInput label="Date" type="date" name="date" value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          <FormInput label="Status" type="select" name="status" value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            options={[{ value: 'Present', label: 'Present' }, { value: 'Absent', label: 'Absent' }, { value: 'Late', label: 'Late' }]} />
          <button type="submit" className="btn-primary w-full py-3 text-sm">Mark</button>
        </form>
      </Modal>
    </div>
  );
};

export default Attendance;
