import { Request, Response } from 'express';
import { findMachines } from '../models/Machine';

export const getMachines = async (_req: Request, res: Response) => {
  res.json(await findMachines());
};
