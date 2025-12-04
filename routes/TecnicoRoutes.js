import express from 'express';
const router = express.Router();

// Busca o TecnicoController
import TecnicoController from '../controllers/TecnicoController.js';
import upload from '../middleware/upload.js';

const controle = new TecnicoController();

// ROTAS TECNICO
router.get('/tecnico/add', controle.openAdd);
router.post('/tecnico/add', upload.single('foto'), controle.add);
router.get('/tecnico/lst', controle.list);
router.post('/tecnico/lst', controle.find);
router.get('/tecnico/del/:id', controle.del);
router.get('/tecnico/edt/:id', controle.openEdt);
router.post('/tecnico/edt/:id', upload.single('foto'), controle.edt);

export default router;