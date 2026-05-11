import { useState, useEffect } from 'react';
import { userAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import toast, { Toaster } from 'react-hot-toast';
import { HiOutlineCheck, HiOutlineTrash, HiOutlineEye } from 'react-icons/hi';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewModal, setViewModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      const res = await userAPI.getAll();
      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch { toast.error('Failed to load users'); }
    finally { setLoading(false); }
  };

  const handleVerify = async (id) => {
    try {
      await userAPI.verify(id);
      toast.success('Student verified');
      fetchUsers();
    } catch { toast.error('Failed to verify'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      await userAPI.delete(id);
      toast.success('User deleted');
      fetchUsers();
    } catch { toast.error('Failed to delete'); }
  };

  const openView = (user) => {
    setSelectedUser(user);
    setViewModal(true);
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
    { header: 'Role', render: (row) => <StatusBadge status={row.role} /> },
    { header: 'Status', render: (row) => <StatusBadge status={row.isVerified ? 'Verified' : 'Unverified'} /> },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />

      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-bold text-surface-100">User Management</h1>
        <p className="text-surface-400 mt-1">Manage all users in the system</p>
      </div>

      <div className="animate-fade-in-up">
        <DataTable
          columns={columns}
          data={users}
          loading={loading}
          emptyMessage="No users found"
          actions={(row) => (
            <div className="flex items-center gap-2">
              {row.role === 'student' && !row.isVerified && (
                <button onClick={() => handleVerify(row._id)} className="btn-success px-3 py-1.5 text-xs flex items-center gap-1">
                  <HiOutlineCheck size={14} /> Verify
                </button>
              )}
              <button onClick={() => openView(row)} className="bg-surface-800 text-surface-300 hover:text-white px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 transition-colors">
                <HiOutlineEye size={14} /> View
              </button>
              <button onClick={() => handleDelete(row._id)} className="btn-danger px-3 py-1.5 text-xs flex items-center gap-1">
                <HiOutlineTrash size={14} /> Delete
              </button>
            </div>
          )}
        />
      </div>

      {/* View Details Modal */}
      <Modal isOpen={viewModal} onClose={() => setViewModal(false)} title="User Details">
        {selectedUser && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 pb-6 border-b border-surface-700/50">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                {selectedUser.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="text-xl font-bold text-surface-100">{selectedUser.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <StatusBadge status={selectedUser.role} />
                  <StatusBadge status={selectedUser.isVerified ? 'Verified' : 'Unverified'} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-surface-500 uppercase tracking-wider mb-1">Email Address</p>
                <p className="text-sm text-surface-200">{selectedUser.email}</p>
              </div>
              <div>
                <p className="text-xs text-surface-500 uppercase tracking-wider mb-1">Gender</p>
                <p className="text-sm text-surface-200">{selectedUser.gender}</p>
              </div>
              <div>
                <p className="text-xs text-surface-500 uppercase tracking-wider mb-1">Mobile Number</p>
                <p className="text-sm text-surface-200">{selectedUser.mobileNumber || 'N/A'}</p>
              </div>
              {selectedUser.role === 'student' && (
                <div>
                  <p className="text-xs text-surface-500 uppercase tracking-wider mb-1">Alternate Mobile</p>
                  <p className="text-sm text-surface-200">{selectedUser.alternateMobileNumber || 'N/A'}</p>
                </div>
              )}
              {selectedUser.role === 'student' && (
                <div className="col-span-2">
                  <p className="text-xs text-surface-500 uppercase tracking-wider mb-1">Father's Name</p>
                  <p className="text-sm text-surface-200">{selectedUser.fatherName || 'N/A'}</p>
                </div>
              )}
              <div className="col-span-2">
                <p className="text-xs text-surface-500 uppercase tracking-wider mb-1">Address</p>
                <p className="text-sm text-surface-200 whitespace-pre-wrap">{selectedUser.address || 'N/A'}</p>
              </div>
            </div>

            {selectedUser.idProof && (
              <div className="pt-6 border-t border-surface-700/50">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-surface-500 uppercase tracking-wider">Identity Proof</p>
                  <a 
                    href={`http://localhost:5000/${selectedUser.idProof.replace(/\\/g, '/').replace(/^\/+/, '')}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-brand-400 hover:text-brand-300 text-xs font-medium"
                  >
                    Open in New Tab
                  </a>
                </div>
                <div className="rounded-xl overflow-hidden border border-surface-700/50 bg-surface-900/50">
                  {selectedUser.idProof.toLowerCase().endsWith('.pdf') ? (
                    <iframe 
                      src={`http://localhost:5000/${selectedUser.idProof.replace(/\\/g, '/').replace(/^\/+/, '')}`} 
                      className="w-full h-96" 
                      title="ID Proof"
                    />
                  ) : (
                    <img 
                      src={`http://localhost:5000/${selectedUser.idProof.replace(/\\/g, '/').replace(/^\/+/, '')}`} 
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

export default Users;
