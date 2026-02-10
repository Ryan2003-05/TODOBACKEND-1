"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const todoControllers_1 = require("../controllers/todoControllers");
const router = express_1.default.Router();
router.get('/todos', todoControllers_1.getAllTodos);
router.post('/todos', todoControllers_1.createTodo);
router.put('/todos/:id', todoControllers_1.updateTodo);
router.patch('/todos/:id/toggle', todoControllers_1.toggleComplete);
router.delete('/todos/:id', todoControllers_1.deleteTodo);
exports.default = router;
