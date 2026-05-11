import { useState, useEffect } from 'react';
import { feeAPI } from '../../services/api';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import toast, { Toaster } from 'react-hot-toast';

const Fees = () => {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchFees(); }, []);

  const fetchFees = async () => {
    try {
      const res = await feeAPI.getMyFees();
      setFees(res.data || []);
    } catch { toast.error('Failed to load your fees'); }
    finally { setLoading(false); }
  };

  const handlePay = async (id) => {
    try {
      await feeAPI.payFee(id);
      toast.success('Payment successful');
      fetchFees();
    } catch (err) { toast.error(err.response?.data?.message || 'Payment failed'); }
  };

  const columns = [
    { header: 'Amount', render: (r) => `₹${r.amount}` },
    { header: 'Fine', render: (r) => r.fine ? `₹${r.fine}` : '₹0' },
    { header: 'Due Date', render: (r) => new Date(r.dueDate).toLocaleDateString() },
    { header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { header: 'Paid At', render: (r) => r.paidAt ? new Date(r.paidAt).toLocaleDateString() : '—' },
  ];

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-bold text-surface-100">My Fees</h1>
        <p className="text-surface-400 mt-1">View and pay your hostel fees</p>
      </div>

      <div className="animate-fade-in-up">
        <DataTable
          columns={columns}
          data={fees}
          loading={loading}
          emptyMessage="No fee records found"
          actions={(row) => row.status === 'Pending' ? (
            <button onClick={() => handlePay(row._id)} className="btn-primary px-4 py-1.5 text-xs">
              Pay Now
            </button>
          ) : null}
        />
      </div>
    </div>
  );
};

export default Fees;
