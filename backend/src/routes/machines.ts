import { Router } from 'express';
import { getMachines } from '../controllers/MachineController';

const router = Router();

router.get('/', getMachines);

export default router;
