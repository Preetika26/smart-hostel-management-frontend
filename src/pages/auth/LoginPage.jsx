import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { HiOutlineMail, HiOutlineLockClosed, HiArrowLeft } from 'react-icons/hi';
import FormInput from '../../components/FormInput';
import toast, { Toaster } from 'react-hot-toast';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const user = await login(email, password, role);
      toast.success('Login successful!');

      // Redirect based on role
      const roleRoutes = {
        admin: '/admin',
        warden: '/warden',
        student: '/student'
      };
      setTimeout(() => navigate(roleRoutes[user.role] || '/login'), 500);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <Toaster position="top-right" />

      {/* Background decoration */}
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />

      {/* Back to Home Button */}
      <Link 
        to="/" 
        className="absolute top-6 left-6 sm:top-8 sm:left-8 flex items-center gap-2 text-surface-400 hover:text-white transition-colors bg-surface-800/50 p-2 px-4 rounded-xl border border-surface-700 backdrop-blur-sm z-10"
      >
        <HiArrowLeft className="w-5 h-5" />
        <span className="text-sm font-medium">Back to Home</span>
      </Link>

      <div className="w-full max-w-md animate-fade-in-up">
        {/* Logo area */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-500 mb-4 shadow-lg shadow-brand-500/25">
            <span className="text-2xl font-bold text-white">SH</span>
          </div>
          <h1 className="text-3xl font-bold gradient-text">SmartHostel</h1>
          <p className="text-surface-400 mt-2">Sign in to your account</p>
        </div>

        {/* Form card */}
        <div className="glass-card p-8 animate-pulse-glow">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Selection */}
            <div className="flex p-1 bg-surface-900/50 rounded-xl border border-brand-500/10 mb-4">
              {[
                { id: 'student', label: 'Student' },
                { id: 'warden', label: 'Warden' },
                { id: 'admin', label: 'Admin' }
              ].map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`flex-1 py-2 text-xs font-bold capitalize rounded-lg transition-all ${
                    role === r.id 
                      ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/20' 
                      : 'text-surface-400 hover:text-surface-200'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <FormInput 
              label="Email" 
              type="email" 
              name="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="Enter your email" 
              required 
            />

            <FormInput 
              label="Password" 
              type="password" 
              name="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="Enter your password" 
              required 
            />

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-sm flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'Login'
              )}
            </button>
          </form>

          {/* Signup link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-surface-400">
              Don't have an account?{' '}
              <Link to="/signup" className="text-brand-600 hover:text-brand-700 font-medium transition-colors">
                Sign up as Student
              </Link>
            </p>
          </div>
        </div>

        {/* Footer info */}
        <p className="text-center text-xs text-surface-500 mt-6">
          Admin & Warden accounts are managed by the administrator
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
