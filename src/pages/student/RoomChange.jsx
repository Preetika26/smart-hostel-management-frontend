import { useState, useEffect } from 'react';
import { roomChangeAPI as api, userAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import FormInput from '../../components/FormInput';
import toast, { Toaster } from 'react-hot-toast';

const RoomChange = () => {
  const { user: authUser } = useAuth();
  const [student, setStudent] = useState(null);
  const [form, setForm] = useState({ requestedRoomType: 'Single', reason: '' });
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { 
    fetchRequests();
    fetchStudent();
  }, []);

  const fetchStudent = async () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem('user'));
      const res = await userAPI.getById(storedUser.id);
      setStudent(res.data);
    } catch { console.error('Failed to fetch student profile'); }
  };

  const fetchRequests = async () => {
    try {
      const res = await api.getAll();
      setRequests(res.data.requests || []);
      // If any request is approved, refresh student profile to show new room
      fetchStudent();
    } catch { console.error('Failed to fetch requests'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.request(form);
      toast.success('Room change request submitted');
      setForm({ ...form, reason: '' });
      fetchRequests();
    } catch (err) { 
      toast.error(err.response?.data?.message || 'Failed to submit request'); 
    }
    finally { setLoading(false); }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Toaster position="top-right" />
      <div className="animate-fade-in-up text-center">
        <h1 className="text-2xl font-bold text-surface-100">Room Change Request</h1>
        <p className="text-surface-400 mt-1">Apply for a room type change</p>
      </div>

      <div className="glass-card p-8 animate-fade-in-up">
        {!student?.room ? (
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-center">
            <p className="text-amber-400">You must be assigned to a room before you can request a change.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="p-4 rounded-xl bg-brand-500/5 border border-brand-500/10 mb-6">
              <p className="text-surface-500 text-xs uppercase tracking-wider font-semibold">Current Room</p>
              <p className="text-surface-100 text-lg font-bold mt-1">
                Room {student.room.roomNumber} ({student.room.type} - {student.room.block})
              </p>
            </div>
            <FormInput 
              label="Requested Room Type" 
              type="select" 
              name="requestedRoomType" 
              value={form.requestedRoomType} 
              onChange={(e) => setForm({ ...form, requestedRoomType: e.target.value })} 
              required
              options={[
                { value: 'Single', label: 'Single' },
                { value: 'Double', label: 'Double' },
                { value: 'Triple', label: 'Triple' }
              ]} 
            />
          <FormInput 
            label="Reason for Change" 
            type="textarea" 
            name="reason" 
            value={form.reason} 
            onChange={(e) => setForm({ ...form, reason: e.target.value })} 
            required 
            rows={5}
          />
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-sm font-semibold">
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        )}
      </div>

      <div className="glass-card p-8 animate-fade-in-up stagger-2">
        <h3 className="text-xl font-bold text-surface-100 mb-6">Request History</h3>
        <div className="space-y-4">
          {requests.map((req) => (
            <div key={req._id} className="p-5 rounded-2xl bg-surface-800/40 border border-surface-700/50 backdrop-blur-sm transition-all hover:bg-surface-800/60">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-surface-100 font-bold text-lg">{req.requestedRoomType} Room Request</h4>
                  <p className="text-surface-500 text-[10px] mt-1">{new Date(req.createdAt).toLocaleString()}</p>
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                  req.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' :
                  req.status === 'Pending' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                  'bg-red-500/10 text-red-500 border border-red-500/20'
                }`}>
                  {req.status}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex gap-3 items-start">
                  <div className="w-1 h-full bg-brand-500 rounded-full" />
                  <p className="text-surface-300 text-sm italic">"{req.reason}"</p>
                </div>

                {req.status === 'Approved' && req.newRoom && (
                  <div className="mt-4 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                      <span className="text-xl font-bold">✓</span>
                    </div>
                    <div>
                      <p className="text-emerald-500 text-xs font-black uppercase tracking-tighter">Assigned Room</p>
                      <p className="text-surface-100 font-bold text-lg">
                        Room {req.newRoom.roomNumber} <span className="text-surface-400 text-sm font-normal">({req.newRoom.block})</span>
                      </p>
                    </div>
                  </div>
                )}

                {req.status === 'Rejected' && req.rejectionReason && (
                  <div className="mt-4 p-4 rounded-xl bg-red-500/5 border border-red-500/20 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-500">
                      <span className="text-xl font-bold">!</span>
                    </div>
                    <div>
                      <p className="text-red-500 text-xs font-black uppercase tracking-tighter">Rejection Reason</p>
                      <p className="text-surface-200 text-sm italic">"{req.rejectionReason}"</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          {requests.length === 0 && (
            <div className="text-center py-12 px-4 rounded-2xl bg-surface-800/20 border border-dashed border-surface-700">
              <p className="text-surface-500 text-sm">No room change requests found in your history.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoomChange;
