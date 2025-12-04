import mongoose from "mongoose";
import dotenv from 'dotenv';

// Carrega variáveis de ambiente
dotenv.config();

const url = process.env.MONGODB_URL || "mongodb://localhost:27017/vercellbase";

if (!url) {
    throw new Error('MONGODB_URL não definida nas variáveis de ambiente');
}

const conexao = await mongoose.connect(url)
    .catch(err => {
        console.error('Erro ao conectar ao MongoDB:', err.message);
        process.exit(1);
    });

console.log('✅ Conectado ao MongoDB com sucesso');

export default conexao