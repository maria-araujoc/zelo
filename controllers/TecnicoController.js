import Tecnico from '../models/Tecnico.js'

export default class TecnicoController {

    constructor(caminhoBase = 'tecnico/') {
        this.caminhoBase = caminhoBase;

        this.openAdd = async (req, res) => {
            try {
                res.render(this.caminhoBase + "add");
            } catch (error) {
                console.error('Erro ao abrir formulário de técnico:', error);
                res.status(500).render('error', { message: 'Erro ao carregar formulário' });
            }
        }

        this.add = async (req, res) => {
            try {
                if (!req.body.nome || !req.body.coren) {
                    return res.status(400).json({ error: 'Nome e COREN são obrigatórios' });
                }
                const foto = req.file ? req.file.filename : null;
                
                await Tecnico.create({
                    nome: req.body.nome,
                    coren: req.body.coren,
                    telefone: req.body.telefone,
                    email: req.body.email,
                    turno: req.body.turno,
                    foto
                });
                res.redirect('/' + this.caminhoBase + 'add');
            } catch (error) {
                console.error('Erro ao criar técnico:', error);
                res.status(500).json({ error: 'Erro ao criar técnico: ' + error.message });
            }
        }

        this.list = async (req, res) => {
            try {
                const resultado = await Tecnico.find({});
                res.render(this.caminhoBase + 'lst', { Tecnicos: resultado });
            } catch (error) {
                console.error('Erro ao listar técnicos:', error);
                res.status(500).render('error', { message: 'Erro ao listar técnicos' });
            }
        }

        this.find = async (req, res) => {
            try {
                const filtro = req.body.filtro || '';
                const resultado = await Tecnico.find({
                    nome: { $regex: filtro, $options: "i" }
                });
                res.render(this.caminhoBase + 'lst', { Tecnicos: resultado });
            } catch (error) {
                console.error('Erro ao buscar técnicos:', error);
                res.status(500).render('error', { message: 'Erro ao buscar técnicos' });
            }
        }

        this.openEdt = async (req, res) => {
            try {
                const id = req.params.id;
                const tecnico = await Tecnico.findById(id);
                if (!tecnico) {
                    return res.status(404).json({ error: 'Técnico não encontrado' });
                }
                res.render(this.caminhoBase + "edt", { Tecnico: tecnico });
            } catch (error) {
                console.error('Erro ao abrir edição:', error);
                res.status(500).render('error', { message: 'Erro ao editar técnico' });
            }
        }

        this.edt = async (req, res) => {
            try {
                const dados = req.body;
                
                if (req.file) {
                    dados.foto = req.file.filename;
                }
                
                const tecnico = await Tecnico.findByIdAndUpdate(req.params.id, dados, { new: true });
                if (!tecnico) {
                    return res.status(404).json({ error: 'Técnico não encontrado' });
                }
                res.redirect('/' + this.caminhoBase + 'lst');
            } catch (error) {
                console.error('Erro ao editar técnico:', error);
                res.status(500).json({ error: 'Erro ao editar técnico' });
            }
        }

        this.del = async (req, res) => {
            try {
                const tecnico = await Tecnico.findByIdAndDelete(req.params.id);
                if (!tecnico) {
                    return res.status(404).json({ error: 'Técnico não encontrado' });
                }
                res.redirect('/' + this.caminhoBase + 'lst');
            } catch (error) {
                console.error('Erro ao deletar técnico:', error);
                res.status(500).json({ error: 'Erro ao deletar técnico' });
            }
        }
    }
}