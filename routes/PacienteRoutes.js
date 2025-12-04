import express from 'express';
import PacienteController from '../controllers/PacienteController.js';
import upload from '../middleware/upload.js';

const router = express.Router();
const controle = new PacienteController();

// ROTAS PACIENTE
router.get('/paciente/add', controle.openAdd);
router.post('/paciente/add', upload.single('foto'), controle.add);
router.get('/paciente/lst', controle.list);
router.post('/paciente/lst', controle.find);
router.get('/paciente/del/:id', controle.del);
router.get('/paciente/edt/:id', controle.openEdt);
router.post('/paciente/edt/:id', upload.single('foto'), controle.edt);

export default router;
