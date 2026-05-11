import { useState, useEffect } from 'react';
import { feeAPI, attendanceAPI, leaveAPI, userAPI } from '../../services/api';
import StatsCard from '../../components/StatsCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { HiOutlineCurrencyDollar, HiOutlineCalendar, HiOutlineClock } from 'react-icons/hi';
import toast, { Toaster } from 'react-hot-toast';

const StudentDashboard = () => {
  const [data, setData] = useState({ fees: [], attendance: [], leaves: [] });
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem('user'));
      const [feesRes, attRes, leavesRes, userRes] = await Promise.all([
        feeAPI.getMyFees(),
        attendanceAPI.getMyAttendance(),
        leaveAPI.getMyLeaves(),
        userAPI.getById(storedUser.id)
      ]);
      setData({
        fees: feesRes.data || [],
        attendance: attRes.data || [],
        leaves: leavesRes.data || []
      });
      setStudent(userRes.data);
    } catch { toast.error('Failed to load dashboard data'); }
    finally { setLoading(false); }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><LoadingSpinner size="lg" /></div>;

  const pendingFees = data.fees.filter(f => f.status === 'Pending').length;
  const attendanceRate = data.attendance.length ? 
    Math.round((data.attendance.filter(a => a.status === 'Present').length / data.attendance.length) * 100) : 0;
  const pendingLeaves = data.leaves.filter(l => l.status === 'Pending').length;

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-bold text-surface-100">Welcome to Student Dashboard</h1>
        <p className="text-surface-400 mt-1">Overview of your hostel records</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard icon={HiOutlineCurrencyDollar} label="Pending Fees" value={pendingFees} color="amber" className="animate-fade-in-up stagger-1" />
        <StatsCard icon={HiOutlineCalendar} label="Attendance Rate" value={`${attendanceRate}%`} color="brand" className="animate-fade-in-up stagger-2" />
        <StatsCard icon={HiOutlineClock} label="Pending Leaves" value={pendingLeaves} color="sky" className="animate-fade-in-up stagger-3" />
      </div>

      {/* Room Details Section */}
      <div className="animate-fade-in-up stagger-4">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-surface-200 mb-4">My Room Details</h3>
          {student?.room ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-surface-500 text-xs uppercase tracking-wider font-semibold">Room Number</p>
                <p className="text-surface-100 text-xl font-bold mt-1">{student.room.roomNumber}</p>
              </div>
              <div>
                <p className="text-surface-500 text-xs uppercase tracking-wider font-semibold">Block / Gender</p>
                <p className="text-surface-100 text-xl font-bold mt-1">{student.room.block}</p>
              </div>
              <div>
                <p className="text-surface-500 text-xs uppercase tracking-wider font-semibold">Room Type</p>
                <p className="text-surface-100 text-xl font-bold mt-1">{student.room.type}</p>
              </div>
              <div>
                <p className="text-surface-500 text-xs uppercase tracking-wider font-semibold">Occupants</p>
                <p className="text-surface-100 text-sm mt-1">
                  {student.room.occupants?.length > 0 
                    ? student.room.occupants.map(o => o.name || o).join(', ') 
                    : 'No roommates'}
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-brand-500/10 border border-brand-500/20 rounded-xl p-4 text-center">
              <p className="text-brand-400">No room assigned yet. Please contact the warden.</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in-up">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-surface-200 mb-4">Recent Attendance</h3>
          <div className="space-y-3">
            {data.attendance.slice(0, 5).map((a, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-brand-500/10 last:border-0">
                <span className="text-surface-400 text-sm">{new Date(a.date).toLocaleDateString()}</span>
                <span className={`text-xs font-semibold px-2 py-1 rounded ${
                  a.status === 'Present' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                }`}>{a.status}</span>
              </div>
            ))}
            {data.attendance.length === 0 && <p className="text-surface-500 text-sm">No attendance records yet.</p>}
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-surface-200 mb-4">Recent Leaves</h3>
          <div className="space-y-3">
            {data.leaves.slice(0, 5).map((l, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-brand-500/10 last:border-0">
                <div className="flex flex-col">
                  <span className="text-surface-100 text-sm">{l.reason}</span>
                  <span className="text-surface-500 text-xs">{new Date(l.fromDate).toLocaleDateString()} - {new Date(l.toDate).toLocaleDateString()}</span>
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded ${
                  l.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-400' : 
                  l.status === 'Pending' ? 'bg-amber-500/10 text-amber-400' : 'bg-red-500/10 text-red-400'
                }`}>{l.status}</span>
              </div>
            ))}
            {data.leaves.length === 0 && <p className="text-surface-500 text-sm">No leave history yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
