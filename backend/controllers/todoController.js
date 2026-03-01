import mongoose from 'mongoose';
import Todo from '../models/Todo.js';

const buildTodoFilters = (query) => {
  const filters = {};

  if (query.status && ['pending', 'completed'].includes(query.status)) {
    filters.status = query.status;
  }

  if (query.search) {
    const regex = new RegExp(query.search.trim(), 'i');
    filters.$or = [{ title: regex }, { description: regex }];
  }

  return filters;
};

export const createTodo = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const todo = await Todo.create({
      title: title.trim(),
      description: description?.trim() ?? '',
      status: status || 'pending',
    });

    return res.status(201).json(todo);
  } catch (error) {
    return next(error);
  }
};

export const getTodos = async (req, res, next) => {
  try {
    const page = Number.parseInt(req.query.page, 10) || 1;
    const limit = Number.parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const filters = buildTodoFilters(req.query);

    const [todos, total] = await Promise.all([
      Todo.find(filters).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Todo.countDocuments(filters),
    ]);

    return res.status(200).json({
      data: todos,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1,
      },
    });
  } catch (error) {
    return next(error);
  }
};

export const getTodoById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid todo id' });
    }

    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    return res.status(200).json(todo);
  } catch (error) {
    return next(error);
  }
};

export const updateTodo = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid todo id' });
    }

    const payload = { ...req.body };

    if (payload.title !== undefined && !payload.title.trim()) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      {
        ...payload,
        title: payload.title?.trim(),
        description: payload.description?.trim(),
      },
      { new: true, runValidators: true }
    );

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    return res.status(200).json(todo);
  } catch (error) {
    return next(error);
  }
};

export const deleteTodo = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid todo id' });
    }

    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    return res.status(200).json({ message: 'Todo deleted successfully' });
  } catch (error) {
    return next(error);
  }
};
