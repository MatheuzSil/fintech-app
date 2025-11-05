// src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // quando recarrega a página, tenta pegar do localStorage
    const token = localStorage.getItem('fintechToken');
    const savedUser = localStorage.getItem('fintechUser');

    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // LOGIN
  const login = async (email, senha) => {
    try {
      console.log('🔑 Tentando fazer login:', { email });

      // como o api tem baseURL = http://localhost:8080/api
      // aqui vira POST http://localhost:8080/api/auth/login
      const response = await api.post('/auth/login', {
        email,
        senha,
      });

      console.log('✅ Resposta do login:', response);

      const { token, usuario } = response.data;

      // salvar no localStorage
      localStorage.setItem('fintechToken', token);
      localStorage.setItem('fintechUser', JSON.stringify(usuario));

      setUser(usuario);
      return { success: true };
    } catch (error) {
      console.error('❌ Erro no login:', error);
      console.error('Status:', error.response?.status);
      console.error('Data:', error.response?.data);

      let errorMessage = 'Erro ao fazer login';

      if (error.response?.status === 404) {
        errorMessage =
          'Endpoint de login não encontrado. Verifique se o backend implementou /api/auth/login';
      } else if (error.response?.status === 401) {
        errorMessage = 'Email ou senha incorretos';
      } else if (error.response?.status === 400) {
        errorMessage = 'Dados inválidos para login';
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }

      return {
        success: false,
        message: errorMessage,
      };
    }
  };

  // REGISTER
  const register = async (nome, email, cpf, senha) => {
    try {
      console.log('Tentando registrar:', { nome, email, cpf });

      const response = await api.post('/auth/register', {
        nome,
        email,
        cpf,
        senha,
      });

      console.log('Resposta do registro:', response);
      return { success: true, message: 'Usuário cadastrado com sucesso!' };
    } catch (error) {
      console.error('Erro no registro:', error);
      console.error('Detalhes do erro:', {
        status: error.response?.status,
        data: error.response?.data,
        headers: error.response?.headers,
      });

      let errorMessage = 'Erro ao cadastrar usuário';

      if (error.response?.status === 403) {
        errorMessage =
          'Acesso negado. Verifique se o endpoint está liberado no backend.';
      } else if (error.response?.status === 404) {
        errorMessage =
          'Endpoint não encontrado. Verifique se o backend está rodando.';
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }

      return {
        success: false,
        message: errorMessage,
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('fintechToken');
    localStorage.removeItem('fintechUser');
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
