import React from 'react';
import { FileText, Shield, Key, Target, Lock } from 'lucide-react';

const ProjectReport: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-slate-900 p-8 rounded-xl border border-slate-800 shadow-2xl overflow-y-auto max-h-[80vh]">
      <div className="border-b border-slate-700 pb-6 mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Project Report: CryptoChat</h1>
        <p className="text-slate-400">Implementation of an End-to-End Encrypted (E2EE) messaging application.</p>
      </div>

      <div className="space-y-8">
        {/* Purpose */}
        <section>
          <div className="flex items-center gap-2 mb-3">
             <Target className="text-purple-400" />
             <h2 className="text-xl font-bold text-white">1. Purpose</h2>
          </div>
          <p className="text-slate-300 leading-relaxed ml-8">
            The purpose of CryptoChat is to demonstrate the principles of <strong>End-to-End Encryption (E2EE)</strong> in a real-time messaging environment. 
            In many conventional chat applications, the server can read user messages. CryptoChat ensures privacy by encrypting messages <em>on the sender's device</em> before they ever reach the network.
            This application simulates two users ("Alice" and "Bob") and a hostile network environment to visually prove that only encrypted ciphertext travels between parties.
          </p>
        </section>

        {/* Use Cases */}
        <section>
          <div className="flex items-center gap-2 mb-3">
             <FileText className="text-blue-400" />
             <h2 className="text-xl font-bold text-white">2. Use Cases</h2>
          </div>
          <ul className="list-disc list-outside ml-12 text-slate-300 space-y-2">
            <li><strong>Private Communication:</strong> Users can communicate without fear of eavesdropping by ISPs, hackers, or the application provider itself.</li>
            <li><strong>Confidential Business Data:</strong> Sharing sensitive credentials or financial data where data integrity and confidentiality are paramount.</li>
            <li><strong>Educational Demonstration:</strong> Visualizing the flow of data (Plaintext → Ciphertext → Plaintext) helps students understand the necessity of Initialization Vectors (IVs) and session keys.</li>
          </ul>
        </section>

        {/* Advantages */}
        <section>
          <div className="flex items-center gap-2 mb-3">
             <Shield className="text-emerald-400" />
             <h2 className="text-xl font-bold text-white">3. Advantages</h2>
          </div>
          <div className="ml-8 grid md:grid-cols-2 gap-4">
            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
               <h3 className="font-bold text-white mb-1 flex items-center gap-2"><Lock className="w-4 h-4 text-emerald-400"/> Zero-Knowledge Architecture</h3>
               <p className="text-sm text-slate-400">The "Network" (middle panel) only ever sees random characters (ciphertext). Even if the database is hacked, messages remain unreadable without the key.</p>
            </div>
            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
               <h3 className="font-bold text-white mb-1">AES-GCM Security</h3>
               <p className="text-sm text-slate-400">Uses Authenticated Encryption (GCM), which detects if a message has been tampered with during transit, preventing "Man-in-the-Middle" attacks.</p>
            </div>
          </div>
        </section>

        {/* Working */}
        <section>
          <div className="flex items-center gap-2 mb-3">
             <Key className="text-yellow-400" />
             <h2 className="text-xl font-bold text-white">4. Working Principle</h2>
          </div>
          <div className="ml-8 space-y-4 text-slate-300 leading-relaxed">
            <div className="p-4 bg-slate-800 rounded-lg border-l-4 border-purple-500">
               <h4 className="font-bold text-white mb-2">Step 1: Key Derivation</h4>
               <p className="text-sm">Both users enter a shared password. The app uses <strong>PBKDF2</strong> (Password-Based Key Derivation Function 2) with SHA-256 to convert this human-readable password into a cryptographically strong 256-bit encryption key.</p>
            </div>
            <div className="p-4 bg-slate-800 rounded-lg border-l-4 border-blue-500">
               <h4 className="font-bold text-white mb-2">Step 2: Encryption (Sender)</h4>
               <p className="text-sm">When Alice types "Hello", the app generates a unique 12-byte <strong>IV (Initialization Vector)</strong>. It then uses the <strong>AES-GCM</strong> algorithm to transform "Hello" into unreadable ciphertext (e.g., "a7f2...").</p>
            </div>
            <div className="p-4 bg-slate-800 rounded-lg border-l-4 border-emerald-500">
               <h4 className="font-bold text-white mb-2">Step 3: Decryption (Receiver)</h4>
               <p className="text-sm">Bob receives the packet containing the IV and Ciphertext. His device uses the same shared key to reverse the AES process. If the key is correct, the text "Hello" appears. If not, the operation fails securely.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProjectReport;