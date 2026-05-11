import { NavLink } from 'react-router-dom';
import { HiX } from 'react-icons/hi';
import {
  HiOutlineHome,
  HiOutlineUsers,
  HiOutlineOfficeBuilding,
  HiOutlineCurrencyDollar,
  HiOutlineExclamationCircle,
  HiOutlineDocumentText,
  HiOutlineShieldCheck,
  HiOutlineUserAdd,
  HiOutlineClipboardList,
  HiOutlineClock,
  HiOutlineSwitchHorizontal,
  HiOutlineCalendar,
  HiOutlineLogout
} from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';

// Navigation items by role
const navItems = {
  admin: [
    { label: 'Dashboard', path: '/admin', icon: HiOutlineHome, end: true },
    { label: 'Users', path: '/admin/users', icon: HiOutlineUsers },
    { label: 'Wardens', path: '/admin/wardens', icon: HiOutlineUserAdd },
    { label: 'Rooms', path: '/admin/rooms', icon: HiOutlineOfficeBuilding },
    { label: 'Fees', path: '/admin/fees', icon: HiOutlineCurrencyDollar },
    { label: 'Complaints', path: '/admin/complaints', icon: HiOutlineExclamationCircle },
    { label: 'Notices', path: '/admin/notices', icon: HiOutlineDocumentText },
    { label: 'Discipline', path: '/admin/discipline', icon: HiOutlineShieldCheck },
  ],
  warden: [
    { label: 'Dashboard', path: '/warden', icon: HiOutlineHome, end: true },
    { label: 'Attendance', path: '/warden/attendance', icon: HiOutlineClipboardList },
    { label: 'Leaves', path: '/warden/leaves', icon: HiOutlineClock },
    { label: 'Room Allocation', path: '/warden/room-allocation', icon: HiOutlineOfficeBuilding },
    { label: 'Complaints', path: '/warden/complaints', icon: HiOutlineExclamationCircle },
    { label: 'Discipline', path: '/warden/discipline', icon: HiOutlineShieldCheck },
    { label: 'Notices', path: '/warden/notices', icon: HiOutlineDocumentText },
    { label: 'Room Changes', path: '/warden/room-changes', icon: HiOutlineSwitchHorizontal },
  ],
  student: [
    { label: 'Dashboard', path: '/student', icon: HiOutlineHome, end: true },
    { label: 'My Fees', path: '/student/fees', icon: HiOutlineCurrencyDollar },
    { label: 'My Leaves', path: '/student/leaves', icon: HiOutlineClock },
    { label: 'My Attendance', path: '/student/attendance', icon: HiOutlineCalendar },
    { label: 'Complaints', path: '/student/complaints', icon: HiOutlineExclamationCircle },
    { label: 'Notices', path: '/student/notices', icon: HiOutlineDocumentText },
    { label: 'Discipline', path: '/student/discipline', icon: HiOutlineShieldCheck },
    { label: 'Room Change', path: '/student/room-change', icon: HiOutlineSwitchHorizontal },
  ]
};

const Sidebar = ({ role, isOpen, onClose }) => {
  const { logout } = useAuth();
  const items = navItems[role] || [];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 sidebar-gradient border-r border-brand-500/10 z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto flex flex-col`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-brand-500/10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold gradient-text">SmartHostel</h1>
              <p className="text-xs text-surface-400 mt-1 capitalize">{role} Panel</p>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden text-surface-400 hover:text-surface-100 transition-colors"
            >
              <HiX size={20} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                ${isActive
                  ? 'sidebar-item-active'
                  : 'text-surface-400 hover:text-surface-100 hover:bg-brand-500/5'
                }`
              }
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-brand-500/10">
          <button
            onClick={logout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
              text-red-500 hover:text-red-600 hover:bg-red-500/10 w-full transition-all duration-200"
          >
            <HiOutlineLogout size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
