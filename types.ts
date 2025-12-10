export interface ContactPerson {
  name: string;
  email: string;
  phone?: string;
  ext?: string;
  role?: string;
  unit?: string; // VPG or SPT or Shared
}

export interface TaskGroup {
  id: string;
  category: string;
  tasks: string[];
  contacts: ContactPerson[];
  note?: string;
  team: string; // Added team field
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}