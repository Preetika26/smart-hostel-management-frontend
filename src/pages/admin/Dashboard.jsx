import { useState, useEffect } from 'react';
import { dashboardAPI, userAPI } from '../../services/api';
import StatsCard from '../../components/StatsCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import {
  HiOutlineOfficeBuilding,
  HiOutlineCurrencyDollar,
  HiOutlineExclamationCircle,
  HiOutlineCalendar,
  HiOutlineClock,
  HiOutlineUsers
} from 'react-icons/hi';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import toast, { Toaster } from 'react-hot-toast';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { labels: { color: '#94a3b8', font: { family: 'Inter' } } }
  }
};

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [occ, fees, comp, att, leaves, usersRes] = await Promise.all([
        dashboardAPI.getOccupancy(),
        dashboardAPI.getFees(),
        dashboardAPI.getComplaints(),
        dashboardAPI.getAttendance(),
        dashboardAPI.getLeaves(),
        userAPI.getAll()
      ]);
      setStats({
        occupancy: occ.data,
        fees: fees.data,
        complaints: comp.data,
        attendance: att.data,
        leaves: leaves.data
      });
      setUsers(usersRes.data);
    } catch (err) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><LoadingSpinner size="lg" /></div>;
  }

  const totalStudents = Array.isArray(users) ? users.filter(u => u.role === 'student').length : 0;
  const totalWardens = Array.isArray(users) ? users.filter(u => u.role === 'warden').length : 0;

  // Chart data
  const complaintChart = {
    labels: ['Pending', 'In Progress', 'Resolved'],
    datasets: [{
      data: [stats.complaints?.pending || 0, stats.complaints?.progress || 0, stats.complaints?.resolved || 0],
      backgroundColor: ['rgba(251,191,36,0.7)', 'rgba(56,189,248,0.7)', 'rgba(52,211,153,0.7)'],
      borderWidth: 0
    }]
  };

  const attendanceChart = {
    labels: ['Present', 'Absent', 'Late'],
    datasets: [{
      label: 'Attendance',
      data: [stats.attendance?.present || 0, stats.attendance?.absent || 0, stats.attendance?.late || 0],
      backgroundColor: ['rgba(52,211,153,0.7)', 'rgba(248,113,113,0.7)', 'rgba(251,191,36,0.7)'],
      borderWidth: 0,
      borderRadius: 8
    }]
  };

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-bold text-surface-100">Admin Dashboard</h1>
        <p className="text-surface-400 mt-1">Overview of your hostel management system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatsCard icon={HiOutlineUsers} label="Students" value={totalStudents} color="brand" className="animate-fade-in-up stagger-1" />
        <StatsCard icon={HiOutlineUsers} label="Wardens" value={totalWardens} color="purple" className="animate-fade-in-up stagger-2" />
        <StatsCard icon={HiOutlineOfficeBuilding} label="Occupied" value={stats.occupancy?.occupied || 0} color="sky" className="animate-fade-in-up stagger-3" />
        <StatsCard icon={HiOutlineOfficeBuilding} label="Available" value={stats.occupancy?.available || 0} color="green" className="animate-fade-in-up stagger-4" />
        <StatsCard icon={HiOutlineCurrencyDollar} label="Fee Collected" value={`₹${stats.fees?.collected || 0}`} color="green" className="animate-fade-in-up stagger-5" />
        <StatsCard icon={HiOutlineCurrencyDollar} label="Fee Pending" value={`₹${stats.fees?.pending || 0}`} color="red" className="animate-fade-in-up stagger-1" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in-up">
        {/* Complaints Chart */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
            <HiOutlineExclamationCircle className="text-brand-400" /> Complaints Overview
          </h3>
          <div className="h-64 flex items-center justify-center">
            <Doughnut data={complaintChart} options={chartOptions} />
          </div>
        </div>

        {/* Attendance Chart */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
            <HiOutlineCalendar className="text-brand-400" /> Attendance Overview
          </h3>
          <div className="h-64">
            <Bar data={attendanceChart} options={{ ...chartOptions, scales: { x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } }, y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } } } }} />
          </div>
        </div>
      </div>

      {/* Leaves + Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in-up">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
            <HiOutlineClock className="text-brand-400" /> Leave Statistics
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-surface-400">Total Leaves</span>
              <span className="text-surface-200 font-semibold">{stats.leaves?.total || 0}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-amber-400">Pending</span>
              <span className="text-surface-200 font-semibold">{stats.leaves?.pending || 0}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-emerald-400">Approved</span>
              <span className="text-surface-200 font-semibold">{stats.leaves?.approved || 0}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-red-400">Rejected</span>
              <span className="text-surface-200 font-semibold">{stats.leaves?.rejected || 0}</span>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-surface-200 mb-4 flex items-center gap-2">
            <HiOutlineOfficeBuilding className="text-brand-400" /> Occupancy Summary
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-surface-400">Total Capacity</span>
              <span className="text-surface-200 font-semibold">{stats.occupancy?.totalCapacity || 0}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sky-400">Occupied</span>
              <span className="text-surface-200 font-semibold">{stats.occupancy?.occupied || 0}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-emerald-400">Available</span>
              <span className="text-surface-200 font-semibold">{stats.occupancy?.available || 0}</span>
            </div>
            <div>
              <div className="flex justify-between text-xs text-surface-400 mb-1">
                <span>Occupancy Rate</span>
                <span>{stats.occupancy?.totalCapacity ? Math.round((stats.occupancy.occupied / stats.occupancy.totalCapacity) * 100) : 0}%</span>
              </div>
              <div className="w-full h-2 bg-surface-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-500 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${stats.occupancy?.totalCapacity ? (stats.occupancy.occupied / stats.occupancy.totalCapacity) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
