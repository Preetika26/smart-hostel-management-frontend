import { useState, useEffect } from 'react';
import { roomAllocationAPI, userAPI, roomAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import toast, { Toaster } from 'react-hot-toast';
import { HiOutlinePlus, HiOutlineLogout } from 'react-icons/hi';

const RoomAllocation = () => {
  const [availableRooms, setAvailableRooms] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ studentId: '', roomId: '' });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [roomsRes, usersRes] = await Promise.all([
        roomAPI.getAll(),
        userAPI.getAll()
      ]);
      const allRooms = roomsRes.data.rooms || roomsRes.data || [];
      setAvailableRooms(allRooms);
      const allUsers = Array.isArray(usersRes.data) ? usersRes.data : [];
      setStudents(allUsers.filter(u => u.role === 'student' && !u.room));
    } catch { toast.error('Failed to load allocation data'); }
    finally { setLoading(false); }
  };

  const handleAssign = async (e) => {
    e.preventDefault();
    try {
      await roomAllocationAPI.assign(form);
      toast.success('Room assigned successfully');
      setShowModal(false);
      setForm({ studentId: '', roomId: '' });
      fetchData();
    } catch (err) { toast.error(err.response?.data?.message || 'Assignment failed'); }
  };

  const handleVacate = async (studentId) => {
    if (!confirm('Are you sure you want to vacate this student?')) return;
    try {
      await roomAllocationAPI.vacate({ studentId });
      toast.success('Room vacated successfully');
      fetchData();
    } catch { toast.error('Vacate failed'); }
  };

  const columns = [
    { header: 'Room #', accessor: 'roomNumber' },
    { header: 'Type', accessor: 'type' },
    { header: 'Block', accessor: 'block' },
    { header: 'Occupancy', render: (r) => `${r.occupants?.length || 0} / ${r.capacity}` },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold text-surface-100">Room Allocation</h1>
          <p className="text-surface-400 mt-1">Assign and manage room occupancy</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary px-4 py-2.5 text-sm flex items-center gap-2">
          <HiOutlinePlus size={18} /> Assign Room
        </button>
      </div>

      <div className="animate-fade-in-up">
        <DataTable
          columns={columns}
          data={availableRooms}
          loading={loading}
          emptyMessage="No available rooms found"
        />
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Assign Room">
        <form onSubmit={handleAssign} className="space-y-4">
          <FormInput
            label="Room"
            type="select"
            name="roomId"
            value={form.roomId}
            onChange={(e) => setForm({ ...form, roomId: e.target.value })}
            required
            options={availableRooms
              .filter(r => r.occupants?.length < r.capacity)
              .map(r => ({ value: r._id, label: `${r.roomNumber} (${r.type} - ${r.block})` }))}
          />
          <FormInput
            label="Student"
            type="select"
            name="studentId"
            value={form.studentId}
            onChange={(e) => setForm({ ...form, studentId: e.target.value })}
            required
            options={students
              .filter(s => {
                if (!form.roomId) return true;
                const selectedRoom = availableRooms.find(r => r._id === form.roomId);
                return s.gender === selectedRoom?.block;
              })
              .map(s => ({ value: s._id, label: `${s.name} (${s.email}) - ${s.gender}` }))}
          />
          <button type="submit" className="btn-primary w-full py-3 text-sm">Assign Room</button>
        </form>
      </Modal>
    </div>
  );
};

export default RoomAllocation;
