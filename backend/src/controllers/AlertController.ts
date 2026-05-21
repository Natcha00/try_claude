import { Request, Response } from 'express';
import { AlertStatus, findAlerts, createAlert, advanceAlertStatus, removeAlert } from '../models/Alert';

export const getAlerts = async (req: Request, res: Response) => {
  const { machineId, severity, status } = req.query as Record<string, string>;
  res.json(await findAlerts({ machineId, severity, status }));
};

export const createAlertHandler = async (req: Request, res: Response) => {
  const { machineId, severity, message } = req.body;
  res.status(201).json(await createAlert(machineId, severity, message));
};

export const updateAlertStatus = async (req: Request, res: Response) => {
  const result = await advanceAlertStatus(
    Number(req.params.id),
    req.body.status as AlertStatus,
  );

  if ('error' in result) {
    res.status(result.code).json({ error: result.error });
    return;
  }

  res.json(result.alert);
};

export const deleteAlert = async (req: Request, res: Response) => {
  const deleted = await removeAlert(Number(req.params.id));
  if (!deleted) {
    res.status(404).json({ error: 'Alert not found' });
    return;
  }
  res.status(204).send();
};
