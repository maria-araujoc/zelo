import Familiar from '../models/Familiar.js'

export default class FamiliarController {

    constructor(caminhoBase = 'familiar/') {
        this.caminhoBase = caminhoBase;

        this.openAdd = async (req, res) => {
            try {
                res.render(this.caminhoBase + "add", {
                    error: '',
                    nome: '',
                    parentesco: '',
                    telefone: '',
                    email: '',
                    endereco: ''
                });
            } catch (error) {
                console.error('Erro ao abrir formulário de familiar:', error);
                res.status(500).render('error', { message: 'Erro ao carregar formulário' });
            }
        }

        this.add = async (req, res) => {
            try {
                if (!req.body.nome || !req.body.parentesco) {
                    // Renderiza a tela de cadastro com mensagem de erro
                    return res.status(400).render(this.caminhoBase + "add", {
                        error: 'Preencha todos os campos obrigatórios!',
                        nome: req.body.nome || '',
                        parentesco: req.body.parentesco || '',
                        telefone: req.body.telefone || '',
                        email: req.body.email || '',
                        endereco: req.body.endereco || ''
                    });
                }
                const foto = req.file ? req.file.filename : null;
                await Familiar.create({
                    nome: req.body.nome,
                    parentesco: req.body.parentesco,
                    telefone: req.body.telefone,
                    email: req.body.email,
                    endereco: req.body.endereco,
                    foto
                });
                res.redirect('/' + this.caminhoBase + 'add');
            } catch (error) {
                console.error('Erro ao criar familiar:', error);
                res.status(500).render(this.caminhoBase + "add", {
                    error: 'Erro ao criar familiar: ' + error.message,
                    nome: req.body.nome || '',
                    parentesco: req.body.parentesco || '',
                    telefone: req.body.telefone || '',
                    email: req.body.email || '',
                    endereco: req.body.endereco || ''
                });
            }
        }

        this.list = async (req, res) => {
            try {
                const resultado = await Familiar.find({});
                res.render(this.caminhoBase + 'lst', { Familiares: resultado });
            } catch (error) {
                console.error('Erro ao listar familiares:', error);
                res.status(500).render('error', { message: 'Erro ao listar familiares' });
            }
        }

        this.find = async (req, res) => {
            try {
                const filtro = req.body.filtro || '';
                const resultado = await Familiar.find({
                    nome: { $regex: filtro, $options: "i" }
                });
                res.render(this.caminhoBase + 'lst', { Familiares: resultado });
            } catch (error) {
                console.error('Erro ao buscar familiares:', error);
                res.status(500).render('error', { message: 'Erro ao buscar familiares' });
            }
        }

        this.openEdt = async (req, res) => {
            try {
                const id = req.params.id;
                const familiar = await Familiar.findById(id);
                if (!familiar) {
                    return res.status(404).json({ error: 'Familiar não encontrado' });
                }
                res.render(this.caminhoBase + "edt", { Familiar: familiar });
            } catch (error) {
                console.error('Erro ao abrir edição:', error);
                res.status(500).render('error', { message: 'Erro ao editar familiar' });
            }
        }

        this.edt = async (req, res) => {
            try {
                const dados = req.body;
                
                if (req.file) {
                    dados.foto = req.file.filename;
                }
                
                const familiar = await Familiar.findByIdAndUpdate(req.params.id, dados, { new: true });
                if (!familiar) {
                    return res.status(404).json({ error: 'Familiar não encontrado' });
                }
                res.redirect('/' + this.caminhoBase + 'lst');
            } catch (error) {
                console.error('Erro ao editar familiar:', error);
                res.status(500).json({ error: 'Erro ao editar familiar' });
            }
        }

        this.del = async (req, res) => {
            try {
                const familiar = await Familiar.findByIdAndDelete(req.params.id);
                if (!familiar) {
                    return res.status(404).json({ error: 'Familiar não encontrado' });
                }
                res.redirect('/' + this.caminhoBase + 'lst');
            } catch (error) {
                console.error('Erro ao deletar familiar:', error);
                res.status(500).json({ error: 'Erro ao deletar familiar' });
            }
        }
    }
}