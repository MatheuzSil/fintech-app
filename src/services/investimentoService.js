import api from './api';

export const investimentoService = {
  // Buscar todos os investimentos do usuário
  buscarInvestimentos: async () => {
    const response = await api.get('/investimentos');
    return response.data;
  },

  // Criar novo investimento
  criarInvestimento: async investimento => {
    // Adaptar para a estrutura esperada pelo backend
    const investimentoData = {
      descricao: investimento.descricao,
      valor: investimento.valorInvestido, // Mapeando valorInvestido para valor
      data: investimento.dataInvestimento, // Mapeando dataInvestimento para data
      categoria: investimento.tipo, // Mapeando tipo para categoria
      usuario: { id: 1 }, // Por enquanto fixo, depois será dinâmico baseado no token
    };
    const response = await api.post('/investimentos', investimentoData);
    return response.data;
  },

  // Atualizar investimento
  atualizarInvestimento: async (id, investimento) => {
    // Adaptar para a estrutura esperada pelo backend
    const investimentoData = {
      descricao: investimento.descricao,
      valor: investimento.valorInvestido, // Mapeando valorInvestido para valor
      data: investimento.dataInvestimento, // Mapeando dataInvestimento para data
      categoria: investimento.tipo, // Mapeando tipo para categoria
      usuario: { id: 1 }, // Por enquanto fixo, depois será dinâmico baseado no token
    };
    const response = await api.put(`/investimentos/${id}`, investimentoData);
    return response.data;
  },

  // Deletar investimento
  deletarInvestimento: async id => {
    await api.delete(`/investimentos/${id}`);
  },

  // Buscar investimento por ID
  buscarInvestimentoPorId: async id => {
    const response = await api.get(`/investimentos/${id}`);
    return response.data;
  },

  // Buscar investimentos por usuário
  buscarInvestimentosPorUsuario: async usuarioId => {
    const response = await api.get(`/investimentos/usuario/${usuarioId}`);
    return response.data;
  },
};
