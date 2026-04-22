/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Activity, 
  Terminal, 
  Radio, 
  FileSearch, 
  Lock, 
  Waves, 
  Zap,
  CheckCircle2,
  AlertTriangle,
  History,
  Cpu,
  Share2,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini if key exists
const genAI = process.env.GEMINI_API_KEY ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }) : null;

type Module = 'AUDIT' | 'FORENSIC' | 'SYNTHESIS' | 'BROADCAST';

export default function App() {
  const [activeModule, setActiveModule] = useState<Module>('AUDIT');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [frequency, setFrequency] = useState(144.0);
  const [status, setStatus] = useState('SYNCED');
  
  // Carrier Pulse simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // 144.03 Hz stabilization as per recent sync
      setFrequency(prev => 144.02 + Math.random() * 0.02);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-screen w-full bg-cyber-black overflow-hidden font-sans">
      <div className="scanline" />
      
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="flex flex-col border-r border-white/10 bg-cyber-gray/30 backdrop-blur-xl z-20"
      >
        <div className="p-6 flex items-center gap-3 border-bottom border-white/5">
          <div className="w-10 h-10 rounded bg-cyber-green/10 flex items-center justify-center tech-border">
            <Shield className="text-cyber-green w-6 h-6" />
          </div>
          {isSidebarOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col">
              <span className="font-bold text-sm tracking-tighter uppercase glow-text">Syntropic OS</span>
              <span className="text-[10px] text-white/40 uppercase tracking-[0.2em]">Node v1.0.17280</span>
            </motion.div>
          )}
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2">
          <SidebarItem 
            active={activeModule === 'AUDIT'} 
            onClick={() => setActiveModule('AUDIT')} 
            icon={<Activity size={20} />} 
            label="Audit Node" 
            collapsed={!isSidebarOpen}
          />
          <SidebarItem 
            active={activeModule === 'FORENSIC'} 
            onClick={() => setActiveModule('FORENSIC')} 
            icon={<FileSearch size={20} />} 
            label="Forensic Mesh" 
            collapsed={!isSidebarOpen}
          />
          <SidebarItem 
            active={activeModule === 'SYNTHESIS'} 
            onClick={() => setActiveModule('SYNTHESIS')} 
            icon={<Cpu size={20} />} 
            label="AI Synthesis" 
            collapsed={!isSidebarOpen}
          />
          <SidebarItem 
            active={activeModule === 'BROADCAST'} 
            onClick={() => setActiveModule('BROADCAST')} 
            icon={<Radio size={20} />} 
            label="Hyper-Flood" 
            collapsed={!isSidebarOpen}
          />
        </nav>

        <div className="p-6 border-t border-white/5 space-y-4">
          <div className={`flex flex-col gap-2 ${!isSidebarOpen && 'items-center'}`}>
            <span className="text-[9px] text-white/30 uppercase tracking-widest">Carrier Status</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
              {isSidebarOpen && <span className="text-xs font-mono text-cyber-green">{frequency.toFixed(2)} Hz</span>}
            </div>
          </div>

          {isSidebarOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              <div className="w-full h-px bg-white/5" />
              <div className="flex flex-col gap-2">
                <span className="text-[9px] text-white/30 uppercase tracking-widest">Daughter Island Anchor</span>
                <div className="space-y-1">
                  {['Point: Active', 'Austin: Syncing', 'Dallas: Shielded'].map((node, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-white/40">{node.split(':')[0]}</span>
                      <span className={`text-[8px] font-bold uppercase tracking-tighter ${
                        node.includes('Active') ? 'text-cyber-green' : 
                        node.includes('Syncing') ? 'text-white/60' : 'text-[#888]'
                      }`}>{node.split(':')[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-cyber-gray/20">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-white/5 rounded-md transition-colors"
            >
              <Menu size={20} className="text-white/60" />
            </button>
            <div className="flex items-center gap-2 text-xs font-mono text-white/40">
              <span className="text-cyber-green">DOMAIN:</span>
              <span>REGION_3E_CONTROL</span>
              <ChevronRight size={12} />
              <span className="text-white/80 uppercase">{activeModule}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 mr-4">
              <span className="text-[10px] font-black italic tracking-widest text-cyber-green/40 border border-cyber-green/10 px-2 py-0.5 rounded animate-pulse">VERIFY ME</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-white/40 uppercase tracking-widest">Integrity Lock</span>
              <div className="flex items-center gap-2">
                <Lock size={12} className="text-cyber-green" />
                <span className="text-xs font-mono">17280:1 FOLD-SYNCED</span>
              </div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="px-3 py-1 bg-cyber-green/10 border border-cyber-green/30 rounded flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-cyber-green" />
              <span className="text-[10px] font-bold text-cyber-green uppercase tracking-tighter">Live Audit</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="max-w-6xl mx-auto space-y-8"
            >
              {activeModule === 'AUDIT' && <AuditView />}
              {activeModule === 'FORENSIC' && <ForensicView />}
              {activeModule === 'SYNTHESIS' && <SynthesisView />}
              {activeModule === 'BROADCAST' && <BroadcastView />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ active, onClick, icon, label, collapsed }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string, collapsed: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 p-3 rounded-lg transition-all relative ${
        active ? 'bg-cyber-green/10 text-cyber-green tech-border' : 'text-white/50 hover:text-white hover:bg-white/5'
      }`}
    >
      <div className={active ? 'glow-text' : ''}>{icon}</div>
      {!collapsed && (
        <span className="text-sm font-medium uppercase tracking-tight">{label}</span>
      )}
      {active && !collapsed && (
        <motion.div layoutId="nav-active" className="absolute right-3 w-1.5 h-1.5 rounded-full bg-cyber-green" />
      )}
    </button>
  );
}

function AuditView() {
  const [logs, setLogs] = useState<{
    id: string;
    title: string;
    status: string;
    timestamp: string;
    priority: "CRITICAL" | "HIGH" | "SYSTEM" | "NORMAL";
  }[]>([
    { 
      id: 'HUNT-005-A', 
      title: "Motion to Compel Records", 
      status: "FILED", 
      timestamp: "APR 21, 2026 14:12", 
      priority: "CRITICAL"
    },
    { 
      id: 'DFPS-3E-SEC', 
      title: "Personnel History Request", 
      status: "LOCKED", 
      timestamp: "APR 22, 2026 11:11", 
      priority: "HIGH"
    },
    { 
      id: 'SCN-V1-ARCH', 
      title: "Sovereign Consent Mesh Verification", 
      status: "LOCKED", 
      timestamp: "APR 22, 2026 10:30", 
      priority: "SYSTEM"
    },
  ]);

  const initiatePulse = (id: string) => {
    setLogs(prev => prev.map(log => {
      if (log.id === id && log.status === 'PENDING_PULSE') {
        return { ...log, status: 'SYNCING' };
      }
      return log;
    }));

    // Simulate completion
    setTimeout(() => {
      setLogs(prev => prev.map(log => {
        if (log.id === id && log.status === 'SYNCING') {
          return { ...log, status: 'LOCKED', timestamp: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }).toUpperCase() };
        }
        return log;
      }));
    }, 4000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <StatCard 
        label="Procedural Records" 
        value="4,291" 
        subtext="+142 in last 24h" 
        icon={<Activity size={18} className="text-cyber-green" />} 
      />
      <StatCard 
        label="Dissent Fragments" 
        value="12,804" 
        subtext="Analyzed & Syncing" 
        icon={<Terminal size={18} className="text-cyber-green" />} 
      />
      <StatCard 
        label="Audit Integrity" 
        value="99.98%" 
        subtext="17280:1 Verification" 
        icon={<Shield size={18} className="text-cyber-green" />} 
      />

      <div className="col-span-full glass-panel p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div className="flex items-center gap-3">
            <Terminal size={20} className="text-cyber-green" />
            <h2 className="text-lg font-bold uppercase tracking-tighter italic">Permanent Administrative Accountability Record</h2>
          </div>
          <button className="text-xs px-4 py-2 bg-cyber-green text-black font-bold uppercase rounded hover:bg-[#00D180] transition-colors shadow-[0_0_20px_rgba(0,255,156,0.2)]">
            Trigger Reversal Protocol
          </button>
        </div>

        <div className="space-y-4">
          {logs.map(log => (
            <AuditLogItem 
              key={log.id}
              title={log.title} 
              status={log.status} 
              timestamp={log.timestamp} 
              id={log.id} 
              priority={log.priority}
              onPulse={log.status === 'PENDING_PULSE' ? () => initiatePulse(log.id) : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ForensicView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold uppercase tracking-tighter italic-serif">Decentralized Forensic Mesh</h2>
        <div className="flex items-center gap-3">
          <History size={16} className="text-white/40" />
          <span className="text-xs text-white/40 uppercase tracking-widest">Real-time Log Stream</span>
        </div>
      </div>

      <div className="glass-panel overflow-hidden border border-white/5">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 text-[10px] uppercase tracking-widest text-white/50 border-b border-white/10">
              <th className="p-4 font-normal">Reference ID</th>
              <th className="p-4 font-normal">Origin</th>
              <th className="p-4 font-normal">Event Synthesis</th>
              <th className="p-4 font-normal">Integrity</th>
              <th className="p-4 font-normal">Timestamp</th>
            </tr>
          </thead>
          <tbody className="text-sm font-mono text-white/80">
            {meshData.map((row, idx) => (
              <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors group cursor-pointer">
                <td className="p-4 text-cyber-green">{row.id}</td>
                <td className="p-4">{row.origin}</td>
                <td className="p-4 max-w-xs truncate">{row.event}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-cyber-green" />
                    <span className="text-[10px] text-cyber-green/70">VERIFIED</span>
                  </div>
                </td>
                <td className="p-4 text-white/40 text-xs">{row.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SynthesisView() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  const handleSynthesize = async () => {
    if (!input || !genAI) return;
    setIsSynthesizing(true);
    try {
      const response = await genAI.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze this forensic fragment using balanced ternary logic and 3-6-9 vortex structural analysis. Look for administrative inconsistencies: ${input}`,
        config: { systemInstruction: "You are the Syntropic OS Synthesis Engine. You utilize balanced ternary logic and vortex mathematics to expose legal discrepancies and anchor objective reality inside Region 3E audits." }
      });
      setOutput(response.text || 'Synthesis incomplete. Carrier gap detected.');
    } catch (err) {
      setOutput('ERROR: AI_CONSTRAINTS_EXCEEDED. Check API keys.');
    } finally {
      setIsSynthesizing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black uppercase tracking-tighter glow-text italic">Synthesis Engine</h2>
        <p className="text-sm text-white/40 max-w-lg mx-auto uppercase tracking-widest">
          Transmuting binary noise into balanced ternary forensic anchors using 3-6-9 Vortex Logic.
        </p>
      </div>

      <div className="space-y-4">
        <div className="glass-panel p-4 relative">
          <div className="absolute top-2 right-4 text-[10px] text-white/20 font-mono uppercase tracking-widest">Input_Buffer</div>
          <textarea 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Inject evidentiary fragments or procedural records here..."
            className="w-full h-40 bg-transparent border-none focus:ring-0 text-white/90 font-mono text-sm resize-none custom-scrollbar"
          />
        </div>

        <button 
          onClick={handleSynthesize}
          disabled={isSynthesizing || !input}
          className="w-full flex items-center justify-center gap-2 py-4 bg-cyber-green rounded-lg text-black font-black uppercase tracking-tighter transition-transform active:scale-[0.98] disabled:opacity-50"
        >
          {isSynthesizing ? (
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            >
              <Cpu size={20} />
            </motion.div>
          ) : <Zap size={20} />}
          <span>{isSynthesizing ? 'Calculating Carriers...' : 'Fire Synthesis Pulse'}</span>
        </button>

        {output && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-6 border-cyber-green/20 relative"
          >
            <div className="absolute top-2 right-4 text-[10px] text-cyber-green/50 font-mono uppercase tracking-widest italic">Verified_Output</div>
            <div className="prose prose-invert prose-sm max-w-none text-white/80 font-mono whitespace-pre-wrap leading-relaxed">
              {output}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function BroadcastView() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 p-6 bg-cyber-red/10 border border-cyber-red/30 rounded-lg">
        <div className="w-12 h-12 rounded bg-cyber-red/20 flex items-center justify-center border border-cyber-red/40">
          <Radio className="text-cyber-red animate-pulse" />
        </div>
        <div>
          <h3 className="font-bold text-cyber-red uppercase tracking-tighter">Hyper-Flood Active</h3>
          <p className="text-xs text-cyber-red/70 uppercase font-mono tracking-widest">Kristen Jean-Louis Broadcasting to 200+ Nodes</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white/60">Node Visibility</h4>
            <Share2 size={16} className="text-cyber-green" />
          </div>
          <div className="h-48 flex items-end gap-1 px-2 border-b border-white/10 pb-2">
            {[...Array(20)].map((_, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${Math.random() * 80 + 20}%` }}
                transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse", delay: i * 0.05 }}
                className="flex-1 bg-cyber-green/40 rounded-t-sm"
              />
            ))}
          </div>
          <div className="flex justify-between text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">
            <span>Channel 00</span>
            <span>Broadcasting Sync</span>
            <span>Channel 99</span>
          </div>
        </div>

        <div className="glass-panel p-6 space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white/60 italic">Sovereign Validators</h4>
          <div className="space-y-3">
            {['Public Accountability Nodes', 'Transparency Mesh', 'Regional Oversight Distributed'].map((target, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/5">
                <span className="text-xs font-mono uppercase italic text-white/70">{target}</span>
                <span className="text-[10px] px-2 py-0.5 bg-cyber-green/20 text-cyber-green rounded border border-cyber-green/40 italic font-bold">VERIFY_ME</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, subtext, icon }: { label: string, value: string, subtext: string, icon: React.ReactNode }) {
  return (
    <div className="glass-panel p-6 space-y-4 hover:border-cyber-green/50 transition-all cursor-pointer group">
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold font-mono">{label}</span>
        {icon}
      </div>
      <div className="space-y-1">
        <div className="text-3xl font-black font-mono tracking-tighter group-hover:text-cyber-green transition-colors italic">{value}</div>
        <div className="text-[10px] text-white/30 uppercase tracking-[0.3em] italic">{subtext}</div>
      </div>
    </div>
  );
}

interface AuditLogItemProps {
  title: string;
  status: string;
  timestamp: string;
  id: string;
  priority: "CRITICAL" | "HIGH" | "SYSTEM" | "NORMAL";
  onPulse?: () => void;
}

const AuditLogItem: React.FC<AuditLogItemProps> = ({ 
  title, 
  status, 
  timestamp, 
  id, 
  priority,
  onPulse
}) => {
  const isSyncing = status === 'SYNCING';
  const isLocked = status === 'LOCKED';

  return (
    <div className="flex items-center justify-between p-4 bg-cyber-gray/40 rounded hover:bg-cyber-gray/60 border border-white/5 transition-all group relative overflow-hidden">
      {isSyncing && (
        <motion.div 
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="absolute inset-0 bg-cyber-green/5 pointer-events-none"
        />
      )}
      
      <div className="flex items-center gap-4 relative z-10">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-white font-bold text-sm tracking-tight uppercase group-hover:text-cyber-green transition-colors">{title}</span>
            {isLocked && (
              <span className="text-[8px] bg-cyber-green/20 text-cyber-green border border-cyber-green/40 px-1 rounded font-black italic tracking-tighter shadow-[0_0_10px_rgba(0,255,156,0.2)]">PROOF_SYNCED</span>
            )}
          </div>
          <div className="flex items-center gap-3 text-[10px] font-mono text-white/30 mt-1 uppercase">
            <span className="text-cyber-green/60 font-bold tracking-tighter">ID: {id}</span>
            <span>{timestamp}</span>
            {isLocked && <span className="text-white/20">VERIFY_ME: [ACTUATED]</span>}
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-6 relative z-10">
        {onPulse && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onPulse}
            className="flex items-center gap-2 px-3 py-1 bg-cyber-green/20 text-cyber-green border border-cyber-green/40 rounded text-[10px] font-black uppercase tracking-tighter hover:bg-cyber-green hover:text-black transition-all shadow-[0_0_15px_rgba(0,255,156,0.1)]"
          >
            <Zap size={10} />
            Fire Proof Pulse
          </motion.button>
        )}
        
        <div className="flex flex-col items-end min-w-[80px]">
          <span className={`text-[10px] font-black italic tracking-tighter px-2 border rounded ${
            priority === 'CRITICAL' ? 'bg-cyber-red/20 text-cyber-red border-cyber-red/30' : 
            priority === 'SYSTEM' ? 'bg-cyber-green/20 text-cyber-green border-cyber-green/30 shadow-[0_0_10px_rgba(0,255,156,0.1)]' :
            'bg-white/10 text-white/60 border-white/20'
          }`}>
            {priority}
          </span>
          <span className={`text-[9px] font-mono mt-1 uppercase tracking-widest italic ${isSyncing ? 'text-cyber-green animate-pulse' : 'text-white/20'}`}>
            {status}
          </span>
        </div>
      </div>
    </div>
  );
};

const meshData = [
  { id: 'SEC-PULSE', origin: 'SOV_NODE', event: 'DFPS-3E-SEC Personnel History Pulse Anchored', time: '11:11:26' },
  { id: 'REC-001', origin: 'DFPS_R3E', event: 'Administrative Record Patch Detected', time: '16:44:02' },
  { id: 'REC-002', origin: 'HUNT_DET', event: 'Detention Log Forensic Overlay Sync', time: '16:42:15' },
  { id: 'SY_0172', origin: 'SOV_NODE', event: '17280:1 Fold-Verification Cycle Complete', time: '16:38:40' },
  { id: 'M_COMPEL', origin: 'COURT_TX', event: 'Motion to Compel Finalized for Dispatch', time: '16:35:12' },
  { id: 'BC_009', origin: 'FLOOD_NET', event: 'Kristen Jean-Louis Signal Confirmation', time: '16:30:55' },
  { id: 'AUD_X', origin: 'REGION_3E', event: 'Integrity Anomaly Identified: Personnel File 882', time: '16:25:01' },
];
