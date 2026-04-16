import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="bg-white">
      <nav className="flex items-center justify-between px-10 py-6 border-b border-gray-50">
        <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-full"></div>
          </div>
          NexusBank
        </h1>
        <div className="flex items-center gap-8">
          <Link to="/login" className="font-semibold text-gray-600 hover:text-primary transition-all">Login</Link>
          <Link to="/signup" className="btn-primary">Get Started</Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">
            Modern Wealth Management
          </span>
          <h1 className="text-6xl md:text-7xl font-bold mt-8 mb-6 leading-tight text-gray-900 tracking-tight">
            Banking for the <br />
            <span className="text-primary italic">Next Generation</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Experience seamless digital banking with NEXUS. Manage fixed assets, process transfers instantly,
            and track your wealth with production-grade security and minimal design.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup" className="btn-primary text-lg py-4 px-10 flex items-center gap-2">
              Open Free Account <ArrowRight size={20} />
            </Link>
            <button className="btn-secondary text-lg py-4 px-10">
              View Personal Plans
            </button>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, staggerChildren: 0.2 }}
        >
          {[
            { icon: ShieldCheck, title: "Deep Security", desc: "Military-grade encryption and MFA protocols to keep your funds safe 24/7." },
            { icon: Zap, title: "Flash Transfers", desc: "Send money across the globe in seconds with our optimized blockchain bridge." },
            { icon: Globe, title: "Global Access", desc: "Manage accounts from anywhere in the world with our mobile-first ecosystem." }
          ].map((feature, i) => (
            <motion.div
              key={i}
              className="p-8 rounded-2xl bg-gray-50 text-left hover:bg-white hover:shadow-2xl hover:shadow-primary/5 border border-transparent hover:border-gray-100 transition-all cursor-default"
              whileHover={{ y: -10 }}
            >
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-6">
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="bg-gray-900 py-24 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center relative z-10 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to take control of your finance?</h2>
          <p className="text-gray-400 mb-10 max-w-md">Join over 1M+ users who switched to NEXUS for a better financial life.</p>
          <Link to="/signup" className="btn-primary border-none text-white px-12 py-4">
            Join NEXUS Today
          </Link>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full -translate-y-1/2"></div>
      </div>
    </div>
  );
};

export default LandingPage;
