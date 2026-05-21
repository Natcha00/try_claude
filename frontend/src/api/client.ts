import axios from 'axios';
import type { Alert, Severity, AlertStatus, Machine } from '../types';

const http = axios.create({ baseURL: '/api' });

export const api = {
  getMachines: () =>
    http.get<Machine[]>('/machines').then((r) => r.data),

  getAlerts: (params?: { machineId?: number; severity?: Severity; status?: AlertStatus }) =>
    http.get<Alert[]>('/alerts', { params }).then((r) => r.data),

  createAlert: (body: { machineId: number; severity: Severity; message: string }) =>
    http.post<Alert>('/alerts', body).then((r) => r.data),

  updateStatus: (id: number, status: AlertStatus) =>
    http.patch<Alert>(`/alerts/${id}/status`, { status }).then((r) => r.data),

  deleteAlert: (id: number) =>
    http.delete(`/alerts/${id}`),
};
