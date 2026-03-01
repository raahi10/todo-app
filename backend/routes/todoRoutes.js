import { Router } from 'express';
import {
  createTodo,
  deleteTodo,
  getTodoById,
  getTodos,
  updateTodo,
} from '../controllers/todoController.js';

const router = Router();

router.route('/').post(createTodo).get(getTodos);
router.route('/:id').get(getTodoById).put(updateTodo).delete(deleteTodo);

export default router;
