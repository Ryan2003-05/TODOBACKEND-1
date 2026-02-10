"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTodo = exports.toggleComplete = exports.updateTodo = exports.createTodo = exports.getAllTodos = void 0;
const Todo_1 = __importDefault(require("../models/Todo"));
const getAllTodos = async (req, res) => {
    try {
        const todos = await Todo_1.default.find().sort({ createdAt: -1 });
        res.status(200).json(todos);
    }
    catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error });
    }
};
exports.getAllTodos = getAllTodos;
const createTodo = async (req, res) => {
    try {
        console.log(' ===== DÉBUT createTodo =====');
        console.log(' Body reçu:', req.body);
        const { text, priority } = req.body;
        console.log(' Text:', text);
        console.log(' Priority:', priority);
        if (!text || text.trim() === '') {
            console.log(' Texte vide !');
            return res.status(400).json({ message: 'Le texte est obligatoire' });
        }
        console.log(' Validation OK, création du todo...');
        const newTodo = new Todo_1.default({
            text: text.trim(),
            priority: priority || 'Moyenne',
            completed: false
        });
        console.log(' Todo créé (avant save):', newTodo);
        console.log(' Tentative de sauvegarde dans MongoDB...');
        const savedTodo = await newTodo.save();
        console.log(' Todo sauvegardé avec succès !');
        console.log(' Todo sauvegardé:', savedTodo);
        console.log(' ===== FIN createTodo =====');
        res.status(201).json(savedTodo);
    }
    catch (error) {
        console.error(' ===== ERREUR dans createTodo =====');
        console.error(' Type d\'erreur:', error.name);
        console.error(' Message:', error.message);
        console.error(' Stack:', error.stack);
        console.error(' ===================================');
        res.status(500).json({
            message: 'Erreur lors de la création',
            error: error.message
        });
    }
};
exports.createTodo = createTodo;
const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const { text, priority, completed } = req.body;
        const updatedTodo = await Todo_1.default.findByIdAndUpdate(id, { text, priority, completed }, { new: true, runValidators: true });
        if (!updatedTodo) {
            return res.status(404).json({ message: 'Todo non trouvé' });
        }
        res.status(200).json(updatedTodo);
    }
    catch (error) {
        res.status(500).json({ message: 'Erreur lors de la mise à jour', error });
    }
};
exports.updateTodo = updateTodo;
const toggleComplete = async (req, res) => {
    try {
        const { id } = req.params;
        const todo = await Todo_1.default.findById(id);
        if (!todo) {
            return res.status(404).json({ message: 'Todo non trouvé' });
        }
        todo.completed = !todo.completed;
        const updatedTodo = await todo.save();
        res.status(200).json(updatedTodo);
    }
    catch (error) {
        res.status(500).json({ message: 'Erreur lors du toggle', error });
    }
};
exports.toggleComplete = toggleComplete;
const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedTodo = await Todo_1.default.findByIdAndDelete(id);
        if (!deletedTodo) {
            return res.status(404).json({ message: 'Todo non trouvé' });
        }
        res.status(200).json({ message: 'Todo supprimé avec succès', id });
    }
    catch (error) {
        res.status(500).json({ message: 'Erreur lors de la suppression', error });
    }
};
exports.deleteTodo = deleteTodo;
