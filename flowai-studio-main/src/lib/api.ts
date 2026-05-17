const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface User {
  _id: string;
  name: string;
  email: string;
  createdAt?: string;
}

export interface Task {
  _id: string;
  title: string;
  project: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Todo' | 'In Progress' | 'Done';
  due: string;
  assignee: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface GenerateTasksResponse {
  tasks: string[];
}

const getHeaders = () => {
  if (typeof window === 'undefined') return { 'Content-Type': 'application/json' };
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const handleResponse = async (res: Response) => {
  const contentType = res.headers.get('content-type');
  let data;
  if (contentType && contentType.includes('application/json')) {
    data = await res.json();
  } else {
    data = { message: await res.text() };
  }

  if (!res.ok) {
    // Handle specific status codes
    if (res.status === 401) {
      localStorage.removeItem('token');
      if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
      throw new Error('Session expired. Please login again.');
    }
    throw new Error(data.message || data.error || `Request failed with status ${res.status}`);
  }
  return data;
};

export const api = {
  // Auth
  signup: async (data: any) => {
    try {
      const res = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return await handleResponse(res);
    } catch (error: any) {
      console.error('Signup error:', error);
      throw error;
    }
  },

  login: async (data: any) => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return await handleResponse(res);
    } catch (error: any) {
      console.error('Login error:', error);
      throw error;
    }
  },

  getMe: async (): Promise<User> => {
    try {
      const res = await fetch(`${API_URL}/auth/me`, {
        headers: getHeaders(),
      });
      const result = await handleResponse(res);
      return result.data || result;
    } catch (error: any) {
      console.error('Get profile error:', error);
      throw error;
    }
  },

  // Tasks
  getTasks: async (): Promise<Task[]> => {
    try {
      const res = await fetch(`${API_URL}/tasks`, {
        headers: getHeaders(),
      });
      return await handleResponse(res);
    } catch (error: any) {
      console.error('Fetch tasks error:', error);
      throw error;
    }
  },

  createTask: async (task: Partial<Task>): Promise<Task> => {
    try {
      const res = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(task),
      });
      return await handleResponse(res);
    } catch (error: any) {
      console.error('Create task error:', error);
      throw error;
    }
  },

  updateTask: async (id: string, updates: Partial<Task>): Promise<Task> => {
    try {
      const res = await fetch(`${API_URL}/tasks/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(updates),
      });
      return await handleResponse(res);
    } catch (error: any) {
      console.error('Update task error:', error);
      throw error;
    }
  },

  deleteTask: async (id: string): Promise<{ id: string }> => {
    try {
      const res = await fetch(`${API_URL}/tasks/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      return await handleResponse(res);
    } catch (error: any) {
      console.error('Delete task error:', error);
      throw error;
    }
  },

  generateTasks: async (goal: string): Promise<GenerateTasksResponse> => {
    try {
      const res = await fetch(`${API_URL}/ai/generate-tasks`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ goal }),
      });
      return await handleResponse(res);
    } catch (error: any) {
      console.error('Generate tasks error:', error);
      throw error;
    }
  },
};
