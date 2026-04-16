import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IndianRupee, Mail, AlertCircle, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import api from '../services/api';

const TransferPage = () => {
  const [formData, setFormData] = useState({ recipientEmail: '', amount: '', pin: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      await api.post('/account/transfer', {
        recipientEmail: formData.recipientEmail,
        amount: parseFloat(formData.amount),
        pin: formData.pin
      });
      setStatus({ type: 'success', message: 'Funds transferred successfully!' });
      setFormData({ recipientEmail: '', amount: '', pin: '' });
    } catch (err) {
      setStatus({ 
        type: 'error', 
        message: err.response?.data || 'Transfer failed. Please check the recipient email and your balance.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900">Transfer Funds</h2>
        <p className="text-gray-500 mt-2">Send money instantly to any NexusBank user worldwide.</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100"
      >
        <AnimatePresence mode="wait">
          {status.type === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 text-center"
            >
              <div className="w-20 h-20 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Payment Successful</h3>
              <p className="text-gray-500 mt-2 mb-8">{status.message}</p>
              <button 
                onClick={() => setStatus({ type: null, message: '' })}
                className="btn-primary"
              >
                Make Another Transfer
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {status.type === 'error' && (
                <div className="p-4 bg-error/10 text-error rounded-xl flex items-start gap-3 text-sm">
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <p>{status.message}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Recipient Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="email"
                    required
                    placeholder="recipient@example.com"
                    className="input-field pl-12"
                    value={formData.recipientEmail}
                    onChange={(e) => setFormData({ ...formData, recipientEmail: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Amount to Send</label>
                <div className="relative">
                  <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="0.00"
                    className="input-field pl-12 text-xl font-bold"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Transaction PIN</label>
                <input
                  type="password"
                  required
                  placeholder="Enter PIN"
                  className="input-field"
                  value={formData.pin}
                  onChange={(e) => setFormData({ ...formData, pin: e.target.value })}
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading || !formData.recipientEmail || !formData.amount || !formData.pin}
                  className="w-full btn-primary py-4 flex items-center justify-center gap-2 text-lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} /> Processing...
                    </>
                  ) : (
                    <>
                      Confirm Transfer <ArrowRight size={20} />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default TransferPage;
