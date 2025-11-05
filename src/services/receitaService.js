import api from './api';

export const receitaService = {
  // Buscar todas as receitas do usuário
  buscarReceitas: async () => {
    const response = await api.get('/receitas');
    return response.data;
  },

  // Criar nova receita
  criarReceita: async receita => {
    // Adicionar o usuário baseado no token (será obtido do backend através do JWT)
    const receitaData = {
      ...receita,
      usuario: { id: 1 }, // Por enquanto fixo, depois será dinâmico baseado no token
    };
    const response = await api.post('/receitas', receitaData);
    return response.data;
  },

  // Atualizar receita
  atualizarReceita: async (id, receita) => {
    const receitaData = {
      ...receita,
      usuario: { id: 1 }, // Por enquanto fixo, depois será dinâmico baseado no token
    };
    const response = await api.put(`/receitas/${id}`, receitaData);
    return response.data;
  },

  // Deletar receita
  deletarReceita: async id => {
    await api.delete(`/receitas/${id}`);
  },

  // Buscar receita por ID
  buscarReceitaPorId: async id => {
    const response = await api.get(`/receitas/${id}`);
    return response.data;
  },

  // Buscar receitas por usuário
  buscarReceitasPorUsuario: async usuarioId => {
    const response = await api.get(`/receitas/usuario/${usuarioId}`);
    return response.data;
  },
};
