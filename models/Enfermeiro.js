import conexao from '../config/conexao.js'

const EnfermeiroSchema = conexao.Schema({
    nome: { type: String, required: true },
    coren: { type: String, required: true }, // número de registro profissional
    telefone: { type: String, required: true },
    email: { type: String, required: true },
    turno: { type: String, required: true },
    foto: { type: String }
}, {
    timestamps: true
})

export default conexao.model('Enfermeiro', EnfermeiroSchema)