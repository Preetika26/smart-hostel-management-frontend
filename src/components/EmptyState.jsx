import { HiOutlineInbox } from 'react-icons/hi';

const EmptyState = ({ message = 'No data found', icon: Icon = HiOutlineInbox }) => {
  return (
    <div className="glass-card p-12 flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 rounded-2xl bg-surface-800/50 flex items-center justify-center mb-4">
        <Icon size={32} className="text-surface-500" />
      </div>
      <p className="text-surface-400 text-lg">{message}</p>
    </div>
  );
};

export default EmptyState;
