import express from 'express';
const router = express.Router();

// Busca o EnfermeiroController
import EnfermeiroController from '../controllers/EnfermeiroController.js';
import upload from '../middleware/upload.js';

const controle = new EnfermeiroController();

// ROTAS ENFERMEIRO
router.get('/enfermeiro/add', controle.openAdd);
router.post('/enfermeiro/add', upload.single('foto'), controle.add);
router.get('/enfermeiro/lst', controle.list);
router.post('/enfermeiro/lst', controle.find);
router.get('/enfermeiro/del/:id', controle.del);
router.get('/enfermeiro/edt/:id', controle.openEdt);
router.post('/enfermeiro/edt/:id', upload.single('foto'), controle.edt);

export default router;