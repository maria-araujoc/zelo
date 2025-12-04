// importar o Model
import Enfermeiro from '../models/Enfermeiro.js'

export default class EnfermeiroController {

    constructor(caminhoBase = 'enfermeiro/') {
        this.caminhoBase = caminhoBase

        // abrir página de adicionar
        this.openAdd = async (req, res) => {
            try {
                res.render(this.caminhoBase + "add")
            } catch (error) {
                console.error('Erro ao abrir formulário de enfermeiro:', error);
                res.status(500).render('error', { message: 'Erro ao carregar formulário' });
            }
        }

        // adicionar enfermeiro
        this.add = async (req, res) => {
            try {
                if (!req.body.nome || !req.body.coren) {
                    return res.status(400).json({ error: 'Nome e COREN são obrigatórios' });
                }
                const foto = req.file ? req.file.filename : null;
                
                await Enfermeiro.create({
                    nome: req.body.nome,
                    coren: req.body.coren,
                    telefone: req.body.telefone,
                    email: req.body.email,
                    turno: req.body.turno,
                    foto
                });
                res.redirect('/' + this.caminhoBase + 'add');
            } catch (error) {
                console.error('Erro ao criar enfermeiro:', error);
                res.status(500).json({ error: 'Erro ao criar enfermeiro: ' + error.message });
            }
        }

        // listar enfermeiros
        this.list = async (req, res) => {
            try {
                const resultado = await Enfermeiro.find({})
                res.render(this.caminhoBase + 'lst', { Enfermeiros: resultado })
            } catch (error) {
                console.error('Erro ao listar enfermeiros:', error);
                res.status(500).render('error', { message: 'Erro ao listar enfermeiros' });
            }
        }

        // buscar por nome
        this.find = async (req, res) => {
            try {
                const filtro = req.body.filtro || '';
                const resultado = await Enfermeiro.find({
                    nome: { $regex: filtro, $options: "i" }
                })
                res.render(this.caminhoBase + 'lst', { Enfermeiros: resultado })
            } catch (error) {
                console.error('Erro ao buscar enfermeiros:', error);
                res.status(500).render('error', { message: 'Erro ao buscar enfermeiros' });
            }
        }

        // abrir edição
        this.openEdt = async (req, res) => {
            try {
                const id = req.params.id
                const enfermeiro = await Enfermeiro.findById(id)
                if (!enfermeiro) {
                    return res.status(404).json({ error: 'Enfermeiro não encontrado' });
                }
                res.render(this.caminhoBase + "edt", { Enfermeiro: enfermeiro })
            } catch (error) {
                console.error('Erro ao abrir edição:', error);
                res.status(500).render('error', { message: 'Erro ao editar enfermeiro' });
            }
        }

        // editar enfermeiro
        this.edt = async (req, res) => {
            try {
                const dados = req.body;
                
                if (req.file) {
                    dados.foto = req.file.filename;
                }
                
                const enfermeiro = await Enfermeiro.findByIdAndUpdate(req.params.id, dados, { new: true })
                if (!enfermeiro) {
                    return res.status(404).json({ error: 'Enfermeiro não encontrado' });
                }
                res.redirect('/' + this.caminhoBase + 'lst');
            } catch (error) {
                console.error('Erro ao editar enfermeiro:', error);
                res.status(500).json({ error: 'Erro ao editar enfermeiro' });
            }
        }

        // deletar enfermeiro
        this.del = async (req, res) => {
            try {
                const enfermeiro = await Enfermeiro.findByIdAndDelete(req.params.id)
                if (!enfermeiro) {
                    return res.status(404).json({ error: 'Enfermeiro não encontrado' });
                }
                res.redirect('/' + this.caminhoBase + 'lst');
            } catch (error) {
                console.error('Erro ao deletar enfermeiro:', error);
                res.status(500).json({ error: 'Erro ao deletar enfermeiro' });
            }
        }
    }
}