import { Router } from 'express';
import { getAlerts, createAlertHandler, updateAlertStatus, deleteAlert } from '../controllers/AlertController';

const router = Router();

router.get('/', getAlerts);
router.post('/', createAlertHandler);
router.patch('/:id/status', updateAlertStatus);
router.delete('/:id', deleteAlert);

export default router;
