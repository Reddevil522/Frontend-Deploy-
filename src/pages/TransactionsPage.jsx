import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ArrowUpRight, ArrowDownLeft, Download } from 'lucide-react';
import api from '../services/api';

const TransactionsPage = () => {
    const [transactions, setTransactions] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('ALL');

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const res = await api.get('/transactions');
                setTransactions(res.data);
                setFiltered(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchTransactions();
    }, []);

    useEffect(() => {
        let result = transactions;
        if (typeFilter !== 'ALL') {
            result = result.filter(t => t.type === typeFilter);
        }
        if (search) {
            result = result.filter(t => 
                t.amount.toString().includes(search) || 
                t.type.toLowerCase().includes(search.toLowerCase()) ||
                (t.description && t.description.toLowerCase().includes(search.toLowerCase()))
            );
        }
        setFiltered(result);
    }, [search, typeFilter, transactions]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Transaction History</h2>
                    <p className="text-gray-500 mt-1">View and manage all your banking activity</p>
                </div>
                <button className="btn-secondary flex items-center gap-2 self-start md:self-auto">
                    <Download size={18} /> Export CSV
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by amount, type, or recipient..."
                        className="input-field pl-12"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="relative">
                    <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <select
                        className="input-field pl-12 bg-white appearance-none"
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                    >
                        <option value="ALL">All Transactions</option>
                        <option value="DEPOSIT">Deposits Only</option>
                        <option value="WITHDRAW">Withdrawals Only</option>
                        <option value="TRANSFER">Transfers Only</option>
                    </select>
                </div>
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50">
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date & Time</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Transaction Details</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                Array(5).fill(0).map((_, i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan="4" className="px-6 py-6"><div className="h-4 bg-gray-100 rounded w-full"></div></td>
                                    </tr>
                                ))
                            ) : filtered.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                                        No transactions found matching your criteria.
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((t) => (
                                    <tr key={t.id} className="hover:bg-gray-50/50 transition-all group">
                                        <td className="px-6 py-5">
                                            <p className="font-semibold text-gray-900">
                                                {new Date(t.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                            </p>
                                            <p className="text-xs text-gray-400">
                                                {new Date(t.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </p>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-success/10 text-success">
                                                <div className="w-1.5 h-1.5 rounded-full bg-success"></div>
                                                Completed
                                            </span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                                    t.type === 'DEPOSIT' || (t.type === 'TRANSFER' && t.amount > 0) 
                                                      ? 'bg-success/10 text-success' 
                                                      : 'bg-error/10 text-error'
                                                }`}>
                                                    {t.type === 'DEPOSIT' || (t.type === 'TRANSFER' && t.amount > 0) ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                                                </div>
                                                <span className="font-medium text-gray-700">
                                                  {t.description || (
                                                    t.type === 'TRANSFER' 
                                                      ? (t.amount > 0 ? 'Money Received' : 'Money Sent')
                                                      : (t.type === 'DEPOSIT' ? 'Deposit' : 'Withdrawal')
                                                  )}
                                                </span>
                                            </div>
                                        </td>
                                        <td className={`px-6 py-5 text-right font-bold text-lg ${
                                            t.type === 'DEPOSIT' || (t.type === 'TRANSFER' && t.amount > 0) ? 'text-success' : 'text-error'
                                        }`}>
                                            {t.type === 'DEPOSIT' || (t.type === 'TRANSFER' && t.amount > 0) ? '+' : '-'}₹{Math.abs(t.amount).toLocaleString('en-IN')}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
};

export default TransactionsPage;
