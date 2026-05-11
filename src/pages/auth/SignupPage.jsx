import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { HiArrowLeft } from 'react-icons/hi';
import FormInput from '../../components/FormInput';
import toast, { Toaster } from 'react-hot-toast';

const SignupPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    gender: 'Male',
    address: '',
    fatherName: '',
    mobileNumber: '',
    alternateMobileNumber: '',
  });
  const [idProof, setIdProof] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setIdProof(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    if (idProof) data.append('idProof', idProof);

    try {
      await signup(data);
      setSuccess(true);
      toast.success('Account created! Awaiting admin verification.');
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Toaster position="top-right" />
        <div className="w-full max-w-md animate-fade-in-up text-center">
          <div className="glass-card p-8">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl text-emerald-500">✓</span>
            </div>
            <h2 className="text-2xl font-bold text-surface-100 mb-2">Account Created!</h2>
            <p className="text-surface-400 mb-6">
              Your account has been created successfully. Please wait for the admin to verify your account before you can log in.
            </p>
            <button
              onClick={() => navigate('/login')}
              className="btn-primary px-8 py-3 text-sm"
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-12 relative overflow-hidden">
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

      <div className="w-full max-w-xl animate-fade-in-up">
        {/* Logo area */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-500 mb-4 shadow-lg shadow-brand-500/25">
            <span className="text-2xl font-bold text-white">SH</span>
          </div>
          <h1 className="text-3xl font-bold gradient-text">Student Registration</h1>
          <p className="text-surface-400 mt-2">Create your student account</p>
        </div>

        {/* Form card */}
        <div className="glass-card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormInput 
                label="Full Name" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                placeholder="Enter full name" 
                required 
              />
              <FormInput 
                label="Email" 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                placeholder="Enter email" 
                required 
              />
              <FormInput 
                label="Password" 
                type="password" 
                name="password" 
                value={formData.password} 
                onChange={handleChange} 
                placeholder="Create password" 
                required 
                minLength={6}
              />
              <FormInput 
                label="Gender" 
                type="select" 
                name="gender" 
                value={formData.gender} 
                onChange={handleChange} 
                required
                options={[
                  { value: 'Male', label: 'Male' },
                  { value: 'Female', label: 'Female' }
                ]} 
              />
              <FormInput 
                label="Father's Name" 
                name="fatherName" 
                value={formData.fatherName} 
                onChange={handleChange} 
                placeholder="Enter father's name" 
                required 
              />
              <FormInput 
                label="Mobile Number" 
                name="mobileNumber" 
                value={formData.mobileNumber} 
                onChange={handleChange} 
                placeholder="Enter mobile number" 
                required 
              />
              <FormInput 
                label="Alternate Mobile" 
                name="alternateMobileNumber" 
                value={formData.alternateMobileNumber} 
                onChange={handleChange} 
                placeholder="Optional" 
              />
              <div>
                <label className="block text-sm font-medium text-surface-300 mb-1.5">Valid ID Proof</label>
                <input 
                  type="file" 
                  onChange={handleFileChange} 
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-800/50 border border-surface-700 text-surface-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-brand-500/10 file:text-brand-400 hover:file:bg-brand-500/20"
                />
              </div>
            </div>

            <div className="col-span-full">
              <label className="block text-sm font-medium text-surface-300 mb-1.5">Address</label>
              <textarea 
                name="address" 
                value={formData.address} 
                onChange={handleChange} 
                placeholder="Enter full address" 
                required 
                className="w-full px-4 py-2.5 rounded-xl bg-surface-800/50 border border-surface-700 text-surface-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all min-h-[100px]"
              />
            </div>

            {/* Info */}
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3">
              <p className="text-xs text-amber-400">
                ⓘ After registration, your account needs to be verified by an admin before you can log in.
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-sm flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* Login link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-surface-400">
              Already have an account?{' '}
              <Link to="/login" className="text-brand-600 hover:text-brand-700 font-medium transition-colors">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
