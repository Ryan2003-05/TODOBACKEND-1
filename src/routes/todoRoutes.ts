import express from 'express';
import {
  getAllTodos,
  createTodo,
  updateTodo,
  toggleComplete,
  deleteTodo
} from '../controllers/todoControllers';

const router = express.Router();

router.get('/todos', getAllTodos);
router.post('/todos', createTodo);
router.put('/todos/:id', updateTodo);
router.patch('/todos/:id/toggle', toggleComplete);
router.delete('/todos/:id', deleteTodo);

export default router;