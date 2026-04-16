import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Lock, CheckCircle2, ArrowRight, ArrowLeft, PiggyBank, CreditCard, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    accountType: 'SAVINGS'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      await signup(formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data || 'Failed to create account');
      setStep(1); // Go back to fix info
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary px-6">
      <div className="max-w-xl w-full">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold text-primary mb-6">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
            NexusBank
          </Link>
          <h2 className="text-3xl font-bold text-gray-900">Create Private Account</h2>
          
          <div className="flex items-center justify-center gap-4 mt-6">
            {[1, 2].map((i) => (
              <div key={i} className={`h-1.5 w-12 rounded-full transition-all ${step >= i ? 'bg-primary' : 'bg-gray-200'}`} />
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 min-h-[400px] flex flex-col">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-5 flex-1"
              >
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5 px-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="input-field pl-12"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5 px-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="input-field pl-12"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5 px-1">Security Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="input-field pl-12"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                  </div>
                </div>

                <button
                  disabled={!formData.name || !formData.email || !formData.password}
                  onClick={handleNext}
                  className="w-full btn-primary py-4 mt-6 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue <ArrowRight size={20} />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 flex-1"
              >
                <div className="grid grid-cols-1 gap-4">
                  <div 
                    onClick={() => setFormData({...formData, accountType: 'SAVINGS'})}
                    className={`p-5 rounded-xl border-2 cursor-pointer transition-all ${
                      formData.accountType === 'SAVINGS' 
                      ? 'border-primary bg-primary/5' 
                      : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-lg ${formData.accountType === 'SAVINGS' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500'}`}>
                        <PiggyBank size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">Savings Account</h4>
                        <p className="text-sm text-gray-500">Min. balance: ₹1,000 required</p>
                      </div>
                    </div>
                  </div>

                  <div 
                    onClick={() => setFormData({...formData, accountType: 'CHECKING'})}
                    className={`p-5 rounded-xl border-2 cursor-pointer transition-all ${
                      formData.accountType === 'CHECKING' 
                      ? 'border-primary bg-primary/5' 
                      : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-lg ${formData.accountType === 'CHECKING' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500'}`}>
                        <CreditCard size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">Checking Account</h4>
                        <p className="text-sm text-gray-500">Overdraft limit: ₹5,000</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <button onClick={handleBack} className="btn-secondary flex-1 py-4 flex items-center justify-center gap-2 text-gray-600">
                    <ArrowLeft size={18} /> Back
                  </button>
                  <button 
                    disabled={loading}
                    onClick={handleSubmit} 
                    className="btn-primary flex-1 py-4 flex items-center justify-center gap-2"
                  >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : 'Create Account'}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-center text-sm text-gray-500 mt-8">
            Already have an account? {' '}
            <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
