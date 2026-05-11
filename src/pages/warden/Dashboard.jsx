import { useState, useEffect } from 'react';
import { leaveAPI, complaintAPI, roomChangeAPI } from '../../services/api';
import StatsCard from '../../components/StatsCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { HiOutlineClock, HiOutlineExclamationCircle, HiOutlineSwitchHorizontal, HiOutlineClipboardList } from 'react-icons/hi';
import toast, { Toaster } from 'react-hot-toast';

const WardenDashboard = () => {
  const [stats, setStats] = useState({ pendingLeaves: 0, pendingComplaints: 0, pendingRoomChanges: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchStats(); }, []);

  const fetchStats = async () => {
    try {
      const [leaves, complaints, roomChanges] = await Promise.all([
        leaveAPI.getAllLeaves(),
        complaintAPI.getAll(),
        roomChangeAPI.getAll()
      ]);
      const lArr = Array.isArray(leaves.data) ? leaves.data : [];
      const cArr = Array.isArray(complaints.data) ? complaints.data : [];
      const rcArr = roomChanges.data?.requests || [];
      setStats({
        pendingLeaves: lArr.filter(l => l.status === 'Pending').length,
        totalLeaves: lArr.length,
        pendingComplaints: cArr.filter(c => c.status === 'Pending').length,
        totalComplaints: cArr.length,
        pendingRoomChanges: rcArr.filter(r => r.status === 'Pending').length,
        totalRoomChanges: rcArr.length
      });
    } catch { toast.error('Failed to load dashboard'); }
    finally { setLoading(false); }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><LoadingSpinner size="lg" /></div>;

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-bold text-surface-100">Warden Dashboard</h1>
        <p className="text-surface-400 mt-1">Your pending actions overview</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatsCard icon={HiOutlineClock} label="Pending Leaves" value={stats.pendingLeaves} color="amber" className="animate-fade-in-up stagger-1" />
        <StatsCard icon={HiOutlineExclamationCircle} label="Pending Complaints" value={stats.pendingComplaints} color="red" className="animate-fade-in-up stagger-2" />
        <StatsCard icon={HiOutlineSwitchHorizontal} label="Pending Room Changes" value={stats.pendingRoomChanges} color="purple" className="animate-fade-in-up stagger-3" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard icon={HiOutlineClock} label="Total Leaves" value={stats.totalLeaves} color="brand" className="animate-fade-in-up stagger-4" />
        <StatsCard icon={HiOutlineExclamationCircle} label="Total Complaints" value={stats.totalComplaints} color="sky" className="animate-fade-in-up stagger-5" />
        <StatsCard icon={HiOutlineClipboardList} label="Total Room Changes" value={stats.totalRoomChanges} color="green" className="animate-fade-in-up stagger-1" />
      </div>
    </div>
  );
};

export default WardenDashboard;
