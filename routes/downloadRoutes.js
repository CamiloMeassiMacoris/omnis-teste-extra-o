import express from 'express';
import { handleDownload } from '../controllers/downloadController.js';

const router = express.Router();

router.get('/download', handleDownload);

export default router;
