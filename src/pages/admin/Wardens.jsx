import { useState, useEffect } from 'react';
import { userAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import toast, { Toaster } from 'react-hot-toast';
import { HiOutlinePlus, HiOutlineTrash, HiOutlinePencil, HiOutlineEye } from 'react-icons/hi';
import StatusBadge from '../../components/StatusBadge';

const Wardens = () => {
  const [wardens, setWardens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [selectedWarden, setSelectedWarden] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    gender: 'Male',
    address: '',
    mobileNumber: ''
  });
  const [idProof, setIdProof] = useState(null);

  useEffect(() => { fetchWardens(); }, []);

  const fetchWardens = async () => {
    try {
      const res = await userAPI.getAll();
      const all = Array.isArray(res.data) ? res.data : [];
      setWardens(all.filter(u => u.role === 'warden'));
    } catch { toast.error('Failed to load wardens'); }
    finally { setLoading(false); }
  };

  const handleFileChange = (e) => {
    setIdProof(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.keys(form).forEach(key => {
        if (key === 'password') {
          if (form[key]) data.append(key, form[key]);
        } else {
          data.append(key, form[key]);
        }
      });
      if (idProof) data.append('idProof', idProof);

      if (isEdit) {
        await userAPI.update(editId, data);
        toast.success('Warden updated successfully');
      } else {
        await userAPI.createWarden(data);
        toast.success('Warden created successfully');
      }
      setShowModal(false);
      resetForm();
      fetchWardens();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    }
  };

  const openEdit = (warden) => {
    setIsEdit(true);
    setEditId(warden._id);
    setForm({ 
      name: warden.name, 
      email: warden.email, 
      password: '', 
      gender: warden.gender,
      address: warden.address || '',
      mobileNumber: warden.mobileNumber || ''
    });
    setShowModal(true);
  };

  const openView = (warden) => {
    setSelectedWarden(warden);
    setViewModal(true);
  };

  const openCreate = () => {
    setIsEdit(false);
    resetForm();
    setShowModal(true);
  };

  const resetForm = () => {
    setForm({ 
      name: '', 
      email: '', 
      password: '', 
      gender: 'Male',
      address: '',
      mobileNumber: ''
    });
    setIdProof(null);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this warden?')) return;
    try {
      await userAPI.delete(id);
      toast.success('Warden deleted');
      fetchWardens();
    } catch { toast.error('Failed to delete'); }
  };

  const columns = [
    { 
      header: 'Name', 
      render: (row) => (
        <button onClick={() => openView(row)} className="text-brand-400 hover:text-brand-300 font-medium transition-colors text-left">
          {row.name}
        </button>
      )
    },
    { header: 'Email', accessor: 'email' },
    { header: 'Gender', accessor: 'gender' },
    { header: 'Created', render: (r) => new Date(r.createdAt).toLocaleDateString() },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-surface-100">Warden Management</h1>
          <p className="text-surface-400 mt-1">Only admins can create wardens</p>
        </div>
        <button onClick={openCreate} className="btn-primary px-4 py-2.5 text-sm flex items-center gap-2">
          <HiOutlinePlus size={18} /> Add Warden
        </button>
      </div>
      <div className="animate-fade-in-up">
        <DataTable columns={columns} data={wardens} loading={loading} emptyMessage="No wardens"
          actions={(row) => (
            <div className="flex items-center gap-2">
              <button onClick={() => openView(row)} className="bg-surface-800 text-surface-300 hover:text-white px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 transition-colors">
                <HiOutlineEye size={14} /> View
              </button>
              <button onClick={() => openEdit(row)} className="btn-primary px-3 py-1.5 text-xs flex items-center gap-1">
                <HiOutlinePencil size={14} /> Edit
              </button>
              <button onClick={() => handleDelete(row._id)} className="btn-danger px-3 py-1.5 text-xs flex items-center gap-1">
                <HiOutlineTrash size={14} /> Delete
              </button>
            </div>
          )} />
      </div>

      {/* Create/Edit Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={isEdit ? 'Edit Warden' : 'Create Warden'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput label="Full Name" name="name" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            
            <FormInput label="Email" type="email" name="email" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} required />

            <FormInput label={isEdit ? "New Password (Optional)" : "Password"} type="password" name="password" value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} required={!isEdit} />
            
            <FormInput label="Gender" type="select" name="gender" value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })} required
              options={[{ value: 'Male', label: 'Male' }, { value: 'Female', label: 'Female' }]} />

            <FormInput label="Mobile Number" name="mobileNumber" value={form.mobileNumber}
              onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })} required />

            <div>
              <label className="block text-sm font-medium text-surface-300 mb-1.5">
                {isEdit ? 'Change ID Proof (Optional)' : 'ID Proof'}
              </label>
              <input type="file" onChange={handleFileChange} required={!isEdit}
                className="w-full px-4 py-2 rounded-xl bg-surface-800/50 border border-surface-700 text-surface-200 text-sm file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-brand-500/10 file:text-brand-400" />
            </div>
          </div>

          <div className="col-span-full">
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Address</label>
            <textarea name="address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
              required className="w-full px-4 py-2.5 rounded-xl bg-surface-800/50 border border-surface-700 text-surface-200 text-sm min-h-[80px]" />
          </div>

          <button type="submit" className="btn-primary w-full py-3 text-sm">
            {isEdit ? 'Update Warden' : 'Create Warden'}
          </button>
        </form>
      </Modal>

      {/* View Modal */}
      <Modal isOpen={viewModal} onClose={() => setViewModal(false)} title="Warden Details">
        {selectedWarden && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 pb-6 border-b border-surface-700/50">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                {selectedWarden.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="text-xl font-bold text-surface-100">{selectedWarden.name}</h3>
                <StatusBadge status="warden" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-surface-500 uppercase tracking-wider mb-1">Email Address</p>
                <p className="text-sm text-surface-200">{selectedWarden.email}</p>
              </div>
              <div>
                <p className="text-xs text-surface-500 uppercase tracking-wider mb-1">Gender</p>
                <p className="text-sm text-surface-200">{selectedWarden.gender}</p>
              </div>
              <div>
                <p className="text-xs text-surface-500 uppercase tracking-wider mb-1">Mobile Number</p>
                <p className="text-sm text-surface-200">{selectedWarden.mobileNumber || 'N/A'}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-surface-500 uppercase tracking-wider mb-1">Address</p>
                <p className="text-sm text-surface-200 whitespace-pre-wrap">{selectedWarden.address || 'N/A'}</p>
              </div>
            </div>

            {selectedWarden.idProof && (
              <div className="pt-6 border-t border-surface-700/50">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-surface-500 uppercase tracking-wider">Identity Proof</p>
                  <a 
                    href={`http://localhost:5000/${selectedWarden.idProof.replace(/\\/g, '/').replace(/^\/+/, '')}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-brand-400 hover:text-brand-300 text-xs font-medium"
                  >
                    Open in New Tab
                  </a>
                </div>
                <div className="rounded-xl overflow-hidden border border-surface-700/50 bg-surface-900/50">
                  {selectedWarden.idProof.toLowerCase().endsWith('.pdf') ? (
                    <iframe 
                      src={`http://localhost:5000/${selectedWarden.idProof.replace(/\\/g, '/').replace(/^\/+/, '')}`} 
                      className="w-full h-96" 
                      title="ID Proof"
                    />
                  ) : (
                    <img 
                      src={`http://localhost:5000/${selectedWarden.idProof.replace(/\\/g, '/').replace(/^\/+/, '')}`} 
                      alt="ID Proof" 
                      className="max-h-96 mx-auto object-contain"
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Wardens;
