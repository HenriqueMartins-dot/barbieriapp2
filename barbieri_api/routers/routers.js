const express = require('express'); 
const router = express.Router(); 
const {body} = require('express-validator');

//referência a controllers que serão utilizados nas rotas
const UsuariosController = require('../controllers/usuarios');
const NotasController = require('../controllers/notas');
const EscolasController = require('../controllers/escolas');
const AlunosController = require('../controllers/alunos');
const CriancasController = require('../controllers/criancas');
const { requireAuth } = require('../auth');

//router usuarios
router.get('/usuarios', requireAuth, UsuariosController.listarUsuario);
router.post('/usuarios', requireAuth, UsuariosController.cadastrarUsuarios);
router.patch('/usuarios/:usuario_id', requireAuth, UsuariosController.editarUsuarios);
router.delete('/usuarios/:usuario_id', requireAuth, UsuariosController.apagarUsuarios);
router.post('/usuarios/login', UsuariosController.login);


//router notas
router.get('/notas/:aluno_id', NotasController.listarNotas);
router.post('/notas', requireAuth, NotasController.cadastrarNotas);
router.patch('/notas/:aluno_id', requireAuth, NotasController.editarNotas);
router.delete('/notas/:aluno_id', requireAuth, NotasController.apagarNotas);

//router escolas
router.get('/escolas', EscolasController.listarEscolas);
router.post('/escolas', requireAuth, EscolasController.cadastrarEscolas);
router.patch('/escolas/:id', requireAuth, EscolasController.editarEscolas);
router.delete('/escolas/:id', requireAuth, EscolasController.apagarEscolas);

//router alunos
router.get('/alunos', AlunosController.listarAlunos);
router.post('/alunos', requireAuth, AlunosController.cadastrarAlunos);
router.patch('/alunos/:id', requireAuth, AlunosController.editarAlunos);
router.delete('/alunos/:id', requireAuth, AlunosController.apagarAlunos);
router.get("/buscar", AlunosController.buscarAlunos);

//router contagem de crianças
router.get('/criancas/lista', CriancasController.listarDatas);
router.get('/criancas', CriancasController.listarContagens);
router.put('/criancas', requireAuth, CriancasController.salvarContagens);

//router funcionarios
const FuncionariosController = require('../controllers/funcionarios');
router.get('/funcionarios', FuncionariosController.listarFuncionarios);
router.post('/funcionarios', requireAuth, FuncionariosController.cadastrarFuncionario);
router.patch('/funcionarios/:id', requireAuth, FuncionariosController.editarFuncionario);
router.delete('/funcionarios/:id', requireAuth, FuncionariosController.apagarFuncionario);
router.post("/funcionarios/ponto", requireAuth, FuncionariosController.registrarPonto);
router.put('/funcionarios/observacao/:id', requireAuth, FuncionariosController.atualizarObservacao)



module.exports = router;