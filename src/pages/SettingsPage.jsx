import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Key, AlertCircle, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import api from '../services/api';

const SettingsPage = () => {
  const [formData, setFormData] = useState({ currentPin: '', newPin: '', confirmPin: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.newPin !== formData.confirmPin) {
      setStatus({ type: 'error', message: 'New PINs do not match.' });
      return;
    }

    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      await api.post('/account/update-pin', {
        currentPin: formData.currentPin,
        newPin: formData.newPin
      });
      setStatus({ type: 'success', message: 'Transaction PIN updated successfully!' });
      setFormData({ currentPin: '', newPin: '', confirmPin: '' });
    } catch (err) {
      setStatus({ 
        type: 'error', 
        message: err.response?.data || 'Failed to update PIN. Please verify your current PIN.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900">Security Settings</h2>
        <p className="text-gray-500 mt-2">Manage your transaction security and PIN.</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
            <Key size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Change Transaction PIN</h3>
            <p className="text-sm text-gray-500">Secure your payments with a unique PIN.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {status.type === 'success' && (
            <div className="p-4 bg-success/10 text-success rounded-xl flex items-start gap-3 text-sm">
              <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
              <p>{status.message}</p>
            </div>
          )}

          {status.type === 'error' && (
            <div className="p-4 bg-error/10 text-error rounded-xl flex items-start gap-3 text-sm">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <p>{status.message}</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Current PIN (or Password)</label>
            <input
              type="password"
              required
              placeholder="Enter current PIN"
              className="input-field"
              value={formData.currentPin}
              onChange={(e) => setFormData({ ...formData, currentPin: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">New 4-Digit PIN</label>
            <input
              type="password"
              required
              maxLength={4}
              placeholder="Enter 4-digit PIN"
              className="input-field"
              value={formData.newPin}
              onChange={(e) => setFormData({ ...formData, newPin: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm New PIN</label>
            <input
              type="password"
              required
              maxLength={4}
              placeholder="Confirm 4-digit PIN"
              className="input-field"
              value={formData.confirmPin}
              onChange={(e) => setFormData({ ...formData, confirmPin: e.target.value })}
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={loading || !formData.currentPin || !formData.newPin || !formData.confirmPin}
              className="w-full btn-primary py-4 flex items-center justify-center gap-2 text-lg"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} /> Updating...
                </>
              ) : (
                <>
                  Update PIN <ArrowRight size={20} />
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default SettingsPage;
