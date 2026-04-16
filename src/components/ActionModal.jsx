import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle, CheckCircle2, IndianRupee, Loader2 } from 'lucide-react';
import api from '../services/api';

const ActionModal = ({ isOpen, onClose, type, onSuccess }) => {
  const [amount, setAmount] = useState('');
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const endpoint = type === 'DEPOSIT' ? '/account/deposit' : '/account/withdraw';
      await api.post(endpoint, { 
        amount: parseFloat(amount),
        pin: pin
      });
      setSuccess(true);
      setTimeout(() => {
        onSuccess();
        setSuccess(false);
        setAmount('');
        setPin('');
      }, 2000);
    } catch (err) {
      const serverError = typeof err.response?.data === 'string' ? err.response.data : null;
      setError(serverError || 'Transaction failed. Please check your balance and account rules.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl relative overflow-hidden"
      >
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-900">
              {type === 'DEPOSIT' ? 'Add Funds' : 'Withdraw Funds'}
            </h3>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-all">
              <X size={20} className="text-gray-400" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {success ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-20 h-20 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h4 className="text-2xl font-bold text-gray-900">Success!</h4>
                <p className="text-gray-500 mt-2">Your transaction has been processed successfully.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="p-4 bg-error/10 text-error rounded-xl flex items-start gap-3 text-sm">
                    <AlertCircle size={18} className="shrink-0 mt-0.5" />
                    <p>{error}</p>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Enter Amount</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="number"
                      required
                      min="1"
                      step="1"
                      placeholder="0.00"
                      className="input-field pl-12 text-2xl font-bold"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-3 p-1">
                    {type === 'DEPOSIT' 
                      ? 'Funds will be added to your balance immediately.' 
                      : 'Please ensure you meet the minimum balance or overdraft requirements.'}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Transaction PIN</label>
                  <input
                    type="password"
                    required
                    placeholder="Enter PIN"
                    className="input-field"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading || !amount || !pin}
                    className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                    type === 'DEPOSIT' ? 'btn-primary' : 'bg-gray-900 text-white hover:bg-black shadow-lg shadow-gray-200'
                  } disabled:opacity-50`}
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} /> Processing...
                    </>
                  ) : (
                    `Process ${type === 'DEPOSIT' ? 'Deposit' : 'Withdrawal'}`
                  )}
                </button>
              </div>
            </form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default ActionModal;
