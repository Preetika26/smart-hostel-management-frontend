import { useState, useEffect } from 'react';
import { noticeAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import toast, { Toaster } from 'react-hot-toast';
import { HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi';
import { resolveFileUrl } from '../../utils/fileUrl';

const Notices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', type: 'Notice' });
  const [file, setFile] = useState(null);

  useEffect(() => { fetchNotices(); }, []);

  const fetchNotices = async () => {
    try {
      const res = await noticeAPI.getAll();
      setNotices(res.data.notices || []);
    } catch { toast.error('Failed to load notices'); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('description', form.description);
      fd.append('type', form.type);
      if (file) fd.append('file', file);
      await noticeAPI.upload(fd);
      toast.success('Notice uploaded');
      setShowModal(false);
      setForm({ title: '', description: '', type: 'Notice' });
      setFile(null);
      fetchNotices();
    } catch { toast.error('Failed to upload'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this notice?')) return;
    try {
      await noticeAPI.delete(id);
      toast.success('Notice deleted');
      fetchNotices();
    } catch { toast.error('Failed to delete'); }
  };

  const columns = [
    { header: 'Title', accessor: 'title' },
    { header: 'Type', render: (r) => <StatusBadge status={r.type} /> },
    { header: 'By', render: (r) => r.uploadedBy?.name || '—' },
    { header: 'Date', render: (r) => new Date(r.createdAt).toLocaleDateString() },
    { header: 'File', render: (r) => r.fileUrl ? <a href={resolveFileUrl(r.fileUrl)} target="_blank" rel="noreferrer" className="text-brand-400 hover:underline text-xs">View</a> : '—' },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-surface-100">Notices & Rules</h1>
          <p className="text-surface-400 mt-1">Manage notices, rules, and alerts</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary px-4 py-2.5 text-sm flex items-center gap-2">
          <HiOutlinePlus size={18} /> Upload Notice
        </button>
      </div>
      <div className="animate-fade-in-up">
        <DataTable columns={columns} data={notices} loading={loading} emptyMessage="No notices"
          actions={(row) => (
            <button onClick={() => handleDelete(row._id)} className="btn-danger px-3 py-1.5 text-xs flex items-center gap-1">
              <HiOutlineTrash size={14} /> Delete
            </button>
          )} />
      </div>
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Upload Notice">
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput label="Title" name="title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <FormInput label="Description" type="textarea" name="description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <FormInput label="Type" type="select" name="type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
            options={[{ value: 'Notice', label: 'Notice' }, { value: 'Rule', label: 'Rule' }, { value: 'Alert', label: 'Alert' }]} />
          <div className="space-y-2">
            <label className="block text-sm font-medium text-surface-300">Attachment (optional)</label>
            <input type="file" onChange={(e) => setFile(e.target.files[0])} className="input-glass w-full px-4 py-3 text-sm" />
          </div>
          <button type="submit" className="btn-primary w-full py-3 text-sm">Upload</button>
        </form>
      </Modal>
    </div>
  );
};

export default Notices;
