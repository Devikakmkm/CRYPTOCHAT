import React, { useState, useRef, useEffect } from 'react';
import { Send, Lock, Shield, Key, Wifi, WifiOff, AlertTriangle } from 'lucide-react';
import { encryptMessage, decryptMessage } from '../utils/webCrypto';
import { EncryptedMessagePacket, DecryptedMessageDisplay } from '../types';

const Messenger: React.FC = () => {
  const [sharedKey, setSharedKey] = useState('');
  const [isKeySet, setIsKeySet] = useState(false);
  
  // Alice State
  const [aliceInput, setAliceInput] = useState('');
  
  // Bob State
  const [bobInput, setBobInput] = useState('');

  // The "Network" (stores encrypted packets)
  const [networkPackets, setNetworkPackets] = useState<EncryptedMessagePacket[]>([]);
  
  // Local History for Alice and Bob (Decrypted view)
  // In a real app, this would be computed on the fly from network packets + key
  const [aliceHistory, setAliceHistory] = useState<DecryptedMessageDisplay[]>([]);
  const [bobHistory, setBobHistory] = useState<DecryptedMessageDisplay[]>([]);

  const packetsEndRef = useRef<HTMLDivElement>(null);
  const aliceEndRef = useRef<HTMLDivElement>(null);
  const bobEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    packetsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    aliceEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    bobEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [networkPackets, aliceHistory, bobHistory]);

  const handleSetKey = () => {
    if (sharedKey.length < 4) {
      alert("Please enter a stronger shared secret (at least 4 chars)");
      return;
    }
    setIsKeySet(true);
  };

  const sendMessage = async (sender: 'Alice' | 'Bob', text: string) => {
    if (!text.trim()) return;

    try {
      // 1. ENCRYPT: Sender encrypts the message locally
      const encrypted = await encryptMessage(text, sharedKey);
      
      const packet: EncryptedMessagePacket = {
        id: Date.now().toString() + Math.random(),
        sender,
        ciphertext: encrypted.ciphertext,
        iv: encrypted.iv,
        salt: encrypted.salt,
        timestamp: Date.now()
      };

      // 2. TRANSMIT: Packet goes to the "Network"
      setNetworkPackets(prev => [...prev, packet]);

      // 3. STORE LOCAL: Sender sees their own message immediately
      const myMessage: DecryptedMessageDisplay = {
        id: packet.id,
        sender,
        text: text,
        timestamp: packet.timestamp
      };

      if (sender === 'Alice') {
        setAliceHistory(prev => [...prev, myMessage]);
        setAliceInput('');
      } else {
        setBobHistory(prev => [...prev, myMessage]);
        setBobInput('');
      }

      // 4. RECEIVE: The other party attempts to decrypt
      // We simulate network delay slightly for effect
      setTimeout(async () => {
        try {
          // Bob tries to decrypt Alice's message (or vice versa)
          const decryptedText = await decryptMessage(packet.ciphertext, sharedKey, packet.salt, packet.iv);
          
          const receivedMsg: DecryptedMessageDisplay = {
            id: packet.id,
            sender, // The sender is still Alice, but Bob is viewing it
            text: decryptedText,
            timestamp: packet.timestamp
          };

          if (sender === 'Alice') {
             setBobHistory(prev => [...prev, receivedMsg]);
          } else {
             setAliceHistory(prev => [...prev, receivedMsg]);
          }
        } catch (e) {
          console.error("Decryption failed", e);
        }
      }, 600);

    } catch (e) {
      console.error("Encryption failed", e);
      alert("Failed to encrypt message. Check console.");
    }
  };

  if (!isKeySet) {
    return (
      <div className="max-w-md mx-auto mt-12 p-8 bg-crypto-card rounded-2xl border border-slate-700 shadow-2xl text-center">
        <div className="w-16 h-16 bg-purple-600/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Key className="w-8 h-8 text-purple-500" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Secure Handshake</h2>
        <p className="text-slate-400 mb-6">
          To start an End-to-End Encrypted chat, both parties must agree on a shared secret (password).
        </p>
        <input 
          type="password"
          value={sharedKey}
          onChange={(e) => setSharedKey(e.target.value)}
          placeholder="Enter Shared Secret..."
          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 mb-4 focus:ring-2 focus:ring-purple-500 outline-none text-white text-center"
        />
        <button 
          onClick={handleSetKey}
          className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <Lock className="w-4 h-4" /> Start Secure Session
        </button>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col md:flex-row gap-4 max-w-7xl mx-auto">
      
      {/* ALICE'S DEVICE */}
      <div className="flex-1 flex flex-col bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-lg">
        <div className="p-3 bg-slate-900 border-b border-slate-700 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="font-bold text-white">Alice</span>
            <span className="text-xs text-slate-500">(Sender A)</span>
          </div>
          <Shield className="w-4 h-4 text-emerald-500" />
        </div>
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-900/50">
          {aliceHistory.length === 0 && <div className="text-center text-slate-600 text-sm mt-10">No messages yet. Say hi!</div>}
          {aliceHistory.map(msg => (
             <div key={msg.id} className={`flex ${msg.sender === 'Alice' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-3 py-2 rounded-lg text-sm ${msg.sender === 'Alice' ? 'bg-purple-600 text-white' : 'bg-slate-700 text-slate-200'}`}>
                   {msg.text}
                </div>
             </div>
          ))}
          <div ref={aliceEndRef} />
        </div>
        <div className="p-3 bg-slate-900 border-t border-slate-700">
           <form onSubmit={(e) => { e.preventDefault(); sendMessage('Alice', aliceInput); }} className="relative">
             <input 
               value={aliceInput}
               onChange={e => setAliceInput(e.target.value)}
               placeholder="Message Bob..."
               className="w-full bg-slate-800 border border-slate-700 rounded-full pl-4 pr-10 py-2 text-sm focus:ring-1 focus:ring-purple-500 outline-none text-white"
             />
             <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-purple-400 hover:text-white">
               <Send className="w-4 h-4" />
             </button>
           </form>
        </div>
      </div>

      {/* THE NETWORK (MIDDLE) */}
      <div className="md:w-1/4 flex flex-col bg-black/40 rounded-xl border border-slate-800/50 backdrop-blur-sm overflow-hidden">
        <div className="p-3 bg-black/60 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Wifi className="w-4 h-4 text-blue-500" />
            <span className="font-bold text-slate-300 text-xs uppercase tracking-wider">Public Network</span>
          </div>
        </div>
        <div className="flex-1 p-2 overflow-y-auto space-y-2 font-mono text-[10px]">
          {networkPackets.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-2 opacity-50">
               <WifiOff className="w-8 h-8" />
               <p className="text-center">Network Idle.<br/>Waiting for packets...</p>
            </div>
          )}
          {networkPackets.map(packet => (
            <div key={packet.id} className="bg-slate-900/80 p-2 rounded border border-slate-800 animate-fade-in-up">
              <div className="flex justify-between text-slate-500 mb-1">
                <span>{packet.sender} &rarr; ???</span>
                <span>{new Date(packet.timestamp).toLocaleTimeString([], {hour12:false, hour:'2-digit', minute:'2-digit', second:'2-digit'})}</span>
              </div>
              <div className="text-blue-400 break-all opacity-80 mb-1">
                IV: {packet.iv.substring(0,8)}...
              </div>
              <div className="text-emerald-500 break-all">
                {packet.ciphertext.substring(0, 40)}...
              </div>
            </div>
          ))}
          <div ref={packetsEndRef} />
        </div>
        <div className="p-2 bg-black/60 border-t border-slate-800 text-[10px] text-slate-500 text-center">
          <AlertTriangle className="w-3 h-3 inline mr-1 text-yellow-600" />
          Only encrypted data flows here
        </div>
      </div>

      {/* BOB'S DEVICE */}
      <div className="flex-1 flex flex-col bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-lg">
        <div className="p-3 bg-slate-900 border-b border-slate-700 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="font-bold text-white">Bob</span>
            <span className="text-xs text-slate-500">(Receiver B)</span>
          </div>
          <Shield className="w-4 h-4 text-emerald-500" />
        </div>
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-900/50">
          {bobHistory.length === 0 && <div className="text-center text-slate-600 text-sm mt-10">Inbox empty</div>}
          {bobHistory.map(msg => (
             <div key={msg.id} className={`flex ${msg.sender === 'Bob' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-3 py-2 rounded-lg text-sm ${msg.sender === 'Bob' ? 'bg-purple-600 text-white' : 'bg-slate-700 text-slate-200'}`}>
                   {msg.text}
                </div>
             </div>
          ))}
          <div ref={bobEndRef} />
        </div>
        <div className="p-3 bg-slate-900 border-t border-slate-700">
           <form onSubmit={(e) => { e.preventDefault(); sendMessage('Bob', bobInput); }} className="relative">
             <input 
               value={bobInput}
               onChange={e => setBobInput(e.target.value)}
               placeholder="Reply to Alice..."
               className="w-full bg-slate-800 border border-slate-700 rounded-full pl-4 pr-10 py-2 text-sm focus:ring-1 focus:ring-purple-500 outline-none text-white"
             />
             <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-purple-400 hover:text-white">
               <Send className="w-4 h-4" />
             </button>
           </form>
        </div>
      </div>

    </div>
  );
};

export default Messenger;