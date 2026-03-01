import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const fetchTodos = (params) => client.get('/todos', { params });
export const createTodo = (payload) => client.post('/todos', payload);
export const updateTodo = (id, payload) => client.put(`/todos/${id}`, payload);
export const deleteTodo = (id) => client.delete(`/todos/${id}`);
