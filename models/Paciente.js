import conexao from '../config/conexao.js'

const PacienteSchema = conexao.Schema({
    nome: { type: String, required: true },
    dataNascimento: { type: Date, required: true },
    cpf: { type: String, required: true, unique: true },
    endereco: { type: String, required: true },
    telefone: { type: String, required: true },
    diagnostico: { type: String },

    foto: { type: String },  // <-- ADICIONE ESTE CAMPO

    enfermeiroResponsavelId: {
        type: String,
        required: false
    },
    familiarId: {
        type: String,
        required: false
    },
    tecnicos: [{
        type: String
    }]
}, {
    timestamps: true 
})

export default conexao.model('Paciente', PacienteSchema)
