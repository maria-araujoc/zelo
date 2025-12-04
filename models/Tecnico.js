import conexao from '../config/conexao.js'

const Tecnico = conexao.Schema({
    nome: { type: String, required: true },
    coren: { type: String, required: true },
    telefone: { type: String },
    email: { type: String },
    turno: { type: String }, // Exemplo: Manhã, Tarde, Noite
    foto: { type: String }
}, {
    timestamps: true
});

export default conexao.model('Tecnico', Tecnico);