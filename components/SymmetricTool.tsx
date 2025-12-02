import React, { useState } from 'react';
import { Lock, Unlock, ArrowRight, Copy, RefreshCw } from 'lucide-react';
import { encryptMessage, decryptMessage } from '../utils/webCrypto';
import { CryptoState } from '../types';

const SymmetricTool: React.FC = () => {
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [password, setPassword] = useState('');
  const [input, setInput] = useState('');
  
  // Decrypt specific inputs
  const [saltInput, setSaltInput] = useState('');
  const [ivInput, setIvInput] = useState('');

  const [output, setOutput] = useState<{ text: string, salt?: string, iv?: string } | null>(null);
  const [status, setStatus] = useState<CryptoState>(CryptoState.IDLE);
  const [errorMsg, setErrorMsg] = useState('');

  const handleProcess = async () => {
    if (!password) {
      setErrorMsg("Password is required.");
      setStatus(CryptoState.ERROR);
      return;
    }

    setStatus(CryptoState.PROCESSING);
    setErrorMsg('');
    setOutput(null);

    try {
      if (mode === 'encrypt') {
        const result = await encryptMessage(input, password);
        setOutput({
          text: result.ciphertext,
          salt: result.salt,
          iv: result.iv
        });
      } else {
        if (!saltInput || !ivInput) {
          throw new Error("Salt and IV are required for decryption.");
        }
        const result = await decryptMessage(input, password, saltInput, ivInput);
        setOutput({ text: result });
      }
      setStatus(CryptoState.SUCCESS);
    } catch (e: any) {
      setStatus(CryptoState.ERROR);
      setErrorMsg(e.message || "Operation failed");
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-crypto-card p-6 rounded-xl border border-slate-700 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            {mode === 'encrypt' ? <Lock className="text-emerald-400" /> : <Unlock className="text-blue-400" />}
            AES-GCM {mode === 'encrypt' ? 'Encryption' : 'Decryption'}
          </h2>
          <div className="flex bg-slate-900 rounded-lg p-1">
            <button
              onClick={() => { setMode('encrypt'); setOutput(null); setStatus(CryptoState.IDLE); }}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${mode === 'encrypt' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Encrypt
            </button>
            <button
              onClick={() => { setMode('decrypt'); setOutput(null); setStatus(CryptoState.IDLE); }}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${mode === 'decrypt' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Decrypt
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* INPUT SIDE */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Passphrase (Key)</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter a strong secret..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-white placeholder-slate-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">
                {mode === 'encrypt' ? 'Plaintext Message' : 'Ciphertext (Hex)'}
              </label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={5}
                placeholder={mode === 'encrypt' ? "Type your secret message here..." : "Paste the encrypted hex string..."}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-white placeholder-slate-600 font-mono text-sm"
              />
            </div>

            {mode === 'decrypt' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">IV (Hex)</label>
                  <input
                    value={ivInput}
                    onChange={(e) => setIvInput(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Salt (Hex)</label>
                  <input
                    value={saltInput}
                    onChange={(e) => setSaltInput(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-xs text-white font-mono"
                  />
                </div>
              </div>
            )}

            <button
              onClick={handleProcess}
              disabled={status === CryptoState.PROCESSING}
              className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                status === CryptoState.PROCESSING 
                  ? 'bg-slate-700 cursor-not-allowed text-slate-400'
                  : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-900/50'
              }`}
            >
              {status === CryptoState.PROCESSING ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" /> Processing...
                </>
              ) : (
                <>
                  {mode === 'encrypt' ? 'Lock Data' : 'Unlock Data'} <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
            
            {status === CryptoState.ERROR && (
              <div className="p-3 bg-red-900/30 border border-red-800 rounded-lg text-red-300 text-sm">
                Error: {errorMsg}
              </div>
            )}
          </div>

          {/* OUTPUT SIDE */}
          <div className="space-y-4">
             <label className="block text-sm font-medium text-slate-400 mb-1">Output Result</label>
             <div className="h-full min-h-[300px] bg-slate-950 rounded-lg border border-slate-800 p-4 relative font-mono text-sm overflow-hidden">
                {!output && status === CryptoState.IDLE && (
                   <div className="absolute inset-0 flex items-center justify-center text-slate-600 select-none">
                     Waiting for input...
                   </div>
                )}
                
                {output && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs text-slate-500 uppercase tracking-wider">{mode === 'encrypt' ? 'Ciphertext' : 'Decrypted Message'}</span>
                        <button onClick={() => copyToClipboard(output.text)} className="text-slate-500 hover:text-emerald-400" title="Copy">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="p-3 bg-slate-900 rounded border border-slate-800 break-all text-emerald-100 max-h-40 overflow-y-auto">
                        {output.text}
                      </div>
                    </div>

                    {mode === 'encrypt' && (
                      <div className="grid grid-cols-1 gap-4">
                        <div className="bg-blue-900/10 border border-blue-900/50 p-3 rounded">
                          <div className="flex justify-between items-center mb-1">
                             <span className="text-xs text-blue-400 font-bold">Initialization Vector (IV)</span>
                             <button onClick={() => copyToClipboard(output.iv || '')} className="text-slate-500 hover:text-blue-400"><Copy className="w-3 h-3" /></button>
                          </div>
                          <div className="text-xs text-slate-300 break-all">{output.iv}</div>
                        </div>
                        <div className="bg-purple-900/10 border border-purple-900/50 p-3 rounded">
                          <div className="flex justify-between items-center mb-1">
                             <span className="text-xs text-purple-400 font-bold">Salt</span>
                             <button onClick={() => copyToClipboard(output.salt || '')} className="text-slate-500 hover:text-purple-400"><Copy className="w-3 h-3" /></button>
                          </div>
                          <div className="text-xs text-slate-300 break-all">{output.salt}</div>
                        </div>
                        <p className="text-xs text-slate-500 italic mt-2">
                          * You must save the IV and Salt to decrypt this message later. They are not secret, but they are unique to this encryption session.
                        </p>
                      </div>
                    )}
                  </div>
                )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SymmetricTool;