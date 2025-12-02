import React, { useState, useEffect } from 'react';
import { Hash, CheckCircle2 } from 'lucide-react';
import { computeHash } from '../utils/webCrypto';

const HashingTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [hash, setHash] = useState('');

  useEffect(() => {
    const generate = async () => {
      if (!input) {
        setHash('');
        return;
      }
      const h = await computeHash(input);
      setHash(h);
    };
    generate();
  }, [input]);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-crypto-card p-6 rounded-xl border border-slate-700 shadow-xl">
        <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-4">
          <div className="p-3 bg-indigo-500/20 rounded-lg">
            <Hash className="text-indigo-400 w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">SHA-256 Hasher</h2>
            <p className="text-sm text-slate-400">One-way digital fingerprinting</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Input Data</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={4}
              placeholder="Type anything here to see its hash change instantly..."
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-white placeholder-slate-600 transition-all"
            />
          </div>

          <div className="relative">
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-0.5 bg-slate-700"></div>
            <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-slate-700 rotate-45"></div>
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border border-indigo-500/30 relative group">
            <label className="text-xs uppercase tracking-wider text-indigo-400 font-bold mb-2 block">SHA-256 Output</label>
            <div className="font-mono text-sm text-slate-300 break-all leading-relaxed">
              {hash || <span className="text-slate-600 italic">Waiting for input...</span>}
            </div>
            {hash && (
               <div className="mt-2 text-right">
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-500">
                    <CheckCircle2 className="w-3 h-3" /> Valid 256-bit hash
                  </span>
               </div>
            )}
          </div>
          
          <div className="bg-slate-800/50 p-4 rounded-lg text-sm text-slate-400">
            <h3 className="font-bold text-slate-200 mb-1">What is this?</h3>
            <p>
              A hash function takes input of any size and produces a fixed-size string (the hash). 
              Even a tiny change in input (like changing 'a' to 'A') will produce a completely different hash. 
              This is used for password verification and data integrity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HashingTool;