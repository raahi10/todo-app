import PropTypes from 'prop-types';
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import {
  createTodo as createTodoApi,
  deleteTodo as deleteTodoApi,
  fetchTodos,
  updateTodo as updateTodoApi,
} from '../api/todoApi';

const TodoContext = createContext(null);

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ search: '', status: 'all', page: 1, limit: 6 });
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });
  const [theme, setTheme] = useState('light');

  const loadTodos = useCallback(async (currentFilters = filters) => {
    setLoading(true);

    try {
      const query = {
        ...currentFilters,
        status: currentFilters.status === 'all' ? undefined : currentFilters.status,
      };

      const { data } = await fetchTodos(query);
      setTodos(data.data);
      setPagination({
        total: data.pagination.total,
        totalPages: data.pagination.totalPages,
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to fetch todos');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const addTodo = async (payload) => {
    try {
      await createTodoApi(payload);
      toast.success('Todo created successfully');
      await loadTodos({ ...filters, page: 1 });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create todo');
    }
  };

  const editTodo = async (id, payload) => {
    try {
      await updateTodoApi(id, payload);
      toast.success('Todo updated successfully');
      await loadTodos();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update todo');
    }
  };

  const removeTodo = async (id) => {
    try {
      await deleteTodoApi(id);
      toast.success('Todo deleted successfully');
      await loadTodos();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete todo');
    }
  };

  const value = useMemo(
    () => ({
      todos,
      loading,
      filters,
      pagination,
      theme,
      setTheme,
      setFilters,
      loadTodos,
      addTodo,
      editTodo,
      removeTodo,
    }),
    [todos, loading, filters, pagination, theme, loadTodos]
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

TodoProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useTodos = () => {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider');
  }

  return context;
};
