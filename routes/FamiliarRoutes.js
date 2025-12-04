import express from 'express';
const router = express.Router();

// Busca o FamiliarController
import FamiliarController from '../controllers/FamiliarController.js';
import upload from '../middleware/upload.js';

const controle = new FamiliarController();

// ROTAS FAMILIAR
router.get('/familiar/add', controle.openAdd);
router.post('/familiar/add', upload.single('foto'), controle.add);
router.get('/familiar/lst', controle.list);
router.post('/familiar/lst', controle.find);
router.get('/familiar/del/:id', controle.del);
router.get('/familiar/edt/:id', controle.openEdt);
router.post('/familiar/edt/:id', upload.single('foto'), controle.edt);

export default router;