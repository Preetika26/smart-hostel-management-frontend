import { useState, useEffect } from 'react';
import { roomChangeAPI, roomAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import toast, { Toaster } from 'react-hot-toast';
import { HiOutlineCheck, HiOutlineX } from 'react-icons/hi';

const RoomChanges = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReq, setSelectedReq] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(''); // 'Approve' or 'Reject'
  const [availableRooms, setAvailableRooms] = useState([]);
  const [details, setDetails] = useState({ newRoomId: '', rejectionReason: '' });

  useEffect(() => { fetchRequests(); }, []);

  const fetchRequests = async () => {
    try {
      const res = await roomChangeAPI.getAll();
      setRequests(res.data?.requests || []);
    } catch { toast.error('Failed to load room change requests'); }
    finally { setLoading(false); }
  };

  const fetchAvailableRooms = async (gender, type) => {
    try {
      const res = await roomAPI.getAll();
      const filtered = res.data.rooms.filter(r => 
        r.block === gender && 
        r.type === type && 
        r.occupants.length < r.capacity
      );
      setAvailableRooms(filtered);
    } catch { toast.error('Failed to load available rooms'); }
  };

  const openModal = (req, type) => {
    setSelectedReq(req);
    setModalType(type);
    setDetails({ newRoomId: '', rejectionReason: '' });
    if (type === 'Approve') {
      fetchAvailableRooms(req.student.gender, req.requestedRoomType);
    }
    setShowModal(true);
  };

  const handleStatusUpdate = async () => {
    try {
      const payload = { status: modalType === 'Approve' ? 'Approved' : 'Rejected' };
      if (modalType === 'Approve') {
        if (!details.newRoomId) return toast.error('Please select a new room');
        payload.newRoomId = details.newRoomId;
      } else {
        if (!details.rejectionReason) return toast.error('Please provide a reason');
        payload.rejectionReason = details.rejectionReason;
      }

      await roomChangeAPI.updateStatus(selectedReq._id, payload);
      toast.success(`Request ${modalType.toLowerCase()}d`);
      setShowModal(false);
      fetchRequests();
    } catch { toast.error('Failed to update status'); }
  };

  const columns = [
    { header: 'Student', render: (r) => (
      <div>
        <div className="font-bold">{r.student?.name}</div>
        <div className="text-[10px] text-surface-500 uppercase">{r.student?.gender}</div>
      </div>
    )},
    { header: 'Current Room', render: (r) => r.currentRoom ? `${r.currentRoom.roomNumber} (${r.currentRoom.block})` : '—' },
    { header: 'Requested Type', accessor: 'requestedRoomType' },
    { header: 'Reason', render: (r) => (
      <div className="max-w-xs truncate" title={r.reason}>
        {r.reason}
      </div>
    )},
    { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { header: 'Date', render: (r) => new Date(r.createdAt).toLocaleDateString() },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-bold text-surface-100">Room Change Requests</h1>
        <p className="text-surface-400 mt-1">Review student requests for room changes</p>
      </div>

      <div className="animate-fade-in-up">
        <DataTable
          columns={columns}
          data={requests}
          loading={loading}
          emptyMessage="No room change requests"
          actions={(row) => row.status === 'Pending' ? (
            <div className="flex items-center gap-2">
              <button onClick={() => openModal(row, 'Approve')} className="btn-success px-3 py-1.5 text-xs flex items-center gap-1">
                <HiOutlineCheck size={14} /> Approve
              </button>
              <button onClick={() => openModal(row, 'Reject')} className="btn-danger px-3 py-1.5 text-xs flex items-center gap-1">
                <HiOutlineX size={14} /> Reject
              </button>
            </div>
          ) : (
            <div className="text-surface-500 text-[10px] italic">
              {row.status === 'Approved' ? `Assigned: ${row.newRoom?.roomNumber}` : `Reason: ${row.rejectionReason || 'N/A'}`}
            </div>
          )}
        />
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={`${modalType} Request`}>
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-brand-500/5 border border-brand-500/10">
            <p className="text-surface-500 text-xs uppercase font-semibold">Student Details</p>
            <p className="text-surface-100 font-bold mt-1">{selectedReq?.student?.name} ({selectedReq?.student?.gender})</p>
            <p className="text-surface-400 text-xs mt-1">Requested: {selectedReq?.requestedRoomType} Room</p>
            <p className="text-surface-400 text-xs mt-1 italic">Reason: {selectedReq?.reason}</p>
          </div>

          {modalType === 'Approve' ? (
            <FormInput 
              label="Select New Room" 
              type="select" 
              name="newRoomId" 
              value={details.newRoomId} 
              onChange={(e) => setDetails({ ...details, newRoomId: e.target.value })}
              required
              options={availableRooms.map(r => ({ value: r._id, label: `Room ${r.roomNumber} (${r.occupants.length}/${r.capacity})` }))}
              placeholder="Select an available room..."
            />
          ) : (
            <FormInput 
              label="Reason for Rejection" 
              type="textarea" 
              name="rejectionReason" 
              value={details.rejectionReason} 
              onChange={(e) => setDetails({ ...details, rejectionReason: e.target.value })}
              required
              placeholder="Provide a reason for rejection..."
            />
          )}

          <button onClick={handleStatusUpdate} className={`w-full py-3 rounded-xl text-sm font-bold text-white transition-all ${
            modalType === 'Approve' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-600 hover:bg-red-700'
          }`}>
            Confirm {modalType}
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default RoomChanges;
