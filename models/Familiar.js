import conexao from '../config/conexao.js'

const Familiar = conexao.Schema({
    nome: { type: String, required: true },
    parentesco: { type: String, required: true }, // Ex: Mãe, Pai, Irmão...
    telefone: { type: String },
    email: { type: String },
    endereco: { type: String },
    foto: { type: String }
}, {
    timestamps: true
});

export default conexao.model('Familiar', Familiar);