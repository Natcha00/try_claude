export interface Machine {
  id: number;
  name: string;
  location: string;
}

export type Severity = 'low' | 'medium' | 'high' | 'critical';
export type AlertStatus = 'open' | 'acknowledged' | 'resolved';

export interface Alert {
  id: number;
  machineId: number;
  machine: Machine;
  severity: Severity;
  message: string;
  status: AlertStatus;
  createdAt: string;
}
