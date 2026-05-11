import { useState, useEffect } from 'react';
import { roomAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import toast, { Toaster } from 'react-hot-toast';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ roomNumber: '', block: 'Male', type: '', capacity: '' });
  const [activeTab, setActiveTab] = useState('Male');

  useEffect(() => { fetchRooms(); }, []);

  const fetchRooms = async () => {
    try {
      const res = await roomAPI.getAll();
      setRooms(res.data.rooms || []);
    } catch { toast.error('Failed to load rooms'); }
    finally { setLoading(false); }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'type') {
      const capacities = { 'Single': 1, 'Double': 2, 'Triple': 3 };
      setForm({ ...form, type: value, capacity: capacities[value] || '' });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await roomAPI.update(editId, form);
        toast.success('Room updated');
      } else {
        await roomAPI.create(form);
        toast.success('Room created');
      }
      setShowModal(false);
      resetForm();
      fetchRooms();
    } catch { toast.error('Operation failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this room?')) return;
    try {
      await roomAPI.delete(id);
      toast.success('Room deleted');
      fetchRooms();
    } catch { toast.error('Failed to delete'); }
  };

  const openEdit = (room) => {
    setIsEdit(true);
    setEditId(room._id);
    setForm({ roomNumber: room.roomNumber, block: room.block || '', type: room.type, capacity: room.capacity });
    setShowModal(true);
  };

  const openCreate = () => {
    setIsEdit(false);
    resetForm();
    setShowModal(true);
  };

  const resetForm = () => setForm({ roomNumber: '', block: activeTab, type: '', capacity: '' });

  const columns = [
    { header: 'Room #', accessor: 'roomNumber' },
    { header: 'Block', render: (r) => r.block || '—' },
    { header: 'Type', accessor: 'type' },
    { header: 'Capacity', accessor: 'capacity' },
    { header: 'Occupied', render: (r) => `${r.occupants?.length || 0} / ${r.capacity}` },
    { header: 'Occupants', render: (r) => r.occupants?.map(o => o.name || o).join(', ') || '—' },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />

      <div className="flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-surface-100">Room Management</h1>
          <p className="text-surface-400 mt-1">Manage hostel rooms</p>
        </div>
        <button onClick={openCreate} className="btn-primary px-4 py-2.5 text-sm flex items-center gap-2">
          <HiOutlinePlus size={18} /> Add Room
        </button>
      </div>

      <div className="flex gap-2 p-1 bg-surface-800/50 rounded-xl w-fit animate-fade-in-up">
        {['Male', 'Female'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === tab 
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20' 
                : 'text-surface-400 hover:text-surface-200'
            }`}
          >
            {tab} Block
          </button>
        ))}
      </div>

      <div className="animate-fade-in-up">
        <DataTable
          columns={columns}
          data={rooms.filter(r => r.block === activeTab)}
          loading={loading}
          emptyMessage={`No ${activeTab} rooms found`}
          actions={(row) => (
            <>
              <button onClick={() => openEdit(row)} className="btn-primary px-3 py-1.5 text-xs flex items-center gap-1">
                <HiOutlinePencil size={14} /> Edit
              </button>
              <button onClick={() => handleDelete(row._id)} className="btn-danger px-3 py-1.5 text-xs flex items-center gap-1">
                <HiOutlineTrash size={14} /> Delete
              </button>
            </>
          )}
        />
      </div>

      {/* Create/Edit Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={isEdit ? 'Edit Room' : 'Add Room'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput label="Room Number" name="roomNumber" value={form.roomNumber} onChange={handleChange} required />
          <FormInput label="Block" type="select" name="block" value={form.block} onChange={handleChange}
            options={[{ value: 'Male', label: 'Male' }, { value: 'Female', label: 'Female' }]} />
          <FormInput label="Type" type="select" name="type" value={form.type} onChange={handleChange} required
            options={[{ value: 'Single', label: 'Single' }, { value: 'Double', label: 'Double' }, { value: 'Triple', label: 'Triple' }]} />
          <FormInput label="Capacity" type="number" name="capacity" value={form.capacity} onChange={handleChange} required 
            placeholder="Auto-set by type" disabled />
          <button type="submit" className="btn-primary w-full py-3 text-sm">{isEdit ? 'Update Room' : 'Create Room'}</button>
        </form>
      </Modal>
    </div>
  );
};

export default Rooms;
