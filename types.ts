export interface EncryptedMessagePacket {
  id: string;
  sender: 'Alice' | 'Bob';
  ciphertext: string;
  iv: string;
  salt: string;
  timestamp: number;
}

export interface DecryptedMessageDisplay {
  id: string;
  sender: 'Alice' | 'Bob';
  text: string;
  timestamp: number;
}

export interface EncryptionResult {
  ciphertext: string;
  iv: string;
  salt: string;
}

export enum CryptoState {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}
