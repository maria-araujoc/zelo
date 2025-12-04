import multer from 'multer';
import fs from 'fs';
import path from 'path';

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = path.resolve('public/uploads'); // CAMINHO CORRETO

        // cria se não existir
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const nome = Date.now() + '-' + file.originalname;
        cb(null, nome);
    }
});

const filtro = (req, file, cb) => {
    const tiposPermitidos = ['image/jpeg', 'image/png', 'image/jpg'];

    if (tiposPermitidos.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Tipo de arquivo inválido. Envie JPG ou PNG."), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: filtro
});

export default upload;
