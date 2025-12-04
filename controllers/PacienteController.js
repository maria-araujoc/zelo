import Paciente from '../models/Paciente.js'
import Enfermeiro from '../models/Enfermeiro.js'
import Familiar from '../models/Familiar.js'
import Tecnico from '../models/Tecnico.js'

export default class PacienteController {

    constructor(caminhoBase = 'paciente/') {
        this.caminhoBase = caminhoBase;

        // ➤ Abrir tela de cadastro
        this.openAdd = async (req, res) => {
            try {
                const enfermeiros = await Enfermeiro.find();
                const familiares = await Familiar.find();
                const tecnicos = await Tecnico.find();
                res.render(this.caminhoBase + "add", { enfermeiros, familiares, tecnicos });
            } catch (error) {
                console.error('Erro ao abrir formulário de paciente:', error);
                res.status(500).render('error', { message: 'Erro ao carregar formulário' });
            }
        }

        // ➤ Cadastrar Paciente (COM FOTO)
        this.add = async (req, res) => {
            try {
                if (!req.body.nome || !req.body.cpf || !req.body.dataNascimento || !req.body.endereco || !req.body.telefone) {
                    // Renderiza a tela de cadastro com mensagem de erro
                    return res.status(400).render(this.caminhoBase + "add", {
                        error: 'Preencha todos os campos obrigatórios!',
                        enfermeiros: await Enfermeiro.find(),
                        familiares: await Familiar.find(),
                        tecnicos: await Tecnico.find()
                    });
                }

                const {
                    nome, dataNascimento, cpf,
                    endereco, telefone, diagnostico,
                    enfermeiroResponsavelId,
                    familiarId, tecnicos
                } = req.body;

                const foto = req.file ? req.file.filename : null;

                // Corrige o campo tecnicos para array de strings
                let tecnicosArray = [];
                if (Array.isArray(tecnicos)) {
                    tecnicosArray = tecnicos;
                } else if (typeof tecnicos === 'string' && tecnicos.trim() !== '') {
                    tecnicosArray = tecnicos.split(',').map(t => t.trim()).filter(t => t);
                }

                await Paciente.create({
                    nome,
                    dataNascimento,
                    cpf,
                    endereco,
                    telefone,
                    diagnostico,
                    foto, // salva o nome do arquivo
                    enfermeiroResponsavelId: enfermeiroResponsavelId || null,
                    familiarId: familiarId || null,
                    tecnicos: tecnicosArray
                });

                res.redirect('/' + this.caminhoBase + 'add');
            } catch (error) {
                console.error('Erro ao criar paciente:', error);
                res.status(500).render(this.caminhoBase + "add", {
                    error: 'Erro ao criar paciente: ' + error.message,
                    enfermeiros: await Enfermeiro.find(),
                    familiares: await Familiar.find(),
                    tecnicos: await Tecnico.find()
                });
            }
        }

        // ➤ Listar Pacientes (SEM POPULATE)
        this.list = async (req, res) => {
            try {
                const resultado = await Paciente.find({});
                res.render(this.caminhoBase + 'lst', { Pacientes: resultado });
            } catch (error) {
                console.error('Erro ao listar pacientes:', error);
                res.status(500).render('error', { message: 'Erro ao listar pacientes' });
            }
        }

        // ➤ Buscar Pacientes (SEM POPULATE)
        this.find = async (req, res) => {
            try {
                const filtro = req.body.filtro || '';

                const resultado = await Paciente.find({
                    nome: { $regex: filtro, $options: "i" }
                });

                res.render(this.caminhoBase + 'lst', { Pacientes: resultado });
            } catch (error) {
                console.error('Erro ao buscar pacientes:', error);
                res.status(500).render('error', { message: 'Erro ao buscar pacientes' });
            }
        }

        // ➤ Abrir edição
        this.openEdt = async (req, res) => {
            try {
                const id = req.params.id;

                const paciente = await Paciente.findById(id);
                if (!paciente) {
                    return res.status(404).json({ error: 'Paciente não encontrado' });
                }

                const enfermeiros = await Enfermeiro.find();
                const familiares = await Familiar.find();
                const tecnicos = await Tecnico.find();

                res.render(this.caminhoBase + "edt", {
                    Paciente: paciente,
                    enfermeiros,
                    familiares,
                    tecnicos
                });
            } catch (error) {
                console.error('Erro ao abrir edição:', error);
                res.status(500).render('error', { message: 'Erro ao editar paciente' });
            }
        }

        // ➤ Editar Paciente (COM TROCA DE FOTO)
        this.edt = async (req, res) => {
            try {
                const id = req.params.id;
                const dados = req.body;

                if (req.file) {
                    dados.foto = req.file.filename;
                }

                const paciente = await Paciente.findByIdAndUpdate(id, dados, { new: true });
                if (!paciente) {
                    return res.status(404).json({ error: 'Paciente não encontrado' });
                }

                res.redirect('/' + this.caminhoBase + 'lst');
            } catch (error) {
                console.error('Erro ao editar paciente:', error);
                res.status(500).json({ error: 'Erro ao editar paciente: ' + error.message });
            }
        }

        // ➤ Excluir Paciente
        this.del = async (req, res) => {
            try {
                const paciente = await Paciente.findByIdAndDelete(req.params.id);
                if (!paciente) {
                    return res.status(404).json({ error: 'Paciente não encontrado' });
                }
                res.redirect('/' + this.caminhoBase + 'lst');
            } catch (error) {
                console.error('Erro ao deletar paciente:', error);
                res.status(500).json({ error: 'Erro ao deletar paciente' });
            }
        }
    }
}
