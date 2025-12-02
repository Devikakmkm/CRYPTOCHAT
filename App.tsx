import React from 'react';
import { MessageSquareLock } from 'lucide-react';
import Messenger from './components/Messenger';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-crypto-dark text-crypto-text font-sans selection:bg-crypto-accent selection:text-white flex flex-col">
      {/* Navbar */}
      <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <MessageSquareLock className="w-8 h-8 text-crypto-accent" />
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                CryptoChat
              </span>
            </div>
            <div className="hidden md:block">
              <span className="text-sm text-slate-500 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                AES-GCM End-to-End Encrypted
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full">
          <Messenger />
        </div>
      </main>
    </div>
  );
};

export default App;