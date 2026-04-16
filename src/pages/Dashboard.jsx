import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PlusCircle, MinusCircle, Wallet, ArrowUpRight, ArrowDownLeft, Clock, RefreshCcw } from 'lucide-react';
import api from '../services/api';
import ActionModal from '../components/ActionModal';

const Dashboard = () => {
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalType, setModalType] = useState(null); // 'DEPOSIT' or 'WITHDRAW'

  const fetchData = async () => {
    try {
      setLoading(true);
      const [accRes, transRes] = await Promise.all([
        api.get('/account'),
        api.get('/transactions')
      ]);
      setAccount(accRes.data);
      setTransactions(transRes.data.slice(0, 5)); // Recent 5
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading && !account) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-48 bg-gray-200 rounded-3xl w-full"></div>
        <div className="h-64 bg-gray-200 rounded-3xl w-full"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Balance Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-primary text-white p-10 rounded-[32px] relative overflow-hidden shadow-2xl shadow-primary/20"
      >
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <p className="text-primary-light font-medium mb-1">Total Available Balance</p>
            <h1 className="text-5xl font-bold tracking-tight">₹{account?.balance?.toLocaleString('en-IN') || '0'}.00</h1>
            <div className="flex gap-4 mt-6">
              <span className="bg-white/10 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md">
                {account?.accountType === 'SAVINGS' ? 'Savings Account' : 'Checking Account'}
              </span>
              <span className="bg-white/10 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md">
                Active Member
              </span>
            </div>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <button 
              onClick={() => setModalType('DEPOSIT')}
              className="flex-1 md:flex-none bg-white text-primary px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-all shadow-lg"
            >
              <PlusCircle size={20} /> Deposit
            </button>
            <button 
              onClick={() => setModalType('WITHDRAW')}
              className="flex-1 md:flex-none bg-primary-dark text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all border border-white/10"
            >
              <MinusCircle size={20} /> Withdraw
            </button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-dark rounded-full -translate-x-1/2 translate-y-1/2 blur-2xl"></div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Transactions */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
            <button onClick={fetchData} className="text-primary hover:text-primary-dark transition-all">
                <RefreshCcw size={18} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
          <div className="card divide-y divide-gray-50 p-2">
            {transactions.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                    <Clock size={40} className="mx-auto mb-3 opacity-20" />
                    No transactions yet
                </div>
            ) : (
                transactions.map((t) => (
                    <div key={t.id} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-all rounded-xl">
                    <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            t.type === 'DEPOSIT' || (t.type === 'TRANSFER' && t.amount > 0) 
                              ? 'bg-success/10 text-success' 
                              : 'bg-error/10 text-error'
                        }`}>
                            {t.type === 'DEPOSIT' || (t.type === 'TRANSFER' && t.amount > 0)  ? <ArrowDownLeft size={24} /> : <ArrowUpRight size={24} />}
                        </div>
                        <div>
                        <p className="font-bold text-gray-900">
                          {t.description || (
                            t.type === 'TRANSFER' 
                              ? (t.amount > 0 ? 'Money Received' : 'Money Sent')
                              : (t.type === 'DEPOSIT' ? 'Cash Deposit' : 'Cash Withdrawal')
                          )}
                        </p>
                        <p className="text-xs text-gray-500">{new Date(t.date).toLocaleDateString()} • {new Date(t.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                    </div>
                    <p className={`font-bold text-lg ${t.type === 'DEPOSIT' || (t.type === 'TRANSFER' && t.amount > 0) ? 'text-success' : 'text-error'}`}>
                        {t.type === 'DEPOSIT' || (t.type === 'TRANSFER' && t.amount > 0) ? '+' : '-'}₹{Math.abs(t.amount).toLocaleString('en-IN')}
                    </p>
                    </div>
                ))
            )}
          </div>
        </div>

        {/* Quick Insights */}
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900 px-2">Insights</h2>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group">
                <div className="relative z-10">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                        <Wallet size={24} />
                    </div>
                    <p className="text-gray-500 text-sm font-medium">Spending Limit</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-1">₹{account?.accountType === 'CHECKING' ? '5,000' : '0'}</h3>
                    <p className="text-xs text-gray-400 mt-2">Available overdraft limit</p>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/5 rounded-full group-hover:scale-150 transition-all duration-700"></div>
            </div>
        </div>
      </div>

      <ActionModal 
        isOpen={!!modalType} 
        onClose={() => setModalType(null)} 
        type={modalType} 
        onSuccess={() => {
            setModalType(null);
            fetchData();
        }}
      />
    </div>
  );
};

export default Dashboard;
